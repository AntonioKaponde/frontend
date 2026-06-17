import React from 'react'
import SideBar from '../components/SideBar'
import NavBar from '../components/NavBar'
import { Box, Grid, Typography } from '@mui/material'
import PerfilEmpresa from '../components/PerfilEmpresa'
import ConfiguracoesFiscais from '../components/ConfiguracoesFiscais'
import SerieDocumentos from '../components/SerieDocumentos'

export default function Configuracoes() {
  return (
    <div>
        <NavBar />
        <Box  display={"flex"}>
          <SideBar />
          <Box component={"main"} sx={{margin:"90px 90px",display:"flex"}}>
           <Grid container spacing={2} sx={{display:"flex", flexDirection:"column"}}>
            <Grid sx={{ml:10}}>
              <Typography variant="h6" sx={{ fontWeight: 800, color: '#111' }} >Definições Gerais</Typography>
              <Typography variant="caption" color="textSecondary">Faça a gestão dos dados da sua empresa, configurações fiscais e parametrização fiscal</Typography>
            </Grid>
            {/**componentes da esquerda e direita  */}
            <Grid>
              <PerfilEmpresa />
            </Grid>
            <Grid>
              <ConfiguracoesFiscais />
            </Grid>
            <Grid>
              <SerieDocumentos />
            </Grid>
           </Grid>
          </Box>
        </Box>
    </div>
  )
}
