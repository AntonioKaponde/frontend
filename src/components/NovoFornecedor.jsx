import React from 'react';
import {
  Box,
  TextField,
  Typography,
  Grid,
  MenuItem,
  ToggleButtonGroup,
  ToggleButton,
  Divider,
  Paper,
  Breadcrumbs,
  Link,
  Container,
  Button
} from '@mui/material';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import BusinessIcon from '@mui/icons-material/Business';
import PersonIcon from '@mui/icons-material/Person';
import DescriptionIcon from '@mui/icons-material/Description';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import NavBar from './NavBar';
import SideBar from './SideBar';
import Clientes from '../pages/Clientes';

const NovoFornecedor = () => {
  
  return (
    <div>
      <NavBar />
      <Box sx={{display:"flex"}}>
        <SideBar />
    <Box sx={{minHeight: '100vh', py: 4 , mt:"55px",ml:14}}>
      <Container maxWidth="lg">
        
        {/* 1. Breadcrumbs */}
        <Breadcrumbs 
          separator={<NavigateNextIcon fontSize="small" />} 
          aria-label="breadcrumb"
          sx={{ mb: 2, '& .MuiTypography-root': { fontSize: '0.85rem' } }}
        >
          <Link underline="hover" color="inherit" href="/fornecedores">
            Fornecedores
          </Link>
          <Typography color="text.primary">Novo Fornecedor</Typography>
        </Breadcrumbs>

        {/* 2. Título e Subtítulo */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h5" sx={{ fontWeight: 700, color: '#1e293b' }}>
            Adicionar Fornecedor
          </Typography>
          <Typography variant="body2" sx={{ color: '#64748b', mt: 0.5 }}>
            Preencha os dados do novo fornecedor para registro no sistema e SAF-T.
          </Typography>
        </Box>

        {/* 3. Card do Formulário */}
        <Paper elevation={0} sx={{ p: { xs: 2, md: 5 }, borderRadius: 3, border: '1px solid #e2e8f0' }}>
          
          {/* Seção: Informações Gerais */}
          <SectionHeader icon={<DescriptionIcon />} title="Informações Gerais" />
          <Grid container spacing={3} sx={{ mb: 5 }}>
            <Grid item xs={12}>
              <Label>Nome do Fornecedor/Empresa<span style={{color:"red"}}>*</span></Label>
              <TextField fullWidth placeholder="Ex: João Manuel António" size="small" sx={{width:"20rem"}}/>
            </Grid>
            <Grid item xs={12} md={6}>
              <Label>NIF<span style={{color:"red"}}>*</span></Label>
              <TextField type='number' fullWidth placeholder="Ex: 000000000LA000" size="small"sx={{width:"20rem"}} />
            </Grid>
            <Grid item xs={12} md={6}>
              <Label>Código Interno</Label>
              <TextField type='number' fullWidth placeholder="C-000257 (Gerado automaticamente)" size="small" disabled sx={{width:"20rem"}}/>
            </Grid>
          </Grid>

          {/* Seção: Contactos e Morada */}
          <SectionHeader icon={<LocationOnIcon />} title="Contactos e Morada" />
          <Grid container spacing={3} sx={{ mb: 5 }}>
            <Grid item xs={12} md={6}>
              <Label>Email<span style={{color:"red"}}>*</span></Label>
              <TextField fullWidth placeholder="Ex: contacto@cliente.com" size="small" sx={{width:"14rem"}} />
            </Grid>
            <Grid item xs={12} md={6}>
              <Label>Telefone / Telemóvel<span style={{color:"red"}}>*</span></Label>
              <TextField type='number' fullWidth placeholder="Ex: +244 900 000 000" size="small" sx={{width:"14rem"}} />
            </Grid>
            <Grid item xs={12}>
              <Label>Endereço Completa<span style={{color:"red"}}>*</span></Label>
              <TextField fullWidth placeholder="Rua, Bairro, Edifício..." size="small" sx={{width:"14rem"}} />
            </Grid>
            <Grid item xs={12} md={6}>
              <Label>Cidade / Província<span style={{color:"red"}}>*</span></Label>
              <TextField select fullWidth defaultValue="Luanda" size="small">
                <MenuItem value="Luanda">Luanda</MenuItem>
                <MenuItem value="cuanza norte">C.Norte</MenuItem>
                <MenuItem value="bengo">Bengo</MenuItem>
                <MenuItem value="moxico">Moxico</MenuItem>
                <MenuItem value="cabinda">Cabinda</MenuItem>
                <MenuItem value="cunene">Cunene</MenuItem>
                <MenuItem value="huila">Huíla</MenuItem>
                <MenuItem value="lunda sul">L.Sul</MenuItem>
                <MenuItem value="lunda norte">L.Norte</MenuItem>
                <MenuItem value="uige">Uíge</MenuItem>
                <MenuItem value="namibe">Namibe</MenuItem>
                <MenuItem value="cuando">Cuando</MenuItem>
                <MenuItem value="cubango">Cubango</MenuItem>
                <MenuItem value="benguela">Benguela</MenuItem>
              </TextField>
            </Grid>
            <Grid item xs={12} md={6}>
              <Label>País<span style={{color:"red"}}>*</span></Label>
              <TextField select fullWidth defaultValue="Angola" size="small" sx={{width:"7.5rem"}} >
                <MenuItem value="Angola">Angola</MenuItem>
                <MenuItem value="portugal">Portugal</MenuItem>
                <MenuItem value="africa do sul">A.Sul</MenuItem>
                <MenuItem value="moçambique">Moz</MenuItem>
                <MenuItem value="namibia">Namibia</MenuItem>
              </TextField>
            </Grid>
          </Grid>

          {/* Seção: Informações Fiscais */}
          <SectionHeader icon={<AccountBalanceIcon />} title="Definições Financeiras e Outros" />
          <Grid container spacing={8} sx={{display:"flex",gap:2}}>
            <Grid item xs={12} md={6} sx={{width:"40%"}}>
              <Label>Condições de Pagamento Padrão</Label>
              <TextField select fullWidth defaultValue="pronto" size="small" sx={{width:"30rem"}}>
                <MenuItem value="pronto">Pronto pagamento</MenuItem>
                <MenuItem value="prestacao">Prestações</MenuItem>
              </TextField>
            </Grid>
          
            <Grid item xs={12} sx={{width:"40%"}}>
              <label style={{marginLeft:"11rem",fontSize:"0.85rem"}}>Moeda Padrão</label>
              <TextField select fullWidth defaultValue="kwanza" size="small" displayEmpty sx={{width:"26rem",ml:23}}>
                <MenuItem value="kwanza" >AOA (Kwanza)</MenuItem>
                <MenuItem value="dolar" >USD (Dollar)</MenuItem>
                <MenuItem value="euro" >Eu (Euro)</MenuItem>
              </TextField>
            </Grid>
          </Grid>
          <Grid container spacing={3} sx={{marginTop:"10px"}}>
            <Grid item xs={12} sx={{width:"60vw"}}>
              <Label>Observações Internas</Label>
              <TextField fullWidth multiline rows={4} placeholder="Notas adicionais sobre o fornecedor..." />
            </Grid>
          </Grid>
         <Box sx={{marginTop:"20px",display:"flex",justifyContent:"space-between"}}>
            <div></div>
            <div style={{display:"flex",gap:10,marginLeft:"2rem"}}>
               <Button variant='' sx={{background:"#0B6E4F",color:"#fff"}}>Cancelar</Button>
              <Button variant='' sx={{background:"#0B6E4F",color:"#fff"}}>Guardar</Button>
            </div>
         </Box>
        </Paper>
      </Container>
    </Box>
      </Box>
    </div>
  );
};

// Componentes Auxiliares para manter o código limpo
const SectionHeader = ({ icon, title }) => (
  <Box sx={{ mb: 3 }}>
    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
      {React.cloneElement(icon, { sx: { fontSize: 20, color: '#64748b', mr: 1 } })}
      <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#334155' }}>
        {title}
      </Typography>
    </Box>
    <Divider />
  </Box>
);

const Label = ({ children }) => (
  <Typography variant="body2" sx={{ mb: 0.8, fontWeight: 500, color: '#334155' }}>
    {children}
  </Typography>
);

export default NovoFornecedor;