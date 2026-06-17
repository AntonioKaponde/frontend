import React, { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Grid,
  Card,
  List,
  ListItemButton,
  ListItemText,
  Checkbox,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Chip,
  Divider,
  Container,
  Paper,
  Stack,
  Link
} from '@mui/material';
import {
  Add as AddIcon,
  MoreVert as MoreVertIcon,
} from '@mui/icons-material';
import NavBar from '../components/NavBar';
import SideBar from '../components/SideBar';

// Dados fictícios baseados na imagem para os papéis (esquerda)
const initialRoles = [
  { id: 'admin', name: 'Administrador', usersCount: 1},
  { id: 'stock', name: 'Gestor de Stock', usersCount: 2 },
  { id: 'accountant', name: 'Contabilista', usersCount: 1 },
  { id: 'vendor', name: 'Vendedor', usersCount: 2 },
];

// Dados das permissões por módulo (direita)
const initialModules = [
  { id: 'dashboard', name: 'Dashboard Fiscal', view: true, edit: false, delete: false },
  { id: 'faturamento', name: 'Faturação', view: true, edit: false, delete: false },
  { id: 'inventario', name: 'Inventário', view: true, edit: true, delete: true },
  { id: 'clientes', name: 'Clientes', view: true, edit: true, delete: false },
  { id: 'saft', name: 'Ficheiro SAF-T', view: false, edit: false, delete: false },
  { id: 'config', name: 'Configurações', view: false, edit: false, delete: false },
];

export default function PapeisPermissoes() {
  const [selectedRole, setSelectedRole] = useState('stock');
  const [modules, setModules] = useState(initialModules);

  // Manipulador para alterar o estado dos checkboxes
  const handlePermissionChange = (moduleId, field) => {
    setModules(prevModules =>
      prevModules.map(mod =>
        mod.id === moduleId ? { ...mod, [field]: !mod[field] } : mod
      )
    );
  };

  return (
   <div>
    <NavBar />
    <Box sx={{display:"flex"}}>
      <SideBar />
       {/* Espaço de Trabalho Configuração de Papéis */}
               <Box component="main" sx={{ p: { xs: 2, md: 4 }, flexGrow: 1,mt:10 }}>
                 {/* Subheader Interno */}
                 <Box
                   sx={{
                     display: "flex",
                     justifyContent: "space-between",
                     alignItems: "flex-start",
                     mb: 3,
                   }}
                 >
                   <Box>
                     <Typography variant="h6" sx={{ fontWeight: 800, color: "#111" }}>
                       Papéis e Permissões
                     </Typography>
                     <Typography variant="caption" color="textSecondary">
                       Configure o nível de acesso para cada função do sistema.
                     </Typography>
                   </Box>
                   <Button
                     variant="contained"
                     startIcon={<AddIcon />}
                     sx={{
                       borderRadius: 2,
                       textTransform: "none",
                       fontWeight: 600,
                       px: 2.5,
                       boxShadow: "none",
                       bgcolor: "#083927",
                       mr:16
                       
                     }}
                   >
                     <Link underline="none" color="inherit" href="/novoPapel">
                         Criar Novo Papel
                    </Link>
                   </Button>
                 </Box>
       
                 {/* Painel Bifurcado (Lista de Papéis + Tabela de Permissões) */}
                 <Grid container spacing={3}>
                   {/* Esquerda: Lista de Funções Cadastradas */}
                   <Grid item xs={12} md={4}>
                     <Stack spacing={2} >
                       {initialRoles.map((role) => {
                         const isSelected = selectedRole === role.id;
                         return (
                           <Card
                             key={role.id}
                             variant="outlined"
                             sx={{
                               borderRadius: 3,
                               border: isSelected
                                 ? "2px solid #083927"
                                 : "1px solid #e0e0e0",
                               boxShadow: isSelected
                                 ? "0px 4px 12px rgba(25, 118, 210, 0.05)"
                                 : "none",
                               cursor: "pointer",
                               transition: "all 0.2s ease",
                             }}
                             onClick={() => setSelectedRole(role.id)}
                           >
                             <Box
                               sx={{
                                 p: 2.5,
                                 display: "flex",
                                 justifyContent: "space-between",
                                 alignItems: "center",
                               }}
                             >
                               <Box>
                                 <Typography
                                   variant="subtitle2"
                                   sx={{ fontWeight: 700, color: "#222" }}
                                 >
                                   {role.name}
                                 </Typography>
                                 <Stack
                                   direction="row"
                                   spacing={1}
                                   alignItems="center"
                                   sx={{ mt: 1.5 }}
                                 >
                                   <Chip
                                     label={`${role.usersCount} ${role.usersCount === 1 ? "Usuário" : "Usuários"}`}
                                     size="small"
                                     sx={{
                                       bgcolor: isSelected ? "#e3f2fd" : role.labelBg,
                                       color: isSelected ? "#083927" : role.labelColor,
                                       fontSize: 11,
                                       fontWeight: 700,
                                       borderRadius: "6px",
                                       height: 22,
                                     }}
                                   />
                                   {isSelected && (
                                     <Typography
                                       variant="caption"
                                       sx={{
                                         color: "#083927",
                                         fontWeight: 700,
                                         fontSize: 11,
                                       }}
                                     >
                                       Editando
                                     </Typography>
                                   )}
                                 </Stack>
                               </Box>
       
                               <IconButton size="small" sx={{ color: "#888" }}>
                                 <MoreVertIcon fontSize="small" />
                               </IconButton>
                             </Box>
                           </Card>
                         );
                       })}
                     </Stack>
                   </Grid>
       
                   {/* Direita: Matriz de Definições de Permissão */}
                   <Grid item xs={12} md={8}>
                     <Paper
                       variant="outlined"
                       sx={{
                         borderRadius: 3,
                         bgcolor: "#ffffff",
                         display: "flex",
                         flexDirection: "column",
                         height: "100%",
                         width:"65rem"
                       }}
                     >
                       {/* Header da Matriz */}
                       <Box
                         sx={{
                           p: 3,
                           display: "flex",
                           justifyContent: "space-between",
                           alignItems: "flex-start",
                         }}
                       >
                         <Box>
                           <Typography
                             variant="subtitle1"
                             sx={{ fontWeight: 700, display: "inline", color: "#222" }}
                           >
                             Permissões:{" "}
                           </Typography>
                           <Typography
                             variant="subtitle1"
                             sx={{
                               fontWeight: 700,
                               color: "#083927",
                               display: "inline",
                             }}
                           >
                             {initialRoles.find((r) => r.id === selectedRole)?.name}
                           </Typography>
                           <Typography
                             variant="caption"
                             display="block"
                             color="textSecondary"
                             sx={{ mt: 0.5 }}
                           >
                             Selecione quais módulos este papel pode visualizar ou
                             modificar.
                           </Typography>
                         </Box>
                         <Button
                           size="small"
                           sx={{
                             textTransform: "none",
                             fontWeight: 700,
                             color: "#083927",
                             fontSize: 12,
                           }}
                         >
                           Renomear Papel
                         </Button>
                       </Box>
       
                       {/* Tabela Estruturada */}
                       <TableContainer>
                         <Table size="small">
                           <TableHead sx={{ bgcolor: "#f8f9fa" }}>
                             <TableRow>
                               <TableCell
                                 sx={{
                                   fontWeight: 600,
                                   color: "#666",
                                   py: 1.5,
                                   pl: 3,
                                   borderBottom: "1px solid #eaeaea",
                                 }}
                               >
                                 Módulo
                               </TableCell>
                               <TableCell
                                 align="center"
                                 sx={{
                                   fontWeight: 600,
                                   color: "#666",
                                   borderBottom: "1px solid #eaeaea",
                                 }}
                               >
                                 Visualizar
                               </TableCell>
                               <TableCell
                                 align="center"
                                 sx={{
                                   fontWeight: 600,
                                   color: "#666",
                                   borderBottom: "1px solid #eaeaea",
                                 }}
                               >
                                 Criar / Editar
                               </TableCell>
                               <TableCell
                                 align="center"
                                 sx={{
                                   fontWeight: 600,
                                   color: "#666",
                                   borderBottom: "1px solid #eaeaea",
                                 }}
                               >
                                 Excluir
                               </TableCell>
                             </TableRow>
                           </TableHead>
                           <TableBody>
                             {modules.map((row) => (
                               <TableRow key={row.id}>
                                 <TableCell
                                   sx={{
                                     fontWeight: 600,
                                     py: 2,
                                     pl: 3,
                                     color: "#333",
                                     borderBottom: "1px solid #f0f0f0",
                                   }}
                                 >
                                   {row.name}
                                 </TableCell>
                                 <TableCell
                                   align="center"
                                   sx={{ borderBottom: "1px solid #f0f0f0" }}
                                 >
                                   <Checkbox
                                     checked={row.view}
                                     onChange={() =>
                                       handlePermissionChange(row.id, "view")
                                     }
                                     color="primary"
                                     size="small"
                                   />
                                 </TableCell>
                                 <TableCell
                                   align="center"
                                   sx={{ borderBottom: "1px solid #f0f0f0" }}
                                 >
                                   <Checkbox
                                     checked={row.edit}
                                     onChange={() =>
                                       handlePermissionChange(row.id, "edit")
                                     }
                                     color="primary"
                                     size="small"
                                   />
                                 </TableCell>
                                 <TableCell
                                   align="center"
                                   sx={{ borderBottom: "1px solid #f0f0f0" }}
                                 >
                                   <Checkbox
                                     checked={row.delete}
                                     onChange={() =>
                                       handlePermissionChange(row.id, "delete")
                                     }
                                     color="primary"
                                     size="small"
                                   />
                                 </TableCell>
                               </TableRow>
                             ))}
                           </TableBody>
                         </Table>
                       </TableContainer>
       
                       {/* Espaçador Flex para fixar as ações no rodapé */}
                       <Box sx={{ flexGrow: 1, minHeight: 40 }} />
                       <Divider sx={{ borderColor: "#f0f0f0" }} />
       
                       {/* Rodapé Operacional */}
                       <Box
                         sx={{
                           p: 2.5,
                           display: "flex",
                           justifyContent: "flex-end",
                           gap: 2,
                           bgcolor: "#fafafa",
                           borderBottomLeftRadius: 12,
                           borderBottomRightRadius: 12,
                         }}
                       >
                         <Button
                           variant="outlined"
                           color="inherit"
                           sx={{
                             textTransform: "none",
                             fontWeight: 600,
                             px: 3,
                             borderRadius: 2,
                             borderColor: "#e0e0e0",
                             bgcolor: "#fff",
                           }}
                         >
                           Descartar Alterações
                         </Button>
                         <Button
                           sx={{
                             textTransform: "none",
                             fontWeight: 600,
                             px: 3,
                             borderRadius: 2,
                             boxShadow: "none",
                             color:"#fff",
                             bgcolor:"#083927"
                            
                           }}
                         >
                           Salvar Permissões
                         </Button>
                       </Box>
                     </Paper>
                   </Grid>
                 </Grid>
               </Box>
    </Box>
   </div>
  );
}