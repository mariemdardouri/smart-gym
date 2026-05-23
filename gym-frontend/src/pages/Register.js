import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box, Paper, Typography, TextField,
  Button, Grid, ToggleButton, ToggleButtonGroup,
  InputAdornment
} from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import HomeIcon from "@mui/icons-material/Home";
import LockIcon from "@mui/icons-material/Lock";
import FitnessCenterIcon from "@mui/icons-material/FitnessCenter";
import SportsIcon from "@mui/icons-material/Sports";
import API from "../api";

export default function Register() {
  const navigate = useNavigate();
  const [role, setRole] = useState("MEMBER");
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "", lastName: "", email: "",
    phoneNumber: "", address: "", password: "", confirmPassword: ""
  });

  const handleChange = e =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleRegister = async () => {
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    setLoading(true);
    try {
      await API.post("/auth/register", { ...formData, role });
      alert("Account created successfully!");
      navigate("/login");
    } catch (err) {
      alert(err.response?.data || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  const field = (label, name, type = "text", icon) => (
    <TextField
      fullWidth
      label={label}
      name={name}
      type={type}
      value={formData[name]}
      onChange={handleChange}
      InputProps={icon ? {
        startAdornment: (
          <InputAdornment position="start">{icon}</InputAdornment>
        )
      } : undefined}
    />
  );

  return (
    <Box
      minHeight="100vh"
      display="flex"
      alignItems="center"
      justifyContent="center"
      p={3}
      sx={{ background: "linear-gradient(135deg, #f1f5f9 0%, #e0e7ff 100%)" }}
    >
      <Paper sx={{ p: { xs: 3, sm: 5 }, width: "100%", maxWidth: 600, borderRadius: 4 }}>

        <Box display="flex" alignItems="center" gap={1} mb={1}>
          <FitnessCenterIcon color="primary" />
          <Typography variant="h5" fontWeight={700}>Create Account</Typography>
        </Box>
        <Typography color="text.secondary" mb={4}>Join SmartGym today</Typography>

        <Grid container spacing={2.5}>

          <Grid item xs={12} sm={6}>
            {field("First Name", "firstName", "text",
              <PersonIcon color="action" fontSize="small" />)}
          </Grid>

          <Grid item xs={12} sm={6}>
            {field("Last Name", "lastName", "text",
              <PersonIcon color="action" fontSize="small" />)}
          </Grid>

          <Grid item xs={12}>
            {field("Email", "email", "email",
              <EmailIcon color="action" fontSize="small" />)}
          </Grid>

          <Grid item xs={12} sm={6}>
            {field("Phone Number", "phoneNumber", "tel",
              <PhoneIcon color="action" fontSize="small" />)}
          </Grid>

          <Grid item xs={12} sm={6}>
            {field("Address", "address", "text",
              <HomeIcon color="action" fontSize="small" />)}
          </Grid>

          <Grid item xs={12} sm={6}>
            {field("Password", "password", "password",
              <LockIcon color="action" fontSize="small" />)}
          </Grid>

          <Grid item xs={12} sm={6}>
            {field("Confirm Password", "confirmPassword", "password",
              <LockIcon color="action" fontSize="small" />)}
          </Grid>

          <Grid item xs={12}>
            <Typography fontWeight={600} mb={1.5} color="text.secondary">
              Register as:
            </Typography>
            <ToggleButtonGroup
              value={role}
              exclusive
              onChange={(e, v) => v && setRole(v)}
              fullWidth
            >
              <ToggleButton
                value="MEMBER"
                sx={{
                  py: 1.5, gap: 1,
                  "&.Mui-selected": {
                    bgcolor: "#4f46e5",
                    color: "#fff",
                    "&:hover": { bgcolor: "#4338ca" },
                  },
                }}
              >
                <FitnessCenterIcon fontSize="small" /> Member
              </ToggleButton>
              <ToggleButton
                value="TRAINER"
                sx={{
                  py: 1.5, gap: 1,
                  "&.Mui-selected": {
                    bgcolor: "#7c3aed",
                    color: "#fff",
                    "&:hover": { bgcolor: "#6d28d9" },
                  },
                }}
              >
                <SportsIcon fontSize="small" /> Trainer
              </ToggleButton>
            </ToggleButtonGroup>
          </Grid>

          <Grid item xs={12}>
            <Button
              fullWidth
              variant="contained"
              size="large"
              sx={{
                py: 1.5,
                background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)",
                fontSize: 16,
              }}
              onClick={handleRegister}
              disabled={loading}
            >
              {loading ? "Creating…" : "Create Account"}
            </Button>
            <Button
              fullWidth
              variant="text"
              sx={{ mt: 1 }}
              onClick={() => navigate("/login")}
            >
              Already have an account? Sign in
            </Button>
          </Grid>

        </Grid>
      </Paper>
    </Box>
  );
}