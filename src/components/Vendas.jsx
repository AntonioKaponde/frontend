import React from "react";
import NavBar from "./NavBar";
import SideBar from "./SideBar";
import {
  Box,
  Button,
  Card,
  FormControl,
  Grid,
  MenuItem,
  Select,
  Stack,
  Table,
  TableHead,
  TextField,
  Typography,
} from "@mui/material";
import TabelaVenda from "./TabelaVenda";
import CardVenda from "./CardVenda";
import CheckBoxOutlinedIcon from '@mui/icons-material/CheckCircleOutlined';
import SaveOutlinedIcon from '@mui/icons-material/SaveOutlined';

export default function Vendas() {
  return (
    <div>
      <NavBar />
      <Box sx={{ display: "flex" }}>
        <SideBar />
        <Box component={"main"} sx={{ flexGrow: "1", margin: "90px 0" }}>
          <Grid container spacing={2}>
            <Box sx={{ mb: 4 }}>
                          <Typography
                            variant="h5"
                            sx={{ fontWeight: 700, color: "#1e293b" }}
                          >
                            Adicionar Nova Fatura
                          </Typography>
                          <Typography variant="body2" sx={{ color: "#64748b", mt: 0.5 }}>
                            Preencha os dados abaixo para registar uma nova fatrua no
                            sistema.
                          </Typography>
                        </Box>
            <Card sx={{ width: "92%", p: "30px" }}>
              <Typography sx={{ fontWeight: "bold",ml:4 }}>
                Dados do Cliente
              </Typography>
              <Grid container spacing={2} sx={{ml:3}}>
                <Grid>
                  <Typography sx={{ margin: "0 10px" }}>
                    Cliente <span style={{ color: "red" }}>*</span>
                  </Typography>
                  <FormControl>
                    <TextField
                      size="small"
                      placeholder=""
                      disabled
                      sx={{ p: 1,width:"18rem" }}
                    ></TextField>
                  </FormControl>
                </Grid>
                <Grid sx={{ mb: 1 }}>
                  <Typography sx={{ margin: "0 10px" }}>NIF</Typography>
                  <FormControl>
                    <TextField
                      size="small"
                      placeholder="5001234567"
                      sx={{ p: 1 ,width:"18rem"}}
                    ></TextField>
                  </FormControl>
                </Grid>
                <Grid>
                  <Typography sx={{ margin: "0 10px" }}>Telefone</Typography>
                  <FormControl>
                    <TextField
                      size="small"
                      placeholder="941862914"
                      disabled
                      sx={{ p: 1,width:"18rem" }}
                    ></TextField>
                  </FormControl>
                </Grid>
                <Grid>
                  <Typography sx={{ margin: "0 10px" }}>
                    Morada de Faturação
                  </Typography>
                  <FormControl>
                    <TextField
                      size="small"
                      placeholder="Avenida Talatona,Edificio Kilamba,Luanda,Angola"
                      disabled
                      sx={{ p: 1 ,width:"18rem"}}
                    ></TextField>
                  </FormControl>
                </Grid>
              </Grid>
            </Card>
          </Grid>
          <br />
          <Grid container spacing={2} >
            <Card sx={{ width: "92%", p: "20px" }}>
              <Typography sx={{ fontWeight: "bold",ml:5 }}>
                Detalhes do Documento
              </Typography>
              <Grid container spacing={2} ml={5}>
                <Grid sx={{ mt: 1 }}>
                  <Typography>
                    Tipo de Documento<span style={{ color: "red" }}>*</span>
                  </Typography>
                  <FormControl>
                    <Select
                      size="small"
                      defaultValue="Fatura"
                      sx={{ width: "410px" }}
                    >
                      <MenuItem value="Fatura">Fatura</MenuItem>
                      <MenuItem value="Nota de Débito">Nota de Débito</MenuItem>
                      <MenuItem value="Nota de Crédito">Nota de Crédito</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid>
                  <Typography sx={{ margin: "0 10px" }}>
                    Data de Emissão
                  </Typography>
                  <FormControl>
                    <TextField
                      size="small"
                      placeholder="10/04/2026"
                      disabled
                      sx={{ p: 1, width: "410px" }}
                    ></TextField>
                  </FormControl>
                </Grid>
                <Grid sx={{ mt: 1 }}>
                  <Typography>
                    Condições de Pagamentos
                  </Typography>
                  <FormControl>
                    <Select
                      size="small"
                      defaultValue="Multicaixa"
                      sx={{ width: "410px" }}
                    >
                      <MenuItem value="Multicaixa">Multicaixa</MenuItem>
                      <MenuItem value="Cash">Dinheiro</MenuItem>
                      <MenuItem value="Transferência">Transferência</MenuItem>
                      <MenuItem value="Depósito">Depósito</MenuItem>\
                    </Select>
                  </FormControl>
                </Grid>
              </Grid>
            </Card>
          </Grid>
          <br />
          <Grid container spacing={2}>
            <Card sx={{ width: "92%", p: "20px" }}>
              <Typography sx={{fontWeight:"bold"}}>Artigos/Equipamentos</Typography>
              <br/>
              <TabelaVenda />
              <br/>
              <CardVenda />
              <Stack direction={"row"} sx={{display:"flex",gap:2,justifyContent:"end",pt:2}}>
                <Button variant="outlined" color="black">Cancelar</Button>
                <Button variant="outlined" color="black"><SaveOutlinedIcon/>Guardar Rascunho</Button>
                <Button variant="outlined" sx={{color:"#fff",bgcolor:"#0B6E4F"}}><CheckBoxOutlinedIcon/>Emitir Fatura</Button>
              </Stack>
            </Card>
          </Grid>
        </Box>
      </Box>
    </div>
  );
}
