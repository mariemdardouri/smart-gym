import { useEffect, useState } from "react";
import {
  Container, Typography, Paper, Table,
  TableHead, TableRow, TableCell,
  TableBody, Box, Avatar, Chip
} from "@mui/material";

import Navbar from "../components/Navbar";
import API from "../api";

export default function Trainers() {

  const [trainers, setTrainers] = useState([]);

  useEffect(() => {
    fetchTrainers();
  }, []);

  const fetchTrainers = async () => {
    try {
      const res = await API.get("/admin/trainers");
      setTrainers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      <Navbar />

      <Container sx={{ py: 4 }}>

        <Box display="flex" alignItems="center" gap={2} mb={3}>
          <Typography variant="h4">
            Trainers
          </Typography>

          <Chip
            label={trainers.length}
            color="warning"
            sx={{ fontWeight: 700 }}
          />
        </Box>

        <Paper sx={{ borderRadius: 3, overflow: "hidden" }}>

          <Table>

            <TableHead sx={{ bgcolor: "#f8fafc" }}>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Phone</TableCell>
                <TableCell>Address</TableCell>
                <TableCell>Status</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>

              {trainers.map(trainer => (

                <TableRow key={trainer.id}>

                  <TableCell>
                    <Box display="flex" alignItems="center" gap={1.5}>

                      <Avatar sx={{ bgcolor: "#ede9fe", color: "#7c3aed" }}>
                        {trainer.firstName?.[0]}
                        {trainer.lastName?.[0]}
                      </Avatar>

                      <Typography fontWeight={600}>
                        {trainer.firstName} {trainer.lastName}
                      </Typography>

                    </Box>
                  </TableCell>

                  <TableCell>{trainer.email}</TableCell>

                  <TableCell>{trainer.phoneNumber}</TableCell>

                  <TableCell>{trainer.address}</TableCell>

                  <TableCell>
                    <Chip
                      label="Approved"
                      color="success"
                      size="small"
                    />
                  </TableCell>

                </TableRow>

              ))}

            </TableBody>

          </Table>

        </Paper>

      </Container>
    </>
  );
}