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
} from "@mui/material";
import Grid from "@mui/material/Grid";

import Card from "@mui/material/Card";
import FilterAltOutlinedIcon from "@mui/icons-material/FilterAltOutlined";
import SourceIcon from "@mui/icons-material/Source";
import CardContent from "@mui/material/CardContent";
import InputBase from "@mui/material/InputBase";
import SearchIcon from "@mui/icons-material/Search";
import VisibilityIcon from "@mui/icons-material/Visibility";
import DownloadIcon from "@mui/icons-material/Download";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import CircularProgress from "@mui/material/CircularProgress";
import { faturasApi } from "../api";
import { formatData, formatKzSemPrefixo, labelEstadoFatura } from "../utils/formatters";

function getStatusColor(status) {
  switch (status) {
    case "Pago":
      return "success";
    case "Pendente":
      return "warning";
    case "Vencido":
      return "error";
    default:
      return "default";
  }
}

export default function FaturasTable() {
  const [faturas, setFaturas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    faturasApi
      .listar()
      .then(setFaturas)
      .finally(() => setLoading(false));
  }, []);

  return (
    <Paper sx={{ margin: "5px 90px 0 0" }}>
      {/* Tabela */}
      <Box sx={{ marginTop: "20px" }}>
        <Card sx={{ maxWidth: 2000 }}>
          <CardContent
            sx={{
              display: "flex",
              gap: 5,
              height: "40px",
              alignItems: "center",
              justifyContent:"space-between"
            }}
          >
            <Button
              variant="text"
              sx={{ color: "black",fontSize: "0.85rem", fontWeight: "500",textTransform: 'none' }}
            >
              Todos
            </Button>
            <Button
              variant="text"
              sx={{ color: "black",fontSize: "0.85rem", fontWeight: "500",textTransform: 'none' }}
            >
              Faturas(FT)
            </Button>
            <Button
              variant="text"
              sx={{ color: "black",fontSize: "0.85rem", fontWeight: "500",textTransform: 'none' }}
            >
              Faturas-Recebido(FR)
            </Button>
            <Button
              variant="text"
              sx={{ color: "black",fontSize: "0.85rem", fontWeight: "500",textTransform: 'none' }}
            >
              Proformas(PP)
            </Button>
            <Button
              variant="text"
              sx={{ color: "black",fontSize: "0.85rem", fontWeight: "500",textTransform: 'none' }}
            >
              Notas de Crédito(NC)
            </Button>
          </CardContent>
        </Card>
      </Box>
      <Box sx={{ marginTop: "2px" }}>
        <Card sx={{ maxWidth: 2000 }}>
          <CardContent
            sx={{
              display: "flex",
              gap: 5,
              height: "50px",
              alignItems: "center",
            }}
          >
            <Paper
              component="form"
              sx={{
                display: "flex",
                alignItems: "center",
                width: 350,
                background: "#F4F7F9",
                height: "30px",
              }}
            >
              <IconButton sx={{ p: "10px" }} aria-label="menu">
                <SearchIcon />
              </IconButton>
              <InputBase
                sx={{ ml: 1, flex: 1 }}
                placeholder="Pesquisar por Nº, Cliente, NIF..."
              />
              <IconButton
                type="button"
                sx={{ p: "10px" }}
                aria-label="search"
              ></IconButton>
              <IconButton
                color="primary"
                sx={{ p: "10px" }}
                aria-label="directions"
              ></IconButton>
            </Paper>
            <Button
              variant="outlined"
              sx={{
                background: "#F4F7F9",
                color: "black",
                border: " 1px solid #262a2c1e",
                height: "30px",fontSize: "0.85rem", fontWeight: "500",textTransform: 'none'
              }}
            >
              {" "}
              <FilterAltOutlinedIcon /> Filtros
            </Button>
          </CardContent>
        </Card>
      </Box>
      <Table>
        <TableHead sx={{ bgcolor: "#f1f5f9" }}>
          <TableRow>
            {[
              "Estado",
              "Documentos",
              "Clientes",
              "Emissão",
              "Vencimento",
              "Total (Kz)",
              "Ações",
            ].map((head) => (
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
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {loading ? (
            <TableRow>
              <TableCell colSpan={7} align="center" sx={{ py: 4 }}>
                <CircularProgress size={28} sx={{ color: '#0B6E4F' }} />
              </TableCell>
            </TableRow>
          ) : faturas.map((row) => {
            const estado = labelEstadoFatura(row.estado);
            return (
            <TableRow key={row.id} hover>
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

              <TableCell sx={{ fontSize: "0.85rem", color: "#64748b" }}>
                {row.numero}
              </TableCell>

              <TableCell sx={{ fontSize: "0.85rem", fontWeight: "500" }}>
                <Box>
                  <strong>{row.cliente}</strong>
                  <br />
                  NIF: {row.nif}
                </Box>
              </TableCell>

              <TableCell sx={{ fontSize: "0.85rem", color: "#64748b" }}>
                {formatData(row.dataEmissao)}
              </TableCell>

              <TableCell sx={{ fontSize: "0.85rem", color: "#64748b" }}>
                {formatData(row.dataVencimento)}
              </TableCell>

              <TableCell sx={{ fontSize: "0.85rem", color: "#64748b" }}>
                {formatKzSemPrefixo(row.total)}
              </TableCell>

              <TableCell sx={{ fontSize: "0.85rem", color: "#64748b" }}>
                <IconButton size="small">
                  <VisibilityIcon sx={{ fontSize: 18 }} />
                </IconButton>

                <IconButton size="small">
                  <DownloadIcon sx={{ fontSize: 18 }} />
                </IconButton>

                <IconButton size="small">
                  <MoreVertIcon sx={{ fontSize: 18 }} />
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
              A mostrar {faturas.length} fatura(s)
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
