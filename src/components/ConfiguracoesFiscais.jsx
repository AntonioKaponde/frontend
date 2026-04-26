import {
  Avatar,
  Box,
  Card,
  Divider,
  FormControl,
  FormControlLabel,
  FormLabel,
  Grid,
  IconButton,
  MenuItem,
  RadioGroup,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import Radio from "@mui/material/Radio";
import React from "react";

export default function ConfiguracoesFiscais() {
  return (
    <div>
      <Grid container spacing={2}>
        <Card sx={{ p: 4, width: "60em", ml: 10 }}>
          <Box>
            <Typography sx={{ fontWeight: "bold", mb: 2, fontSize: 20 }}>
              Configurações Fiscais
            </Typography>
          </Box>
          <Divider />
          <Grid sx={{ alignItems: "center" }}>
            <FormControl sx={{ width: "56rem", p: 3 }}>
              <label>
                Regime do IVA<span style={{ color: "red" }}>*</span>
              </label>
              <Select
                defaultValue={"geral"}
                sx={{ height: "50px", fontSize: 15, marginTop: 1 }}
              >
                
                <MenuItem value="geral">Regime Geral(14%)</MenuItem>
                <MenuItem value="simplificado">Regime Simplicado(7%)</MenuItem>
                <MenuItem value="M10"> Regime de Exclusão</MenuItem>
              </Select>
            </FormControl>

            <FormControl sx={{ width: "56rem", p: 3 }}>
              <label>
                Motivo de Isenção Padrão<span style={{ color: "red" }}>*</span>
              </label>
              <Select
                defaultValue={"M00"}
                sx={{ height: "50px", fontSize: 15, marginTop: 1 }}
              >
                <MenuItem value="M00">
                  M00 - Selecione um motivo padrão(Opcional)
                </MenuItem>
                <MenuItem value="M01">
                  Isenção Artigo 12.º do CIVA(Saúde e Ensino)
                </MenuItem>
                <MenuItem value="M02">
                  Isenção Artigo 13.º do CIVA(Bens Alimentar)
                </MenuItem>
                <MenuItem value="M03">
                  Isenção Artigo 14.º do CIVA(Exportações)
                </MenuItem>
                <MenuItem value="M03">
                  Isenção Artigo 15.º do CIVA(Transportes)
                </MenuItem>
                <MenuItem value="M10">Isenção Regime de Exclusão</MenuItem>
                <MenuItem value="M11">Isenção Regime Simplificado</MenuItem>
              </Select>
            </FormControl>
            {/**Radio button responsavel por selecionar os impostos  */}
            <Grid
              container
              sx={{ display: "flex", justifyContent: "space-between" }}
            >
              <Box sx={{ ml: 3 }}>
                <FormControl>
                  <Typography
                    id="demo-row-radio-buttons-group-label"
                    sx={{ color: "black" }}
                  >
                    Retenção na Fonte (IRT)
                  </Typography>
                  <RadioGroup
                    row
                    aria-labelledby="demo-row-radio-buttons-group-label"
                    name="row-radio-buttons-group"
                  >
                    <FormControlLabel
                      value="aplicavel"
                      control={<Radio />}
                      label="Aplicável(6.5%)"
                    />
                    <FormControlLabel
                      value="nao_aplicavel"
                      control={<Radio />}
                      label="Não aplicável"
                    />
                  </RadioGroup>
                </FormControl>
              </Box>
              <Box sx={{ mr: 10 }}>
                <FormControl>
                  <Typography
                    id="demo-row-radio-buttons-group-label"
                    sx={{ color: "black" }}
                  >
                    Imposto de Selo
                  </Typography>
                  <RadioGroup
                    row
                    aria-labelledby="demo-row-radio-buttons-group-label"
                    name="row-radio-buttons-group"
                  >
                    <FormControlLabel
                      value="recibo"
                      control={<Radio />}
                      label="Cobrar no Recibo(1%)"
                    />
                    <FormControlLabel
                      value="isento"
                      control={<Radio />}
                      label="Isento"
                    />
                  </RadioGroup>
                </FormControl>
              </Box>
            </Grid>
          </Grid>
        </Card>
      </Grid>
    </div>
  );
}
