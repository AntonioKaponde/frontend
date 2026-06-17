import React, { useEffect, useState } from 'react';
import {
  Box, Card, Typography, Select, MenuItem, FormControl, Button, Grid,
  Alert, List, ListItem, ListItemIcon, ListItemText, Stack, CircularProgress,
} from "@mui/material";
import {
  FileDownload as FileDownloadIcon,
  CheckCircleOutline as CheckCircleIcon,
  ErrorOutline as ErrorIcon,
  DescriptionOutlined as FileIcon,
} from "@mui/icons-material";
import { faturasApi } from "../api";
import { ANO_REFERENCIA, MESES_COMPLETOS, agruparFaturasPorMes, formatData } from "../utils/formatters";

const CardFicheiro = () => {
  const [ano, setAno] = useState(ANO_REFERENCIA);
  const [mes, setMes] = useState(MESES_COMPLETOS[new Date().getMonth()]);
  const [grupos, setGrupos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    faturasApi.listar().then((faturas) => {
      setGrupos(agruparFaturasPorMes(faturas));
    }).finally(() => setLoading(false));
  }, []);

  const ficheirosAno = grupos.filter((g) => g.chave.startsWith(String(ano)));
  const ultimoGrupo = grupos[0];

  const exportar = () => {
    const mesIndex = MESES_COMPLETOS.indexOf(mes) + 1;
    const chave = `${ano}-${String(mesIndex).padStart(2, '0')}`;
    const grupo = grupos.find((g) => g.chave === chave);
    alert(
      grupo
        ? `SAF-T ${mes} ${ano}: ${grupo.docs} documento(s), total ${grupo.total.toLocaleString('pt-AO')} Kz`
        : `Sem faturas registadas para ${mes} ${ano}.`,
    );
  };

  return (
    <Box sx={{ bgcolor: "#f5f7fa" }}>
      <Grid container spacing={1} sx={{ maxWidth: 1100 }}>
        <Box sx={{ display: "flex", gap: 5 }}>
          <Grid item xs={12} md={6}>
            <Card sx={{ p: 5, borderRadius: 2, boxShadow: "0 2px 10px rgba(0,0,0,0.05)", display: "flex", flexDirection: "column", height: "435px", width: "40rem" }}>
              <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
                <FileIcon sx={{ color: "#083927", mr: 1 }} />
                <Typography variant="h6" fontWeight="bold">Gerar Ficheiro SAF-T</Typography>
              </Box>
              <Typography variant="body2" color="textSecondary" sx={{ mb: 3 }}>
                Selecione o período para exportação do ficheiro XML formatado para a AGT.
              </Typography>

              <Grid container spacing={2} sx={{ display: "flex", justifyContent: "space-between" }}>
                <Grid item xs={6}>
                  <Typography variant="caption" fontWeight="bold">Ano</Typography>
                  <FormControl fullWidth size="small" sx={{ mt: 1 }}>
                    <Select value={ano} onChange={(e) => setAno(e.target.value)}>
                      {[2026, 2025, 2024, 2023].map((y) => (
                        <MenuItem key={y} value={y}>{y}</MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="caption" fontWeight="bold">Mês</Typography>
                  <FormControl fullWidth size="small" sx={{ mt: 1 }}>
                    <Select value={mes} onChange={(e) => setMes(e.target.value)}>
                      {MESES_COMPLETOS.map((m) => (
                        <MenuItem key={m} value={m}>{m}</MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} sx={{ mt: 1 }}>
                  <Typography variant="caption" fontWeight="bold">Versão do Esquema XML</Typography>
                  <FormControl size="small" sx={{ mt: 1, width: "596px" }}>
                    <Select defaultValue="1.01" disabled sx={{ bgcolor: "#f0f2f5" }}>
                      <MenuItem value="1.01">1.01_01 (Última versão AGT)</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
              </Grid>

              <Button
                variant="contained"
                startIcon={<FileDownloadIcon />}
                onClick={exportar}
                sx={{ mt: 2, py: 1.5, textTransform: "none", fontWeight: "bold", borderRadius: 2, background: "#083927", width: "596px" }}
              >
                Exportar Ficheiro XML
              </Button>
            </Card>
          </Grid>

          <Grid item xs={12} md={6} sx={{ ml: 38 }}>
            <Alert severity="warning" icon={<ErrorIcon sx={{ color: "#d32f2f" }} />} sx={{ bgcolor: "#ff9800", color: "#fff", mb: 3, borderRadius: 2, "& .MuiAlert-icon": { color: "#fff" } }}>
              <Typography variant="subtitle2" fontWeight="bold">Aviso de Submissão</Typography>
              O ficheiro SAF-T referente ao mês selecionado deve ser submetido no Portal do Contribuinte dentro do prazo legal.
            </Alert>

            <Grid container spacing={2} sx={{ mb: 3 }}>
              <Stack direction={"row"} sx={{ display: "flex", gap: 2 }}>
                <Grid item xs={6}>
                  <Card sx={{ p: "20px", paddingRight: "92px", borderRadius: 2 }}>
                    <Typography variant="caption" color="textSecondary">Ficheiros Gerados ({ano})</Typography>
                    <Typography variant="h4" fontWeight="bold" sx={{ mt: 1 }}>
                      {loading ? '...' : ficheirosAno.length}
                    </Typography>
                  </Card>
                </Grid>
                <Grid item xs={6}>
                  <Card sx={{ p: "15px", paddingRight: "100px", borderRadius: 2 }}>
                    <Typography variant="caption" color="textSecondary">Última Emissão</Typography>
                    <Typography variant="subtitle1" fontWeight="bold" sx={{ mt: 1 }}>
                      {ultimoGrupo ? formatData(ultimoGrupo.ultimaEmissao) : '-'}
                    </Typography>
                    <Typography variant="caption" color="textSecondary">
                      {ultimoGrupo ? `${ultimoGrupo.docs} documento(s)` : 'Sem registos'}
                    </Typography>
                  </Card>
                </Grid>
              </Stack>
            </Grid>

            <Card sx={{ borderRadius: 2, p: 1, height: "10rem" }}>
              <Typography variant="subtitle2" fontWeight="bold" sx={{ mb: 2, margin: "0 20px" }}>
                Checklist de Conformidade
              </Typography>
              <List dense sx={{ p: 0, textAlign: "center" }}>
                {[
                  "Assinatura digital de faturas ativa (RSA)",
                  "Série de documentos comunicada à AGT",
                  "Tipos de impostos parametrizados",
                ].map((text, index) => (
                  <ListItem key={index} sx={{ px: 0, margin: "0 20px" }}>
                    <ListItemIcon sx={{ minWidth: 30 }}>
                      <CheckCircleIcon sx={{ color: "#083927", fontSize: 18 }} />
                    </ListItemIcon>
                    <ListItemText primary={text} primaryTypographyProps={{ variant: "body2", color: "textSecondary" }} />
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
