import React from "react";
import SideBar from "../components/SideBar";
import NavBar from "../components/NavBar";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import AddIcon from "@mui/icons-material/Add";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Card from "@mui/material/Card";
import FilterAltOutlinedIcon from '@mui/icons-material/FilterAltOutlined';
import SourceIcon from "@mui/icons-material/Source";
import CardContent from "@mui/material/CardContent";
import Paper from "@mui/material/Paper";
import IconButton from "@mui/material/IconButton";
import InputBase from "@mui/material/InputBase";
import SearchIcon from "@mui/icons-material/Search";
import TabelaFatura from "../components/TabelaFatura"
import CardFatura from "../components/CardFatura"
import { Link } from "react-router-dom";


export default function Faturacao() {
  return (
    <div>
      <NavBar />
      <Box sx={{ display: "flex"}}>
        <SideBar />
        <Box component={"main"} sx={{ flexGrow: "1" , margin:"70px 0"}}>
          <Box component={"div"} sx={{ display: "flex", m: "30px 0"  }}>
            <Box sx={{}}>
              <Typography variant="h6" sx={{ fontWeight: 800, color: '#111' }}>Documentos Comerciais</Typography>
              <Typography variant="subTitle1">
                <Typography variant="caption" color="textSecondary">
                  Faça a gestão de todas as faturas, recebibos e orçamentos do
                  seu negócio.
                </Typography>
              </Typography>
            </Box>
            <Box
              sx={{p: "2px 10px", display: "flex", gap: 4,ml:45}}
            >
              <Button
                variant="contained"
                startIcon={<PictureAsPdfIcon />}
                sx={{ background: "#F7FAFC", color: "black",width:"215px",height:"40px",borderRadius: 2, textTransform: 'none', fontWeight: 600, px: 2.5, }}
              >
                Exportar PDF
              </Button>
              <Button
                component={Link}
                to="/venda"
                variant="contained"
                startIcon={<AddIcon />}
                sx={{ color: "#fff", background: "#0B6E4F", width: "215px", height: "40px", borderRadius: 2, textTransform: 'none', fontWeight: 600, px: 2.5, boxShadow: 'none', textDecoration: 'none' }}
              >
                Nova Fatura
              </Button>
            </Box>
          </Box>
          <Box>
              <CardFatura/>
          </Box>
          <Box>
              <TabelaFatura/>
          </Box>
        </Box>
      </Box>
    </div>
  );
}
