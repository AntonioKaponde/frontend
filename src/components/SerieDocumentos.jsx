import React from 'react'
import {
  Avatar,
  Box,
  Button,
  Card,
  Divider,
  FormControl,
  Grid,
  IconButton,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import PhotoCamera from "@mui/icons-material/PhotoCamera";

export default function SerieDocumentos() {
  return (
    <div>
       <Grid container spacing={2}>
              <Card sx={{ p: 4, width: "60em", ml: 10 }}>
                <Box>
                  <Typography variant="subtitle" sx={{ fontWeight: 800, color: '#111' }}>
                    Séries de Documentos
                  </Typography>
                </Box>
                <Divider />
                <Grid sx={{ alignItems: "center" }}>
                  <FormControl sx={{ width: "28rem", p: 3 }}>
                    <Typography variant="caption" sx={{ fontWeight: 700, color: '#0F172A', mb: 1, display: 'block' }}>
                     Ano Fiscal Activo
                      <span style={{ color: "red" }}>*</span>
                    </Typography>
                   <Select
                defaultValue={"2025"}
                sx={{ height: "50px", fontSize: 15, marginTop: 1 }}
              >
                
                <MenuItem value="2025">2025</MenuItem>
                <MenuItem value="2024">2024</MenuItem>
                <MenuItem value="2023">2023</MenuItem>
                <MenuItem value="2022">2022</MenuItem>
                <MenuItem value="2021">2021</MenuItem>
                <MenuItem value="2020">2020</MenuItem>
              </Select>
                  </FormControl>
                  <FormControl sx={{ width: "28rem", p: 3 }}>
                    <Typography variant="caption" sx={{ fontWeight: 700, color: '#0F172A', mb: 1, display: 'block' }}>
                      Série Padrão
                    </Typography>
                    <input
                      type="number"
                      placeholder="A"
                      style={{ height: "50px", padding: 10, fontSize: 15,marginTop:5 }}
                    />
                  </FormControl>
                  <FormControl sx={{ width: "28rem", p: 3 }}>
                    <Typography variant="caption" sx={{ fontWeight: 700, color: '#0F172A', mb: 1, display: 'block' }}>
                      Prefixo de Faturas(FT)<span style={{ color: "red" }}>*</span>
                    </Typography>
                    <input
                      type="number"
                      placeholder="FT"
                      style={{ height: "50px", padding: 10, fontSize: 15,marginTop:5 }}
                    />
                  </FormControl>
                  <FormControl sx={{ width: "28rem", p: 3 }}>
                    <Typography variant="caption" sx={{ fontWeight: 700, color: '#0F172A', mb: 1, display: 'block' }}>
                      Prefixo de Fatura-Recebo(FR)<span style={{ color: "red" }}>*</span>
                    </Typography>
                    <input
                      placeholder="FR"
                      style={{ height: "50px", padding: 10, fontSize: 15,marginTop:5 }}
                    />
                  </FormControl>
                </Grid>
                <Grid sx={{display:"flex",justifyContent:"end",mr:3}}>
                   <Button variant='outlined' sx={{background:"#083927", color:"#fff", textTransform: "none"}}>
                    Guardar Definições
                   </Button>
                </Grid>
              </Card>
            </Grid>
    </div>
  )
}
