import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import LinearProgress from "@mui/material/LinearProgress";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { alpha } from "@mui/material/styles";
import PropTypes from "prop-types";

export default function MetricCard({
  icon,
  title,
  value,
  detail,
  accent = "primary",
  progress,
}) {
  const hasProgress = typeof progress === "number" && Number.isFinite(progress);

  return (
    <Card
      sx={(theme) => {
        const tone = theme.palette[accent] ?? theme.palette.primary;
        return {
          height: "100%",
          position: "relative",
          overflow: "hidden",
          "&:hover": {
            borderColor: alpha(tone.main, 0.45),
            transform: "translateY(-1px)",
          },
          "&::before": {
            content: '""',
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 3,
            background: `linear-gradient(90deg, ${tone.main}, ${tone.light})`,
          },
        };
      }}
    >
      <CardContent>
        <Stack
          direction="row"
          spacing={1.5}
          sx={{ alignItems: "flex-start", justifyContent: "space-between" }}
        >
          <Box sx={{ minWidth: 0 }}>
            <Typography
              variant="subtitle2"
              color="text.secondary"
              sx={{ fontWeight: 600 }}
            >
              {title}
            </Typography>
            <Typography
              variant="h4"
              sx={{
                mt: 1,
                fontWeight: 800,
                fontVariantNumeric: "tabular-nums",
                letterSpacing: "-0.02em",
              }}
            >
              {value}
            </Typography>
          </Box>
          {icon ? (
            <Box
              sx={(theme) => {
                const tone = theme.palette[accent] ?? theme.palette.primary;
                return {
                  width: 42,
                  height: 42,
                  flexShrink: 0,
                  borderRadius: 2.5,
                  display: "grid",
                  placeItems: "center",
                  bgcolor: alpha(tone.main, 0.12),
                  color: tone.main,
                };
              }}
            >
              {icon}
            </Box>
          ) : null}
        </Stack>

        {hasProgress ? (
          <LinearProgress
            variant="determinate"
            color={accent}
            value={Math.max(0, Math.min(100, progress))}
            sx={{ mt: 1.75, height: 6 }}
          />
        ) : null}

        {detail ? (
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ display: "block", mt: hasProgress ? 1 : 1.25 }}
          >
            {detail}
          </Typography>
        ) : null}
      </CardContent>
    </Card>
  );
}

MetricCard.propTypes = {
  icon: PropTypes.node,
  title: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  detail: PropTypes.string,
  accent: PropTypes.oneOf(["primary", "success", "info", "warning", "error"]),
  progress: PropTypes.number,
};
