import React from 'react'
import SideBar from '../components/SideBar'
import NavBar from '../components/NavBar'
import { Box, Button, Card, FormControl, Grid, MenuItem, Select, Typography } from '@mui/material'
import AddIcon from "@mui/icons-material/Add";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import CardRelatorio from '../components/CardRelatorio';
import PrintOutlinedIcon from '@mui/icons-material/PrintOutlined';
import GraficoRelatorio from '../components/GraficoRelatorio';
import FiscalRelatorio from '../components/FiscalRelatorio';
import TabelaRelatorio from '../components/TabelaRelatorio';

export default function Relatorio() {
  return (
    <div>
         <NavBar />
        <Box  display={"flex"}>
          <SideBar />
          <Box component={"main"} sx={{margin:"90px 0"}}>
            <Box component={"div"} sx={{ display: "flex",m:"10px 0" }}>
            <Box sx={{ m: "20px 0 20px 0" }}>
              <Typography variant="h4" fontWeight={"bold"}>
                Imposto a Pagar vs. Lucros
              </Typography>
              <Typography variant="subTitle1">
                <Typography>
                 Análise a carga fiscal sobre o seu negócio,retenções na fonte e IVA a liquidar junto da AGT
                </Typography>
              </Typography>
            </Box>
            <Box
              sx={{p:"20px 10px", display: "flex", gap: 2,ml:18}}
            >
              <Button
                variant="contained"
                startIcon={<PrintOutlinedIcon />}
                sx={{
                  background: "#F7FAFC",
                  color: "black",
                  width: "215px",
                  height: "40px",
                  marginLeft: "120px",
                }}
              >
               Imprimir
              </Button>
              <Button
                variant="contained"
                startIcon={<PictureAsPdfIcon />}
                sx={{
                  color: "#fff",
                  background: "#0B6E4F",
                  width: "215px",
                  height: "40px",
                }}
              >
               Exportar PDF
              </Button>
            </Box>
          </Box>
           <Grid container spacing={2} >
            <Grid>
              <CardRelatorio />
            </Grid>
            <Grid sx={{display:"flex",gap:3}}>
             <Card sx={{p:3,width:"60rem"}}>
              <Typography sx={{fontWeight:"bold",fontSize:"1.6rem"}}>Comparativo: Carga Fiscal vs Lucros Retidos</Typography>
              <Typography sx={{ fontSize: '1rem', color: '#64748b' }}>Evolução dos últimos <span>6</span> meses [Valores em Mihões de Kz]</Typography>
               <GraficoRelatorio />
             </Card>
             <Box>
              <FiscalRelatorio />
             </Box>
            </Grid>
            <Grid>
              <TabelaRelatorio />
            </Grid>
          </Grid>
          </Box>
        </Box>
    </div>
  )
}
