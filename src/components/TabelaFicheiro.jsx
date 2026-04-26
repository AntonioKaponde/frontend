import React from 'react';
import {
  Box, Card, Typography, Select, MenuItem, FormControl, Button, Grid,
  Alert, List, ListItem, ListItemIcon, ListItemText, Table, TableBody,
  TableCell, TableContainer, TableHead, TableRow, Chip, IconButton,
  Paper, Tooltip, Stack, Pagination
} from '@mui/material';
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

// Dados fictícios para a tabela baseados na imagem
const rows = [
  { id: 1, periodo: 'Setembro 2024', data: '05 Out 2024, 14:30', docs: 145, total: '3.450.000,00', estado: 'Inativo' },
  { id: 2, periodo: 'Agosto 2024', data: '02 Set 2024, 09:15', docs: 120, total: '2.890.000,00', estado: 'Inativo' },
  { id: 3, periodo: 'Julho 2024', data: '04 Ago 2024, 11:45', docs: 185, total: '4.120.000,00', estado: 'Inativo' },
  { id: 4, periodo: 'Junho 2024', data: '03 Jul 2024, 16:20', docs: 134, total: '3.150.500,00', estado: 'Inativo' },
  { id: 5, periodo: 'Maio 2024', data: '05 Jun 2024, 10:10', docs: 112, total: '2.670.000,00', estado: 'Inativo' },
];

const TabelaFicheiro = () => {
  return (
    <Box sx={{height: '100vh', fontFamily: 'Inter, sans-serif',margin:"20px 0" }}>
      <Grid container spacing={3}> 
        {/* TABELA DE HISTÓRICO */}
        <Grid item xs={12}>
          <Card sx={{overflow: 'hidden',width:"81rem" }}>
            <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="subtitle1" fontWeight="700">Histórico de Ficheiros Gerados</Typography>
              <Button size="small" startIcon={<FilterIcon />} sx={{ textTransform: 'none', color: '#64748b' }}>Filtrar</Button>
            </Box>
            
            <TableContainer component={Paper} elevation={0}>
              <Table>
                <TableHead sx={{ bgcolor: '#f1f5f9' }}>
                  <TableRow>
                    {['Período', 'Data de Geração', 'N.º Documentos', 'Total Faturado (Kz)', 'Estado no Portal', 'Ações'].map((head) => (
                      <TableCell key={head} sx={{ fontWeight: '600', color: '#64748b', fontSize: '0.75rem' }}>{head}</TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {rows.map((row) => (
                    <TableRow key={row.id} hover>
                      <TableCell sx={{ fontSize: '0.85rem', fontWeight: '500' }}>{row.periodo}</TableCell>
                      <TableCell sx={{ fontSize: '0.85rem', color: '#64748b' }}>{row.data}</TableCell>
                      <TableCell sx={{ fontSize: '0.85rem', color: '#64748b' }}>{row.docs}</TableCell>
                      <TableCell sx={{ fontSize: '0.85rem', color: '#64748b' }}>{row.total}</TableCell>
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
            </TableContainer>
            
            <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #f1f5f9' }}>
              <Typography variant="caption" color="textSecondary">A mostrar 1 a 5 de 9 ficheiros</Typography>
              <Stack direction="row" spacing={1}>
                <Button size="small"  sx={{ textTransform: 'none' }}>Anterior</Button>
                <Button size="small" sx={{ textTransform: 'none' }}>Próximo</Button>
              </Stack>
            </Box>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default TabelaFicheiro;