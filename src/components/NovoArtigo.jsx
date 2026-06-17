import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import NavBar from "./NavBar";
import { artigosApi } from "../api";
import { taxaIvaFromSelect } from "../utils/formatters";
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
  const navigate = useNavigate();
  const [form, setForm] = useState({
    nome: "",
    categoria: "Portáteis",
    preco: "",
    taxaIva: "IVA Normal(14%)",
    stock: "",
    stockMinimo: "5",
  });
  const [erro, setErro] = useState("");
  const [salvando, setSalvando] = useState(false);

  const handleSalvar = async () => {
    setErro("");
    setSalvando(true);
    try {
      await artigosApi.criar({
        nome: form.nome,
        categoria: form.categoria,
        preco: Number(form.preco),
        taxaIva: taxaIvaFromSelect(form.taxaIva),
        stock: Number(form.stock || 0),
        stockMinimo: Number(form.stockMinimo || 0),
      });
      navigate("/inventario");
    } catch (e) {
      setErro(e.message);
    } finally {
      setSalvando(false);
    }
  };

  return (
    <div>
      <NavBar />
      <Box display={"flex"}>
        <SideBar />
        <Box component={"main"} sx={{ flexGrow: 1, margin: "100px 0",height:"100vh"}}>
          <Grid container spacing={2}>
            <Box sx={{ mb: 4 ,ml:18}}>
                          <Typography
                           variant="h6" sx={{ fontWeight: 800, color: '#111' }}
                          >
                            Adicionar Novo Artigo
                          </Typography>
                          <Typography variant="caption" color="textSecondary">
                            Preencha os dados abaixo para registar um novo artigo no
                            sistema.
                          </Typography>
                        </Box>
            <Card sx={{ p: 5, width: "73%",ml:18 }}>
              <Grid>
                <Typography variant="h6" sx={{ fontWeight: 800, color: '#111' }}>
                  Informações Gerais
                </Typography>
                <Typography sx={{ fontSize: ".6rem", color: "#64748b" }}>
                  Detalhes principais do produto para identificação no sistema e
                  SAFT-T
                </Typography>
              </Grid>
              <Grid sx={{ mt: 3, display: "flex", gap: 2 }}>
                <FormControl>
                  <Typography variant="caption" sx={{ fontWeight: 700, color: '#0F172A', mb: 1, display: 'block' }}>
                    Nome do Artigo <span style={{ color: "red" }}>*</span>
                  </Typography>
                  <input
                    type="text"
                    value={form.nome}
                    onChange={(e) => setForm({ ...form, nome: e.target.value })}
                    placeholder="Ex:Computador Portátil Pro X"
                    style={{
                      width: "500px",
                      height: "2.5em",
                      padding: 10,
                      borderRadius: 5,
                      border: ".1px solid #05040444",
                      margin: "2px 0",
                    }}
                    className="input"
                  />
                </FormControl>
                <FormControl>
                  <Typography variant="caption" sx={{ fontWeight: 700, color: '#0F172A', mb: 1, display: 'block' }}>
                    Código(SKU)<span style={{ color: "red" }}>*</span>
                  </Typography>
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
                  <Typography variant="caption" sx={{ fontWeight: 700, color: '#0F172A', mb: 1, display: 'block' }}>Categoria</Typography>
                  <Select
                    value={form.categoria}
                    onChange={(e) => setForm({ ...form, categoria: e.target.value })}
                    sx={{ width: "500px", height: "2.1em", margin: "2px 0" }}
                  >
                    <MenuItem value="Portáteis">Portáteis</MenuItem>
                    <MenuItem value="Smartphones">Smartphones</MenuItem>
                    <MenuItem value="Monitores">Monitores</MenuItem>
                    <MenuItem value="Acessórios">Acessórios</MenuItem>
                  </Select>
                </FormControl>
                <FormControl>
                  <Typography variant="caption" sx={{ fontWeight: 700, color: '#0F172A', mb: 1, display: 'block' }}>
                    Código de Barras<span color="red">*</span>
                  </Typography>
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
                <Typography variant="caption" sx={{ fontWeight: 700, color: '#0F172A', mb: 1, display: 'block' }}>Descrição(Opcional)</Typography>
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
                <Typography variant="h6" sx={{ fontWeight: 800, color: '#111' }}>
                  Preços e Impostos
                </Typography>
                <Typography sx={{ fontSize: ".6rem", color: "#64748b" }}>
                  Configuração de preços e enquadramento fiscal (IVA).
                </Typography>
              </Grid>
              <Grid sx={{ display: "flex", gap: 2 }}>
                <FormControl>
                  <Typography variant="caption" sx={{ fontWeight: 700, color: '#0F172A', mb: 1, display: 'block' }}>
                    Preço de Custo<span style={{ color: "red" }}>*</span>
                  </Typography>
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
                  <Typography variant="caption" sx={{ fontWeight: 700, color: '#0F172A', mb: 1, display: 'block' }}>
                    Margem<span style={{ color: "red" }}>*</span>
                  </Typography>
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
                  <Typography variant="caption" sx={{ fontWeight: 700, color: '#0F172A', mb: 1, display: 'block' }}>
                    Preço de Venda (S/IVA)
                    <span style={{ color: "red" }}>*</span>
                  </Typography>
                  <input
                    type="number"
                    value={form.preco}
                    onChange={(e) => setForm({ ...form, preco: e.target.value })}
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
                  <Typography variant="caption" sx={{ fontWeight: 700, color: '#0F172A', mb: 1, display: 'block' }}>
                    Taxa de Imposto(IVA)<span style={{ color: "red" }}>*</span>
                  </Typography>
                  <Select
                    value={form.taxaIva}
                    onChange={(e) => setForm({ ...form, taxaIva: e.target.value })}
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
                  <Typography variant="caption" sx={{ fontWeight: 700, color: '#0F172A', mb: 1, display: 'block' }}>
                    Motivo de Isenção<span color="red">*</span>
                  </Typography>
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
                <Typography variant="caption" sx={{ fontWeight: 700, color: '#0F172A', mb: 1, display: 'block' }}>Preço Final de Venda(Com IVA)</Typography>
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
                  <Typography variant="caption" sx={{ fontWeight: 700, color: '#0F172A', mb: 1, display: 'block' }}>
                    Unidade de Medida<span style={{ color: "red" }}>*</span>
                  </Typography>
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
                  <Typography variant="caption" sx={{ fontWeight: 700, color: '#0F172A', mb: 1, display: 'block' }}>
                    Stock Inicial <span style={{ color: "red" }}>*</span>
                  </Typography>
                  <input
                    type="number"
                    value={form.stock}
                    onChange={(e) => setForm({ ...form, stock: e.target.value })}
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
                  <Typography variant="caption" sx={{ fontWeight: 700, color: '#0F172A', mb: 1, display: 'block' }}>
                    Stock Minimo(Alerta)<span style={{ color: "red" }}>*</span>
                  </Typography>
                  <input
                    type="number"
                    value={form.stockMinimo}
                    onChange={(e) => setForm({ ...form, stockMinimo: e.target.value })}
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
              {erro && (
                <Typography color="error" sx={{ mt: 2 }}>{erro}</Typography>
              )}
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
                  <Button variant="outlined" color="black" onClick={() => navigate("/inventario")} sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 600, px: 2.5}}>
                    Cancelar
                  </Button>
                  <Button
                    variant="outlined"
                    onClick={handleSalvar}
                    disabled={salvando}
                    sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 600, px: 2.5, boxShadow: 'none', bgcolor: "#0B6E4F",color:"#fff"}}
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
