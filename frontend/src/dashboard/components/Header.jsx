import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import { alpha } from "@mui/material/styles";
import EcoRoundedIcon from "@mui/icons-material/EnergySavingsLeafRounded";
import NavbarBreadcrumbs from "./NavbarBreadcrumbs";
import NotificationBell from "./NotificationBell";
import ColorModeIconDropdown from "../../shared-theme/ColorModeIconDropdown";
import PropTypes from "prop-types";

export default function Header({ page }) {
  return (
    <Box
      sx={(theme) => ({
        display: { xs: "none", md: "block" },
        width: "100%",
        position: "sticky",
        top: 0,
        zIndex: theme.zIndex.appBar - 1,
        backdropFilter: "blur(10px)",
        backgroundColor: theme.vars
          ? `rgba(${theme.vars.palette.background.defaultChannel} / 0.86)`
          : alpha(theme.palette.background.default, 0.86),
        borderBottom: "1px solid",
        borderColor: "divider",
      })}
    >
      <Stack
        direction="row"
        sx={{
          width: "100%",
          alignItems: "center",
          justifyContent: "space-between",
          maxWidth: 1600,
          mx: "auto",
          px: { xs: 2, sm: 3, lg: 4 },
          py: 1.5,
        }}
        spacing={2}
      >
        <NavbarBreadcrumbs page={page} />
        <Stack direction="row" sx={{ gap: 1, alignItems: "center" }}>
          <Chip
            icon={<EcoRoundedIcon />}
            label="Huancayo · Última milla"
            color="primary"
            variant="outlined"
            sx={{ display: { xs: "none", lg: "inline-flex" } }}
          />
          <NotificationBell />
          <ColorModeIconDropdown />
        </Stack>
      </Stack>
    </Box>
  );
}

Header.propTypes = { page: PropTypes.string.isRequired };
