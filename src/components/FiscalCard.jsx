import React from 'react';
import { 
  Card, 
  CardContent, 
  Typography, 
  Box, 
  IconButton, 
  LinearProgress, 
  styled 
} from '@mui/material';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';

// Estilização customizada para a barra de progresso
const BorderLinearProgress = styled(LinearProgress)(({ theme, barcolor }) => ({
  height: 8,
  borderRadius: 5,
  backgroundColor: theme.palette.grey[100],
  [`& .MuiLinearProgress-bar`]: {
    borderRadius: 5,
    backgroundColor: barcolor,
  },
}));

const TaxRow = ({ label, value,totalPercentage, color }) => (
  <Box sx={{ mb: 3 }}>
    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Box sx={{ width: 12, height: 12, bgcolor: color, borderRadius: '2px', mr: 1.5 }} />
        <Typography variant="body2" sx={{ fontWeight: 600, color: '#334155' }}>
          {label}
        </Typography>
      </Box>
      <Typography variant="body2" sx={{ fontWeight: 700, color: '#1e293b' }}>
        Kz {value}
      </Typography>
    </Box>
    <BorderLinearProgress variant="determinate" value={totalPercentage} barcolor={color} />
    <Typography variant="caption" sx={{ color: '#94a3b8', mt: 0.5, display: 'block' }}>
      {totalPercentage}% do total de impostos
    </Typography>
  </Box>
);

export default function FiscalCard() {
  return (
    <Card sx={{ width:"22.3rem", boxShadow: '0px 4px 20px rgba(0,0,0,0.05)', p: 2,height:"38rem" }}>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
          <Typography variant="h6" sx={{ fontSize: '1.1rem', fontWeight: 700, color: '#1e293b' }}>
            Carga Fiscal (Novembro)
          </Typography>
          <IconButton size="small" sx={{ bgcolor: '#f8fafc' }}>
            <MoreHorizIcon fontSize="small" />
          </IconButton>
        </Box>

        <TaxRow 
          label="IVA (14%)" 
          value="2.583.000" 
          totalPercentage={83} 
          color="#ef4444" 

        />
        
        <TaxRow 
          label="IRT Retido" 
          value="337.500" 
          totalPercentage={11} 
          color="#f59e0b"
          
        />
        
        <TaxRow 
          label="Imposto de Selo (1%)" 
          value="184.500" 
          totalPercentage={6} 
          color="#fbbf24" 
        />
      </CardContent>
    </Card>
  );
}