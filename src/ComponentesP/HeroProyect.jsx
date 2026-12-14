import { Box, Container, Typography } from "@mui/material"
import bghero from '../assets/bghero.png'

function HeroProyect() {
  return (
    <Box component="section" sx={{
      display: 'flex',
      minHeight: { xs: 420, md: 480 },
      position: "relative",
      overflow: "hidden",
      alignItems: 'center',
      py: 6,
      backgroundImage: `url(${bghero})`,
      backgroundSize: 'cover',
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    }}>
      <Container maxWidth="lg">
        <Box sx={{
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          alignItems: 'center',
          gap: 5,
        }}>
          <Box sx={{
            width: { xs: '100%', md: '50%' },
            textAlign: "left",
            gap: 2,
          }}>
            <Typography variant="overline" sx={{
              color: "#000000",
              fontWeight: 'bold',
            }}>
              Nuestros
            </Typography>

            <Typography variant="h1" sx={{
              color: "#000000",
              fontWeight: 'bold',
              fontSize: { xs: '3rem', md: '6rem' },
            }}>
              Proyectos
            </Typography>

            <Typography variant="h6" sx={{
              color: "#000000",
              fontWeight: 'bold',
            }}>
              Soluciones de hardware, ensamblaje y mantenimiento.
            </Typography>

            <Typography variant="body1" sx={{
              color: "#000000",
            }}>
              Aquí puedes conocer algunos de los trabajos y servicios que he realizado en el área de ensamblaje y mantenimiento de equipos de cómputo.
            </Typography>
          </Box>
        </Box>
      </Container>
    </Box>
  )
}

export default HeroProyect
