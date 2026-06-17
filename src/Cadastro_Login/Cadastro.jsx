
import {
  Box,
  Grid,
  Typography,
  TextField,
  Button,
  MenuItem,
  Checkbox,
  FormControlLabel,
  Card,
  IconButton,
  InputAdornment,
  ToggleButtonGroup,
  ToggleButton,
  Divider,
  FormControl,
  FormLabel,
  Select,
  Link
} from '@mui/material';
import {
  CorporateFare,
  Visibility,
  VisibilityOff,
  Security,
  ArrowBack
} from '@mui/icons-material';

export default function Cadastro() {

  return (
    <Grid container sx={{ minHeight: '100vh', bgcolor: '#f4f6f9' }}>
      
      {/* COLUNA ESQUERDA: Painel Informativo e Passos */}
      <Grid 
        item 
        xs={12} 
        md={5} 
        sx={{ 
          p: { xs: 4, md: 8 }, 
          display: 'flex', 
          flexDirection: 'column', 
          justifyContent: 'space-between',
          bgcolor: '#ffffff',
          borderRight: '1px solid #e0e0e0'
        }}
      >
        <Box>
          {/* Logo e Nome */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1 }}>
            <Box sx={{ bgcolor: '#083927', color: 'white', p: 0.8, borderRadius: 1.5, display: 'flex' }}>
             <Security sx={{ color: '#fff' }} />
            </Box>
            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
              Kamba Gestão
            </Typography>
          </Box>
          <Typography variant="caption" color="textSecondary" display="block" sx={{ mb: 4 }}>
            Configuração inicial da conta empresarial
          </Typography>

          {/* Badge informativa 
          <Box sx={{ display: 'inline-block', bgcolor: '#e8eaf6', px: 2, py: 0.5, borderRadius: 2, mb: 3 }}>
            <Typography variant="caption" sx={{ color: '#1a237e', fontWeight: 'bold' }}>
              ⚙️ Registo empresarial com utilizador administrador
            </Typography>
          </Box>*/}
          

          {/* Título Principal */}
          <Typography variant="h4" sx={{ fontWeight: 800, mb: 3, color: '#111111', lineHeight: 1.2 }}>
            Crie a empresa, defina o <br /> utilizador  principal e  comece a <br /> faturar com conformidade AGT.
          </Typography>

          <Typography variant="body1" color="textSecondary" sx={{ mb: 5 }}>
            Este fluxo reúne os dados da organização e do administrador responsável para acelerar <br /> a ativação do sistema de inventário e faturação.
          </Typography>

          {/* Indicadores de Passos (Lista Visual) */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            {[
              { num: 1, title: 'Dados da empresa', desc: 'Nome legal, NIF, setor, regime fiscal e contactos principais.', active: true },
              { num: 2, title: 'Administrador inicial', desc: 'Definição do utilizador responsável por faturação, inventário e permissões internas.' },
              { num: 3, title: 'Segurança e ativação', desc: 'Configuração de palavra-passe, segundo fator e preparação para emissão certificada.' }
            ].map((step) => (
              <Box key={step.num} sx={{ display: 'flex', gap: 2 }}>
                <Box sx={{ 
                  width: 32, height: 32, borderRadius: '50%', 
                  bgcolor: step.active ? '#083927' : '#e0e0e0', 
                  color: step.active ? 'white' : '#666',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontWeight: 'bold', fontSize: 14, flexShrink: 0
                }}>
                  {step.num}
                </Box>
                <Box>
                  <Typography variant="subtitle2" sx={{ fontWeight: 'bold', color: '#222' }}>
                    {step.title}
                  </Typography>
                  <Typography variant="caption" color="textSecondary">
                    {step.desc}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>

        {/* Rodapé da esquerda
        <Box sx={{ mt: 4, bgcolor: '#e8eaf6', p: 1.5, borderRadius: 1.5, textAlign: 'center' }}>
          <Typography variant="caption" sx={{ color: '#1a237e', fontWeight: 'bold' }}>
            Pronto para grossistas, distribuidores e retalho tecnológico
          </Typography>
        </Box> */}
        
      </Grid>


      {/* COLUNA DIREITA: Formulário */}
     <Grid
        container
        spacing={2}
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          p:2
        }}
      >
        <Card sx={{ width:"60rem"}}>
          <Box sx={{ p: 5 }}>
            <Grid>
              <Typography variant="h5" sx={{ fontWeight: 'bold' }}>Criar Conta</Typography>
              <Typography variant="body1" color="textSecondary">
                Registre a empresa e o utilizador administrador no mesmo
                processo.
              </Typography>
            </Grid>
              <Grid>
                <Typography variant="h6" sx={{ fontWeight: 'bold',mb:2 }}>Informações da Empresa</Typography>
              <form action="">
                <FormControl fullWidth>
                  <Typography variant="subtitle2" sx={{ fontWeight: 'bold', color: '#222' }}>Nome legal da empresa </Typography>
                  <TextField
                    type="text"
                    placeholder="TechDistribuição Angola,Lda"
                    sx={{ mb: 2 }}
                  />
                </FormControl>
                <FormControl
                  sx={{
                    width: "20rem",
                    display: "flex",
                    flexDirection: "row",
                    gap: 5,
                  }}
                >
                  <FormLabel>
                    <Typography variant="subtitle2" sx={{ fontWeight: 'bold', color: '#222' }}>NIF</Typography>
                    <TextField
                      type="number"
                      placeholder="5000123456"
                      sx={{ width: "26rem" }}
                    />
                  </FormLabel>

                  <FormLabel>
                    <Typography variant="subtitle2" sx={{ fontWeight: 'bold', color: '#222' }}>Telefone</Typography>
                    <TextField
                      type="number"
                      placeholder="+244 943 093 943"
                      sx={{ width: "26.5rem" }}
                    />
                  </FormLabel>
                </FormControl>
                <FormControl sx={{ width: "20rem" }}></FormControl>
                <FormControl fullWidth>
                  <Typography variant="subtitle2" sx={{ fontWeight: 'bold', color: '#222' }}>Endereço</Typography>
                  <TextField
                    placeholder="Talatona, Luanda, Angola"
                    sx={{ mb: 2 }}
                  />
                </FormControl>

                <FormControl
                  size="small"
                  sx={{
                    mt: 1,
                    width: "20rem",
                    display: "flex",
                    flexDirection: "row",
                    gap: 5,
                  }}
                >
                  <FormLabel>
                    <Typography variant="subtitle2" sx={{ fontWeight: 'bold', color: '#222' }}>Sector</Typography>
                    <Select
                      defaultValue={"Grossista"}
                      sx={{ width: "26rem", height: "55px" }}
                    >
                  <MenuItem value={"Grossista"}>
                        Equipamentos electónicos por grosso
                      </MenuItem>
                      <MenuItem value={"distribuidores"}>
                        Equipamentos electrónicos por distriuidores
                      </MenuItem>
                      <MenuItem value={"retalho"}>
                        Equipamentos electrónicos a retalho
                      </MenuItem>
                    </Select>
                  </FormLabel>
                  <FormLabel>
                    <Typography variant="subtitle2" sx={{ fontWeight: 'bold', color: '#222' }}>Regime de IVA</Typography>
                    <Select
                      defaultValue={"Regime Geral"}
                      sx={{ width: "26.5rem", height: "55px" }}
                    >
                  <MenuItem value={"Regime Geral"}>
                        Regime Geral(14%)
                      </MenuItem>
                      <MenuItem value={"Regime Simplificado"}>
                        Regime Simplificado
                      </MenuItem>
                      <MenuItem value={"Regime de Exclusão"}>
                        Regime de Exclusão
                      </MenuItem>
                    </Select>
                  </FormLabel>
                </FormControl>
              </form>
              </Grid>
              <Divider sx={{m:"2rem 0"}}/>
              <Grid>
                <Typography variant="h6" sx={{ fontWeight: 'bold' ,mb:2}}>Administrador</Typography>
              <form action="">
                <FormControl
                  sx={{
                    width: "20rem",
                    display: "flex",
                    flexDirection: "row",
                    gap: 5,
                    mb:2
                  }}
                >
                  <FormLabel>
                    <Typography variant="subtitle2" sx={{ fontWeight: 'bold', color: '#222' }}>Nome Completo</Typography>
                    <TextField
                      type="number"
                      placeholder="António Caponde"
                      sx={{width: "26rem" }}
                    />
                  </FormLabel>

                  <FormLabel>
                    <Typography variant="subtitle2" sx={{ fontWeight: 'bold', color: '#222' }}>Email</Typography>
                    <TextField
                      type="number"
                      placeholder="admin@gmail.co.ao"
                      sx={{width: "26.5rem" }}
                    />
                  </FormLabel>
                </FormControl>
                 <FormControl
                  sx={{
                    width: "20rem",
                    display: "flex",
                    flexDirection: "row",
                    gap: 5,
                  }}
                >
                  <FormLabel>
                    <Typography variant="subtitle2" sx={{ fontWeight: 'bold', color: '#222' }}>Palavra-passe</Typography>
                    <TextField
                      type="password"
                      placeholder="*******************"
                      sx={{width: "26rem" }}
                    />
                  </FormLabel>

                  <FormLabel>
                    <Typography variant="subtitle2" sx={{ fontWeight: 'bold', color: '#222' }}>Confirmar palavra-passe</Typography>
                    <TextField
                      type="password"
                      placeholder="*********************"
                      sx={{width: "26.5rem" }}
                    />
                  </FormLabel>
                </FormControl>
              </form>
              </Grid>
            <Grid sx={{mt:5,display:"flex",gap:5,mb:5}}>
              <Button sx={{bgcolor:"#083927",color:"#fff",width:"26rem",height:"3rem",fontWeight:"bold",}} variant="outlined">Criar empresa e utilizador</Button>
              <Button sx={{bgcolor:"#f6fcfa",color:"#050505",height:"3rem",fontWeight:"bold",border:"1px solid #38323228"}} variant="outlined" >
                 <Link underline="none" color="inherit" href="/">
                  Voltar ao login
            </Link>
              </Button>
            </Grid>
          </Box>
        </Card>
      </Grid>

          {/* Links do Rodapé 
           <Box sx={{ display: 'flex', justifyContent: 'between', mt: 4, pt: 2, borderTop: '1px solid #eee' }}>
            <Typography variant="caption" color="textSecondary">
              Já tem conta? <Box component="span" sx={{ color: '#1976d2', cursor: 'pointer', fontWeight: 'bold' }}>Iniciar sessão</Box>
            </Typography>
            <Box sx={{ flexGrow: 1 }} />
            <Typography variant="caption" sx={{ color: '#1976d2', cursor: 'pointer', fontWeight: 'bold' }}>
              Falar com suporte
            </Typography>
          </Box>*/}
         

      </Grid>

  );
}