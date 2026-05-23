import { useEffect, useState } from "react";
import {
  Container, Typography, Paper, Table, TableHead,
  TableRow, TableCell, TableBody, Box, Button,
  Avatar, Chip, Dialog, DialogTitle,
  DialogContent, DialogActions, IconButton
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import VisibilityIcon from "@mui/icons-material/Visibility";
import CloseIcon from "@mui/icons-material/Close";
import HourglassEmptyIcon from "@mui/icons-material/HourglassEmpty";
import API from "../api";
import Navbar from "../components/Navbar";

export default function PendingTrainers() {
  const [trainers,    setTrainers]    = useState([]);
  const [certDialog,  setCertDialog]  = useState(null);
  const [certificateUrl, setCertificateUrl] = useState("");
  const [certificateType, setCertificateType] = useState("");

  const fetch = async () => {
    const res = await API.get("/admin/pending-trainers");
    setTrainers(res.data);
  };

  useEffect(() => { fetch(); }, []);
  useEffect(() => {
    let fileUrl = null;

    const loadCertificate = async () => {
        if (!certDialog) return;

        try {
        const token = localStorage.getItem("token");

        const res = await API.get(
            `/admin/certificate/${certDialog.id}`,
            {
            responseType: "blob",
            headers: {
                Authorization: `Bearer ${token}`,
            },
            }
        );

        const file = res.data;

        setCertificateType(file.type);

        fileUrl = URL.createObjectURL(file);

        setCertificateUrl(fileUrl);

        } catch (err) {
        console.error("Failed to load certificate", err);
        }
    };

    loadCertificate();

    return () => {
        if (fileUrl) {
        URL.revokeObjectURL(fileUrl);
        }
    };
    }, [certDialog]);


  const approve = async (id) => {
    await API.put(`/admin/approve-trainer/${id}`);
    fetch();
  };

  const reject = async (id) => {
    if (!window.confirm("Reject and remove this trainer application?")) return;
    await API.delete(`/admin/reject-trainer/${id}`);
    fetch();
  };

  return (
    <>
      <Navbar />
      <Box sx={{ bgcolor: "background.default", minHeight: "calc(100vh - 64px)" }}>
        <Container sx={{ py: 4 }}>

          <Box display="flex" alignItems="center" gap={2} mb={1}>
            <Typography variant="h4">Pending Trainer Requests</Typography>
            <Chip
              label={trainers.length}
              color={trainers.length > 0 ? "warning" : "default"}
              size="small"
              sx={{ fontWeight: 700 }}
            />
          </Box>
          <Typography color="text.secondary" mb={3}>
            Review certificates and approve or reject trainer applications
          </Typography>

          <Paper sx={{ borderRadius: 3, overflow: "hidden" }}>
            <Table>
              <TableHead sx={{ bgcolor: "#f8fafc" }}>
                <TableRow>
                  {["Trainer", "Email", "Phone", "Certificate", "Actions"].map(h => (
                    <TableCell key={h}
                      sx={{ fontWeight: 700, fontSize: 12, color: "text.secondary" }}>
                      {h}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {trainers.map(t => (
                  <TableRow key={t.id} sx={{ "&:hover": { bgcolor: "#f8fafc" } }}>
                    <TableCell>
                      <Box display="flex" alignItems="center" gap={1.5}>
                        <Avatar sx={{ width: 34, height: 34, bgcolor: "#ede9fe", color: "#7c3aed", fontSize: 13 }}>
                          {t.firstName?.[0]}{t.lastName?.[0]}
                        </Avatar>
                        <Box>
                          <Typography fontWeight={600}>
                            {t.firstName} {t.lastName}
                          </Typography>
                          <Chip label="Pending" size="small" color="warning"
                            sx={{ height: 18, fontSize: 10 }} />
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell>{t.email}</TableCell>
                    <TableCell>{t.phoneNumber}</TableCell>
                    <TableCell>
                      {t.certificatePath ? (
                        <Button
                          size="small"
                          startIcon={<VisibilityIcon />}
                          variant="outlined"
                          sx={{ borderColor: "#7c3aed", color: "#7c3aed" }}
                          onClick={() => setCertDialog({ id: t.id, name: `${t.firstName} ${t.lastName}` })}
                        >
                          View Certificate
                        </Button>
                      ) : (
                        <Typography variant="caption" color="text.secondary">No file</Typography>
                      )}
                    </TableCell>
                    <TableCell>
                      <Box display="flex" gap={1}>
                        <Button
                          size="small"
                          variant="contained"
                          color="success"
                          startIcon={<CheckCircleIcon />}
                          onClick={() => approve(t.id)}
                          sx={{ fontWeight: 700 }}
                        >
                          Approve
                        </Button>
                        <Button
                          size="small"
                          variant="outlined"
                          color="error"
                          startIcon={<CancelIcon />}
                          onClick={() => reject(t.id)}
                        >
                          Reject
                        </Button>
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}

                {trainers.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={5} align="center" sx={{ py: 8 }}>
                      <HourglassEmptyIcon sx={{ fontSize: 48, color: "#cbd5e1", mb: 1 }} />
                      <Typography color="text.secondary">
                        No pending trainer applications
                      </Typography>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </Paper>
        </Container>
      </Box>

      {/* Certificate viewer dialog */}
      <Dialog
        open={!!certDialog}
        onClose={() => setCertDialog(null)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>
          <Box display="flex" justifyContent="space-between" alignItems="center">
            <Typography fontWeight={700}>
              Certificate — {certDialog?.name}
            </Typography>
            <IconButton onClick={() => setCertDialog(null)}>
              <CloseIcon />
            </IconButton>
          </Box>
        </DialogTitle>
        <DialogContent sx={{ p: 0 }}>
        {certificateUrl && (
            certificateType === "application/pdf" ? (
            <Box
                component="iframe"
                src={certificateUrl}
                sx={{
                width: "100%",
                height: "70vh",
                border: "none",
                }}
                title="Certificate"
            />
            ) : (
            <Box
                component="img"
                src={certificateUrl}
                alt="Certificate"
                sx={{
                width: "100%",
                maxHeight: "70vh",
                objectFit: "contain",
                bgcolor: "#f8fafc",
                }}
            />
            )
        )}
        </DialogContent>
        <DialogActions sx={{ p: 2, gap: 1 }}>
          <Button onClick={() => setCertDialog(null)}>Close</Button>
          <Button
            variant="contained" color="success"
            startIcon={<CheckCircleIcon />}
            onClick={() => { approve(certDialog.id); setCertDialog(null); }}
          >
            Approve
          </Button>
          <Button
            variant="outlined" color="error"
            startIcon={<CancelIcon />}
            onClick={() => { reject(certDialog.id); setCertDialog(null); }}
          >
            Reject
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}