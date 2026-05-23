import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box, Paper, Typography, TextField,
  Button, Grid, InputAdornment, Alert
} from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import HomeIcon from "@mui/icons-material/Home";
import LockIcon from "@mui/icons-material/Lock";
import FitnessCenterIcon from "@mui/icons-material/FitnessCenter";
import API from "../api";

export default function RegisterMember() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState("");
  const [form, setForm] = useState({
    firstName: "", lastName: "", email: "",
    phoneNumber: "", address: "", password: "", confirmPassword: ""
  });

  const handleChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleRegister = async () => {
    setError("");
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    setLoading(true);
    try {
      await API.post("/auth/register-member", {
        firstName:   form.firstName,
        lastName:    form.lastName,
        email:       form.email,
        phoneNumber: form.phoneNumber,
        address:     form.address,
        password:    form.password,
      });
      navigate("/login", {
        state: { message: "Account created! You can now log in." }
      });
    } catch (err) {
      setError(err.response?.data || "Registration failed");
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
      value={form[name]}
      onChange={handleChange}
      InputProps={icon ? {
        startAdornment: <InputAdornment position="start">{icon}</InputAdornment>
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
      <Paper sx={{ p: { xs: 3, sm: 5 }, width: "100%", maxWidth: 560, borderRadius: 4 }}>

        <Box display="flex" alignItems="center" gap={1} mb={1}>
          <FitnessCenterIcon color="primary" />
          <Typography variant="h5" fontWeight={700}>Member Registration</Typography>
        </Box>
        <Typography color="text.secondary" mb={3}>
          Create your member account
        </Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <Grid container spacing={2.5}>
          <Grid size={{ xs: 12, sm: 6 }}>
            {field("First Name", "firstName", "text",
              <PersonIcon color="action" fontSize="small" />)}
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            {field("Last Name", "lastName", "text",
              <PersonIcon color="action" fontSize="small" />)}
          </Grid>
          <Grid size={{ xs: 12 }}>
            {field("Email", "email", "email",
              <EmailIcon color="action" fontSize="small" />)}
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            {field("Phone Number", "phoneNumber", "tel",
              <PhoneIcon color="action" fontSize="small" />)}
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            {field("Address", "address", "text",
              <HomeIcon color="action" fontSize="small" />)}
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            {field("Password", "password", "password",
              <LockIcon color="action" fontSize="small" />)}
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            {field("Confirm Password", "confirmPassword", "password",
              <LockIcon color="action" fontSize="small" />)}
          </Grid>

          <Grid size={{ xs: 12 }}>
            <Button
              fullWidth variant="contained" size="large"
              onClick={handleRegister} disabled={loading}
              sx={{
                py: 1.5,
                background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)",
              }}
            >
              {loading ? "Creating account…" : "Create Member Account"}
            </Button>
          </Grid>

          <Grid size={{ xs: 12 }} textAlign="center">
            <Typography variant="body2" color="text.secondary">
              Are you a trainer?{" "}
              <Button size="small" onClick={() => navigate("/register-trainer")}>
                Register as Trainer
              </Button>
            </Typography>
            <Button
              size="small" variant="text"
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