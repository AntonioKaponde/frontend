import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import SearchIcon from "@mui/icons-material/Search";
import Paper from "@mui/material/Paper";
import InputBase from "@mui/material/InputBase";
import Divider from "@mui/material/Divider";
import NotificationsOutlinedIcon from "@mui/icons-material/NotificationsOutlined";
import Avatar from "@mui/material/Avatar";


// Dados fictícios baseados na imagem para os papéis (esquerda)
const initialRoles = [
  { id: "dash", name: "Análise Fiscal e Retenções" },
  { id: "fatur", name: "Facturação" },
  { id: "invent", name: "Inventário" },
  { id: "client", name: "Clientes" },
  { id: "fornec", name: "Fornecedores" },
  { id: "gestUser", name: "Usuários" },
  { id: "perm", name: "Permissões de Usuários" },
  { id: "fich", name: "Ficheiro SAF-T" },
  { id: "relat", name: "Relatórios de Imposto" },
  { id: "config", name: "Configurações da Empresa" },
];

export default function NavBar() {
  
  return (
    <Box sx={{ flexGrow: 1, position: "fixed", width: "100vw" }}>
      <AppBar position="static">
        <Toolbar
          style={{
            background: "#F7FAFC",
            marginLeft: "15%",
            justifyContent: "space-between",
            height: "70px",
          }}
        >
          <Box sx={{ color: "black", marginLeft: "50px" }}>
            <Typography
              variant="subtitle1"
              sx={{
                fontWeight: 700,
                color: "#083927",
                display: "inline",
              }}
            >
              {initialRoles.find((r) => r.id === top)?.name}
            </Typography>
          </Box>
          <Box>
            <List sx={{ display: "flex" }}>
              <ListItem>
                <Paper
                  component="form"
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    width: 250,
                  }}
                >
                  <IconButton sx={{ p: "5px" }} aria-label="menu">
                    <SearchIcon />
                  </IconButton>
                  <InputBase
                    sx={{ ml: 1, flex: 1 }}
                    placeholder="Pesquisar..."
                  />
                  <IconButton
                    type="button"
                    sx={{ p: "10px" }}
                    aria-label="search"
                  ></IconButton>
                  <IconButton
                    color="primary"
                    sx={{ p: "5px" }}
                    aria-label="directions"
                  ></IconButton>
                </Paper>
              </ListItem>
              <ListItem>
                <Button variant="contained" color="#fff">
                  <NotificationsOutlinedIcon
                    sx={{
                      fontSize: "1.5rem",
                      color: "black",
                      borderRadius: "5px",
                      background: "#fff",
                    }}
                  />
                </Button>
              </ListItem>
              <Divider />
              <ListItem
                sx={{
                  borderRadius: "20px",
                  color: "black",
                  height: "40px",
                  margin: "20px",
                }}
              >
                <Avatar>AC</Avatar>
              </ListItem>
            </List>
          </Box>
        </Toolbar>
      </AppBar>
    </Box>
  );
}
