import { useState, useEffect } from "react";
import {
  Container, Typography, Paper, Button, TextField,
  Grid, Table, TableHead, TableRow, TableCell,
  TableBody, Box, Chip, MenuItem
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import API from "../api";
import Navbar from "../components/Navbar";

export default function Subscriptions() {
  const [subs,  setSubs]  = useState([]);
  const [open,  setOpen]  = useState(false);
  const [form, setForm] = useState({ type: "MONTHLY", startDate: "", price: "" });

  const fetch = async () => {
    const res = await API.get("/subscriptions");
    setSubs(res.data);
  };

  useEffect(() => { fetch(); }, []);

  const handleAdd = async () => {
    await API.post("/subscriptions", {
      type:      form.type,
      startDate: form.startDate,
      price:     parseFloat(form.price),
    });
    setForm({ type: "MONTHLY", startDate: "", price: "" });
    setOpen(false);
    fetch();
  };

  const statusColor = s =>
    s === "ACTIVE" ? "success" : s === "EXPIRED" ? "error" : "default";

  return (
    <>
      <Navbar />
      <Box sx={{ bgcolor: "background.default", minHeight: "calc(100vh - 64px)" }}>
        <Container sx={{ py: 4 }}>

          <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
            <Box>
              <Typography variant="h4">Subscriptions</Typography>
              <Typography color="text.secondary">{subs.length} total plans</Typography>
            </Box>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => setOpen(o => !o)}
              sx={{ background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)" }}
            >
              Add Plan
            </Button>
          </Box>

          {open && (
            <Paper sx={{ p: 3, mb: 3, borderRadius: 3, border: "1px solid #e0e7ff" }}>
              <Typography variant="h6" mb={2}>New Subscription Plan</Typography>
              <Grid container spacing={2}>
                <Grid size={{ xs: 12, sm: 3 }}>
                  <TextField select fullWidth label="Type" value={form.type}
                    onChange={e => setForm({ ...form, type: e.target.value })}>
                    <MenuItem value="MONTHLY">Monthly</MenuItem>
                    <MenuItem value="THREE_MONTHS">3 Months</MenuItem>
                    <MenuItem value="YEARLY">Yearly</MenuItem>
                  </TextField>
                </Grid>
                <Grid size={{ xs: 12, sm: 3 }}>
                  <TextField fullWidth type="date" label="Start Date"
                    value={form.startDate}
                    onChange={e => setForm({ ...form, startDate: e.target.value })}
                    InputLabelProps={{ shrink: true }} />
                </Grid>
                <Grid size={{ xs: 12, sm: 3 }}>
                  <TextField fullWidth label="Price ($)" type="number" value={form.price}
                    onChange={e => setForm({ ...form, price: e.target.value })} />
                </Grid>
                <Grid size={{ xs: 12, sm: 3 }} display="flex" alignItems="center" gap={1}>
                  <Button variant="contained" onClick={handleAdd} fullWidth
                    sx={{ background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)" }}>
                    Save
                  </Button>
                  <Button onClick={() => setOpen(false)} fullWidth>Cancel</Button>
                </Grid>
              </Grid>
            </Paper>
          )}

          <Paper sx={{ borderRadius: 3, overflow: "hidden" }}>
            <Table>
              <TableHead sx={{ bgcolor: "#f8fafc" }}>
                <TableRow>
                  {["Type", "Start Date", "End Date", "Price", "Status"].map(h => (
                    <TableCell key={h} sx={{ fontWeight: 700, fontSize: 12, color: "text.secondary" }}>
                      {h}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {subs.map(s => (
                  <TableRow key={s.id} sx={{ "&:hover": { bgcolor: "#f8fafc" } }}>
                    <TableCell>
                      <Typography fontWeight={600}>{s.type}</Typography>
                    </TableCell>
                    <TableCell>{s.startDate}</TableCell>
                    <TableCell>{s.endDate}</TableCell>
                    <TableCell fontWeight={600}>${s.price}</TableCell>
                    <TableCell>
                      <Chip
                        label={s.status}
                        size="small"
                        color={statusColor(s.status)}
                        sx={{ fontWeight: 700 }}
                      />
                    </TableCell>
                  </TableRow>
                ))}
                {subs.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={5} align="center" sx={{ py: 6, color: "text.secondary" }}>
                      No subscriptions yet.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </Paper>
        </Container>
      </Box>
    </>
  );
}