import React from "react";
import {
  Box,
  Card,
  Typography,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Button,
  Grid,
  Alert,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Stack,
} from "@mui/material";
import {
  FileDownload as FileDownloadIcon,
  CheckCircleOutline as CheckCircleIcon,
  ErrorOutline as ErrorIcon,
  DescriptionOutlined as FileIcon,
} from "@mui/icons-material";

const CardFicheiro = () => {
  return (
    <Box sx={{bgcolor: "#f5f7fa"}}>
      <Grid
        container
        spacing={1}
        sx={{ maxWidth: 1100}}
      >
        {/* Coluna Esquerda: Formulário de Geração p: 4,*/}
        <Box sx={{ display: "flex",gap:5}}>
          <Grid item xs={12} md={6} >
            <Card
              sx={{
                p: 5,
                borderRadius: 2,
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                display: "flex",
                flexDirection: "column",
                height:"435px",
                width:"40rem"
                
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", mb: 3}}>
                <FileIcon sx={{ color: "#083927", mr: 1 }} />
                <Typography variant="h6" fontWeight="bold">
                  Gerar Ficheiro SAF-T
                </Typography>
              </Box>
              <Typography variant="body2" color="textSecondary" sx={{ mb: 3 }}>
                Selecione o período para exportação do ficheiro XML formatado
                para a AGT.
              </Typography>

              <Grid container spacing={2} sx={{display:"flex", justifyContent:"space-between"}}>
                <Grid item xs={6}>
                  <Typography variant="caption" fontWeight="bold">
                    Ano
                  </Typography>
                  <FormControl fullWidth size="small" sx={{ mt: 1 }}>
                    <Select defaultValue={2025}>
                      <MenuItem value={2025}>2025</MenuItem>
                      <MenuItem value={2024}>2024</MenuItem>
                      <MenuItem value={2023}>2023</MenuItem>
                      <MenuItem value={2022}>2022</MenuItem>
                      <MenuItem value={2021}>2021</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>

                <Grid item xs={6}>
                  <Typography variant="caption" fontWeight="bold">
                    Mês
                  </Typography>
                  <FormControl fullWidth size="small" sx={{ mt: 1 }}>
                    <Select defaultValue="Janeiro">
                      <MenuItem value="Janeiro">Janeiro</MenuItem>
                      <MenuItem value="Fevereiro">Fevereiro</MenuItem>
                      <MenuItem value="Março">Março</MenuItem>
                      <MenuItem value="Abril">Abril</MenuItem>
                      <MenuItem value="Maio">Maio</MenuItem>
                      <MenuItem value="Junho">Junho</MenuItem>
                      <MenuItem value="Julho">Julho</MenuItem>
                      <MenuItem value="Agosto">Agosto</MenuItem>
                      <MenuItem value="Setembro">Setembro</MenuItem>
                      <MenuItem value="Outubro">Outubro</MenuItem>
                      <MenuItem value="Novembro">Novembro</MenuItem>
                      <MenuItem value="Dezembro">Dezembro</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>


                <Grid item xs={6}>
                 <Stack direction={"column"} sx={{marginTop:"5px"}}>
                     <Typography variant="caption" fontWeight="bold">
                    Tipo de Ficheiro
                  </Typography>
                  <FormControl  size="small" sx={{ mt: 1,width:"175px" }}>
                    <Select defaultValue="faturacao">
                      <MenuItem value="faturacao">Faturação (Global)</MenuItem>
                    </Select>
                  </FormControl>
                 </Stack>
                </Grid>

                <Grid item xs={12} sx={{ mt: 1 }}>
                  <Typography variant="caption" fontWeight="bold">
                    Versão do Esquema XML
                  </Typography>
                  <FormControl size="small" sx={{ mt: 1,width:"596px" }}>
                    <Select
                      defaultValue="1.01"
                      disabled
                      sx={{ bgcolor: "#f0f2f5" }}
                    >
                      <MenuItem value="1.01">
                        1.01_01 (Última versão AGT)
                      </MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
              </Grid>

              <Button
                
                variant="contained"
                startIcon={<FileDownloadIcon />}
                sx={{
                  mt: 2,
                  py: 1.5,
                  textTransform: "none",
                  fontWeight: "bold",
                  borderRadius: 2,
                  background:"#083927",
                  width:"596px" 

                }}
              >
                Exportar Ficheiro XML
              </Button>
            </Card>
          </Grid>

          {/* Coluna Direita: Alertas e Status */}
          <Grid item xs={12} md={6} sx={{ml:38}}>
            {/* Alerta de Submissão */}
            <Alert
              severity="warning"
              icon={<ErrorIcon sx={{ color: "#d32f2f" }} />}
              sx={{
                bgcolor: "#ff9800",
                color: "#fff",
                mb: 3,
                borderRadius: 2,
                "& .MuiAlert-icon": { color: "#fff" },
              }}
            >
              <Typography variant="subtitle2" fontWeight="bold">
                Aviso de Submissão
              </Typography>
              O ficheiro SAF-T referente ao mês de Setembro ainda não foi
              marcado como submetido no Portal do Contribuinte. O prazo legal
              termina a 31 de Outubro.
            </Alert>

            {/* Cards de Info Rápida */}
            <Grid container spacing={2} sx={{ mb: 3 }}>
              <Stack direction={"row"} sx={{display:"flex", gap:2}}>
                <Grid item xs={6}>
                <Card sx={{ p:"20px", paddingRight:"92px" , borderRadius: 2}}>
                  <Typography variant="caption" color="textSecondary">
                    Ficheiros Gerados (2024)
                  </Typography>
                  <Typography variant="h4" fontWeight="bold" sx={{ mt: 1 }}>
                    9
                  </Typography>
                </Card>
              </Grid>
              <Grid item xs={6}>
                <Card sx={{p:"15px", paddingRight:"100px" , borderRadius: 2}}>
                  <Typography variant="caption" color="textSecondary">
                    Última Geração
                  </Typography>
                  <Typography
                    variant="subtitle1"
                    fontWeight="bold"
                    sx={{ mt: 1 }}
                  >
                    05 Out 2024
                  </Typography>
                  <Typography variant="caption" color="textSecondary">
                    Por: Antonio Caponde
                  </Typography>
                </Card>
              </Grid>
              </Stack>
            </Grid>

            {/* Checklist de Conformidade */}
            <Card sx={{ borderRadius: 2,p:1,height:"10rem" }}>
              <Typography variant="subtitle2" fontWeight="bold" sx={{ mb: 2,margin:"0 20px" }}>
                Checklist de Conformidade
              </Typography>
              <List dense sx={{ p: 0,textAlign:"center"}}>
                {[
                  "Assinatura digital de faturas ativa (RSA)",
                  "Série de documentos comunicada à AGT",
                  "Tipos de impostos parametrizados",
                ].map((text, index) => (
                  <ListItem key={index} sx={{ px: 0 ,margin:"0 20px"}}>
                    <ListItemIcon sx={{ minWidth: 30 }}>
                      <CheckCircleIcon
                        sx={{ color: "#083927", fontSize: 18 }}
                      />
                    </ListItemIcon>
                    <ListItemText
                      primary={text}
                      primaryTypographyProps={{
                        variant: "body2",
                        color: "textSecondary",
                      }}
                    />
                  </ListItem>
                ))}
              </List>
            </Card>
          </Grid>
        </Box>
      </Grid>
    </Box>
  );
};

export default CardFicheiro;
