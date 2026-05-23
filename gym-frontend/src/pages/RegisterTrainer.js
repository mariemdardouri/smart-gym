import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box, Paper, Typography, TextField,
  Button, Grid, InputAdornment, Alert,
  LinearProgress
} from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import HomeIcon from "@mui/icons-material/Home";
import LockIcon from "@mui/icons-material/Lock";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import SportsIcon from "@mui/icons-material/Sports";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import API from "../api";

export default function RegisterTrainer() {
  const navigate  = useNavigate();
  const [loading, setLoading]     = useState(false);
  const [error,   setError]       = useState("");
  const [success, setSuccess]     = useState(false);
  const [certFile, setCertFile]   = useState(null);
  const [form, setForm] = useState({
    firstName: "", lastName: "", email: "",
    phoneNumber: "", address: "", password: "", confirmPassword: ""
  });

  const handleChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleFile = e => {
    const file = e.target.files[0];
    if (file && file.size > 5 * 1024 * 1024) {
      setError("File must be under 5MB");
      return;
    }
    setCertFile(file);
    setError("");
  };

  const handleRegister = async () => {
    setError("");
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    if (!certFile) {
      setError("Please upload your certificate");
      return;
    }

    setLoading(true);
    try {
      const data = new FormData();
      data.append("firstName",   form.firstName);
      data.append("lastName",    form.lastName);
      data.append("email",       form.email);
      data.append("phoneNumber", form.phoneNumber);
      data.append("address",     form.address);
      data.append("password",    form.password);
      data.append("certificate", certFile);

      await API.post("/auth/register-trainer", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setSuccess(true);
    } catch (err) {
      setError(err.response?.data || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <Box
        minHeight="100vh"
        display="flex"
        alignItems="center"
        justifyContent="center"
        p={3}
        sx={{ background: "linear-gradient(135deg, #f1f5f9 0%, #e0e7ff 100%)" }}
      >
        <Paper sx={{ p: 6, maxWidth: 480, borderRadius: 4, textAlign: "center" }}>
          <CheckCircleIcon sx={{ fontSize: 72, color: "#10b981", mb: 2 }} />
          <Typography variant="h5" fontWeight={700} mb={1}>
            Application Submitted!
          </Typography>
          <Typography color="text.secondary" mb={3}>
            Your trainer registration is pending admin review. You'll be able
            to log in once your certificate is approved.
          </Typography>
          <Button
            variant="contained"
            onClick={() => navigate("/login")}
            sx={{ background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)" }}
          >
            Back to Login
          </Button>
        </Paper>
      </Box>
    );
  }

  return (
    <Box
      minHeight="100vh"
      display="flex"
      alignItems="center"
      justifyContent="center"
      p={3}
      sx={{ background: "linear-gradient(135deg, #f1f5f9 0%, #ede9fe 100%)" }}
    >
      <Paper sx={{ p: { xs: 3, sm: 5 }, width: "100%", maxWidth: 560, borderRadius: 4 }}>

        <Box display="flex" alignItems="center" gap={1} mb={1}>
          <SportsIcon sx={{ color: "#7c3aed" }} />
          <Typography variant="h5" fontWeight={700}>Trainer Registration</Typography>
        </Box>
        <Typography color="text.secondary" mb={1}>
          Submit your application with your certificate
        </Typography>
        <Box
          sx={{
            bgcolor: "#fef3c7", border: "1px solid #fcd34d",
            borderRadius: 2, p: 1.5, mb: 3
          }}
        >
          <Typography variant="body2" color="#92400e">
            ⚠️ Trainer accounts require admin approval before you can log in.
          </Typography>
        </Box>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        {loading && <LinearProgress sx={{ mb: 2, borderRadius: 1 }} />}

        <Grid container spacing={2.5}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              fullWidth label="First Name" name="firstName"
              value={form.firstName} onChange={handleChange}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <PersonIcon color="action" fontSize="small" />
                  </InputAdornment>
                )
              }}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              fullWidth label="Last Name" name="lastName"
              value={form.lastName} onChange={handleChange}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <PersonIcon color="action" fontSize="small" />
                  </InputAdornment>
                )
              }}
            />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <TextField
              fullWidth label="Email" name="email" type="email"
              value={form.email} onChange={handleChange}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <EmailIcon color="action" fontSize="small" />
                  </InputAdornment>
                )
              }}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              fullWidth label="Phone Number" name="phoneNumber"
              value={form.phoneNumber} onChange={handleChange}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <PhoneIcon color="action" fontSize="small" />
                  </InputAdornment>
                )
              }}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              fullWidth label="Address" name="address"
              value={form.address} onChange={handleChange}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <HomeIcon color="action" fontSize="small" />
                  </InputAdornment>
                )
              }}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              fullWidth label="Password" name="password" type="password"
              value={form.password} onChange={handleChange}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LockIcon color="action" fontSize="small" />
                  </InputAdornment>
                )
              }}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              fullWidth label="Confirm Password" name="confirmPassword" type="password"
              value={form.confirmPassword} onChange={handleChange}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LockIcon color="action" fontSize="small" />
                  </InputAdornment>
                )
              }}
            />
          </Grid>

          {/* Certificate upload */}
          <Grid size={{ xs: 12 }}>
            <Box
              sx={{
                border: "2px dashed",
                borderColor: certFile ? "#10b981" : "#c4b5fd",
                borderRadius: 2, p: 3,
                textAlign: "center",
                bgcolor: certFile ? "#f0fdf4" : "#faf5ff",
                cursor: "pointer",
                transition: "all 0.2s",
                "&:hover": { borderColor: "#7c3aed", bgcolor: "#f5f3ff" },
              }}
              onClick={() => document.getElementById("cert-input").click()}
            >
              {certFile ? (
                <>
                  <CheckCircleIcon sx={{ color: "#10b981", fontSize: 36, mb: 1 }} />
                  <Typography fontWeight={600} color="#10b981">
                    {certFile.name}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Click to change file
                  </Typography>
                </>
              ) : (
                <>
                  <UploadFileIcon sx={{ color: "#7c3aed", fontSize: 36, mb: 1 }} />
                  <Typography fontWeight={600} color="#7c3aed">
                    Upload Certificate
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    PDF, JPG or PNG — max 5MB
                  </Typography>
                </>
              )}
              <input
                id="cert-input"
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                style={{ display: "none" }}
                onChange={handleFile}
              />
            </Box>
          </Grid>

          <Grid size={{ xs: 12 }}>
            <Button
              fullWidth variant="contained" size="large"
              onClick={handleRegister} disabled={loading}
              sx={{
                py: 1.5,
                background: "linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%)",
              }}
            >
              {loading ? "Submitting…" : "Submit Application"}
            </Button>
          </Grid>

          <Grid size={{ xs: 12 }} textAlign="center">
            <Typography variant="body2" color="text.secondary">
              Are you a member?{" "}
              <Button size="small" onClick={() => navigate("/register-member")}>
                Register as Member
              </Button>
            </Typography>
            <Button size="small" variant="text" onClick={() => navigate("/login")}>
              Already have an account? Sign in
            </Button>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
}