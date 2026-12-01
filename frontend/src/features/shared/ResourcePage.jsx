import PropTypes from "prop-types";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";
import { TableSkeleton } from "./LoadingSkeletons";
import StateNotice from "./StateNotice";

export default function ResourcePage({
  title,
  description,
  error,
  errorKind,
  loading,
  load,
  actionLabel,
  onAction,
  headerSummary,
  toolbar,
  pagination,
  onPageChange,
  setPage,
  skeletonColumns = 5,
  children,
}) {
  const totalPages = pagination?.totalPages ?? 0;
  const changePage = onPageChange ?? setPage;
  const noticeKind =
    errorKind === "network"
      ? "network"
      : errorKind === "server"
        ? "server"
        : "error";

  return (
    <Box sx={{ width: "100%", maxWidth: 1600 }}>
      <Stack spacing={2.5}>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          gap={2}
          sx={{
            justifyContent: "space-between",
            alignItems: { xs: "flex-start", sm: "center" },
          }}
        >
          <Box>
            <Typography component="h1" variant="h4" fontWeight={800}>
              {title}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              {description}
            </Typography>
          </Box>
          <Stack direction="row" spacing={1} sx={{ flexShrink: 0 }}>
            {load && (
              <Button
                variant="outlined"
                startIcon={<RefreshRoundedIcon />}
                disabled={loading}
                onClick={() => load(pagination?.page ?? 1)}
              >
                Actualizar
              </Button>
            )}
            {actionLabel && (
              <Button
                variant="contained"
                startIcon={<AddRoundedIcon />}
                onClick={onAction}
              >
                {actionLabel}
              </Button>
            )}
          </Stack>
        </Stack>

        {headerSummary}

        {error && (
          <StateNotice
            kind={noticeKind}
            message={error}
            onRetry={load ? () => load(pagination?.page ?? 1) : undefined}
          />
        )}

        <Card sx={{ p: { xs: 1.5, sm: 2.5 }, overflowX: "auto" }}>
          {toolbar && <Box sx={{ mb: 2 }}>{toolbar}</Box>}

          {loading ? (
            <TableSkeleton rows={6} columns={skeletonColumns} />
          ) : (
            children
          )}

          {totalPages > 1 && changePage ? (
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={1.5}
              sx={{
                alignItems: "center",
                justifyContent: "space-between",
                mt: 2.5,
                pt: 2,
                borderTop: "1px solid",
                borderColor: "divider",
              }}
            >
              <Typography variant="caption" color="text.secondary">
                {pagination.total} registros · {pagination.limit} por página
              </Typography>
              <Pagination
                color="primary"
                page={pagination.page}
                count={totalPages}
                onChange={(_event, value) => changePage(value)}
                aria-label="Paginación de resultados"
              />
            </Stack>
          ) : null}
        </Card>
      </Stack>
    </Box>
  );
}

ResourcePage.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  error: PropTypes.string,
  errorKind: PropTypes.string,
  loading: PropTypes.bool,
  load: PropTypes.func,
  actionLabel: PropTypes.string,
  onAction: PropTypes.func,
  headerSummary: PropTypes.node,
  toolbar: PropTypes.node,
  skeletonColumns: PropTypes.number,
  pagination: PropTypes.shape({
    total: PropTypes.number,
    page: PropTypes.number,
    limit: PropTypes.number,
    totalPages: PropTypes.number,
  }),
  onPageChange: PropTypes.func,
  setPage: PropTypes.func,
  children: PropTypes.node.isRequired,
};
