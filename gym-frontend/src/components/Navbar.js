import { useContext, useState } from "react";
import {
  AppBar, Toolbar, Typography, Button,
  Box, Avatar, Chip, IconButton,
  Drawer, List, ListItem, ListItemButton,
  ListItemIcon, ListItemText, Divider
} from "@mui/material";

import FitnessCenterIcon from "@mui/icons-material/FitnessCenter";
import LogoutIcon from "@mui/icons-material/Logout";
import MenuIcon from "@mui/icons-material/Menu";
import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import SportsIcon from "@mui/icons-material/Sports";
import CardMembershipIcon from "@mui/icons-material/CardMembership";
import PendingActionsIcon from "@mui/icons-material/PendingActions";

import { useNavigate, useLocation } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const adminLinks = [
  { label: "Dashboard", path: "/dashboard", icon: <DashboardIcon /> },
  { label: "Members", path: "/members", icon: <PeopleIcon /> },
  { label: "Trainers", path: "/trainers", icon: <SportsIcon /> },
  { label: "Subscriptions", path: "/subscriptions", icon: <CardMembershipIcon /> },
  { label: "Trainer Requests", path: "/pending-trainers", icon: <PendingActionsIcon /> },
];

const trainerLinks = [
  { label: "Dashboard", path: "/dashboard", icon: <DashboardIcon /> },
];

const memberLinks = [
  { label: "Dashboard", path: "/dashboard", icon: <DashboardIcon /> },
];

const roleColor = {
  ADMIN: "error",
  TRAINER: "warning",
  MEMBER: "success"
};

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const { user, logout } = useContext(AuthContext);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // ✅ SAFE ROLE (ONLY from context)
  const role = user?.role;

  const links =
    role === "ADMIN"
      ? adminLinks
      : role === "TRAINER"
      ? trainerLinks
      : memberLinks;

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <>
      <AppBar
        position="static"
        elevation={0}
        sx={{
          background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)",
          borderBottom: "1px solid rgba(255,255,255,0.1)",
        }}
      >
        <Toolbar sx={{ gap: 2 }}>

          <IconButton color="inherit" onClick={() => setDrawerOpen(true)}>
            <MenuIcon />
          </IconButton>

          <FitnessCenterIcon />
          <Typography variant="h6" fontWeight={800} sx={{ flexGrow: 1 }}>
            SmartGym
          </Typography>

          {/* LINKS */}
          <Box display={{ xs: "none", md: "flex" }} gap={1}>
            {links.map(link => (
              <Button
                key={link.path}
                color="inherit"
                startIcon={link.icon}
                onClick={() => navigate(link.path)}
                sx={{
                  fontWeight: isActive(link.path) ? 700 : 400,
                  bgcolor: isActive(link.path)
                    ? "rgba(255,255,255,0.2)"
                    : "transparent",
                  borderRadius: 2
                }}
              >
                {link.label}
              </Button>
            ))}
          </Box>

          {/* USER */}
          <Box display="flex" alignItems="center" gap={1.5}>
            <Chip
              label={role}
              color={roleColor[role] || "default"}
              variant="outlined"
              sx={{ color: "white", borderColor: "rgba(255,255,255,0.4)" }}
            />

            <Avatar sx={{ bgcolor: "rgba(255,255,255,0.2)" }}>
              {user?.firstName?.[0]}{user?.lastName?.[0]}
            </Avatar>

            <IconButton color="inherit" onClick={handleLogout}>
              <LogoutIcon />
            </IconButton>
          </Box>

        </Toolbar>
      </AppBar>

      {/* DRAWER */}
      <Drawer
        anchor="left"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      >
        <Box sx={{
          width: 250,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "linear-gradient(180deg, #4f46e5 0%, #7c3aed 100%)",
          color: "white"
        }}>

          <Box display="flex" alignItems="center" gap={1.5} p={3}>
            <FitnessCenterIcon />
            <Typography fontWeight={800}>SmartGym</Typography>
          </Box>

          <Divider sx={{ borderColor: "rgba(255,255,255,0.2)" }} />

          <List sx={{ flex: 1 }}>
            {links.map(link => (
              <ListItem key={link.path} disablePadding>
                <ListItemButton
                  onClick={() => {
                    navigate(link.path);
                    setDrawerOpen(false);
                  }}
                  sx={{
                    borderRadius: 2,
                    bgcolor: isActive(link.path)
                      ? "rgba(255,255,255,0.2)"
                      : "transparent",
                    color: "white"
                  }}
                >
                  <ListItemIcon sx={{ color: "white" }}>
                    {link.icon}
                  </ListItemIcon>

                  <ListItemText primary={link.label} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>

          <Box p={2}>
            <Button
              fullWidth
              onClick={handleLogout}
              startIcon={<LogoutIcon />}
              sx={{
                color: "white",
                justifyContent: "flex-start",
                bgcolor: "rgba(255,255,255,0.1)"
              }}
            >
              Logout
            </Button>
          </Box>

        </Box>
      </Drawer>
    </>
  );
}