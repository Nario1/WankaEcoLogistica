import { useCallback, useEffect, useState } from "react";
import { apiRequest } from "../../api/client";
import {
  getCachedResource,
  invalidateResourceCache,
  setCachedResource,
} from "../../api/resourceCache";
import { useAuth } from "../../auth/AuthContext";
import { classifyApiError, useNotify } from "./notificationContext";

const DEFAULT_LIMIT = 12;
const LIST_TTL_MS = 60_000;

function buildPath(path, page, limit) {
  const separator = path.includes("?") ? "&" : "?";
  return `${path}${separator}page=${page}&limit=${limit}`;
}

function normalizePayload(payload, limit) {
  if (Array.isArray(payload)) {
    return {
      items: payload,
      pagination: {
        total: payload.length,
        page: 1,
        limit: payload.length || limit,
        totalPages: payload.length ? 1 : 0,
      },
    };
  }
  return {
    items: payload?.items ?? [],
    pagination: payload?.pagination ?? {
      total: 0,
      page: 1,
      limit,
      totalPages: 0,
    },
  };
}

export function useApiResource(path, { limit = DEFAULT_LIMIT } = {}) {
  const { session, logout } = useAuth();
  const notify = useNotify();
  const initialRequestPath = buildPath(path, 1, limit);
  const initialCached = getCachedResource(
    initialRequestPath,
    session.token,
    LIST_TTL_MS,
  );
  const initialNormalized = initialCached
    ? normalizePayload(initialCached, limit)
    : null;

  const [items, setItems] = useState(() => initialNormalized?.items ?? []);
  const [pagination, setPagination] = useState(
    () =>
      initialNormalized?.pagination ?? {
        total: 0,
        page: 1,
        limit,
        totalPages: 0,
      },
  );
  const [page, setPage] = useState(1);
  const [error, setError] = useState("");
  const [errorKind, setErrorKind] = useState("none");
  const [loading, setLoading] = useState(() => !initialNormalized);

  const applyPayload = useCallback(
    (payload) => {
      const normalized = normalizePayload(payload, limit);
      setItems(normalized.items);
      setPagination(normalized.pagination);
    },
    [limit],
  );

  const fetchPage = useCallback(
    async (nextPage, { force = false } = {}) => {
      const requestPath = buildPath(path, nextPage, limit);
      if (!force) {
        const cached = getCachedResource(
          requestPath,
          session.token,
          LIST_TTL_MS,
        );
        if (cached != null) {
          applyPayload(cached);
          setPage(nextPage);
          setLoading(false);
          setError("");
          setErrorKind("none");
          return cached;
        }
      }
      const payload = await apiRequest(requestPath, {
        token: session.token,
      });
      setCachedResource(requestPath, session.token, payload);
      applyPayload(payload);
      setPage(nextPage);
      return payload;
    },
    [applyPayload, limit, path, session.token],
  );

  const load = useCallback(
    async (nextPage = page) => {
      setLoading(true);
      setError("");
      setErrorKind("none");
      try {
        await fetchPage(nextPage, { force: true });
      } catch (requestError) {
        const classified = classifyApiError(requestError);
        if (requestError.status === 401) {
          notify.warning(classified.message);
          logout();
          return;
        }
        setError(classified.message);
        setErrorKind(classified.kind);
        notify.error(classified.message);
      } finally {
        setLoading(false);
      }
    },
    [fetchPage, logout, notify, page],
  );

  useEffect(() => {
    let active = true;
    const requestPath = buildPath(path, 1, limit);
    const cached = getCachedResource(requestPath, session.token, LIST_TTL_MS);
    if (cached != null) {
      Promise.resolve().then(() => {
        if (!active) return;
        applyPayload(cached);
        setPage(1);
        setLoading(false);
        setError("");
        setErrorKind("none");
      });
      return () => {
        active = false;
      };
    }

    Promise.resolve()
      .then(() => {
        if (!active) return null;
        setLoading(true);
        setError("");
        setErrorKind("none");
        return apiRequest(requestPath, { token: session.token });
      })
      .then((payload) => {
        if (!active || payload == null) return;
        setCachedResource(requestPath, session.token, payload);
        applyPayload(payload);
        setPage(1);
      })
      .catch((requestError) => {
        if (!active) return;
        const classified = classifyApiError(requestError);
        if (requestError.status === 401) {
          notify.warning(classified.message);
          logout();
          return;
        }
        setError(classified.message);
        setErrorKind(classified.kind);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [applyPayload, limit, logout, notify, path, session.token]);

  async function mutate(method, suffix, body, successMessage) {
    setError("");
    setErrorKind("none");
    try {
      const result = await apiRequest(`${path}${suffix}`, {
        method,
        token: session.token,
        body: body !== undefined ? JSON.stringify(body) : undefined,
      });
      invalidateResourceCache(path, session.token);
      if (successMessage) {
        notify.success(successMessage);
      }
      await load(page);
      return result;
    } catch (requestError) {
      const classified = classifyApiError(requestError);
      if (requestError.status === 401) {
        notify.warning(classified.message);
        logout();
        throw requestError;
      }
      setError(classified.message);
      setErrorKind(classified.kind);
      notify.error(classified.message);
      throw requestError;
    }
  }

  return {
    items,
    pagination,
    page,
    setPage: (value) => {
      const next = typeof value === "function" ? value(page) : value;
      return load(next);
    },
    error,
    errorKind,
    loading,
    load,
    mutate,
  };
}
