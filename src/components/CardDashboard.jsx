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
import CreditCardOutlinedIcon from '@mui/icons-material/CreditCardOutlined';
import HighlightOffOutlinedIcon from '@mui/icons-material/HighlightOffOutlined';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import PaymentsOutlinedIcon from '@mui/icons-material/PaymentsOutlined';
export default function CardDashboard() {
  return (
    <div style={{ display: "flex", gap: 23 }}>
      <Box>
        <Card sx={{ minWidth: 336,p:2 }}>
          <CardContent>
            <Box display={"flex"} justifyContent={"space-between"} > 
              <Typography sx={{ fontSize: '1rem', color: '#64748b' }}>Faturação Bruta </Typography>
              <DescriptionOutlinedIcon sx={{ fontSize: '2rem', color: '#64748b' }}/>
            </Box>
            <Box >
                <h2>Kz 18.450.000</h2>
            </Box>
          </CardContent>
        </Card>
      </Box>
     <Box>
        <Card sx={{ minWidth: 336,p:2 }}>
          <CardContent>
            <Box display={"flex"} justifyContent={"space-between"} > 
              <Typography sx={{ fontSize: '1rem', color: '#64748b' }}>IVA a Pagar(14%)</Typography>
              <PaymentsOutlinedIcon sx={{ fontSize: '2rem', color: '#64748b' }}/>
            </Box>
            <Box >
                <h2>Kz 2.583.000</h2>
            </Box>
          </CardContent>
        </Card>
      </Box>
       <Box>
        <Card sx={{ minWidth: 336,p:2 }}>
          <CardContent>
            <Box display={"flex"} justifyContent={"space-between"} > 
              <Typography sx={{ fontSize: '1rem', color: '#64748b' }}>Total Impostos</Typography>
              <CreditCardOutlinedIcon sx={{ fontSize: '2rem', color: '#64748b' }}/>
            </Box>
            <Box sx={{color:"#ff250d"}}>
                <h2>Kz 3.105.000</h2>
            </Box>
          </CardContent>
        </Card>
      </Box>
       <Box>
        <Card sx={{ minWidth: 336 ,p:2}}>
          <CardContent>
            <Box display={"flex"} justifyContent={"space-between"} > 
              <Typography sx={{ fontSize: '1rem', color: '#64748b' }}>Lucro Retido</Typography>
             <AccountBalanceWalletOutlinedIcon sx={{ fontSize: '2rem', color: '#64748b' }}/>
            </Box>
            <Box >
               <h2>Kz 15.345.000</h2>
            </Box>
          </CardContent>
        </Card>
      </Box>
    </div>
  );
}
