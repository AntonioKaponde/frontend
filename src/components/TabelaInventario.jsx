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
  InputBase,
  Avatar,
} from "@mui/material";

import MoreVertOutlinedIcon from "@mui/icons-material/MoreVertOutlined";
import CreateOutlinedIcon from "@mui/icons-material/CreateOutlined";
import CompareArrowsOutlinedIcon from "@mui/icons-material/CompareArrowsOutlined";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import AddIcon from "@mui/icons-material/Add";
import SearchIcon from "@mui/icons-material/Search";
import FilterAltOutlinedIcon from "@mui/icons-material/FilterAltOutlined";

const rows = [
  {
    artigo: "Computador Portátil Pro 14",
    categoria: "Equipamentos",
    preco: "650.000,00",
    imposto: "IVA 14%",
    stock: "45 un.",
    estado: "Em Stock",
  },
  {
    artigo: "Impressora Laser Multifunções",
    categoria: "Equipamento",
    preco: "125.000,00",
    imposto: "IVA 14%",
    stock: "0 un.",
    estado: "Sem Stock",
  },
  {
    artigo: "Auriculares Wireless c/",
    categoria: "Acessório",
    preco: "45.500,00",
    imposto: "IVA 14%",
    stock: "5 un.",
    estado: "Stock Baixo",
  },
  {
    artigo: "Auriculares Wireless c/",
    categoria: "Acessório",
    preco: "45.500,00",
    imposto: "IVA 14%",
    stock: "5 un.",
    estado: "Stock Baixo",
  },
];

function getStatusColor(status) {
  switch (status) {
    case "Em Stock":
      return "success";
    case "Stock Baixo":
      return "warning";
    case "Sem Stock":
      return "error";
    default:
      return "default";
  }
}

export default function TabelaInventario() {
  return (
    <Paper sx={{ margin: "2px 90px 0 0" }}>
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
              sx={{
                color: "black",
                borderRadius: "10px",
                
              }}
            >
              Todos os Artigos
            </Button>
            <Button
              variant="text"
              sx={{
                color: "black",
                borderRadius: "10px",
                
              }}
            >
              Produtos Físicos
            </Button>
            <Button
              variant="text"
              sx={{
                color: "black",
                borderRadius: "10px",
               
              }}
            >
              Serviços
            </Button>
            <Button
              variant="text"
              sx={{
                color: "black",
                borderRadius: "10px",
                
              }}
            >
              Categorias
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
                placeholder="Pesquisar por Código,Nome..."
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
                height: "30px",
              }}
            >
              {" "}
              <FilterAltOutlinedIcon /> Filtrar por Categoria
            </Button>
          </CardContent>
        </Card>
      </Box>
      <Table>
        <TableHead sx={{ bgcolor: "#f1f5f9" }}>
          <TableRow>
            {[
              "Artigo",
              "Categoria",
              "Preço(Kz)",
              "Imposto",
              "Stock",
              "Estado",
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
              <TableCell sx={{ fontSize: "0.85rem", fontWeight: "500" }}>
                <Avatar variant="square" sx={{fontSize:".90rem"}}>N</Avatar> {row.artigo}
              </TableCell>

              <TableCell sx={{ fontSize: "0.85rem", color: "#64748b" }}>
                {row.categoria}
              </TableCell>

              <TableCell sx={{ fontSize: "0.85rem", color: "#64748b" }}>
                <Box>
                  <strong>{row.cliente}</strong>
                  <br />
                  {row.preco}
                </Box>
              </TableCell>

              <TableCell sx={{ fontSize: "0.85rem", color: "#64748b" }}>
                {row.imposto}
              </TableCell>

              <TableCell sx={{ fontSize: "0.85rem", color: "#64748b" }}>
                {row.stock}
              </TableCell>

              <TableCell sx={{ fontSize: "0.85rem", color: "#64748b" }}>
                <Chip
                  label={row.estado}
                  color={getStatusColor(row.estado)}
                  size="small"
                />
              </TableCell>

              <TableCell sx={{ fontSize: "0.85rem", color: "#64748b" }}>
                <IconButton size="small">
                  <CreateOutlinedIcon sx={{ fontSize: 18 }} />
                </IconButton>

                <IconButton size="small">
                  <CompareArrowsOutlinedIcon sx={{ fontSize: 18 }}/>
                </IconButton>

                <IconButton size="small">
                  <MoreVertOutlinedIcon sx={{ fontSize: 18 }}/>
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
                    A mostrar 1 a 3 de 100 Artigos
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
