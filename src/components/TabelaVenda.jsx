import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { FormControl, MenuItem, Select, TextField } from "@mui/material";

const rows = [
  {
    qtd: "42",
    preco: "450.000",
    desc: "5,0",
    taxa: "14%",
    total: "18.900.000",
  },
  {
    qtd: "2",
    preco: "250.000",
    desc: "8,0",
    taxa: "14%",
    total: "500.000",
  },
  {
    qtd: "6",
    preco: "350.000",
    desc: "5,0",
    taxa: "14%",
    total: "2.100.000",
  },
  {
    qtd: "10",
    preco: "40.000",
    desc: "6,0",
    taxa: "14%",
    total: "400.000",
  },
];

export default function TabelaVenda() {
  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 700 }} aria-label="customized table">
        <TableHead>
          <TableRow
            sx={{
              fontWeight: "600",
              bgcolor: "#f1f5f9",
              fontSize: "0.75rem",
            }}
          >
            <TableCell
              sx={{
                fontWeight: "600",

                fontSize: "0.75rem",
              }}
            >
              Artigo/Descrição
            </TableCell>
            <TableCell
              sx={{
                fontWeight: "600",

                fontSize: "0.75rem",
              }}
              align="right"
            >
              Qtd
            </TableCell>
            <TableCell
              sx={{
                fontWeight: "600",

                fontSize: "0.75rem",
              }}
              align="right"
            >
              Preço Unit.(Kz)
            </TableCell>
            <TableCell
              sx={{
                fontWeight: "600",

                fontSize: "0.75rem",
              }}
              align="right"
            >
              Desc %
            </TableCell>
            <TableCell
              sx={{
                fontWeight: "600",

                fontSize: "0.75rem",
              }}
              align="right"
            >
              Taxa (IVA)
            </TableCell>
            <TableCell
              sx={{
                fontWeight: "600",

                fontSize: "0.75rem",
              }}
              align="right"
            >
              Total Líquido (Kz)
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.artigo} hover>
              <TableCell component="th" scope="row">
               <FormControl>
                <Select  defaultValue={""} sx={{height:"30px",width:"25rem",outline:"none"}}>
                    <MenuItem value="LaptTop">LapTop HP ProBook 450 G8 (Core i7, 16GB RAM)</MenuItem>
                    <MenuItem value="Monitor">Monitor LG 27 IPS 4K UHD</MenuItem>
                    <MenuItem value="Servidor">Servidor Dell PowerEdge R740</MenuItem>
                </Select>
               </FormControl>
              </TableCell>
              <TableCell align="right">
                <FormControl>
                    <input type="text" style={{width:"70px",height:"30px",outline:"none"}}/>
                </FormControl>
              </TableCell>
              <TableCell align="right">{row.preco}</TableCell>
              <TableCell align="right">{row.desc}</TableCell>
              <TableCell align="right">{row.taxa}</TableCell>
              <TableCell align="right">{row.total}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
