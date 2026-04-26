import React, { useState } from "react";
import {
  Box,
  TextField,
  Typography,
  Grid,
  MenuItem,
  ToggleButtonGroup,
  ToggleButton,
  Divider,
  Paper,
  Breadcrumbs,
  Link,
  Container,
  Button,
} from "@mui/material";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import BusinessIcon from "@mui/icons-material/Business";
import PersonIcon from "@mui/icons-material/Person";
import DescriptionIcon from "@mui/icons-material/Description";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import NavBar from "./NavBar";
import SideBar from "./SideBar";

const NovoCliente = () => {
  const [tipoCliente, setTipoCliente] = useState("B2B");

  return (
    <div>
      <NavBar />
      <Box sx={{ display: "flex" }}>
        <SideBar />
        <Box sx={{ minHeight: "100vh", py: 4, margin: "50px 110px 0 " }}>
          <Container maxWidth="lg">
            {/* 1. Breadcrumbs */}
            <Breadcrumbs
              separator={<NavigateNextIcon fontSize="small" />}
              aria-label="breadcrumb"
              sx={{ mb: 2, "& .MuiTypography-root": { fontSize: "0.85rem" } }}
            >
              <Link underline="hover" color="inherit" href="/clientes">
                Clientes
              </Link>
              <Typography color="text.primary">Novo Cliente</Typography>
            </Breadcrumbs>

            {/* 2. Título e Subtítulo */}
            <Box sx={{ mb: 4 }}>
              <Typography
                variant="h5"
                sx={{ fontWeight: 700, color: "#1e293b" }}
              >
                Adicionar Novo Cliente
              </Typography>
              <Typography variant="body2" sx={{ color: "#64748b", mt: 0.5 }}>
                Preencha os dados abaixo para registar um novo cliente no
                sistema.
              </Typography>
            </Box>

            {/* 3. Card do Formulário */}
            <Paper
              elevation={0}
              sx={{
                p: { xs: 2, md: 5 },
                borderRadius: 3,
                border: "1px solid #e2e8f0",
              }}
            >
              {/* Tipo de Cliente */}
              <Typography
                variant="subtitle2"
                gutterBottom
                sx={{ fontWeight: 600, mb: 1.5 }}
              >
                Tipo de Cliente <span style={{ color: "#ef4444" }}>*</span>
              </Typography>
              <ToggleButtonGroup
                value={tipoCliente}
                exclusive
                onChange={(e, val) => val && setTipoCliente(val)}
                sx={{
                  mb: 5,
                  gap: 2,
                  "& .MuiToggleButton-root": {
                    border: "1px solid #e2e8f0 !important",
                    borderRadius: "8px !important",
                    textTransform: "none",
                    px: 3,
                    "&.Mui-selected": {
                      bgcolor: "#eff6ff",
                      color: "#083927",
                      borderColor: "#083927 !important",
                    },
                  },
                }}
              >
                <ToggleButton value="B2B">
                  <BusinessIcon sx={{ mr: 1, fontSize: 20 }} /> Empresa (B2B)
                </ToggleButton>
                <ToggleButton value="B2C">
                  <PersonIcon sx={{ mr: 1, fontSize: 20 }} /> Particular (B2C)
                </ToggleButton>
              </ToggleButtonGroup>

              {/* Seção: Informações Gerais */}
              <SectionHeader
                icon={<DescriptionIcon />}
                title="Informações Gerais"
              />
              <Grid container spacing={3} sx={{ mb: 5 }}>
                <Grid item xs={12}>
                  <Label>Nome Completo *</Label>
                  <TextField
                    fullWidth
                    placeholder="Ex: João Manuel António"
                    size="small"
                    sx={{width:"20rem"}}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <Label>NIF / N.º de Identificação *</Label>
                  <TextField
                    fullWidth
                    placeholder="Ex: 000000000LA000"
                    size="small"
                    sx={{width:"20rem"}}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <Label>Código de Cliente</Label>
                  <TextField
                    fullWidth
                    placeholder="C-000257 (Gerado automaticamente)"
                    size="small"
                    disabled
                    sx={{width:"19rem"}}
                  />
                </Grid>
              </Grid>

              {/* Seção: Contactos e Morada */}
              <SectionHeader
                icon={<LocationOnIcon />}
                title="Contactos e Morada"
              />
              <Grid container spacing={3} sx={{ mb: 5 }}>
                <Grid item xs={12} md={6}>
                  <Label>Email *</Label>
                  <TextField
                    fullWidth
                    placeholder="Ex: contacto@cliente.com"
                    size="small"
                    sx={{width:"17rem"}}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <Label>Telefone / Telemóvel</Label>
                  <TextField
                    fullWidth
                    placeholder="Ex: +244 900 000 000"
                    size="small"
                  />
                </Grid>
                <Grid item xs={12}>
                  <Label>Morada Completa</Label>
                  <TextField
                    fullWidth
                    placeholder="Rua, Bairro, Edifício..."
                    size="small"
                    sx={{width:"11rem"}}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <Label>Cidade / Província *</Label>
                  <TextField
                    select
                    fullWidth
                    defaultValue="Luanda"
                    size="small"
                  >
                    <MenuItem value="Luanda">Luanda</MenuItem>
                    <MenuItem value="cuanza norte">C.Norte</MenuItem>
                    <MenuItem value="bengo">Bengo</MenuItem>
                    <MenuItem value="moxico">Moxico</MenuItem>
                    <MenuItem value="cabinda">Cabinda</MenuItem>
                    <MenuItem value="cunene">Cunene</MenuItem>
                    <MenuItem value="huila">Huíla</MenuItem>
                    <MenuItem value="lunda sul">L.Sul</MenuItem>
                    <MenuItem value="lunda norte">L.Norte</MenuItem>
                    <MenuItem value="uige">Uíge</MenuItem>
                    <MenuItem value="namibe">Namibe</MenuItem>
                    <MenuItem value="cuando">Cuando</MenuItem>
                    <MenuItem value="cubango">Cubango</MenuItem>
                    <MenuItem value="benguela">Benguela</MenuItem>
                  </TextField>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Label>País *</Label>
                  <TextField
                    select
                    fullWidth
                    defaultValue="Angola"
                    size="small"
                  >
                    <MenuItem value="Angola">Angola</MenuItem>
                    <MenuItem value="portugal">Portugal</MenuItem>
                    <MenuItem value="africa do sul">A.Sul</MenuItem>
                    <MenuItem value="moçambique">Moz</MenuItem>
                    <MenuItem value="namibia">Namibia</MenuItem>
                  </TextField>
                </Grid>
              </Grid>

              {/* Seção: Informações Fiscais */}
              <SectionHeader
                icon={<AccountBalanceIcon />}
                title="Informações Fiscais & Comerciais"
              />
              <Grid container spacing={3} sx={{display:"flex",justifyContent:"space-between"}}>
                <Grid item xs={12} md={6}>
                  <Label>Regime de IVA</Label>
                  <TextField
                    select
                    fullWidth
                    defaultValue="geral"
                    size="small"
                    sx={{width:"18rem"}}
                  >
                    <MenuItem value="geral">
                      Regime Geral
                    </MenuItem>
                  </TextField>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Label>Desconto Comercial Padrão (%)</Label>
                  <TextField
                    fullWidth
                    type="number"
                    defaultValue="0"
                    size="small"
                  />
                </Grid>
                <Grid item xs={12}>
                  <Label>Motivo de Isenção (Caso aplicável)</Label>
                  <TextField
                    select
                    defaultValue=""
                    size="small"
                    displayEmpty
                    disabled
                    sx={{width:"13em"}}
                  >
                    <MenuItem value="" disabled>
                      Selecione o motivo de isenção de IVA
                    </MenuItem>
                  </TextField>
                </Grid>
              </Grid>
              <br/>
              <Grid container spacing={3}>
                <Grid item xs={12} sx={{ width: "60vw" }}>
                  <Label>Observações Internas</Label>
                  <TextField
                    sx={{width:"62rem"}}
                    multiline
                    rows={4}
                    placeholder="Notas adicionais sobre o cliente..."
                  />
                </Grid>
              </Grid>
              <Box
                sx={{
                  marginTop: "20px",
                  display: "flex",
                  justifyContent: "space-between",
                  marginRight: "55px",
                }}
              >
                <div></div>
                <Box sx={{display:"flex",gap:3,ml:"47.5rem"}}>
                  <Button
                    variant=""
                    sx={{ background: "#0B6E4F", color: "#fff" }}
                  >
                    Cancelar
                  </Button>
                  <Button
                    variant=""
                    sx={{ background: "#0B6E4F", color: "#fff" }}
                  >
                    Guardar
                  </Button>
                </Box>
              </Box>
            </Paper>
          </Container>
        </Box>
      </Box>
    </div>
  );
};

// Componentes Auxiliares para manter o código limpo
const SectionHeader = ({ icon, title }) => (
  <Box sx={{ mb: 3 }}>
    <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
      {React.cloneElement(icon, {
        sx: { fontSize: 20, color: "#64748b", mr: 1 },
      })}
      <Typography
        variant="subtitle1"
        sx={{ fontWeight: 700, color: "#334155" }}
      >
        {title}
      </Typography>
    </Box>
    <Divider />
  </Box>
);

const Label = ({ children }) => (
  <Typography
    variant="body2"
    sx={{ mb: 0.8, fontWeight: 500, color: "#334155" }}
  >
    {children}
  </Typography>
);

export default NovoCliente;
