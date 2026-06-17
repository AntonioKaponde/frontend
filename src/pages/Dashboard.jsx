import React from 'react'
import SideBar from '../components/SideBar'
import NavBar from '../components/NavBar'
import { Box, Button, Card, Grid, Typography } from '@mui/material'
import UploadFileOutlinedIcon from '@mui/icons-material/UploadFileOutlined';
import CardDashboard from '../components/CardDashboard';
import GraficosDashboard from '../components/GraficosDashboard';
export default function Dashboard() {
  return (
    <div>
         <NavBar />
        <Box  display={"flex"}>
          <SideBar />
          <Box component={"main"} sx={{margin:"90px 0"}}>
            <Grid container spacing={2}>
              <Card sx={{bgcolor:"#0B6E4F",display:"flex",justifyContent:"space-between",p:3,width:"83rem",alignItems:"center"}}>
                <Grid>
                  <Typography variant="h6" sx={{ fontWeight: 800, color: '#111' }}>Obrigações Fiscais em dia</Typography>
                  <Typography sx={{fontSize:"0.9em",color:"#ffffff88"}}>O seu ficheiro SAF-T (AO) referente ao mês passado está pronto para ser submetido.</Typography>
                </Grid>
                <Grid>
                  <Button variant='outlined' sx={{bgcolor:"#fff",color:"black", borderRadius: 2, textTransform: 'none', fontWeight: 600, px: 2.5, boxShadow: 'none'}}><UploadFileOutlinedIcon/>Gerar SAF-T (Angola)</Button>
                </Grid>
              </Card>
            </Grid>
            <Box sx={{mt:2}}>
              <CardDashboard />
            </Box>
            <Box sx={{mt:2}}>
              <GraficosDashboard />
            </Box>
          </Box>
        </Box>
    </div>
  )
}
