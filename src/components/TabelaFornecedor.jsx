import React, { useEffect, useState } from "react";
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
import CircularProgress from "@mui/material/CircularProgress";
import { fornecedoresApi } from "../api";
import { labelEstadoCliente } from "../utils/formatters";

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
  const [fornecedores, setFornecedores] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fornecedoresApi
      .listar()
      .then(setFornecedores)
      .finally(() => setLoading(false));
  }, []);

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
                sx={{ color: "black", background: "#e5f0f8" ,borderRadius: 2, textTransform: 'none', fontWeight: 600, px: 2.5, boxShadow: 'none'}}
              >
                Todos Estados
              </Button>
              <Button
                variant="text"
                sx={{ color: "black", background: "#e5f0f8",borderRadius: 2, textTransform: 'none', fontWeight: 600, px: 2.5, boxShadow: 'none' }}
              >
                <FilterAltOutlinedIcon />
                Mais Filtros
              </Button>
            </Box>
            <Button
              variant="text"
              sx={{ color: "black", background: "#e5f0f8",borderRadius: 2, textTransform: 'none', fontWeight: 600, px: 2.5, boxShadow: 'none' }}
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
          {loading ? (
            <TableRow>
              <TableCell colSpan={6} align="center" sx={{ py: 4 }}>
                <CircularProgress size={28} sx={{ color: '#0B6E4F' }} />
              </TableCell>
            </TableRow>
          ) : fornecedores.map((row) => {
            const estado = labelEstadoCliente(row.ativo);
            return (
            <TableRow key={row.id} hover>
              <TableCell sx={{ fontSize: '0.85rem', fontWeight: '500' }}>
                <strong>{row.nome}</strong>
                <br />
                {row.endereco || '-'}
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
                  label={estado}
                  color={getStatusColor(estado)}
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
          );})}
        </TableBody>
      </Table>
      <Table sx={{ height: "10px" }}>
        <TableRow sx={{ display: "flex", justifyContent: "space-between" }}>
          <TableCell>
            <Typography variant="caption" color="textSecondary">
              A mostrar {fornecedores.length} fornecedor(es)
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
