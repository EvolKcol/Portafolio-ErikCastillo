import { Box, Button, Container, Typography } from "@mui/material"
import { LaptopChromebook, Email } from "@mui/icons-material"
import bghero from '../assets/bghero.png'

function Hero() {
  console.log(bghero);
  return (
    <Box component="section" sx={{
      display: 'flex',
      minHeight: { xs: 420, md: 480 },
      position:"relative",
      overflow:"hidden",
      alignItems: 'center',
      backgroundColor: '#fffffffc',
      
      
      py: 6,
      backgroundImage:`url(${bghero})`,
      backgroundSize:'cover',
      backgroundPosition:"center",
      backgroundRepeat:"no-repeat",
      
    }}>
      <Container maxWidth="lg">
        <Box sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 5,
        }}>
          <Box sx={{ 
            width: '50%', 
            textAlign:"left",
            gap: 2,

          }}>
            <Typography variant="overline" 
            sx={{
              color:"#000000",
              fontWeight: 'bold',
              
            }}>
              Nuestros 
            </Typography>

            <Typography variant="h1" 
            sx={{
              color:"#000000",
              fontWeight: 'bold',
            }}>
              Proyectos
            </Typography>
            <Typography variant="h6" 
            sx={{
              color:"#000000",
              fontWeight: 'bold',
            }}>
              Soluciones de hardware, enamblaje y mantenimiento.
            </Typography>

            <Typography variant="body1"
            sx={{
              color:"#000000"
            }}>
              Aqui puedes conocer algunos de los trabajos y servicios que he realizado en el área de ensamblaje y manteninmiento de equipos de cómputo.
            </Typography>

            

          </Box>
         
          

        </Box>
      </Container>
    </Box>
  )
}

export default Hero