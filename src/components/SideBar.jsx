import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import AppBar from "@mui/material/AppBar";
import CssBaseline from "@mui/material/CssBaseline";
import Toolbar from "@mui/material/Toolbar";
import List from "@mui/material/List";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import PeopleAltOutlinedIcon from "@mui/icons-material/PeopleAltOutlined";
import CloudDownloadOutlinedIcon from "@mui/icons-material/CloudDownloadOutlined";
import AssessmentOutlinedIcon from "@mui/icons-material/AssessmentOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import ManageAccountsOutlinedIcon from "@mui/icons-material/ManageAccountsOutlined";
import SecurityOutlinedIcon from '@mui/icons-material/SecurityOutlined';
import { useNavigate } from "react-router-dom";

const drawerWidth = 300;


export default function SideBar() {

  const navigate = useNavigate();
  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          background: "#0B1220",
          [`& .MuiDrawer-paper`]: {
            width: drawerWidth,
            boxSizing: "border-box",
          },
        }}
      >
        <Box
          sx={{
            overflow: "auto",
            background: "#0B1220",
            height: "100vh",
            color: "#fff",
          }}
        >
          <Box
            sx={{ margin: "30px 30px", display: "flex", alignItems: "center" }}
          >
            <Typography
              sx={{ margin: "0px 13px", fontSize: "1.5em", fontWeight: "bold" }}
            >
              Kamba Gestão
            </Typography>
          </Box>
          <List sx={{ m: 1 }}>
            <Typography sx={{ margin: "0px 35px", fontWeight: "bold" }}>
              VISÃO GERAL
            </Typography>
            <ListItem
              onClick={() => {
                navigate("/dashboard");
              }}
            >
              <ListItemButton
                sx={{
                  borderRadius: "10px",
                  ":hover": { background: "#083927" },
                }}
              >
                <DashboardOutlinedIcon />
                Dashboard Fiscal
              </ListItemButton>
            </ListItem>
            <ListItem
              onClick={() => {
                navigate("/faturacao");
              }}
            >
              <ListItemButton
                sx={{
                  borderRadius: "10px",
                  ":hover": { background: "#083927" },
                }}
              >
                <DescriptionOutlinedIcon />
                Facturação
              </ListItemButton>
            </ListItem>
            <ListItem
              onClick={() => {
                navigate("/inventario");
              }}
            >
              <ListItemButton
                sx={{
                  borderRadius: "10px",
                  ":hover": { background: "#083927" },
                }}
              >
                <Inventory2OutlinedIcon />
                Inventário
              </ListItemButton>
            </ListItem>
            <ListItem
              onClick={() => {
                navigate("/clientes");
              }}
            >
              <ListItemButton
                sx={{
                  borderRadius: "10px",
                  ":hover": { background: "#083927" },
                }}
              >
                <PeopleAltOutlinedIcon />
                Clientes
              </ListItemButton>
            </ListItem>
            <ListItem
              onClick={() => {
                navigate("/fornecedores");
              }}
            >
              <ListItemButton
                sx={{
                  borderRadius: "10px",
                  ":hover": { background: "#083927" },
                }}
              >
                <LocalShippingOutlinedIcon />
                Fornecedores
              </ListItemButton>
            </ListItem>
          </List>
          <Divider sx={{ color: "#fff" }} />
          <Typography sx={{ margin: "0px 35px", fontWeight: "bold" }}>
            ADMINISTRAÇÃO
          </Typography>
          <List sx={{ m: 1 }}>
            <ListItem
              onClick={() => {
                navigate("/gestaoUsuarios");
              }}
            >
              <ListItemButton
                sx={{
                  borderRadius: "10px",
                  ":hover": { background: "#083927" },
                }}
              >
                <ManageAccountsOutlinedIcon />
                Gestão de Usuários
              </ListItemButton>
            </ListItem>
            <ListItem
              onClick={() => {
                navigate("/permissoes");
              }}
            >
              <ListItemButton
                sx={{
                  borderRadius: "10px",
                  ":hover": { background: "#083927" },
                }}
              >
                <SecurityOutlinedIcon />
                Papéis e Permissões
              </ListItemButton>
            </ListItem>
          </List>
          <Divider sx={{ color: "#fff" }} />
          <Typography sx={{ margin: "0px 35px", fontWeight: "bold" }}>
            CONFORMIDADE COM AGT
          </Typography>
          <List sx={{ m: 1 }}>
            <ListItem
              onClick={() => {
                navigate("/ficheiro");
              }}
            >
              <ListItemButton
                sx={{
                  borderRadius: "10px",
                  ":hover": { background: "#083927" },
                }}
              >
                <CloudDownloadOutlinedIcon />
                Ficheiro SAF-T
              </ListItemButton>
            </ListItem>
            <ListItem
              onClick={() => {
                navigate("/relatorio");
              }}
            >
              <ListItemButton
                sx={{
                  borderRadius: "10px",
                  ":hover": { background: "#083927" },
                }}
              >
                <AssessmentOutlinedIcon />
                Relatórios de Imposto
              </ListItemButton>
            </ListItem>
            <ListItem
              onClick={() => {
                navigate("/configuracoes");
              }}
            >
              <ListItemButton
                sx={{
                  borderRadius: "10px",
                  ":hover": { background: "#083927" },
                }}
              >
                <SettingsOutlinedIcon />
                Configurações
              </ListItemButton>
            </ListItem>
          </List>
        </Box>
      </Drawer>
      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        <Toolbar />
      </Box>
    </Box>
  );
}
