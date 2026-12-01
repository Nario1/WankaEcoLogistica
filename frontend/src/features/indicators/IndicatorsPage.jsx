import { useMemo, useState } from "react";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import AssessmentRoundedIcon from "@mui/icons-material/AssessmentRounded";
import Co2RoundedIcon from "@mui/icons-material/Co2Rounded";
import DownloadRoundedIcon from "@mui/icons-material/DownloadRounded";
import PictureAsPdfRoundedIcon from "@mui/icons-material/PictureAsPdfRounded";
import RouteRoundedIcon from "@mui/icons-material/RouteRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import VerifiedRoundedIcon from "@mui/icons-material/VerifiedRounded";
import { apiDownload, apiRequest, formatApiError } from "../../api/client";
import { useAuth } from "../../auth/AuthContext";
import MetricCard from "../shared/MetricCard";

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

export default function IndicatorsPage() {
  const { session, logout } = useAuth();
  const initial = useMemo(() => defaultRange(), []);
  const [from, setFrom] = useState(initial.from);
  const [to, setTo] = useState(initial.to);
  const [focus, setFocus] = useState("all");
  const [loading, setLoading] = useState(false);
  const [exporting, setExporting] = useState("");
  const [error, setError] = useState("");
  const [indicators, setIndicators] = useState(null);
  const canExport =
    session.user.role === "ADMIN" || session.user.role === "AUDITOR";

  async function loadIndicators(event) {
    event?.preventDefault();
    setLoading(true);
    setError("");
    try {
      const query = new URLSearchParams({
        from: toIsoStart(from),
        to: toIsoEnd(to),
      });
      setIndicators(
        await apiRequest(`/indicators?${query}`, { token: session.token }),
      );
    } catch (requestError) {
      if (requestError.status === 401) {
        logout();
        return;
      }
      setIndicators(null);
      setError(formatApiError(requestError));
    } finally {
      setLoading(false);
    }
  }

  async function exportReport(format) {
    setExporting(format);
    setError("");
    try {
      const query = new URLSearchParams({
        from: toIsoStart(from),
        to: toIsoEnd(to),
        format,
      });
      await apiDownload(`/reports/export?${query}`, {
        token: session.token,
        filename: `reporte-operacion.${format}`,
      });
    } catch (requestError) {
      if (requestError.status === 401) {
        logout();
        return;
      }
      setError(formatApiError(requestError));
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
            Consulte CO₂, ahorro de distancia y nivel de servicio por periodo
            (US-006 / RF-006).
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

        {error ? <Alert severity="error">{error}</Alert> : null}

        {indicators?.hasData === false ? (
          <Alert severity="warning">{indicators.message}</Alert>
        ) : null}

        {indicators?.hasData ? (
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
          </>
        ) : null}
      </Stack>
    </Box>
  );
}
