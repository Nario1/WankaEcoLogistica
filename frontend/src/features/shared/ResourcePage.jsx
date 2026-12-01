import PropTypes from "prop-types";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CircularProgress from "@mui/material/CircularProgress";
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import AddRoundedIcon from "@mui/icons-material/AddRounded";

export default function ResourcePage({
  title,
  description,
  error,
  loading,
  actionLabel,
  onAction,
  pagination,
  onPageChange,
  setPage,
  children,
}) {
  const totalPages = pagination?.totalPages ?? 0;
  const changePage = onPageChange ?? setPage;
  return (
    <Box sx={{ width: "100%", maxWidth: 1600 }}>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        gap={2}
        mb={2.5}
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
        {actionLabel && (
          <Button
            variant="contained"
            startIcon={<AddRoundedIcon />}
            onClick={onAction}
            sx={{ flexShrink: 0 }}
          >
            {actionLabel}
          </Button>
        )}
      </Stack>
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}
      <Card sx={{ p: { xs: 1.5, sm: 2.5 }, overflowX: "auto" }}>
        {loading ? (
          <Stack sx={{ alignItems: "center", py: 6 }}>
            <CircularProgress aria-label="Cargando" />
          </Stack>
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
    </Box>
  );
}

ResourcePage.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  error: PropTypes.string,
  loading: PropTypes.bool,
  actionLabel: PropTypes.string,
  onAction: PropTypes.func,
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
