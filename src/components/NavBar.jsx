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

export default function NavBar() {
  return (
    <Box sx={{ flexGrow: 1, position: "fixed", width: "100vw"}}>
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
            {/**Campo reservado para os nomes de cada elemento do SideBar */}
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
