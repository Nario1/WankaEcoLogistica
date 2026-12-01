import { createContext, useContext } from "react";
import { ApiError, formatApiError } from "../../api/client";

export const NotificationContext = createContext(null);

/**
 * Clasifica un error de API en una categoría semántica para diferenciar
 * fallos de conexión, sesión expirada, validación y errores del servidor.
 */
export function classifyApiError(error) {
  if (!error) return { kind: "none", message: "" };
  if (error instanceof ApiError) {
    if (error.status == null) {
      return {
        kind: "network",
        message:
          error.message ||
          "No se pudo conectar con el servidor. Verifique su red.",
      };
    }
    if (error.status === 401) {
      return {
        kind: "auth",
        message: "Su sesión ha expirado. Inicie sesión nuevamente.",
      };
    }
    if (error.status >= 500) {
      return {
        kind: "server",
        message:
          error.message ||
          "El servidor presentó un inconveniente al procesar la solicitud.",
      };
    }
    if (error.status === 400 || error.status === 422) {
      return {
        kind: "validation",
        message: formatApiError(error),
      };
    }
    return {
      kind: "client",
      message: formatApiError(error),
    };
  }
  return {
    kind: "unknown",
    message: error?.message || "Ocurrió un error inesperado.",
  };
}

export function useNotify() {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error("useNotify debe usarse dentro de NotificationProvider");
  }
  return context;
}
