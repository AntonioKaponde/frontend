import {
  Avatar,
  Box,
  Card,
  Divider,
  FormControl,
  Grid,
  IconButton,
  TextField,
  Typography,
} from "@mui/material";
import React, { useState } from "react";
import PhotoCamera from "@mui/icons-material/PhotoCamera";

export default function PerfilEmpresa() {
  const [imagem, setImagem] = useState(null);

  const handleChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImagem(URL.createObjectURL(file));
    }
  };
  return (
    <div>
      <Grid container spacing={2}>
        <Card sx={{ p: 4, width: "60em", ml: 10 }}>
          <Box>
            <Typography sx={{ fontWeight: "bold", mb: 2, fontSize: 20 }}>
              Perfil da Empresa
            </Typography>
          </Box>
          <Divider />
          {/**Logotipo da empresa caso é aplicável ou necessário */}
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              mt: 3,
            }}
          >
            <Avatar
              src={imagem}
              sx={{ width: 100, height: 100 }}
              variant="square"
            />

            <input
              type="file"
              onChange={handleChange}
              style={{ margin: "15px" }}
            />
            <Typography
              sx={{ fontSize: "0.7rem", color: "rgb(141, 141, 141)" }}
            >
              PNG,JPG,Tamanho máximo:2MB
            </Typography>
          </Box>
          <Grid sx={{ alignItems: "center" }}>
            <FormControl sx={{ width: "56rem", p: 3 }}>
              <label>
                Nome da Empresa<span style={{ color: "red" }}>*</span>
              </label>
              <input
                type="text"
                placeholder="AngoFatura,Lda"
                style={{ height: "50px", padding: 10, fontSize: 15,marginTop:5 }}
              />
            </FormControl>
            <FormControl sx={{ width: "28rem", p: 3 }}>
              <label>
                NIF(Número de identificação Fiscal)
                <span style={{ color: "red" }}>*</span>
              </label>
              <input
                type="number"
                placeholder="5417283921"
                style={{ height: "50px", padding: 10, fontSize: 15,marginTop:5 }}
              />
            </FormControl>
            <FormControl sx={{ width: "28rem", p: 3 }}>
              <label>
                Capital social(Kz)<span style={{ color: "red" }}>*</span>
              </label>
              <input
                type="number"
                placeholder="10.000.000.000"
                style={{ height: "50px", padding: 10, fontSize: 15,marginTop:5 }}
              />
            </FormControl>
            <FormControl sx={{ width: "28rem", p: 3 }}>
              <label>
                Telefone<span style={{ color: "red" }}>*</span>
              </label>
              <input
                type="number"
                placeholder="+244 923 000 000"
                style={{ height: "50px", padding: 10, fontSize: 15,marginTop:5 }}
              />
            </FormControl>
            <FormControl sx={{ width: "28rem", p: 3 }}>
              <label>
                E-mail de Conta<span style={{ color: "red" }}>*</span>
              </label>
              <input
                placeholder="geral@angofatura.co.ao"
                style={{ height: "50px", padding: 10, fontSize: 15,marginTop:5 }}
              />
            </FormControl>
            <FormControl sx={{ width: "56rem", p: 3 }}>
              <label>
                Endereço Sede<span style={{ color: "red" }}>*</span>
              </label>
              <input
                placeholder="Rua da Missão, nº14,2ºAndar,Luanda"
                style={{ height: "50px", padding: 10, fontSize: 15,marginTop:5 }}
              />
            </FormControl>
          </Grid>
        </Card>
      </Grid>
    </div>
  );
}
