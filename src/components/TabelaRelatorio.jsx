import { Box, Button, Card, Chip, Grid, IconButton, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material'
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
const rows = [
  { id: 1, periodo: 'Setembro 2024', ivaliquidado: '4.250.000', ivadedutivel: '145.000', ivaentregar: '3.450.000,00',irt:'15.000',selo:'145.900', estado: 'Inativo' },
  { id: 2, periodo: 'Agosto 2024', ivaliquidado: '3.800.000', ivadedutivel: '120.0000', ivaentregar: '2.890.000,00', irt:'450.580',selo:'135.900',estado: 'Inativo' },
  { id: 3, periodo: 'Julho 2024', ivaliquidado: '3.200.000', ivadedutivel: '185.000', ivaentregar: '4.120.000,00', irt:'560.900',selo:'140.900',estado: 'Inativo' },
  { id: 4, periodo: 'Junho 2024', ivaliquidado: '4.00.000', ivadedutivel: '134.000', ivaentregar: '3.150.500,00', irt:'780.900',selo:'345.900',estado: 'Inativo' },
  { id: 5, periodo: 'Maio 2024', ivaliquidado: '2.250.000', ivadedutivel: '112.000', ivaentregar: '2.670.000,00', irt:'345.680',selo:'745.900',estado: 'Inativo' },
];


export default function TabelaRelatorio() {
  return (
    <div>
      <Grid container spacing={2}>
        <Card sx={{width:"84rem"}}>
            <Grid sx={{p:3}}>
                <Typography sx={{fontWeight:"bold",fontSize:"1.3rem"}}>Resumo Mensal de Impostos</Typography>
                <Typography sx={{ fontSize: '0.85rem', color: '#64748b' }}>Histórico de valores calculados e estado de submissão</Typography>
            </Grid>
            <Grid>
                  <Table>
                     <TableHead sx={{ bgcolor: '#f1f5f9' }}>
                  <TableRow>
                    {['Período', 'IVA Liquidado(Kz)', 'IVA Dedutível(Kz)', 'IVA a Entregar (Kz)', 'IRT (Kz)','Selo(Kz)','Estado AGT', 'Ações'].map((head) => (
                      <TableCell key={head} sx={{ fontWeight: '600', color: '#64748b', fontSize: '0.75rem' }}>{head}</TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                  <TableBody>
                    {rows.map((row) => (
                    <TableRow key={row.id} hover>
                      <TableCell sx={{ fontSize: '0.85rem', fontWeight: '500' }}>{row.periodo}</TableCell>
                      <TableCell sx={{ fontSize: '0.85rem', color: '#64748b' }}>{row.ivaliquidado}</TableCell>
                      <TableCell sx={{ fontSize: '0.85rem', color: '#64748b' }}>{row.ivadedutivel}</TableCell>
                      <TableCell sx={{ fontSize: '0.85rem', color: '#64748b' }}>{row.ivaentregar}</TableCell>
                      <TableCell sx={{ fontSize: '0.85rem', color: '#64748b' }}>{row.irt}</TableCell>
                      <TableCell sx={{ fontSize: '0.85rem', color: '#64748b' }}>{row.selo}</TableCell>
                      <TableCell>
                        <Chip 
                          label={row.estado} 
                          size="small" 
                          disabled
                          sx={{ 
                            bgcolor: row.estado === 'Por Submeter' ? 'orange' : 'red',
                            color: '#fff', fontWeight: '600', fontSize: '0.7rem' 
                          }} 
                        />
                      </TableCell>
                      <TableCell>
                        <Stack direction="row" spacing={1}>
                          <IconButton size="small"><DownloadIcon sx={{ fontSize: 18 }} /></IconButton>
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
                  <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #f1f5f9' }}>
              <Typography variant="caption" color="textSecondary">A mostrar 1 a 5 de 9 registros</Typography>
              <Stack direction="row" spacing={1}>
                <Button size="small"  sx={{ textTransform: 'none' }}>Anterior</Button>
                <Button size="small" sx={{ textTransform: 'none' }}>Próximo</Button>
              </Stack>
            </Box>
            </Grid>
        </Card>
      </Grid>
     
    </div>
  )
}
