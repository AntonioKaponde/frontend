import React from "react";
import SideBar from "../components/SideBar";
import NavBar from "../components/NavBar";
import CardCliente from "../components/CardCliente";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import AddIcon from "@mui/icons-material/Add";
import Card from "@mui/material/Card";
import FilterAltOutlinedIcon from "@mui/icons-material/FilterAltOutlined";
import SourceIcon from "@mui/icons-material/Source";
import CardContent from "@mui/material/CardContent";
import Paper from "@mui/material/Paper";
import IconButton from "@mui/material/IconButton";
import InputBase from "@mui/material/InputBase";
import SearchIcon from "@mui/icons-material/Search";
import TabelaCliente from "../components/TabelaClientes";
import { Link, Radio } from "@mui/material";
import TabelaClientes from "../components/TabelaClientes";

export default function Clientes() {
  return (
    <div>
      <NavBar />
      <Box sx={{ display: "flex"}}>
        <SideBar />
        <Box component={"main"} sx={{ flexGrow: "1", margin: "70px 0" }}>
          <Box component={"div"} sx={{ display: "flex",m:"20px 0" }}>
            <Box sx={{ m: "20px 0 20px 0" }}>
              <Typography variant="h6" sx={{ fontWeight: 800, color: '#111' }}>
                Gestão de Clientes
              </Typography>
              <Typography variant="caption" color="textSecondary">
                <Typography>
                  Faça a gestão dos seus clientes empresariais e particulares
                </Typography>
              </Typography>
            </Box>
            <Box
              sx={{p: "2px 10px", display: "flex", gap: 4,ml:45}}
            >
              <Button
                variant="contained"
                startIcon={<PictureAsPdfIcon />}
                sx={{
                  background: "#F7FAFC",
                  color: "black",
                  width: "215px",
                  height: "40px",
                  marginLeft: "120px",
              
                  fontWeight: 600,
                   borderRadius: 2,
                   textTransform: 'none'
                }}
              >
                Exportar PDF
              </Button>
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                sx={{
                  color: "#fff",
                  background: "#0B6E4F",
                  width: "215px",
                  height: "40px",
                  boxShadow: 'none',
                  fontWeight: 600,
                   borderRadius: 2,
                   textTransform: 'none'
                }}
              >
                <Link underline="none" color="inherit" href="/novoCliente">
                  Novo Cliente
                </Link>
              </Button>
            </Box>
          </Box>
          {/**Cartões que mostram dados clientes */}
          <Box>
            <CardCliente />
          </Box>
          <Box>
            {/**Tabela Clientes */}
            <TabelaClientes />
          </Box>
        </Box>
      </Box>
    </div>
  );
}
