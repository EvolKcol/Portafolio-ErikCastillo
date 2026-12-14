import { Box, Button, Container, Typography } from "@mui/material"
import { LaptopChromebook, Email } from "@mui/icons-material"
import bghero from '../assets/bghero.png'

function Hero() {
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
          }}>
            <Typography variant="overline" sx={{
              color: "#000000",
              fontWeight: 'bold',
            }}>
              Técnico en Ensamblaje
            </Typography>

            <Typography variant="h2" sx={{
              color: "#000000",
              fontWeight: 'bold',
              fontSize: { xs: '2.5rem', md: '3.75rem' },
            }}>
              Erik Francisco
            </Typography>

            <Typography variant="h4" sx={{
              color: "#000000",
              fontSize: { xs: '1.5rem', md: '2.125rem' },
            }}>
              Técnico en Ensamblaje de{" "}
              <Typography component="span" variant="h4" sx={{
                color: "#F52D70",
                display: 'inline-block',
                fontSize: 'inherit',
              }}>
                Computadoras
              </Typography>{" "}
              Personales
            </Typography>

            <Typography variant="body1" sx={{
              color: "#000000",
            }}>
              Armo, optimizo y doy mantenimiento a equipos para un mejor rendimiento y experiencia de usuario.
            </Typography>

            <Box sx={{
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              gap: { xs: 2, md: 5 },
              marginTop: "30px",
            }}>
              <Button variant="contained" sx={{
                backgroundColor: '#F52D70',
                borderRadius: "12%",
                textTransform: "none",
                height: "50px",
              }}>
                <Box sx={{
                  display: 'flex',
                  gap: 2,
                  alignItems: 'center',
                }}>
                  <LaptopChromebook />
                  <Typography>
                    Ver Proyectos
                  </Typography>
                </Box>
              </Button>

              <Button variant="outlined" sx={{
                color: "#000000",
                borderColor: "#000000",
                borderRadius: "12%",
                textTransform: "none",
                height: "50px",
              }}>
                <Box sx={{
                  display: 'flex',
                  gap: 2,
                  alignItems: 'center',
                }}>
                  <Email />
                  <Typography>
                    Contáctame
                  </Typography>
                </Box>
              </Button>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  )
}

export default Hero
