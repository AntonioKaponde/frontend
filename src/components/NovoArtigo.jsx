import React from "react";
import NavBar from "./NavBar";
import {
  Box,
  Button,
  Card,
  Divider,
  FormControl,
  FormControlLabel,
  Grid,
  InputAdornment,
  MenuItem,
  Select,
  Stack,
  Typography,
} from "@mui/material";
import SideBar from "./SideBar";
import SaveOutlinedIcon from "@mui/icons-material/SaveOutlined";
import TextareaAutosize from "@mui/material/TextareaAutosize";

export default function NovoArtigo() {
  return (
    <div>
      <NavBar />
      <Box display={"flex"}>
        <SideBar />
        <Box component={"main"} sx={{ flexGrow: 1, margin: "100px 0",height:"100vh"}}>
          <Grid container spacing={2}>
            <Box sx={{ mb: 4 ,ml:18}}>
                          <Typography
                            variant="h5"
                            sx={{ fontWeight: 700, color: "#1e293b" }}
                          >
                            Adicionar Novo Artigo
                          </Typography>
                          <Typography variant="body2" sx={{ color: "#64748b", mt: 0.5 }}>
                            Preencha os dados abaixo para registar um novo artigo no
                            sistema.
                          </Typography>
                        </Box>
            <Card sx={{ p: 5, width: "73%",ml:18 }}>
              <Grid>
                <Typography sx={{ fontWeight: "bold", fontSize: "1.5rem" }}>
                  Informações Gerais
                </Typography>
                <Typography sx={{ fontSize: ".6rem", color: "#64748b" }}>
                  Detalhes principais do produto para identificação no sistema e
                  SAFT-T
                </Typography>
              </Grid>
              <Grid sx={{ mt: 3, display: "flex", gap: 2 }}>
                <FormControl>
                  <label>
                    Nome do Artigo <span style={{ color: "red" }}>*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Ex:Computador Portátil Pro X"
                    style={{
                      width: "500px",
                      height: "2.5em",
                      padding: 10,
                      borderRadius: 5,
                      border: ".1px solid #05040444",
                      margin: "2px 0",
                    }}
                  />
                </FormControl>
                <FormControl>
                  <label>
                    Código(SKU)<span style={{ color: "red" }}>*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Ex:LAP-PRO-X"
                    style={{
                      width: "500px",
                      height: "2.5em",
                      padding: 10,
                      borderRadius: 5,
                      border: ".1px solid#05040444",
                      margin: "2px 0",
                    }}
                  />
                </FormControl>
              </Grid>
              <Grid sx={{ mt: 3, display: "flex", gap: 2 }}>
                <FormControl>
                  <label>Categoria</label>
                  <Select
                    defaultValue={"Portáteis"}
                    sx={{ width: "500px", height: "2.1em", margin: "2px 0" }}
                  >
                    <MenuItem value="Portáteis">Portáteis</MenuItem>
                    <MenuItem value="Smartphones">Smartphones</MenuItem>
                    <MenuItem value="Monitores">Monitores</MenuItem>
                    <MenuItem value="Acessórios">Acessórios</MenuItem>
                  </Select>
                </FormControl>
                <FormControl>
                  <label>
                    Código de Barras<span color="red">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Ler ou digitar código..."
                    style={{
                      width: "500px",
                      height: "2.5em",
                      padding: 10,
                      borderRadius: 5,
                      border: ".1px solid #05040444",
                      margin: "2px 0",
                    }}
                    disabled
                  />
                </FormControl>
              </Grid>
              <Grid sx={{ mt: 3 }}>
                <label>Descrição(Opcional)</label>
                <br />
                <TextareaAutosize
                  placeholder="Descrição detalhada do artigo"
                  style={{
                    width: "1018px",
                    height: "5em",
                    padding: 15,
                    borderRadius: 5,
                    border: ".1px solid #05040444",
                    margin: "2px 0",
                  }}
                ></TextareaAutosize>
              </Grid>
              <Divider sx={{ m: "20px 0" }} />
              <Grid>
                <Typography sx={{ fontWeight: "bold", fontSize: "1.5rem" }}>
                  Preços e Impostos
                </Typography>
                <Typography sx={{ fontSize: ".6rem", color: "#64748b" }}>
                  Configuração de preços e enquadramento fiscal (IVA).
                </Typography>
              </Grid>
              <Grid sx={{ display: "flex", gap: 2 }}>
                <FormControl>
                  <label>
                    Preço de Custo<span style={{ color: "red" }}>*</span>
                  </label>
                  <input
                    type="number"
                    placeholder="450.000 Kz"
                    style={{
                      width: "330px",
                      height: "2.5em",
                      padding: 10,
                      borderRadius: 5,
                      border: ".1px solid#05040444",
                      margin: "2px 0",
                    }}
                  />
                </FormControl>
                <FormControl>
                  <label>
                    Margem<span style={{ color: "red" }}>*</span>
                  </label>
                  <input
                    type="number"
                    placeholder="10.000 Kz"
                    style={{
                      width: "330px",
                      height: "2.5em",
                      padding: 10,
                      borderRadius: 5,
                      border: ".1px solid#05040444",
                      margin: "2px 0",
                    }}
                  />
                </FormControl>
                <FormControl>
                  <label>
                    Preço de Venda (S/IVA)
                    <span style={{ color: "red" }}>*</span>
                  </label>
                  <input
                    type="number"
                    placeholder="394.736 Kz"
                    style={{
                      width: "335px",
                      height: "2.5em",
                      padding: 10,
                      borderRadius: 5,
                      border: ".1px solid#05040444",
                      margin: "2px 0",
                    }}
                  />
                </FormControl>
              </Grid>
              <Grid sx={{ mt: 3, display: "flex", gap: 3 }}>
                <FormControl>
                  <label>
                    Taxa de Imposto(IVA)<span style={{ color: "red" }}>*</span>
                  </label>
                  <Select
                    defaultValue={"IVA Normal(14%)"}
                    sx={{ width: "500px", height: "2.1em", margin: "2px 0" }}
                  >
                    <MenuItem value="IVA Normal(14%)">IVA Normal(14%)</MenuItem>
                    <MenuItem value="IVA Reduzida(7%)">
                      IVA Reduzida(7%)
                    </MenuItem>
                    <MenuItem value="IVA Reduzida(5%)">
                      IVA Reduzida(5%)
                    </MenuItem>
                    <MenuItem value="isento(0%)">Isento(0%)</MenuItem>
                  </Select>
                </FormControl>
                <FormControl>
                  <label>
                    Motivo de Isenção<span color="red">*</span>
                  </label>
                  <Select
                    defaultValue={"Selecione um motivo (Apenas se isento)"}
                    disabled
                    sx={{ width: "500px", height: "2.1em", margin: "2px 0" }}
                  >
                    <MenuItem value="Selecione um motivo (Apenas se isento)">
                      Selecione um motivo (Apenas se isento)
                    </MenuItem>
                    <MenuItem value="artigo9">Artigo 9.º do CIVA</MenuItem>
                    <MenuItem value="artigo13">Artigo 13.º do CIVA</MenuItem>
                    <MenuItem value="artigo14">Artigo 14.º do CIVA</MenuItem>
                    <MenuItem value="artigo53">Artigo 53.º do CIVA</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid sx={{ m: "15px 0" }}>
                <label style={{fontSize:"1rem"}}>Preço Final de Venda(Com IVA)</label>
                <TextareaAutosize
                disabled
                  style={{ width: "1018px", padding: 8 ,margin:"5px 0"}}
                  placeholder="500.000Kz"
                ></TextareaAutosize>
              </Grid>
              <Divider />
              <Grid>
                <Typography
                  sx={{ fontWeight: "bold", fontSize: "1.5rem", mt: "5px" }}
                >
                  Gestão de Stock
                </Typography>
              </Grid>

              {/**controlar stock 
              <Grid>
                <Card
                  sx={{
                    p: 2,
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <Box>
                    <Typography>Controlar Stock</Typography>
                    <Typography sx={{ fontSize: ".6rem", color: "#64748b" }}>
                      Active para registar entradas e saídas e ser notificado
                      quando o stock estiver baixo
                    </Typography>
                  </Box>
                  <Box>
                    Loading
                  </Box>
                </Card>
              </Grid>*/}
              <br />
              <Grid sx={{ display: "flex", gap: 2 }}>
                <FormControl>
                  <label>
                    Unidade de Medida<span style={{ color: "red" }}>*</span>
                  </label>
                  <Select
                    defaultValue={"Unidade (UN)"}
                    style={{
                      width: "330px",
                      height: "2.1em",
                      padding: 10,
                      border: ".1px solid#05040444",
                      margin: "2px 0",
                    }}
                  >
                    <MenuItem value="Unidade (UN)">Unidade (UN)</MenuItem>
                    <MenuItem value="caixa">Caixa (CX)</MenuItem>
                    <MenuItem value="par">Par (PR)</MenuItem>
                    <MenuItem value="Metro">Metro(M)</MenuItem>
                    <MenuItem value="quilo">Quilograma(KG)</MenuItem>
                    <MenuItem value="litro">Litro(LT)</MenuItem>
                  </Select>
                </FormControl>
                <FormControl>
                  <Typography>
                    Stock Inicial <span style={{ color: "red" }}>*</span>
                  </Typography>
                  <input
                    type="number"
                    style={{
                      width: "330px",
                      height: "2.5em",
                      padding: 10,
                      borderRadius: 5,
                      border: ".1px solid#05040444",
                      margin: "2px 0",
                    }}
                    placeholder="0"
                  />
                </FormControl>
                <FormControl>
                  <Typography>
                    Stock Minimo(Alerta)<span style={{ color: "red" }}>*</span>
                  </Typography>
                  <input
                    type="number"
                    style={{
                      width: "330px",
                      height: "2.5em",
                      padding: 10,
                      borderRadius: 5,
                      border: ".1px solid#05040444",
                      margin: "2px 0",
                    }}
                    placeholder="5"
                  />
                </FormControl>
              </Grid>
              <br />
              <Grid>
                <Stack
                  direction={"row"}
                  sx={{
                    display: "flex",
                    gap: 2,
                    justifyContent: "end",
                    pt: 2,
                  }}
                >
                  <Button variant="outlined" color="black">
                    Cancelar
                  </Button>
                  <Button
                    variant="outlined"
                    sx={{ color: "#fff", bgcolor: "#0B6E4F" }}
                  >
                    <SaveOutlinedIcon />
                    Guardar Arquivo
                  </Button>
                </Stack>
              </Grid>
            </Card>
          </Grid>
        </Box>
      </Box>
    </div>
  );
}
