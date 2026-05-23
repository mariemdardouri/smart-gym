import { useState, useContext } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Box, Paper, Typography, TextField,
  Button, InputAdornment, IconButton,
  Divider, Alert
} from "@mui/material";
import EmailIcon from "@mui/icons-material/Email";
import LockIcon from "@mui/icons-material/Lock";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import FitnessCenterIcon from "@mui/icons-material/FitnessCenter";
import API from "../api";
import { AuthContext } from "../context/AuthContext";

export default function Login() {
  const navigate        = useNavigate();
  const location        = useLocation();
  const { login }       = useContext(AuthContext);
  const [email,    setEmail]    = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState("");

  const successMessage = location.state?.message;

  const handleLogin = async () => {
    setError("");
    setLoading(true);
    try {
      const res = await API.post("/auth/login", { email, password });
      login(res.data);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      minHeight="100vh"
      display="flex"
      sx={{ background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)" }}
    >
      {/* Left branding panel */}
      <Box
        flex={1}
        display={{ xs: "none", md: "flex" }}
        flexDirection="column"
        justifyContent="center"
        alignItems="center"
        color="white"
        p={6}
      >
        <FitnessCenterIcon sx={{ fontSize: 80, mb: 3, opacity: 0.9 }} />
        <Typography variant="h3" fontWeight={800} mb={2}>SmartGym</Typography>
        <Typography variant="h6" sx={{ opacity: 0.8, textAlign: "center", maxWidth: 320 }}>
          Manage your gym smarter. Track members, trainers, and subscriptions in one place.
        </Typography>
      </Box>

      {/* Right form panel */}
      <Box flex={1} display="flex" alignItems="center" justifyContent="center" p={3}>
        <Paper sx={{ p: 5, width: "100%", maxWidth: 420, borderRadius: 4 }}>

          <Box display="flex" alignItems="center" gap={1} mb={1}>
            <FitnessCenterIcon color="primary" />
            <Typography variant="h5" fontWeight={700}>Welcome back</Typography>
          </Box>
          <Typography color="text.secondary" mb={3}>Sign in to your account</Typography>

          {successMessage && (
            <Alert severity="success" sx={{ mb: 2 }}>{successMessage}</Alert>
          )}
          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>
          )}

          <TextField
            fullWidth label="Email" margin="normal"
            value={email} onChange={e => setEmail(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <EmailIcon color="action" fontSize="small" />
                </InputAdornment>
              ),
            }}
          />

          <TextField
            fullWidth label="Password" margin="normal"
            type={showPass ? "text" : "password"}
            value={password} onChange={e => setPassword(e.target.value)}
            onKeyDown={e => e.key === "Enter" && handleLogin()}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <LockIcon color="action" fontSize="small" />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setShowPass(p => !p)} edge="end">
                    {showPass ? <VisibilityOffIcon /> : <VisibilityIcon />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          <Button
            fullWidth variant="contained" size="large"
            sx={{
              mt: 3, py: 1.5, fontSize: 16,
              background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)",
            }}
            onClick={handleLogin} disabled={loading}
          >
            {loading ? "Signing in…" : "Sign In"}
          </Button>

          <Divider sx={{ my: 3 }}>or</Divider>

          <Button
            fullWidth variant="outlined" size="large"
            sx={{ py: 1.5, mb: 1 }}
            onClick={() => navigate("/register-member")}
          >
            Join as Member
          </Button>
          <Button
            fullWidth variant="outlined" size="large"
            sx={{
              py: 1.5,
              borderColor: "#7c3aed", color: "#7c3aed",
              "&:hover": { borderColor: "#6d28d9", bgcolor: "#faf5ff" },
            }}
            onClick={() => navigate("/register-trainer")}
          >
            Apply as Trainer
          </Button>

        </Paper>
      </Box>
    </Box>
  );
}