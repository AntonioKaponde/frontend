import { Box, Card, Grid, Typography } from '@mui/material'
import React from 'react'
import DoughnutRelatorio from './DoughnutRelatorio'
import CropSquareOutlinedIcon from '@mui/icons-material/CropSquareOutlined';

export default function FiscalRelatorio() {
  return (
    <div>
      <Grid container spacing={2}>
        <Grid>
            <Card sx={{height:"40rem"}}>
               <Box sx={{p:3}}>
                 <Typography sx={{fontWeight:"bold",fontSize:"1.4rem"}}>Distribuição Fiscal</Typography>
                <Typography sx={{ fontSize: '1rem', color: '#64748b' }}>Composição do total a pagar</Typography>
               </Box>
               <Box sx={{p:5}}>
                <DoughnutRelatorio/>
               </Box>
               <Box sx={{display:"flex"}}>
                <Grid sx={{p:3,display:"flex",flexDirection:"column",gap:2}}>
                    <Typography>IVA (14%)</Typography>
                    <Typography>IRT Retido</Typography>
                    <Typography>Imposto de Selo</Typography>
                </Grid>
                <Grid sx={{p:3,display:"flex",flexDirection:"column",gap:2,ml:15}}>
                    <Typography>70%</Typography>
                    <Typography>25%</Typography>
                    <Typography>5%</Typography>
                </Grid>
               </Box>
            </Card>
        </Grid>
      </Grid>
    </div>
  )
}
