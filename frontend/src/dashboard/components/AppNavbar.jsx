import * as React from "react";
import PropTypes from "prop-types";
import { styled, alpha } from "@mui/material/styles";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import MuiToolbar from "@mui/material/Toolbar";
import { tabsClasses } from "@mui/material/Tabs";
import Typography from "@mui/material/Typography";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import EcoRoundedIcon from "@mui/icons-material/EnergySavingsLeafRounded";
import SideMenuMobile from "./SideMenuMobile";
import MenuButton from "./MenuButton";
import NotificationBell from "./NotificationBell";
import ColorModeIconDropdown from "../../shared-theme/ColorModeIconDropdown";

const Toolbar = styled(MuiToolbar)({
  width: "100%",
  minHeight: "64px",
  padding: "0 16px",
  display: "flex",
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
  [`& ${tabsClasses.list}`]: {
    gap: "8px",
    p: "8px",
    pb: 0,
  },
});

export default function AppNavbar({ selected, onSelect, user, onLogout }) {
  const [open, setOpen] = React.useState(false);

  const toggleDrawer = (newOpen) => () => {
    setOpen(newOpen);
  };

  return (
    <AppBar
      position="fixed"
      sx={(theme) => ({
        display: { xs: "flex", md: "none" },
        boxShadow: 0,
        backdropFilter: "blur(10px)",
        bgcolor: alpha(theme.palette.background.paper, 0.92),
        backgroundImage: "none",
        borderBottom: "1px solid",
        borderColor: "divider",
        top: "var(--template-frame-height, 0px)",
      })}
    >
      <Toolbar variant="regular">
        <Stack
          direction="row"
          sx={{
            alignItems: "center",
            flexGrow: 1,
            minWidth: 0,
            width: "100%",
            gap: 1,
          }}
        >
          <Stack
            direction="row"
            spacing={1.25}
            sx={{ alignItems: "center", minWidth: 0, mr: "auto" }}
          >
            <CustomIcon />
            <Typography
              variant="h6"
              component="h1"
              noWrap
              sx={{
                color: "text.primary",
                fontSize: { xs: "1rem", sm: "1.2rem" },
                fontWeight: 700,
                maxWidth: { xs: "calc(100vw - 180px)", sm: "none" },
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              WankaEcoLogística
            </Typography>
          </Stack>
          <NotificationBell />
          <ColorModeIconDropdown />
          <MenuButton aria-label="Abrir menú" onClick={toggleDrawer(true)}>
            <MenuRoundedIcon />
          </MenuButton>
          <SideMenuMobile
            open={open}
            toggleDrawer={toggleDrawer}
            selected={selected}
            onSelect={onSelect}
            user={user}
            onLogout={onLogout}
          />
        </Stack>
      </Toolbar>
    </AppBar>
  );
}

AppNavbar.propTypes = {
  selected: PropTypes.string.isRequired,
  onSelect: PropTypes.func.isRequired,
  user: PropTypes.object.isRequired,
  onLogout: PropTypes.func.isRequired,
};

export function CustomIcon() {
  return (
    <Box
      sx={(theme) => ({
        width: "2rem",
        height: "2rem",
        borderRadius: 2,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        alignSelf: "center",
        background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
        color: "#FFFFFF",
        boxShadow: `0 4px 10px -2px ${alpha(theme.palette.primary.main, 0.45)}`,
      })}
    >
      <EcoRoundedIcon color="inherit" sx={{ fontSize: "1.1rem" }} />
    </Box>
  );
}
