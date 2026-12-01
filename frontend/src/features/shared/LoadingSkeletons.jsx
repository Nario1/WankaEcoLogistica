import PropTypes from "prop-types";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";
import Skeleton from "@mui/material/Skeleton";
import Stack from "@mui/material/Stack";

export function KpiCardsSkeleton({
  count = 6,
  columns = { xs: 12, sm: 6, lg: 4 },
}) {
  return (
    <Grid container spacing={2} aria-label="Cargando indicadores">
      {Array.from({ length: count }, (_, idx) => (
        <Grid key={idx} size={columns}>
          <Card sx={{ p: 2.5 }}>
            <Stack
              direction="row"
              spacing={1.5}
              sx={{ justifyContent: "space-between", alignItems: "flex-start" }}
            >
              <Box sx={{ flex: 1 }}>
                <Skeleton variant="text" width="55%" height={20} />
                <Skeleton
                  variant="text"
                  width="40%"
                  height={40}
                  sx={{ mt: 0.75 }}
                />
              </Box>
              <Skeleton variant="rounded" width={44} height={44} />
            </Stack>
            <Skeleton variant="text" width="75%" height={18} sx={{ mt: 1.5 }} />
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}

KpiCardsSkeleton.propTypes = {
  count: PropTypes.number,
  columns: PropTypes.object,
};

export function TableSkeleton({ rows = 6, columns = 5 }) {
  return (
    <Stack spacing={1.25} aria-label="Cargando tabla">
      <Stack direction="row" spacing={2} sx={{ px: 1.5, py: 1 }}>
        {Array.from({ length: columns }, (_, idx) => (
          <Skeleton
            key={idx}
            variant="text"
            width={`${Math.max(12, Math.floor(85 / columns))}%`}
            height={22}
          />
        ))}
      </Stack>
      {Array.from({ length: rows }, (_, rowIndex) => (
        <Stack
          key={rowIndex}
          direction="row"
          spacing={2}
          sx={{
            px: 1.5,
            py: 1.25,
            borderRadius: 2,
            border: "1px solid",
            borderColor: "divider",
            alignItems: "center",
          }}
        >
          {Array.from({ length: columns }, (_, colIndex) => (
            <Skeleton
              key={colIndex}
              variant={colIndex === columns - 1 ? "rounded" : "text"}
              width={colIndex === 0 ? "22%" : `${Math.floor(70 / columns)}%`}
              height={colIndex === columns - 1 ? 26 : 20}
            />
          ))}
        </Stack>
      ))}
    </Stack>
  );
}

TableSkeleton.propTypes = {
  rows: PropTypes.number,
  columns: PropTypes.number,
};

export function ListSkeleton({ items = 4 }) {
  return (
    <Stack spacing={1.25} aria-label="Cargando lista">
      {Array.from({ length: items }, (_, idx) => (
        <Stack
          key={idx}
          direction="row"
          spacing={1.5}
          sx={{
            p: 1.5,
            borderRadius: 2.5,
            border: "1px solid",
            borderColor: "divider",
            alignItems: "center",
          }}
        >
          <Skeleton variant="circular" width={36} height={36} />
          <Box sx={{ flex: 1 }}>
            <Skeleton variant="text" width="55%" height={20} />
            <Skeleton variant="text" width="38%" height={16} />
          </Box>
          <Skeleton variant="rounded" width={72} height={24} />
        </Stack>
      ))}
    </Stack>
  );
}

ListSkeleton.propTypes = {
  items: PropTypes.number,
};

export function MapSkeleton({ height = 420 }) {
  return (
    <Card variant="outlined" sx={{ mt: 3, p: { xs: 1.75, sm: 2.5 } }}>
      <Stack spacing={2} aria-label="Cargando mapa">
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={1.5}
          sx={{ justifyContent: "space-between", alignItems: { md: "center" } }}
        >
          <Box sx={{ flex: 1 }}>
            <Skeleton variant="text" width={220} height={28} />
            <Skeleton variant="text" width={320} height={18} />
          </Box>
          <Stack direction="row" spacing={1}>
            <Skeleton variant="rounded" width={88} height={26} />
            <Skeleton variant="rounded" width={88} height={26} />
            <Skeleton variant="rounded" width={88} height={26} />
          </Stack>
        </Stack>
        <Skeleton variant="rounded" width="100%" height={height} />
        <Stack direction="row" spacing={2}>
          <Skeleton variant="text" width={130} height={20} />
          <Skeleton variant="text" width={130} height={20} />
        </Stack>
      </Stack>
    </Card>
  );
}

MapSkeleton.propTypes = {
  height: PropTypes.number,
};

export function FormSkeleton({ fields = 4 }) {
  return (
    <Stack spacing={2} aria-label="Cargando formulario">
      {Array.from({ length: fields }, (_, idx) => (
        <Box key={idx}>
          <Skeleton variant="text" width={140} height={18} sx={{ mb: 0.75 }} />
          <Skeleton variant="rounded" width="100%" height={42} />
        </Box>
      ))}
    </Stack>
  );
}

FormSkeleton.propTypes = {
  fields: PropTypes.number,
};

export function DashboardSkeleton() {
  return (
    <Stack
      spacing={3}
      sx={{ width: "100%" }}
      aria-label="Cargando centro de operaciones"
    >
      <Card sx={{ p: { xs: 2.5, sm: 3.5 } }}>
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={2}
          sx={{ justifyContent: "space-between", alignItems: { md: "center" } }}
        >
          <Box sx={{ flex: 1 }}>
            <Skeleton
              variant="rounded"
              width={190}
              height={24}
              sx={{ mb: 1.5 }}
            />
            <Skeleton variant="text" width="48%" height={40} />
            <Skeleton variant="text" width="65%" height={22} sx={{ mt: 0.5 }} />
          </Box>
          <Stack direction="row" spacing={1.25}>
            <Skeleton variant="rounded" width={130} height={40} />
            <Skeleton variant="rounded" width={42} height={40} />
          </Stack>
        </Stack>
      </Card>

      <KpiCardsSkeleton count={6} />

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, lg: 7 }}>
          <Card sx={{ p: 2.5 }}>
            <Skeleton variant="text" width={180} height={28} sx={{ mb: 1.5 }} />
            <ListSkeleton items={4} />
          </Card>
        </Grid>
        <Grid size={{ xs: 12, lg: 5 }}>
          <Card sx={{ p: 2.5 }}>
            <Skeleton variant="text" width={160} height={28} sx={{ mb: 1.5 }} />
            <FormSkeleton fields={3} />
          </Card>
        </Grid>
      </Grid>
    </Stack>
  );
}
