import React from 'react';
import {
  Box,
  Typography,
  Button,
  Grid,
  Card,
  Avatar,
  Chip,
  IconButton,
  Divider,
  Container,
  Stack,
  Link
} from '@mui/material';
import {
  Add as AddIcon,
  MoreVert as MoreVertIcon,
  ShieldOutlined as PermissionIcon,
  LockReset as ResetIcon,Search as SearchIcon,
  NotificationsNone as NotificationsIcon,
  EditOutlined as EditIcon,
  VpnKeyOutlined as KeyIcon,
  SpaceDashboardOutlined as DashboardIcon,
  ReceiptLongOutlined as FaturacaoIcon,
  Inventory2Outlined as InventarioIcon,
  PeopleAltOutlined as ClientesIcon,
  ManageAccounts as GestaoUserIcon,
  GavelOutlined as PapeisIcon,
  FolderZipOutlined as SaftIcon,
  AssessmentOutlined as RelatoriosIcon,
  SettingsOutlined as ConfigIcon,
  VerifiedUserOutlined as CertifiedIcon
} from '@mui/icons-material';
import NavBar from '../components/NavBar';
import SideBar from '../components/SideBar';

// Dados fictícios baseados na imagem
const users = [
  { id: 1, name: "Maria Fernandes", email: "maria.f@angofatur.ao", role: "Gestor de Stock", status: "Ativo", img: "https://i.pravatar.cc/150?u=1" },
  { id: 2, name: "Carlos Mendes", email: "carlos.m@angofatur.ao", role: "Contabilista", status: "Ativo", img: "https://i.pravatar.cc/150?u=2" },
  { id: 3, name: "Ana Paulo", email: "ana.p@angofatur.ao", role: "Vendedor", status: "Inativo", img: "https://i.pravatar.cc/150?u=3" },
  { id: 4, name: "João Manuel", email: "joao.m@angofatur.ao", role: "Administrador", status: "Ativo", img: "https://i.pravatar.cc/150?u=4" },
  { id: 5, name: "Teresa Silva", email: "teresa.s@angofatur.ao", role: "Vendedor", status: "Ativo", img: "https://i.pravatar.cc/150?u=5" },
  { id: 6, name: "Pedro Costa", email: "pedro.c@angofatur.ao", role: "Gestor de Stock", status: "Ativo", img: "https://i.pravatar.cc/150?u=6" },
];

const UserCard = ({ user }) => {
  const isActive = user.status === "Ativo";

  return (

    <Card variant="outlined" sx={{ borderRadius: 3, p: 2, position: 'relative', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
      {/* Menu de Opções */}
      <IconButton 
        size="small" 
        sx={{ position: 'absolute', top: 8, right: 8, color: 'text.secondary' }}
      >
        <MoreVertIcon fontSize="small" />
      </IconButton>

      <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
        <Avatar 
          src={user.img} 
          sx={{ width: 64, height: 64, borderRadius: 2 }} 
          variant="rounded" 
        />
        <Box>
          <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#333' }}>
            {user.name}
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1.5 }}>
            {user.email}
          </Typography>
          
          <Stack direction="row" spacing={1} alignItems="center">
            <Chip 
              label={user.role} 
              size="small" 
              sx={{ 
                bgcolor: '#e3f2fd', 
                color: '#1976d2', 
                fontWeight: 500,
                borderRadius: '6px'
              }} 
            />
            <Typography 
              variant="caption" 
              sx={{ 
                color: isActive ? '#4caf50' : '#f44336', 
                fontWeight: 600 
              }}
            >
              {user.status}
            </Typography>
          </Stack>
        </Box>
      </Box>

      <Divider sx={{ my: 1.5 }} />

      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Button 
          startIcon={<PermissionIcon />} 
          size="small" 
          sx={{ textTransform: 'none', fontWeight: 600, color: '#0B6E4F"' }}
        >
          Permissões
        </Button>
        <Button 
          startIcon={<ResetIcon />} 
          size="small" 
          sx={{ textTransform: 'none', color: 'text.secondary', '&:hover': { color: '#333' } }}
        >
          Redefinir senha
        </Button>
      </Box>
    </Card>
  );
};

export default function GestaoDeUsuarios() {
  return (
    <div>
      <NavBar />
      <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#f4f6f9' }}>
        <SideBar />
      {/* Área Central dos Cards */}
              <Box component="main" sx={{ p: { xs: 2, md: 4 }, flexGrow: 1 ,mt:10}}>
                
                {/* Header Interno do Grid */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 800, color: '#111' }}>
                      Todos os Usuários
                    </Typography>
                    <Typography variant="caption" color="textSecondary">
                      Gerencie os acessos e permissões da sua equipe.
                    </Typography>
                  </Box>
                  <Button 
                    variant="contained" sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 600, px: 2.5, boxShadow: 'none', bgcolor: "#0B6E4F" ,mr:19}}
                    startIcon={<AddIcon />} 
                    
                  >
                    <Link underline="none" color="inherit" href="/novoUsuario">
                  Adicionar Usuário
                </Link>
                    
                  </Button>
                </Box>
      
                {/* Grid de Usuários */}
                <Grid container spacing={3}>
                  {users.map((user) => {
                    const isActive = user.status === "Ativo";
                    return (
                      <Grid item xs={12} sm={6} lg={4} key={user.id}>
                        <Card variant="outlined" sx={{ borderRadius: 3, p: 2.5, position: 'relative', bgcolor: '#ffffff' }}>
                          
                          {/* Menu Kebab superior direito */}
                          <IconButton size="small" sx={{ position: 'absolute', top: 12, right: 12, color: '#888' }}>
                            <MoreVertIcon fontSize="small" />
                          </IconButton>
      
                          {/* Perfil e Identificação */}
                          <Box sx={{ display: 'flex', gap: 2, mb: 2.5 }}>
                            <Avatar src={user.img} sx={{ width: 56, height: 56, borderRadius: 2.5 }} variant="rounded" />
                            <Box>
                              <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#222', lineHeight: 1.2 }}>
                                {user.name}
                              </Typography>
                              <Typography variant="caption" color="textSecondary" sx={{ display: 'block', mb: 1 }}>
                                {user.email}
                              </Typography>
                              
                              <Stack direction="row" spacing={1} alignItems="center">
                                <Chip 
                                  label={user.role} 
                                  size="small" 
                                  sx={{ bgcolor: '#e3f2fd', color: '#0B6E4F', fontWeight: 600, borderRadius: '6px', fontSize: 11, height: 22 }} 
                                />
                                <Chip 
                                  label={user.status} 
                                  size="small" 
                                  sx={{ 
                                    bgcolor: isActive ? '#e8f5e9' : '#ffebee', 
                                    color: isActive ? '#2e7d32' : '#c62828', 
                                    fontWeight: 600, 
                                    borderRadius: '6px',
                                    fontSize: 11,
                                    height: 22
                                  }} 
                                />
                              </Stack>
                            </Box>
                          </Box>
      
                          <Divider sx={{ my: 1.5, borderColor: '#f0f0f0' }} />
      
                          {/* Botões de Ação Inferiores */}
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', pt: 0.5 }}>
                            <Button 
                              startIcon={<EditIcon sx={{ width: 16, height: 16 }} />} 
                              size="small" 
                              sx={{ textTransform: 'none', fontWeight: 600, color: '#0B6E4F', fontSize: 12 }}
                            >
                              Editar Permissões
                            </Button>
                            <Button 
                              startIcon={<KeyIcon sx={{ width: 16, height: 16 }} />} 
                              size="small" 
                              sx={{ textTransform: 'none', color: 'text.secondary', fontSize: 12 }}
                            >
                              Reset Password
                            </Button>
                          </Box>
      
                        </Card>
                      </Grid>
                    );
                  })}
                </Grid>
      
              </Box>
            </Box>
    </div>
  );
}