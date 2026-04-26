import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Typography,
} from "@mui/material";
import React from "react";
import PeopleAltOutlinedIcon from '@mui/icons-material/PeopleAltOutlined';
import AccountBalanceWalletOutlinedIcon from '@mui/icons-material/AccountBalanceWalletOutlined';
import PermIdentityOutlinedIcon from '@mui/icons-material/PermIdentityOutlined';
import ReportGmailerrorredOutlinedIcon from '@mui/icons-material/ReportGmailerrorredOutlined';
export default function CardCliente() {
  return (
    <div style={{ display: "flex", gap: 23 }}>
      <Box>
        <Card   sx={{ minWidth: 336,p:2 }}>
          <CardContent>
            <Box display={"flex"} justifyContent={"space-between"} > 
              <Typography sx={{ fontSize: '1rem', color: '#64748b' }}>Total de Clientes</Typography>
              <PeopleAltOutlinedIcon sx={{ fontSize: '2rem'}}/>
            </Box>
            <Box >
                <h2>256</h2>
            </Box>
          </CardContent>
        </Card>
      </Box>
     <Box>
        <Card   sx={{ minWidth: 336,p:2 }}>
          <CardContent>
            <Box display={"flex"} justifyContent={"space-between"} > 
              <Typography sx={{ fontSize: '1rem', color: '#64748b' }}>Clientes Ativos</Typography>
              <PermIdentityOutlinedIcon sx={{color:"green", fontSize: '2rem'}}/>
            </Box>
            <Box >
                <h2>210</h2>
            </Box>
          </CardContent>
        </Card>
      </Box>
       <Box>
        <Card  sx={{ minWidth: 336,p:2 }}>
          <CardContent>
            <Box display={"flex"} justifyContent={"space-between"} > 
              <Typography sx={{ fontSize: '1rem', color: '#64748b' }}>Clientes com Dívidas</Typography>
               <ReportGmailerrorredOutlinedIcon sx={{color:"orange", fontSize: '2rem'}}/>
            </Box>
            <Box sx={{color:"orange"}}>
                <h2>42</h2>
            </Box>
          </CardContent>
        </Card>
      </Box>
       <Box>
        <Card sx={{ minWidth: 341,p:2 }}>
          <CardContent>
            <Box display={"flex"} justifyContent={"space-between"} > 
              <Typography sx={{ fontSize: '1rem', color: '#64748b' }}>Total em Dívida</Typography>
               <AccountBalanceWalletOutlinedIcon sx={{color:"red", fontSize: '2rem'}}/>
            </Box>
            <Box >
               <h2>Kz 12.5M</h2>
            </Box>
          </CardContent>
        </Card>
      </Box>
    </div>
  );
}
