import { useEffect, useState } from "react";
import {
  Container, Typography, Paper, Table,
  TableHead, TableRow, TableCell,
  TableBody, Box, Avatar, Chip
} from "@mui/material";

import Navbar from "../components/Navbar";
import API from "../api";

export default function Members() {

  const [members, setMembers] = useState([]);

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    try {
      const res = await API.get("/admin/members");
      setMembers(res.data);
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
            Members
          </Typography>

          <Chip
            label={members.length}
            color="success"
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

              {members.map(member => (

                <TableRow key={member.id}>

                  <TableCell>
                    <Box display="flex" alignItems="center" gap={1.5}>

                      <Avatar>
                        {member.firstName?.[0]}
                        {member.lastName?.[0]}
                      </Avatar>

                      <Typography fontWeight={600}>
                        {member.firstName} {member.lastName}
                      </Typography>

                    </Box>
                  </TableCell>

                  <TableCell>{member.email}</TableCell>

                  <TableCell>{member.phoneNumber}</TableCell>

                  <TableCell>{member.address}</TableCell>

                  <TableCell>
                    <Chip
                      label="Active"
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