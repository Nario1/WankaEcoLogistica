import { useMemo, useState } from "react";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import Grid from "@mui/material/Grid";
import LinearProgress from "@mui/material/LinearProgress";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { alpha } from "@mui/material/styles";
import AssessmentRoundedIcon from "@mui/icons-material/AssessmentRounded";
import Co2RoundedIcon from "@mui/icons-material/Co2Rounded";
import DownloadRoundedIcon from "@mui/icons-material/DownloadRounded";
import PictureAsPdfRoundedIcon from "@mui/icons-material/PictureAsPdfRounded";
import RouteRoundedIcon from "@mui/icons-material/RouteRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import VerifiedRoundedIcon from "@mui/icons-material/VerifiedRounded";
import { apiDownload, apiRequest } from "../../api/client";
import { useAuth } from "../../auth/AuthContext";
import MetricCard from "../shared/MetricCard";
import { KpiCardsSkeleton } from "../shared/LoadingSkeletons";
import StateNotice from "../shared/StateNotice";
import { classifyApiError, useNotify } from "../shared/notificationContext";

function defaultRange() {
  const to = new Date();
  const from = new Date(to.getTime() - 6 * 24 * 60 * 60 * 1000);
  const asInput = (date) => date.toISOString().slice(0, 10);
  return { from: asInput(from), to: asInput(to) };
}

function toIsoStart(date) {
  return `${date}T00:00:00.000Z`;
}

function toIsoEnd(date) {
  return `${date}T23:59:59.999Z`;
}

function SustainabilityCharts({ indicators }) {
  const optimizedKm = Number(indicators.distance?.optimizedKm) || 0;
  const baselineKm = indicators.distance?.baselineKm;
  const savedKm = indicators.distance?.savedKm;
  const maxKm = Math.max(optimizedKm, Number(baselineKm) || 0, 1);

  const factorUsed = Number(indicators.co2?.emissionFactorUsed) || 0;
  const referenceFactor = Number(indicators.co2?.referenceFactor) || 0.21;
  const maxFactor = Math.max(factorUsed, referenceFactor, 0.01);

  const completed = indicators.serviceLevel?.completedOrders ?? 0;
  const totalOrders = indicators.serviceLevel?.totalOrders ?? 0;
  const servicePercent =
    indicators.serviceLevel?.percent != null
      ? Number(indicators.serviceLevel.percent)
      : totalOrders > 0
        ? Math.round((completed / totalOrders) * 100)
        : 0;

  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset =
    circumference -
    (Math.min(100, Math.max(0, servicePercent)) / 100) * circumference;

  return (
    <Grid container spacing={2}>
      <Grid size={{ xs: 12, lg: 4 }}>
        <Card sx={{ height: "100%", p: 2.5 }}>
          <CardContent>
            <Typography variant="subtitle1" fontWeight={700}>
              Distancia optimizada vs base
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Comparación real de kilómetros en el periodo
            </Typography>

            <Stack spacing={2} sx={{ mt: 2.5 }}>
              <Box>
                <Stack
                  direction="row"
                  sx={{ justifyContent: "space-between", mb: 0.5 }}
                >
                  <Typography variant="body2" fontWeight={600}>
                    Ruta optimizada
                  </Typography>
                  <Typography variant="body2" fontWeight={700}>
                    {optimizedKm} km
                  </Typography>
                </Stack>
                <LinearProgress
                  variant="determinate"
                  color="primary"
                  value={Math.min(100, (optimizedKm / maxKm) * 100)}
                  sx={{ height: 10 }}
                />
              </Box>

              {baselineKm != null ? (
                <>
                  <Box>
                    <Stack
                      direction="row"
                      sx={{ justifyContent: "space-between", mb: 0.5 }}
                    >
                      <Typography variant="body2" fontWeight={600}>
                        Línea base sin optimizar
                      </Typography>
                      <Typography variant="body2" fontWeight={700}>
                        {baselineKm} km
                      </Typography>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      color="secondary"
                      value={Math.min(100, (Number(baselineKm) / maxKm) * 100)}
                      sx={{ height: 10 }}
                    />
                  </Box>
                  <Chip
                    color="success"
                    label={`Ahorro neto: ${savedKm ?? 0} km (${indicators.distance.savedPercent ?? 0}%)`}
                  />
                </>
              ) : (
                <Alert severity="info">
                  Sin línea base registrada para comparar ahorro en este
                  periodo.
                </Alert>
              )}
            </Stack>
          </CardContent>
        </Card>
      </Grid>

      <Grid size={{ xs: 12, lg: 4 }}>
        <Card sx={{ height: "100%", p: 2.5 }}>
          <CardContent>
            <Typography variant="subtitle1" fontWeight={700}>
              Intensidad de emisiones CO₂
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Factor promedio utilizado vs referencia sierra central
            </Typography>

            <Stack spacing={2} sx={{ mt: 2.5 }}>
              <Box>
                <Stack
                  direction="row"
                  sx={{ justifyContent: "space-between", mb: 0.5 }}
                >
                  <Typography variant="body2" fontWeight={600}>
                    Flota del periodo
                  </Typography>
                  <Typography variant="body2" fontWeight={700}>
                    {factorUsed} kg/km
                  </Typography>
                </Stack>
                <LinearProgress
                  variant="determinate"
                  color={factorUsed <= referenceFactor ? "success" : "warning"}
                  value={Math.min(100, (factorUsed / maxFactor) * 100)}
                  sx={{ height: 10 }}
                />
              </Box>

              <Box>
                <Stack
                  direction="row"
                  sx={{ justifyContent: "space-between", mb: 0.5 }}
                >
                  <Typography variant="body2" fontWeight={600}>
                    Referencia sierra central
                  </Typography>
                  <Typography variant="body2" fontWeight={700}>
                    {referenceFactor} kg/km
                  </Typography>
                </Stack>
                <LinearProgress
                  variant="determinate"
                  color="info"
                  value={Math.min(100, (referenceFactor / maxFactor) * 100)}
                  sx={{ height: 10 }}
                />
              </Box>

              <Box
                sx={(theme) => ({
                  p: 1.5,
                  borderRadius: 2,
                  bgcolor: alpha(theme.palette.success.main, 0.08),
                })}
              >
                <Typography variant="caption" color="text.secondary">
                  Emisiones acumuladas del periodo
                </Typography>
                <Typography variant="h6" fontWeight={800} color="success.main">
                  {indicators.co2.emissionsKgCo2} kg CO₂
                </Typography>
              </Box>
            </Stack>
          </CardContent>
        </Card>
      </Grid>

      <Grid size={{ xs: 12, lg: 4 }}>
        <Card sx={{ height: "100%", p: 2.5 }}>
          <CardContent>
            <Typography variant="subtitle1" fontWeight={700}>
              Cumplimiento de entregas
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Nivel de servicio en rutas completadas
            </Typography>

            <Stack
              direction="row"
              spacing={2.5}
              sx={{ alignItems: "center", mt: 2.5 }}
            >
              <Box
                sx={{
                  position: "relative",
                  width: 112,
                  height: 112,
                  flexShrink: 0,
                  display: "grid",
                  placeItems: "center",
                }}
              >
                <svg width="112" height="112" viewBox="0 0 112 112" aria-hidden>
                  <circle
                    cx="56"
                    cy="56"
                    r={radius}
                    fill="none"
                    stroke="rgba(100, 116, 139, 0.2)"
                    strokeWidth="10"
                  />
                  <circle
                    cx="56"
                    cy="56"
                    r={radius}
                    fill="none"
                    stroke="#16A36A"
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    transform="rotate(-90 56 56)"
                  />
                </svg>
                <Typography
                  variant="h6"
                  fontWeight={800}
                  sx={{
                    position: "absolute",
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {indicators.serviceLevel?.percent == null
                    ? "N/D"
                    : `${indicators.serviceLevel.percent}%`}
                </Typography>
              </Box>

              <Stack spacing={1}>
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Entregas completadas
                  </Typography>
                  <Typography variant="subtitle1" fontWeight={700}>
                    {completed} de {totalOrders}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Rutas evaluadas
                  </Typography>
                  <Typography variant="subtitle2" fontWeight={600}>
                    {indicators.routeCount} rutas en periodo
                  </Typography>
                </Box>
              </Stack>
            </Stack>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
}

export default function IndicatorsPage() {
  const { session, logout } = useAuth();
  const notify = useNotify();
  const initial = useMemo(() => defaultRange(), []);
  const [from, setFrom] = useState(initial.from);
  const [to, setTo] = useState(initial.to);
  const [focus, setFocus] = useState("all");
  const [loading, setLoading] = useState(false);
  const [exporting, setExporting] = useState("");
  const [error, setError] = useState("");
  const [errorKind, setErrorKind] = useState("none");
  const [indicators, setIndicators] = useState(null);
  const canExport =
    session.user.role === "ADMIN" || session.user.role === "AUDITOR";

  async function loadIndicators(event) {
    event?.preventDefault();
    setLoading(true);
    setError("");
    setErrorKind("none");
    try {
      const query = new globalThis.URLSearchParams({
        from: toIsoStart(from),
        to: toIsoEnd(to),
      });
      const result = await apiRequest(`/indicators?${query}`, {
        token: session.token,
      });
      setIndicators(result);
      notify.success("Indicadores calculados correctamente");
    } catch (requestError) {
      const classified = classifyApiError(requestError);
      if (requestError.status === 401) {
        notify.warning(classified.message);
        logout();
        return;
      }
      setIndicators(null);
      setError(classified.message);
      setErrorKind(classified.kind);
      notify.error(classified.message);
    } finally {
      setLoading(false);
    }
  }

  async function exportReport(format) {
    setExporting(format);
    setError("");
    setErrorKind("none");
    try {
      const query = new globalThis.URLSearchParams({
        from: toIsoStart(from),
        to: toIsoEnd(to),
        format,
      });
      await apiDownload(`/reports/export?${query}`, {
        token: session.token,
        filename: `reporte-operacion.${format}`,
      });
      notify.success(`Reporte ${format.toUpperCase()} descargado`);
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
      setExporting("");
    }
  }

  const showCo2 = focus === "all" || focus === "co2";
  const showDistance = focus === "all" || focus === "distance";
  const showService = focus === "all" || focus === "service";

  return (
    <Box sx={{ width: "100%", maxWidth: 1600 }}>
      <Stack spacing={2.5}>
        <Box>
          <Typography component="h1" variant="h4" fontWeight={800}>
            Indicadores de sostenibilidad
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            Consulte emisiones de CO₂, ahorro de distancia y nivel de servicio
            por periodo (US-006 / RF-006).
          </Typography>
        </Box>

        <Card component="form" onSubmit={loadIndicators}>
          <CardContent>
            <Stack spacing={2}>
              <Typography variant="subtitle2" fontWeight={700}>
                Rango de consulta y exportación
              </Typography>
              <Stack
                direction={{ xs: "column", md: "row" }}
                spacing={2}
                alignItems={{ md: "flex-end" }}
              >
                <TextField
                  label="Desde"
                  type="date"
                  value={from}
                  onChange={(event) => setFrom(event.target.value)}
                  InputLabelProps={{ shrink: true }}
                  required
                  fullWidth
                />
                <TextField
                  label="Hasta"
                  type="date"
                  value={to}
                  onChange={(event) => setTo(event.target.value)}
                  InputLabelProps={{ shrink: true }}
                  required
                  fullWidth
                />
                <Button
                  type="submit"
                  variant="contained"
                  startIcon={<SearchRoundedIcon />}
                  disabled={loading}
                  sx={{ minWidth: 170, flexShrink: 0 }}
                >
                  {loading ? "Calculando…" : "Consultar"}
                </Button>
              </Stack>
              {canExport ? (
                <Stack
                  direction="row"
                  spacing={1}
                  useFlexGap
                  sx={{
                    pt: 1.5,
                    borderTop: "1px solid",
                    borderColor: "divider",
                    flexWrap: "wrap",
                  }}
                >
                  <Button
                    size="small"
                    variant="outlined"
                    startIcon={<DownloadRoundedIcon />}
                    disabled={Boolean(exporting)}
                    onClick={() => exportReport("csv")}
                  >
                    {exporting === "csv" ? "Exportando…" : "Exportar CSV"}
                  </Button>
                  <Button
                    size="small"
                    variant="outlined"
                    startIcon={<PictureAsPdfRoundedIcon />}
                    disabled={Boolean(exporting)}
                    onClick={() => exportReport("pdf")}
                  >
                    {exporting === "pdf" ? "Exportando…" : "Exportar PDF"}
                  </Button>
                </Stack>
              ) : null}
            </Stack>
          </CardContent>
        </Card>

        {error && (
          <StateNotice
            kind={
              errorKind === "network"
                ? "network"
                : errorKind === "server"
                  ? "server"
                  : "error"
            }
            message={error}
            onRetry={() => loadIndicators()}
          />
        )}

        {loading && (
          <KpiCardsSkeleton count={4} columns={{ xs: 12, md: 6, lg: 3 }} />
        )}

        {!loading && indicators?.hasData === false ? (
          <StateNotice
            kind="empty"
            title="Sin operaciones en el periodo"
            message={indicators.message}
          />
        ) : null}

        {!loading && indicators?.hasData ? (
          <>
            <Stack
              direction="row"
              spacing={1}
              useFlexGap
              sx={{ flexWrap: "wrap" }}
            >
              <Button
                size="small"
                variant={focus === "all" ? "contained" : "outlined"}
                onClick={() => setFocus("all")}
              >
                Todos
              </Button>
              <Button
                size="small"
                variant={focus === "co2" ? "contained" : "outlined"}
                onClick={() => setFocus("co2")}
              >
                Solo emisiones
              </Button>
              <Button
                size="small"
                variant={focus === "distance" ? "contained" : "outlined"}
                onClick={() => setFocus("distance")}
              >
                Solo distancia
              </Button>
              <Button
                size="small"
                variant={focus === "service" ? "contained" : "outlined"}
                onClick={() => setFocus("service")}
              >
                Solo servicio
              </Button>
            </Stack>

            <Grid container spacing={2}>
              {showCo2 ? (
                <Grid size={{ xs: 12, md: 4 }}>
                  <MetricCard
                    icon={<Co2RoundedIcon />}
                    accent="success"
                    title="Emisiones CO₂"
                    value={`${indicators.co2.emissionsKgCo2} kg`}
                    detail={`Factor ${indicators.co2.emissionFactorUsed} kg/km · referencia sierra central ${indicators.co2.referenceFactor}`}
                  />
                </Grid>
              ) : null}
              {showDistance ? (
                <Grid size={{ xs: 12, md: 4 }}>
                  <MetricCard
                    icon={<RouteRoundedIcon />}
                    accent="primary"
                    title="Ahorro de distancia"
                    value={
                      indicators.distance.savedPercent == null
                        ? "N/D"
                        : `${indicators.distance.savedPercent} %`
                    }
                    progress={
                      indicators.distance.savedPercent == null
                        ? undefined
                        : Number(indicators.distance.savedPercent)
                    }
                    detail={
                      indicators.distance.savedKm == null
                        ? "Sin línea base registrada en el periodo"
                        : `${indicators.distance.savedKm} km ahorrados (${indicators.distance.optimizedKm} km vs ${indicators.distance.baselineKm} km base)`
                    }
                  />
                </Grid>
              ) : null}
              {showService ? (
                <Grid size={{ xs: 12, md: 4 }}>
                  <MetricCard
                    icon={<VerifiedRoundedIcon />}
                    accent="info"
                    title="Nivel de servicio"
                    value={
                      indicators.serviceLevel.percent == null
                        ? "N/D"
                        : `${indicators.serviceLevel.percent} %`
                    }
                    progress={
                      indicators.serviceLevel.percent == null
                        ? undefined
                        : Number(indicators.serviceLevel.percent)
                    }
                    detail={`${indicators.serviceLevel.completedOrders} de ${indicators.serviceLevel.totalOrders} pedidos en rutas completadas`}
                  />
                </Grid>
              ) : null}
              <Grid size={{ xs: 12, md: 4 }}>
                <MetricCard
                  icon={<AssessmentRoundedIcon />}
                  accent="warning"
                  title="Operación del periodo"
                  value={`${indicators.routeCount} rutas`}
                  detail={`${indicators.orderCount} pedidos asociados`}
                />
              </Grid>
            </Grid>

            <SustainabilityCharts indicators={indicators} />
          </>
        ) : null}
      </Stack>
    </Box>
  );
}
