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
import AccountBalanceOutlinedIcon from '@mui/icons-material/AccountBalanceOutlined';
import ApprovalOutlinedIcon from '@mui/icons-material/ApprovalOutlined';
import TrendingUpOutlinedIcon from '@mui/icons-material/TrendingUpOutlined';
export default function CardRelatorio() {
  return (
    <div style={{ display: "flex", gap: 23 }}>
      <Box>
        <Card   sx={{ minWidth: 336,p:2 }}>
          <CardContent>
            <Box display={"flex"} justifyContent={"space-between"} > 
              <Typography sx={{ fontSize: '1rem', color: '#64748b' }}>IVA a Liquidar(14%)</Typography>
              <AccountBalanceOutlinedIcon sx={{ fontSize: '2rem'}}/>
            </Box>
            <Box >
                <h2>Kz 1.250.000</h2>
            </Box>
          </CardContent>
        </Card>
      </Box>
     <Box>
        <Card   sx={{ minWidth: 336,p:2 }}>
          <CardContent>
            <Box display={"flex"} justifyContent={"space-between"} > 
              <Typography sx={{ fontSize: '1rem', color: '#64748b' }}>IRT Retido</Typography>
              <PeopleAltOutlinedIcon sx={{fontSize: '2rem'}}/>
            </Box>
            <Box >
                <h2>Kz 450.000</h2>
            </Box>
          </CardContent>
        </Card>
      </Box>
       <Box>
        <Card  sx={{ minWidth: 336,p:2 }}>
          <CardContent>
            <Box display={"flex"} justifyContent={"space-between"} > 
              <Typography sx={{ fontSize: '1rem', color: '#64748b' }}>Imposto de Selo(1%)</Typography>
               <ApprovalOutlinedIcon sx={{fontSize: '2rem'}}/>
            </Box>
            <Box>
                <h2>Kz 85.000</h2>
            </Box>
          </CardContent>
        </Card>
      </Box>
       <Box>
        <Card sx={{ minWidth: 341,p:2 }}>
          <CardContent>
            <Box display={"flex"} justifyContent={"space-between"} > 
              <Typography sx={{ fontSize: '1rem', color: '#64748b' }}>Lucros Retidos</Typography>
               <TrendingUpOutlinedIcon sx={{fontSize: '2rem'}}/>
            </Box>
            <Box >
               <h2>Kz 12.785.000</h2>
            </Box>
          </CardContent>
        </Card>
      </Box>
    </div>
  );
}
