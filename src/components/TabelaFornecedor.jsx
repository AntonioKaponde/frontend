import React from "react";
import {
  Box,
  Tabs,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Chip,
  IconButton,
  TextField,
  Button,
  Stack,
  Paper,
  TableFooter,
  Typography,
  Card,
  CardContent,
} from "@mui/material";
import AddOutlinedIcon from "@mui/icons-material/AddOutlined";
import NovoFornecedor from "../components/NovoFornecedor";
import AddIcon from "@mui/icons-material/Add";
import TabelaFornecedor from "../components/TabelaFornecedor";
import FilterAltOutlinedIcon from "@mui/icons-material/FilterAltOutlined";
import FileDownloadOutlinedIcon from "@mui/icons-material/FileDownloadOutlined";
import MoreVertOutlinedIcon from "@mui/icons-material/MoreVertOutlined";
import CreateOutlinedIcon from "@mui/icons-material/CreateOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
const rows = [
  {
    cliente: "Construtora Nacional, Lda",
    nif: "5098765432",
    telefone: "9418648914",
    email: "contabilidade@construtora.co.ao",

    empresa: "C-000925*Empresa",
    estado: "Inativo",
  },
  {
    cliente: "Maria Fernanda Costa",
    nif: "5047837432",
    telefone: "9417202914",
    email: "micosta98@gmail.com",

    empresa: "C-000565*Particular",
    estado: "Activo",
  },
  {
    cliente: "Serviços Angolanos SA",
    nif: "5098791032",
    telefone: "941862914",
    email: "geral@serviço.ao.com",

    empresa: "C-000125*Empresa",
    estado: "Activo",
  },
  {
    cliente: "Serviços Angolanos SA",
    nif: "5098791032",
    telefone: "941862914",
    email: "geral@serviço.ao.com",

    empresa: "C-000125*Empresa",
    estado: "Activo",
  },
   {
    cliente: "Maria Fernanda Costa",
    nif: "5047837432",
    telefone: "9417202914",
    email: "micosta98@gmail.com",

    empresa: "C-000565*Particular",
    estado: "Activo",
  },
  {
    cliente: "Serviços Angolanos SA",
    nif: "5098791032",
    telefone: "941862914",
    email: "geral@serviço.ao.com",

    empresa: "C-000125*Empresa",
    estado: "Activo",
  },
  {
    cliente: "Serviços Angolanos SA",
    nif: "5098791032",
    telefone: "941862914",
    email: "geral@serviço.ao.com",

    empresa: "C-000125*Empresa",
    estado: "Activo",
  },
];

function getStatusColor(status) {
  switch (status) {
    case "Activo":
      return "success";
    case "Inativo":
      return "warning";
    default:
      return "default";
  }
}

export default function TabelaCliente() {
  return (
    <Paper sx={{ margin: "2px 103px 0 0" }}>
      {/* Tabela */}
      <Box>
        <Card sx={{ maxWidth: 2000}}>
          <CardContent
            sx={{
              display: "flex",
              gap: 5,
              height: "60px",
              alignItems: "center",
              background: "#fff",
              justifyContent: "space-between",
            }}
          >
            <Box sx={{ display: "flex", gap: 2 }}>
              <Button
                variant="text"
                sx={{ color: "black", background: "#e5f0f8" }}
              >
                Todos Estados
              </Button>
              <Button
                variant="text"
                sx={{ color: "black", background: "#e5f0f8" }}
              >
                <FilterAltOutlinedIcon />
                Mais Filtros
              </Button>
            </Box>
            <Button
              variant="text"
              sx={{ color: "black", background: "#e5f0f8" }}
            >
              <FileDownloadOutlinedIcon />
              Exportar
            </Button>
          </CardContent>
        </Card>
      </Box>
      <Table>
        <TableHead sx={{ bgcolor: "#f1f5f9" }}>
          <TableRow>
            {["Fornecedor", "NIF", "Email", "Telefone", "Estado", "Ações"].map(
              (head) => (
                <TableCell
                  key={head}
                  sx={{
                    fontWeight: "600",
                    color: "#64748b",
                    fontSize: "0.75rem",
                  }}
                >
                  {head}
                </TableCell>
              ),
            )}
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row, index) => (
            <TableRow key={index} hover>
              <TableCell sx={{ fontSize: '0.85rem', fontWeight: '500' }}>
                <strong>{row.cliente}</strong>
                <br />
                {row.empresa}
              </TableCell>

              <TableCell sx={{ fontSize: "0.85rem", color: "#64748b" }}>
                {row.nif}
              </TableCell>

              <TableCell sx={{ fontSize: "0.85rem", color: "#64748b" }}>
                {row.email}
              </TableCell>

              <TableCell sx={{ fontSize: "0.85rem", color: "#64748b" }}>
                {row.telefone}
              </TableCell>

              <TableCell>
                <Chip
                  label={row.estado}
                  color={getStatusColor(row.estado)}
                  size="small"
                  sx={{
                    color: "#fff",
                    fontWeight: "600",
                    fontSize: "0.7rem",
                  }}
                />
              </TableCell>

              <TableCell>
                <IconButton size="small">
                  <DescriptionOutlinedIcon sx={{ fontSize: 18 }} />
                </IconButton>
                <IconButton size="small">
                  <CreateOutlinedIcon sx={{ fontSize: 18 }} />
                </IconButton>

                <IconButton size="small">
                  <MoreVertOutlinedIcon sx={{ fontSize: 18 }} />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <Table sx={{ height: "10px" }}>
        <TableRow sx={{ display: "flex", justifyContent: "space-between" }}>
          <TableCell>
            <Typography variant="caption" color="textSecondary">
              A mostrar 1 a 7 de 100 clientes
            </Typography>
          </TableCell>
          <TableCell sx={{ display: "flex", gap: 2, height: "60px" }}>
            <Stack direction="row" spacing={1}>
              <Button size="small" sx={{ textTransform: "none" }}>
                Anterior
              </Button>
              <Button size="small" sx={{ textTransform: "none" }}>
                Próximo
              </Button>
            </Stack>
          </TableCell>
        </TableRow>
      </Table>
    </Paper>
  );
}
