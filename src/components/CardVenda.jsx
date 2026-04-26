import { Box, Card, Divider, Grid, List, ListItem, Stack, Typography } from '@mui/material'
import React from 'react'
import CheckBoxOutlinedIcon from '@mui/icons-material/CheckBoxOutlined';
export default function CardVenda() {
  return (
    <div>
      <Grid container spacing={2}>
        <Stack direction={"row"} sx={{display:"flex",gap:2}}>
            <Grid sx={{display:"flex",gap:2,flexDirection:"column",width:"55rem"}}>
                <Typography>Observações (Vísiveis na Fatura)</Typography>
                <Card sx={{p:"10px 20px",height:"5rem",bgcolor:"#F7FAFC"}}>
                    <Typography>
                        Os bens/serviços foram entregues ao adquirente em 
                         11-04-2026.
                    </Typography>
                </Card>
                <Card sx={{bgcolor:"rgb(158, 248, 170)",p:"10px 20px",height:"5rem",display:"flex"}}>
                    <CheckBoxOutlinedIcon/>
                    <Typography color='#fff'>
                        Este documento esta conforme os critérios estabelecidos pela AGT.
                        Sistema não validado.
                    </Typography>
                </Card>
            </Grid>
            <Grid>
                <Card sx={{mt:5,mr:5, width:"23rem",bgcolor:"#F7FAFC"}}>
                    <Stack direction={"row"}>
                        <Box>
                            <List>
                                <ListItem>Total Mercadorias</ListItem>
                                <ListItem>Desconto Comercial</ListItem>
                                <ListItem sx={{fontWeight:"bold"}}>Base Tributável(Liquido)</ListItem>
                            </List>
                        </Box>
                        <Box>
                            <List>
                                <ListItem>27.250.000 (Kz)</ListItem>
                                <ListItem sx={{color:"red"}}>-1.282.500 (Kz)</ListItem>
                                <ListItem sx={{fontWeight:"bold"}}>25.967.500 (Kz)</ListItem>
                            </List>
                        </Box>
                    </Stack>
                    <Divider/>
                    <Stack direction={"row"}>
                        <Box>
                            <List>
                                <ListItem>Total Impostos</ListItem>
                                <ListItem>IVA (14%)</ListItem>
                                <ListItem sx={{fontWeight:"bold"}}>Isenções (0%)</ListItem>
                            </List>
                        </Box>
                        <Box sx={{ml:11}}>
                            <List>
                                <ListItem>3.630.450 (Kz)</ListItem>
                                <ListItem sx={{fontSize:"0.70"}}>-1.282.500 (Kz)</ListItem>
                                <ListItem sx={{fontSize:"0.50"}}>25.967.500 (Kz)</ListItem>
                            </List>
                        </Box>
                    </Stack>
                    <Box>
                        <List sx={{display:"flex"}}>
                            <ListItem sx={{fontWeight:"bold"}}>Total a Pagar</ListItem>
                            <ListItem sx={{fontWeight:"bold",ml:9}}>29.602.950 (Kz)</ListItem>
                        </List>
                    </Box>
                </Card>
            </Grid>
        </Stack>
      </Grid>
    </div>
  )
}
