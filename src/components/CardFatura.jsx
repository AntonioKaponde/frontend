import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Typography,
} from "@mui/material";
import React from "react";
import PaymentOutlinedIcon from "@mui/icons-material/PaymentOutlined";
import AccessTimeOutlinedIcon from '@mui/icons-material/AccessTimeOutlined';
import WarningOutlinedIcon from '@mui/icons-material/WarningOutlined';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
export default function CardFatura() {
  return (
    <div style={{ display: "flex", gap: 23 }}>
      <Box>
        <Card  sx={{ minWidth: 336,p:2 }}>
          <CardContent>
            <Box display={"flex"} justifyContent={"space-between"} > 
              <Typography sx={{ fontSize: '1rem', color: '#64748b' }}>Faturado (Novembro) </Typography>
              <PaymentOutlinedIcon sx={{ fontSize: '2rem', color: '#64748b' }}/>
            </Box>
            <Box >
                <h2>kz 20.000.000</h2>
            </Box>
          </CardContent>
        </Card>
      </Box>
     <Box>
        <Card  sx={{ minWidth: 336,p:2 }}>
          <CardContent>
            <Box display={"flex"} justifyContent={"space-between"} > 
              <Typography sx={{ fontSize: '1rem', color: '#64748b' }}>Por Receber </Typography>
              <AccessTimeOutlinedIcon sx={{ fontSize: '2rem', color: '#64748b' }}/>
            </Box>
            <Box >
                <h2>kz 20.000.000</h2>
            </Box>
          </CardContent>
        </Card>
      </Box>
       <Box>
        <Card  sx={{ minWidth: 336,p:2 }}>
          <CardContent>
            <Box display={"flex"} justifyContent={"space-between"} > 
              <Typography sx={{ fontSize: '1rem', color: '#64748b' }}>Vencido </Typography>
              <WarningOutlinedIcon sx={{ fontSize: '2rem', color: '#64748b' }}/>
            </Box>
            <Box sx={{color:"red"}}>
                <h2>kz 20.000.000</h2>
            </Box>
          </CardContent>
        </Card>
      </Box>
       <Box>
        <Card  sx={{ minWidth: 341,p:2 }}>
          <CardContent>
            <Box display={"flex"} justifyContent={"space-between"} > 
              <Typography sx={{ fontSize: '1rem', color: '#64748b' }}>Nota de Crédito </Typography>
              <DescriptionOutlinedIcon sx={{ fontSize: '2rem', color: '#64748b' }}/>
            </Box>
            <Box >
               <h2>Kz 200.000.000</h2>
            </Box>
          </CardContent>
        </Card>
      </Box>
    </div>
  );
}
