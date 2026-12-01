import Box from "@mui/material/Box";
import LocalShippingRoundedIcon from "@mui/icons-material/LocalShippingRounded";
import Typography from "@mui/material/Typography";
import { alpha } from "@mui/material/styles";

export default function SelectContent() {
  return (
    <Box
      sx={{ display: "flex", gap: 1.5, alignItems: "center", width: "100%" }}
    >
      <Box
        sx={(theme) => ({
          display: "grid",
          placeItems: "center",
          width: 38,
          height: 38,
          flexShrink: 0,
          borderRadius: 2,
          background: `linear-gradient(135deg, ${theme.palette.primary.light} 0%, ${theme.palette.primary.main} 100%)`,
          color: theme.palette.primary.contrastText,
          boxShadow: `0 6px 14px -4px ${alpha(theme.palette.primary.main, 0.45)}`,
        })}
      >
        <LocalShippingRoundedIcon fontSize="small" />
      </Box>
      <Box sx={{ minWidth: 0 }}>
        <Typography
          variant="subtitle2"
          fontWeight={700}
          noWrap
          sx={{ letterSpacing: "-0.01em", lineHeight: 1.25 }}
        >
          WankaEcoLogística
        </Typography>
        <Typography
          variant="caption"
          color="text.secondary"
          noWrap
          sx={{ display: "block", fontSize: "0.72rem" }}
        >
          Huancayo · Sostenible
        </Typography>
      </Box>
    </Box>
  );
}
