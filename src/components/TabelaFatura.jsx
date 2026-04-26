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

const rows = [
  {
    estado: "Pago",
    documento: "FT 2024/1042",
    cliente: "Angola Telecom S.A.",
    nif: "5000345678",
    emissao: "28 Nov 2024",
    vencimento: "28 Dez 2024",
    total: "1.612.500,00",
  },
  {
    estado: "Pendente",
    documento: "FT 2024/1041",
    cliente: "Construtora Nacional",
    nif: "5412345679",
    emissao: "27 Nov 2024",
    vencimento: "27 Dez 2024",
    total: "969.000,00",
  },
  {
    estado: "Vencido",
    documento: "FT 2024/1025",
    cliente: "Supermercados Luanda",
    nif: "5098765432",
    emissao: "15 Out 2024",
    vencimento: "15 Nov 2024",
    total: "450.000,00",
  },
  {
    estado: "Pendente",
    documento: "FT 2024/1025",
    cliente: "Supermercados Luanda",
    nif: "5098765432",
    emissao: "15 Out 2024",
    vencimento: "15 Nov 2024",
    total: "450.000,00",
  },
  {
    estado: "Pago",
    documento: "FT 2024/1025",
    cliente: "Supermercados Luanda",
    nif: "5098765432",
    emissao: "15 Out 2024",
    vencimento: "15 Nov 2024",
    total: "450.000,00",
  },
];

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
              sx={{ color: "black",fontSize: "0.85rem", fontWeight: "500" }}
            >
              Todos
            </Button>
            <Button
              variant="text"
              sx={{ color: "black",fontSize: "0.85rem", fontWeight: "500" }}
            >
              Faturas(FT)
            </Button>
            <Button
              variant="text"
              sx={{ color: "black",fontSize: "0.85rem", fontWeight: "500" }}
            >
              Faturas-Recebido(FR)
            </Button>
            <Button
              variant="text"
              sx={{ color: "black",fontSize: "0.85rem", fontWeight: "500" }}
            >
              Proformas(PP)
            </Button>
            <Button
              variant="text"
              sx={{ color: "black",fontSize: "0.85rem", fontWeight: "500" }}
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
                height: "30px",fontSize: "0.85rem", fontWeight: "500"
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
          {rows.map((row, index) => (
            <TableRow key={index} hover>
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

              <TableCell sx={{ fontSize: "0.85rem", color: "#64748b" }}>
                {row.documento}
              </TableCell>

              <TableCell sx={{ fontSize: "0.85rem", fontWeight: "500" }}>
                <Box>
                  <strong>{row.cliente}</strong>
                  <br />
                  NIF: {row.nif}
                </Box>
              </TableCell>

              <TableCell sx={{ fontSize: "0.85rem", color: "#64748b" }}>
                {row.emissao}
              </TableCell>

              <TableCell sx={{ fontSize: "0.85rem", color: "#64748b" }}>
                {row.vencimento}
              </TableCell>

              <TableCell sx={{ fontSize: "0.85rem", color: "#64748b" }}>
                {row.total}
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
          ))}
        </TableBody>
      </Table>
      <Table sx={{ height: "10px" }}>
        <TableRow sx={{ display: "flex", justifyContent: "space-between" }}>
          <TableCell>
            <Typography variant="caption" color="textSecondary">
              A mostrar 1 a 5 de 100 facturas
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
