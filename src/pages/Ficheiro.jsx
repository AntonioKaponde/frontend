import React from 'react'
import NovoCliente from '../components/NovoCliente'
import { Box,Stack, Typography } from '@mui/material'
import NavBar from '../components/NavBar'
import SideBar from '../components/SideBar'
import  CardFicheiro from '../components/CardFicheiro'

import TabelaFicheiro from '../components/TabelaFicheiro'

export default function Ficheiro() {
  return (
    <div>
      <NavBar />
     <Box sx={{display:"flex"}}>
        <SideBar />
        <Box component= "main" sx={{ flexGrow: "1", margin: "70px 0" }}>
          <Stack>
            <Box sx={{ m: "20px 0 20px 0" }}>
              <Typography variant="h6" fontWeight={"bold"}>
                Ficheiro SAF-T (AO)
              </Typography>
              <Typography variant="subTitle1">
                <Typography variant="caption" color="textSecondary">
                  Geração do ficheiro normalizado de faturação exigido pela Administração Geral Tributária(AGT).
                </Typography>
              </Typography>
            </Box>
            {/*Renderizando os dados dos cards */}
            <CardFicheiro />
            {/*Renderizando os dados doa tabela */}
            <TabelaFicheiro />
          </Stack>
        </Box>
     </Box>
    </div>
  )
}
