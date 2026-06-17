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
import CircularProgress from "@mui/material/CircularProgress";
import { artigosApi } from "../api";
import { formatKzSemPrefixo, labelEstadoArtigo } from "../utils/formatters";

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
  const [artigos, setArtigos] = useState([]);
  const [pesquisa, setPesquisa] = useState("");
  const [loading, setLoading] = useState(true);

  const carregar = (termo = "") => {
    setLoading(true);
    artigosApi
      .listar(termo)
      .then(setArtigos)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    carregar();
  }, []);

  const handlePesquisa = (e) => {
    e.preventDefault();
    carregar(pesquisa);
  };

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
                borderRadius: "10px",textTransform:"none"
                
              }}
            >
              Todos os Artigos
            </Button>
            <Button
              variant="text"
              sx={{
                color: "black",
                borderRadius: "10px",
                textTransform:"none"
                
              }}
            >
              Produtos Físicos
            </Button>
            <Button
              variant="text"
              sx={{
                color: "black",
                borderRadius: "10px",
               textTransform:"none"
              }}
            >
              Serviços
            </Button>
            <Button
              variant="text"
              sx={{
                color: "black",
                borderRadius: "10px",textTransform:"none"
                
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
              onSubmit={handlePesquisa}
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
                value={pesquisa}
                onChange={(e) => setPesquisa(e.target.value)}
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
                height: "30px",textTransform:"none"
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
          {loading ? (
            <TableRow>
              <TableCell colSpan={7} align="center" sx={{ py: 4 }}>
                <CircularProgress size={28} sx={{ color: '#0B6E4F' }} />
              </TableCell>
            </TableRow>
          ) : artigos.map((row) => {
            const estado = labelEstadoArtigo(row.estado);
            return (
            <TableRow key={row.id} hover>
              <TableCell sx={{ fontSize: "0.85rem", fontWeight: "500" }}>
                <Avatar variant="square" sx={{fontSize:".90rem"}}>{row.nome.charAt(0)}</Avatar> {row.nome}
              </TableCell>

              <TableCell sx={{ fontSize: "0.85rem", color: "#64748b" }}>
                {row.categoria}
              </TableCell>

              <TableCell sx={{ fontSize: "0.85rem", color: "#64748b" }}>
                {formatKzSemPrefixo(row.preco)}
              </TableCell>

              <TableCell sx={{ fontSize: "0.85rem", color: "#64748b" }}>
                IVA {row.taxaIva}%
              </TableCell>

              <TableCell sx={{ fontSize: "0.85rem", color: "#64748b" }}>
                {row.stock} un.
              </TableCell>

              <TableCell sx={{ fontSize: "0.85rem", color: "#64748b" }}>
                <Chip
                  label={estado}
                  color={getStatusColor(estado)}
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
          );})}
        </TableBody>
      </Table>
      <Table sx={{ height: "10px" }}>
              <TableRow sx={{ display: "flex", justifyContent: "space-between" }}>
                <TableCell>
                  <Typography variant="caption" color="textSecondary">
                    A mostrar {artigos.length} artigo(s)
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
