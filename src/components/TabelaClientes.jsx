import React, { useEffect, useState } from "react";
import {
  Box,
  Card,
  Typography,
  Select,
  MenuItem,
  FormControl,
  Button,
  Grid,
  Alert,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  IconButton,
  Paper,
  Tooltip,
  Stack,
  Pagination,
  CardContent,
} from "@mui/material";
import {
  FileDownloadOutlined as FileDownloadIcon,
  CheckCircleOutline as CheckCircleIcon,
  ErrorOutline as ErrorIcon,
  DescriptionOutlined as FileIcon,
  OpenInNew as OpenInNewIcon,
  FilterList as FilterIcon,
  GetApp as DownloadIcon,
  MoreVert as MoreVertIcon,
  Check as CheckIcon,
} from "@mui/icons-material";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import AddIcon from "@mui/icons-material/Add";

import FilterAltOutlinedIcon from "@mui/icons-material/FilterAltOutlined";
import SourceIcon from "@mui/icons-material/Source";
import InputBase from "@mui/material/InputBase";
import SearchIcon from "@mui/icons-material/Search";
import TabelaCliente from "./TabelaClientes";
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import CircularProgress from "@mui/material/CircularProgress";
import { clientesApi } from "../api";
import { formatKzSemPrefixo, labelEstadoCliente } from "../utils/formatters";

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

export default function TabelaClientes() {
  const [clientes, setClientes] = useState([]);
  const [pesquisa, setPesquisa] = useState("");
  const [loading, setLoading] = useState(true);

  const carregar = (termo = "") => {
    setLoading(true);
    clientesApi
      .listar(termo)
      .then(setClientes)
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
    <Box
      sx={{
        fontFamily: "Inter, sans-serif",
        margin: "15px 0 50px 0",
      }}
    >
      <Grid container spacing={3}>
        {/* TABELA DE HISTÓRICO */}
        <Grid >
          <Card sx={{ overflow: "hidden", width: "1420px" }}>
            <Box>
              <Card>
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
                      sx={{ ml: 1, flex: 1}}
                      placeholder="Pesquisar por Nome,NIF,Email..."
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
                      height: "30px",textTransform: 'none'
                    }}
                  >
                    {" "}
                    <FilterAltOutlinedIcon /> Filtros
                  </Button>
                </CardContent>
              </Card>
            </Box>
            <Box>
              <Card>
                <CardContent
                  sx={{
                    display: "flex",
                    gap: 5,
                    height: "40px",
                    alignItems: "center",
                    justifyContent:"space-between"
                  }}
                >
                  <Button variant="text" sx={{ color: "black" ,textTransform: 'none'}}>
                    Todos Clientes
                  </Button>
                  <Button variant="text" sx={{ color: "black" ,textTransform: 'none'}}>
                    Empresas (B2B)
                  </Button>
                  <Button variant="text" sx={{ color: "black" ,textTransform: 'none'}}>
                    Particulares(B2C)
                  </Button>
                  <Button variant="text" sx={{ color: "black" ,textTransform: 'none'}}>
                    Com Dívida
                  </Button>
                </CardContent>
              </Card>
            </Box>

            <TableContainer component={Paper} elevation={0}>
              <Table sx={{}}>
                <TableHead sx={{ bgcolor: "#f1f5f9" }}>
                  <TableRow>
                    {[
                      "Cliente",
                      "NIF",
                      "Telefone",
                      "Email",
                      "Saldo/Dívida",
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
                  ) : clientes.map((row) => {
                    const estado = labelEstadoCliente(row.ativo);
                    return (
                    <TableRow key={row.id} hover>
                      <TableCell
                        sx={{ fontSize: "0.85rem", fontWeight: "500" }}
                      >
                        <strong>{row.nome}</strong>
                        <br />
                        {row.empresa || '-'}
                      </TableCell>
                      <TableCell sx={{ fontSize: "0.85rem", color: "#64748b" }}>
                        {row.nif}
                      </TableCell>
                      <TableCell sx={{ fontSize: "0.85rem", color: "#64748b" }}>
                        {row.telefone}
                      </TableCell>
                      <TableCell sx={{ fontSize: "0.85rem", color: "#64748b" }}>
                        {row.email}
                      </TableCell>
                      <TableCell sx={{ fontSize: "0.85rem", color: "#64748b" }}>
                        {formatKzSemPrefixo(row.saldo)} kz
                      </TableCell>
                      <TableCell
                        sx={{
                          fontSize: "0.85rem",
                          fontWeight: "500",
                          color: "#64748b",
                        }}
                      >
                        <Chip
                          label={estado}
                          color={getStatusColor(estado)}
                          size="small"
                        />
                      </TableCell>
                      <TableCell>
                        <Stack direction="row" spacing={1}>
                          <IconButton size="small">
                            <EditOutlinedIcon sx={{ fontSize: 18 }} />
                          </IconButton>
                          {row.id === -1 ? (
                            <IconButton
                              size="small"
                              sx={{
                                border: "1px solid #e2e8f0",
                                borderRadius: 1,
                              }}
                            >
                              <CheckIcon sx={{ fontSize: 18 }} />
                            </IconButton>
                          ) : (
                            <IconButton size="small">
                              <MoreVertIcon sx={{ fontSize: 18 }} />
                            </IconButton>
                          )}
                        </Stack>
                      </TableCell>
                    </TableRow>
                  );})}
                </TableBody>
              </Table>
            </TableContainer>

            <Box
              sx={{
                p: 2,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderTop: "1px solid #f1f5f9",
              }}
            >
              <Typography variant="caption" color="textSecondary">
                A mostrar {clientes.length} cliente(s)
              </Typography>
              <Stack direction="row" spacing={1}>
                <Button size="small" sx={{ textTransform: "none" }}>
                  Anterior
                </Button>
                <Button size="small" sx={{ textTransform: "none" }}>
                  Próximo
                </Button>
              </Stack>
            </Box>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
