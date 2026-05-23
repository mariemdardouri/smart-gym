import { useEffect, useState, useContext } from "react";
import {
  Container, Typography, Grid, Paper,
  Chip, Divider, Box,
  Table, TableHead, TableRow, TableCell, TableBody, Avatar
} from "@mui/material";
import PeopleIcon from "@mui/icons-material/People";
import CardMembershipIcon from "@mui/icons-material/CardMembership";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import FitnessCenterIcon from "@mui/icons-material/FitnessCenter";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import PersonIcon from "@mui/icons-material/Person";
import GroupIcon from "@mui/icons-material/Group";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS, CategoryScale, LinearScale,
  BarElement, Title, Tooltip, Legend
} from "chart.js";
import API from "../api";
import Navbar from "../components/Navbar";
import { AuthContext } from "../context/AuthContext";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

function StatCard({ label, value, icon, color }) {
  return (
    <Paper sx={{ p: 3, borderRadius: 3, height: "100%" }}>
      <Box display="flex" justifyContent="space-between" alignItems="flex-start">
        <Box>
          <Typography variant="body2" color="text.secondary" fontWeight={500}>
            {label}
          </Typography>
          <Typography variant="h4" fontWeight={700} mt={0.5}>
            {value}
          </Typography>
        </Box>
        <Avatar sx={{ bgcolor: color + "20", color, width: 48, height: 48 }}>
          {icon}
        </Avatar>
      </Box>
    </Paper>
  );
}

function AdminDashboard() {
  const [totalMembers, setTotalMembers] = useState(0);
  const [activeSubs,   setActiveSubs]   = useState(0);
  const [revenue,      setRevenue]      = useState(0);
  const [subsByType,   setSubsByType]   = useState({});

  useEffect(() => {
    API.get("/dashboard/total-members").then(r => setTotalMembers(r.data));
    API.get("/dashboard/active-subscriptions").then(r => setActiveSubs(r.data));
    API.get("/dashboard/revenue").then(r => setRevenue(r.data));
    API.get("/dashboard/subscriptions-by-type").then(r => setSubsByType(r.data));
  }, []);

  const chartData = {
    labels: Object.keys(subsByType),
    datasets: [{
      label: "Subscriptions",
      data: Object.values(subsByType),
      backgroundColor: ["#4f46e5", "#7c3aed", "#10b981"],
      borderRadius: 8,
    }],
  };

  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h4" mb={1}>Admin Dashboard</Typography>
      <Typography color="text.secondary" mb={4}>Overview of your gym</Typography>

      <Grid container spacing={3} mb={4}>
        <Grid size={{ xs: 12, sm: 4 }}>
          <StatCard label="Total Members" value={totalMembers}
            icon={<PeopleIcon />} color="#4f46e5" />
        </Grid>
        <Grid size={{ xs: 12, sm: 4 }}>
          <StatCard label="Active Subscriptions" value={activeSubs}
            icon={<CardMembershipIcon />} color="#10b981" />
        </Grid>
        <Grid size={{ xs: 12, sm: 4 }}>
          <StatCard label="Total Revenue" value={`$${revenue}`}
            icon={<AttachMoneyIcon />} color="#f59e0b" />
        </Grid>
      </Grid>

      <Paper sx={{ p: 3, borderRadius: 3 }}>
        <Typography variant="h6" mb={3}>Subscriptions by Type</Typography>
        <Bar
          data={chartData}
          options={{
            responsive: true,
            plugins: { legend: { display: false } },
            scales: {
              y: { beginAtZero: true, grid: { color: "#f1f5f9" } },
              x: { grid: { display: false } },
            },
          }}
        />
      </Paper>
    </Container>
  );
}

function MemberDashboard({ user }) {
  const [sub, setSub] = useState(null);

  useEffect(() => {
    API.get("/dashboard/my-subscription")
      .then(r => setSub(r.data))
      .catch(() => setSub(null));
  }, []);

  const statusColor = s =>
    s === "ACTIVE" ? "success" : s === "EXPIRED" ? "error" : "default";

  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h4" mb={1}>Welcome back, {user?.firstName} 👋</Typography>
      <Typography color="text.secondary" mb={4}>Here's your membership overview</Typography>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 4 }}>
          <Paper sx={{ p: 3, borderRadius: 3, height: "100%" }}>
            <Box display="flex" alignItems="center" gap={1.5} mb={2}>
              <Avatar sx={{ bgcolor: "#e0e7ff", color: "#4f46e5" }}>
                <PersonIcon />
              </Avatar>
              <Typography variant="h6">My Profile</Typography>
            </Box>
            <Divider sx={{ mb: 2 }} />
            <Box display="flex" flexDirection="column" gap={1.5}>
              <Box>
                <Typography variant="caption" color="text.secondary">FULL NAME</Typography>
                <Typography fontWeight={600}>{user?.firstName} {user?.lastName}</Typography>
              </Box>
              <Box>
                <Typography variant="caption" color="text.secondary">EMAIL</Typography>
                <Typography fontWeight={600}>{user?.sub}</Typography>
              </Box>
              <Box>
                <Typography variant="caption" color="text.secondary">ROLE</Typography>
                <Chip label={user?.role} size="small" color="primary" sx={{ mt: 0.5 }} />
              </Box>
            </Box>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, md: 8 }}>
          <Paper sx={{ p: 3, borderRadius: 3, height: "100%" }}>
            <Box display="flex" alignItems="center" gap={1.5} mb={2}>
              <Avatar sx={{ bgcolor: "#d1fae5", color: "#10b981" }}>
                <FitnessCenterIcon />
              </Avatar>
              <Typography variant="h6">My Subscription</Typography>
            </Box>
            <Divider sx={{ mb: 3 }} />

            {sub ? (
              <Grid container spacing={2}>
                <Grid size={{ xs: 6 }}>
                  <Typography variant="caption" color="text.secondary">PLAN</Typography>
                  <Typography fontWeight={700} fontSize={20}>{sub.type}</Typography>
                </Grid>
                <Grid size={{ xs: 6 }}>
                  <Typography variant="caption" color="text.secondary">PRICE</Typography>
                  <Typography fontWeight={700} fontSize={20}>${sub.price}</Typography>
                </Grid>
                <Grid size={{ xs: 6 }}>
                  <Box display="flex" alignItems="center" gap={0.5} mt={1}>
                    <CalendarMonthIcon fontSize="small" color="action" />
                    <Box>
                      <Typography variant="caption" color="text.secondary">START</Typography>
                      <Typography fontWeight={600}>{sub.startDate}</Typography>
                    </Box>
                  </Box>
                </Grid>
                <Grid size={{ xs: 6 }}>
                  <Box display="flex" alignItems="center" gap={0.5} mt={1}>
                    <CalendarMonthIcon fontSize="small" color="action" />
                    <Box>
                      <Typography variant="caption" color="text.secondary">END</Typography>
                      <Typography fontWeight={600}>{sub.endDate}</Typography>
                    </Box>
                  </Box>
                </Grid>
                <Grid size={{ xs: 12 }}>
                  <Chip
                    label={sub.status}
                    color={statusColor(sub.status)}
                    sx={{ mt: 1, fontWeight: 700 }}
                  />
                </Grid>
              </Grid>
            ) : (
              <Box textAlign="center" py={4} sx={{ bgcolor: "#f8fafc", borderRadius: 2 }}>
                <FitnessCenterIcon sx={{ fontSize: 48, color: "#cbd5e1", mb: 1 }} />
                <Typography color="text.secondary">
                  No active subscription. Contact the gym to sign up!
                </Typography>
              </Box>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
}

function TrainerDashboard({ user }) {
  const [members, setMembers] = useState([]);

  useEffect(() => {
    API.get("/dashboard/my-members")
      .then(r => setMembers(r.data))
      .catch(() => setMembers([]));
  }, []);

  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h4" mb={1}>Welcome back, {user?.firstName} 👋</Typography>
      <Typography color="text.secondary" mb={4}>Your assigned members</Typography>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 4 }}>
          <Paper sx={{ p: 3, borderRadius: 3 }}>
            <Box display="flex" alignItems="center" gap={1.5} mb={2}>
              <Avatar sx={{ bgcolor: "#e0e7ff", color: "#4f46e5" }}>
                <PersonIcon />
              </Avatar>
              <Typography variant="h6">My Profile</Typography>
            </Box>
            <Divider sx={{ mb: 2 }} />
            <Box display="flex" flexDirection="column" gap={1.5}>
              <Box>
                <Typography variant="caption" color="text.secondary">FULL NAME</Typography>
                <Typography fontWeight={600}>{user?.firstName} {user?.lastName}</Typography>
              </Box>
              <Box>
                <Typography variant="caption" color="text.secondary">EMAIL</Typography>
                <Typography fontWeight={600}>{user?.sub}</Typography>
              </Box>
              <Box>
                <Typography variant="caption" color="text.secondary">MEMBERS</Typography>
                <Typography fontWeight={700} fontSize={28} color="primary">
                  {members.length}
                </Typography>
              </Box>
            </Box>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, md: 8 }}>
          <Paper sx={{ p: 3, borderRadius: 3 }}>
            <Box display="flex" alignItems="center" gap={1.5} mb={2}>
              <Avatar sx={{ bgcolor: "#d1fae5", color: "#10b981" }}>
                <GroupIcon />
              </Avatar>
              <Typography variant="h6">My Members ({members.length})</Typography>
            </Box>
            <Divider sx={{ mb: 2 }} />

            {members.length > 0 ? (
              <Table size="small">
                <TableHead>
                  <TableRow sx={{ "& th": { fontWeight: 700, color: "text.secondary", fontSize: 12 } }}>
                    <TableCell>NAME</TableCell>
                    <TableCell>EMAIL</TableCell>
                    <TableCell>PHONE</TableCell>
                    <TableCell>PLAN</TableCell>
                    <TableCell>STATUS</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {members.map(m => (
                    <TableRow key={m.id} sx={{ "&:hover": { bgcolor: "#f8fafc" } }}>
                      <TableCell>
                        <Box display="flex" alignItems="center" gap={1}>
                          <Avatar sx={{ width: 28, height: 28, fontSize: 12, bgcolor: "#e0e7ff", color: "#4f46e5" }}>
                            {m.fullName?.[0]}
                          </Avatar>
                          {m.fullName}
                        </Box>
                      </TableCell>
                      <TableCell>{m.email ?? "—"}</TableCell>
                      <TableCell>{m.phone}</TableCell>
                      <TableCell>{m.subscription?.type ?? "—"}</TableCell>
                      <TableCell>
                        {m.subscription?.status ? (
                          <Chip
                            label={m.subscription.status}
                            size="small"
                            color={m.subscription.status === "ACTIVE" ? "success" : "error"}
                          />
                        ) : "—"}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <Box textAlign="center" py={4} sx={{ bgcolor: "#f8fafc", borderRadius: 2 }}>
                <GroupIcon sx={{ fontSize: 48, color: "#cbd5e1", mb: 1 }} />
                <Typography color="text.secondary">No members assigned yet.</Typography>
              </Box>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
}

export default function Dashboard() {
  const { user } = useContext(AuthContext);

  const renderDashboard = () => {
    if (user?.role === "ADMIN")   return <AdminDashboard />;
    if (user?.role === "TRAINER") return <TrainerDashboard user={user} />;
    if (user?.role === "MEMBER")  return <MemberDashboard user={user} />;
    return null;
  };

  return (
    <>
      <Navbar />
      <Box sx={{ bgcolor: "background.default", minHeight: "calc(100vh - 64px)" }}>
        {renderDashboard()}
      </Box>
    </>
  );
}