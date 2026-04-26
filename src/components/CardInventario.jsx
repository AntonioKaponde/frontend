import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Typography,
} from "@mui/material";
import React from "react";
import AccountBalanceWalletOutlinedIcon from '@mui/icons-material/AccountBalanceWalletOutlined';
import ReportGmailerrorredOutlinedIcon from '@mui/icons-material/ReportGmailerrorredOutlined';
import ViewInArOutlinedIcon from '@mui/icons-material/ViewInArOutlined';
import HighlightOffOutlinedIcon from '@mui/icons-material/HighlightOffOutlined';
export default function CardInventario() {
  return (
    <div style={{ display: "flex", gap: 23 }}>
      <Box>
        <Card  sx={{ minWidth: 336,p:2 }}>
          <CardContent>
            <Box display={"flex"} justifyContent={"space-between"} > 
              <Typography sx={{ fontSize: '1rem', color: '#64748b' }}>Total de Artigos </Typography>
              <ViewInArOutlinedIcon sx={{ fontSize: '2rem', color: '#64748b' }}/>
            </Box>
            <Box >
                <h2>452</h2>
            </Box>
          </CardContent>
        </Card>
      </Box>
     <Box>
        <Card  sx={{ minWidth: 336,p:2 }}>
          <CardContent>
            <Box display={"flex"} justifyContent={"space-between"} > 
              <Typography sx={{ fontSize: '1rem', color: '#64748b' }}>Stock Baixo</Typography>
              <ReportGmailerrorredOutlinedIcon sx={{color:"orange",fontSize: '2rem'}}/>
            </Box>
            <Box >
                <h2>18</h2>
            </Box>
          </CardContent>
        </Card>
      </Box>
       <Box>
        <Card  sx={{ minWidth: 336,p:2 }}>
          <CardContent>
            <Box display={"flex"} justifyContent={"space-between"} > 
              <Typography sx={{ fontSize: '1rem', color: '#64748b' }}>Sem Stock</Typography>
              <HighlightOffOutlinedIcon sx={{color:"red",fontSize: '2rem'}}/>
            </Box>
            <Box sx={{color:"red"}}>
                <h2>5</h2>
            </Box>
          </CardContent>
        </Card>
      </Box>
       <Box>
        <Card  sx={{ minWidth: 341,p:2 }}>
          <CardContent>
            <Box display={"flex"} justifyContent={"space-between"} > 
              <Typography sx={{ fontSize: '1rem', color: '#64748b' }}>Valor em Stock</Typography>
             <AccountBalanceWalletOutlinedIcon sx={{ fontSize: '2rem', color: '#64748b' }}/>
            </Box>
            <Box >
               <h2>Kz 42.5M</h2>
            </Box>
          </CardContent>
        </Card>
      </Box>
    </div>
  );
}
