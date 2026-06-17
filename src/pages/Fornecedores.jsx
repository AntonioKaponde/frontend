import React from "react";
import NavBar from "../components/NavBar";
import SideBar from "../components/SideBar";
import { Box, Button, Card, CardContent, Divider, Link, Stack, Typography } from "@mui/material";
import AddOutlinedIcon from "@mui/icons-material/AddOutlined";
import NovoFornecedor from "../components/NovoFornecedor";
import AddIcon from "@mui/icons-material/Add";
import TabelaFornecedor from "../components/TabelaFornecedor";
import FilterAltOutlinedIcon from '@mui/icons-material/FilterAltOutlined';
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';
export default function Fornecedores() {
  return (
    <div>
      <NavBar />
      <Box sx={{ display: "flex" }}>
        <SideBar />
        <Box component={"main"} sx={{ flexGrow: "1", margin: "70px 0" }}>
          <Box component={"div"} sx={{ display: "flex",m:"20px 0" }}>
            <Box >
              <Typography variant="h6" sx={{ fontWeight: 800, color: '#111' }}>
                Fornecedor
              </Typography>
              <Typography variant="subTitle1">
                <Typography variant="caption" color="textSecondary">
                  Gerencie todos os fornecedores da sua empresa.
                </Typography>
              </Typography>
            </Box>
            <Box
              sx={{
                
                p: "2px 10px",
                display: "flex",
                gap: 4,
              }}
            >
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                sx={{ color: "#fff", background: "#0B6E4F", height: "40px",p: "2px 10px", display: "flex",ml:115,borderRadius: 2, textTransform: 'none', fontWeight: 600, px: 2.5, boxShadow: 'none', }}
                
              >
                <Link underline="none" color="inherit" href="/novoFornecedor">
                  Novo Fornecedor
                </Link>
              </Button>
            </Box>
          </Box>
          <Box sx={{margin:"10px 0"}}>
            <TabelaFornecedor />
          </Box>
        </Box>
      </Box>
    </div>
  );
}
