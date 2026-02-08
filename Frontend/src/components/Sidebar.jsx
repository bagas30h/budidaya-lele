// src/components/Sidebar.jsx
import {
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Tooltip,
  Divider,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import PoolIcon from "@mui/icons-material/Pool";
import PetsIcon from "@mui/icons-material/Pets";
import LocalDiningIcon from "@mui/icons-material/LocalDining";
import MedicationIcon from "@mui/icons-material/Medication";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import PeopleIcon from "@mui/icons-material/People";
import SettingsIcon from "@mui/icons-material/Settings";
import AgricultureIcon from "@mui/icons-material/Agriculture";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { Link as RouterLink, useLocation } from "react-router-dom";

export default function Sidebar({
  open,
  isDesktop,
  mobileOpen,
  onCloseMobile,
  onToggleOpen,
  drawerWidth = 240,
  collapsedWidth = 72,
}) {
  const role = localStorage.getItem("role") || "petani";
  const location = useLocation();

  const menuItems = [
    { text: "Dashboard", icon: <DashboardIcon />, to: "/dashboard", roles: ["admin", "pemilik"] },
    { text: "Kolam", icon: <PoolIcon />, to: "/kolam", roles: ["admin", "pemilik", "petani"] },
    { text: "Panen", icon: <AgricultureIcon />, to: "/panen", roles: ["admin", "pemilik", "petani"] },
    { text: "Ikan", icon: <PetsIcon />, to: "/ikan", roles: ["admin", "pemilik", "petani"] },
    { text: "Pakan", icon: <LocalDiningIcon />, to: "/feed", roles: ["admin", "pemilik", "petani"] },
    { text: "Vitamin", icon: <MedicationIcon />, to: "/vitamin", roles: ["admin", "pemilik", "petani"] },
    { text: "Keuangan", icon: <AccountBalanceIcon />, to: "/finance", roles: ["admin", "pemilik"] },
    { text: "Pengguna", icon: <PeopleIcon />, to: "/users", roles: ["admin"] },
    { text: "Management", icon: <SettingsIcon />, to: "/management", roles: ["admin", "pemilik"] },
    { text: "Master Data Reference", icon: <SettingsIcon />, to: "/master-data-reference", roles: ["admin", "pemilik"] },
  ];

  const filtered = menuItems.filter((item) => item.roles.includes(role));

  // ✅ Di mobile, tulisan SELALU tampil. Di desktop, ikut state open (mini/full).
  const showText = isDesktop ? open : true;
  const showTooltip = isDesktop && !open;

  const DrawerContent = (
    <Box
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Spacer untuk AppBar */}
      <Toolbar />

      {/* Branding kecil saat collapsed (hanya desktop) */}
      {isDesktop && !open && (
        <Box sx={{ px: 1.5, pb: 1 }}>
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ display: "block", textAlign: "center" }}
          >
            {/* (optional) mini brand */}
          </Typography>
        </Box>
      )}

      <Divider />

      <List sx={{ px: showText ? 1 : 0.5, py: 1, flex: 1, overflowY: "auto" }}>
        {filtered.map((item) => {
          const selected = location.pathname.startsWith(item.to);

          const button = (
            <ListItemButton
              key={item.text}
              component={RouterLink}
              to={item.to}
              selected={selected}
              sx={{
                mb: 0.5,
                borderRadius: 2,
                px: showText ? 1.5 : 1, // pakai showText agar mobile tetap lega
                "&.Mui-selected": {
                  bgcolor: "primary.main",
                  color: "#fff",
                  "& .MuiListItemIcon-root": { color: "#fff" },
                  "&:hover": { bgcolor: "primary.main" },
                },
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 0,
                  mr: showText ? 1.5 : "auto",
                  justifyContent: "center",
                  color: selected ? "#fff" : "inherit",
                }}
              >
                {item.icon}
              </ListItemIcon>
              <ListItemText
                primary={item.text}
                primaryTypographyProps={{ noWrap: true }}
                sx={{
                  opacity: showText ? 1 : 0, // ← kunci: mobile selalu 1
                  transition: "opacity 0.2s",
                }}
              />
            </ListItemButton>
          );

          // Tooltip hanya saat DESKTOP collapsed
          return showTooltip ? (
            <Tooltip key={item.text} title={item.text} placement="right">
              <Box>{button}</Box>
            </Tooltip>
          ) : (
            <Box key={item.text}>{button}</Box>
          );
        })}
      </List>

      <Divider />

      {/* Toggle mini <-> full untuk desktop permanent */}
      {isDesktop && (
        <Box sx={{ p: 1 }}>
          <Stack direction="row" justifyContent="center">
            <IconButton
              onClick={onToggleOpen}
              size="small"
              sx={{
                border: "1px solid",
                borderColor: "divider",
                borderRadius: 2,
                width: 40,
                height: 32,
              }}
              aria-label={open ? "Tutup sidebar" : "Buka sidebar"}
            >
              {open ? <ChevronLeftIcon /> : <ChevronRightIcon />}
            </IconButton>
          </Stack>
        </Box>
      )}
    </Box>
  );

  return (
    <>
      {/* Mobile temporary drawer (selalu full text) */}
      <Drawer
        variant="temporary"
        open={!isDesktop && mobileOpen}
        onClose={onCloseMobile}
        ModalProps={{ keepMounted: true }}
        sx={
          {
            display: { xs: "block", lg: "none" },
            "& .MuiDrawer-paper": {
              width: drawerWidth,
              boxSizing: "border-box",
              backgroundColor: "#f7f8fb",
            },
          }
        }
      >
        {DrawerContent}
      </Drawer>

      {/* Desktop permanent mini-variant */}
      <Drawer
        variant="permanent"
        open
        sx={{
          display: { xs: "none", lg: "block" },
          width: open ? drawerWidth : collapsedWidth,
          flexShrink: 0,
          whiteSpace: "nowrap",
          "& .MuiDrawer-paper": {
            position: "fixed",
            top: 0,
            left: 0,
            overflowX: "hidden",
            boxSizing: "border-box",
            backgroundColor: "#f3f4f7",
            width: open ? drawerWidth : collapsedWidth,
            transition: (theme) =>
              theme.transitions.create("width", {
                easing: theme.transitions.easing.sharp,
                duration: theme.transitions.duration.leavingScreen,
              }),
            borderRight: "1px solid #e7e8ec",
          },
        }}
      >
        {DrawerContent}
      </Drawer>
    </>
  );
}
