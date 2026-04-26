import { Box, Button, Card, Chip, Grid, IconButton, Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material'
import React from 'react'
import {
  FileDownloadOutlined as FileDownloadIcon,
  CheckCircleOutline as CheckCircleIcon,
  ErrorOutline as ErrorIcon,
  DescriptionOutlined as FileIcon,
  OpenInNew as OpenInNewIcon,
  FilterList as FilterIcon,
  GetApp as DownloadIcon,
  MoreVert as MoreVertIcon,
  Check as CheckIcon
} from '@mui/icons-material';


function getStatusColor(status) {
  switch (status) {
    case "Pago":
      return "success";
    case "Cancelado":
      return "error";
    case "Pendente":
        return "warning";
    default:
      return "default";
  }
}


const rows = [
    { id: 1, fatura: 'FT 2026/142', cliente: 'Empresa alpha Lda', data: '30 Mar 2024', total: '3.450.000,00',iva:'175.000', estado: 'Pago' },
    { id: 2, fatura: 'FT 2026/141', cliente: 'Beta Serviços S.A', data: '12 Mar 2024', total: '2.890.000,00',iva:'274.000', estado: 'Pendente' },
  { id: 3, fatura: 'FT 2026/140', cliente: 'Cliente final', data: '15 Mar 2024', total: '4.120.000,00',iva:'23.000', estado: 'Pago' },
  { id: 4, fatura: 'FT 2026/139', cliente: 'Delta Logistica', data: '06 Mar 2024', total: '3.150.500,00',iva:'67.000', estado: 'Cancelado' },
  { id: 5, fatura:'FT 2026/138', cliente: 'Empresa Gama Lda', data: '01 Mar 2024', total: '2.670.000,00',iva:'100.000', estado: 'Pago' },
];

export default function TabelaDashboard() {
  return (
    <div>
      <Grid container spacing={2}>
        <Card sx={{p:3,width:"83.4rem"}}>
            <Box sx={{display:"flex",justifyContent:"space-between",m:"10px 0"}}>
                <Grid>
                    <Typography sx={{fontWeight:"bold"}}>Últimas Faturas Emitidas</Typography>
                     <Typography sx={{fontSize: '0.85rem', color: '#64748b'}}>Inventário e faturação em tempo real</Typography>
                </Grid>
                <Grid>
                    <Button variant='contained' sx={{bgcolor:"#fff",color:"black"}}>Ver Todas</Button>
                </Grid>
            </Box>
            <Grid>
                <TableContainer component={Paper} elevation={0}>
                    <Table>
                        <TableHead sx={{ bgcolor: '#f1f5f9' }}>
                  <TableRow>
                    {['Fatura', 'Cliente', 'Data de Emissão', 'Total (Kz)', 'IVA(Kz)','Estado', 'Ações'].map((head) => (
                      <TableCell key={head} sx={{ fontWeight: '600', color: '#64748b', fontSize: '0.75rem' }}>{head}</TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {rows.map((row) => (
                    <TableRow key={row.id} hover>
                      <TableCell sx={{ fontSize: '0.85rem', fontWeight: '500' }}>{row.fatura}</TableCell>
                      <TableCell sx={{ fontSize: '0.85rem', color: '#64748b' }}>{row.cliente}</TableCell>
                      <TableCell sx={{ fontSize: '0.85rem', color: '#64748b' }}>{row.data}</TableCell>
                      <TableCell sx={{ fontSize: '0.85rem', color: '#64748b' }}>{row.total}</TableCell>
                      <TableCell sx={{ fontSize: '0.85rem', color: '#64748b' }}>{row.iva}</TableCell>
                      <TableCell>
                        <Chip 
                          label={row.estado} 
                          size="small" 
                          color={getStatusColor(row.estado)}
                          sx={{ 
                            color: '#fff', fontWeight: '600', fontSize: '0.7rem' 
                          }} 
                        />
                      </TableCell>
                      <TableCell>
                        <Stack direction="row" spacing={1}>
                          {row.id === 1 ? (
                             <IconButton size="small"><MoreVertIcon sx={{ fontSize: 18 }} /></IconButton>
                          ) : (
                             <IconButton size="small"><MoreVertIcon sx={{ fontSize: 18 }} /></IconButton>
                          )}
                        </Stack>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
                    </Table>
                </TableContainer>
            </Grid>
        </Card>
      </Grid>
    </div>
  )
}
