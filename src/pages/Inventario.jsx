import React from "react";
import SideBar from "../components/SideBar";
import NavBar from "../components/NavBar";
import { Box, Button,Link,Typography } from "@mui/material";
import CardInventario from "../components/CardInventario";
import TabelaInventario from "../components/TabelaInventario";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import AddIcon from "@mui/icons-material/Add";
import SearchIcon from "@mui/icons-material/Search";
import FilterAltOutlinedIcon from '@mui/icons-material/FilterAltOutlined';
export default function Inventário() {
  return (
    <div>
      <NavBar />
      <Box sx={{ display: "flex"}}>
        <SideBar />
        <Box component={"main"} sx={{ flexGrow: "1", margin:"70px 0" }}>
          <Box component={"div"} sx={{ display: "flex",m:"30px 0" }}>
            <Box sx={{ }}>
              <Typography variant="h6" sx={{ fontWeight: 800, color: '#111' }}>
                Produtos e Serviços
              </Typography>
              <Typography variant="subTitle1">
                <Typography variant="caption" color="textSecondary">
                  Faça a gestão de todas as faturas, reibos e orçamentos do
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
                sx={{
                  background: "#F7FAFC",
                  color: "black",
                  width: "215px",
                  height: "40px",
                  borderRadius: 2, textTransform: 'none', fontWeight: 600, px: 2.5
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
                  borderRadius: 2, textTransform: 'none', fontWeight: 600, px: 2.5, boxShadow: 'none'

                }}
              >
                <Link underline="none" color="inherit" href="/novoArtigo">Novo Artigo</Link>
              </Button>
            </Box>
          </Box>
          <Box>
            <CardInventario />
          </Box>
          <Box>
            <TabelaInventario />
          </Box>
        </Box>
      </Box>
    </div>
  );
}
