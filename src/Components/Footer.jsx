import { GitHub, YouTube, LinkedIn } from "@mui/icons-material"
import { Box, Container, Divider, Stack, Typography, useTheme, useMediaQuery } from "@mui/material"

function Footer() {
  const theme = useTheme()
  const isMd = useMediaQuery(theme.breakpoints.up('md'))

  return (
    <Box sx={{
      display: 'flex',
      minHeight: "180px",
      alignItems: 'center',
      backgroundColor: '#1a1a2e',
      py: 2,
    }}>
      <Container maxWidth="lg">
        <Box sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          py: 4,
        }}>
          <Stack
            direction={{ xs: "column", md: "row" }}
            divider={
              <Divider
                orientation={isMd ? "vertical" : "horizontal"}
                flexItem
              />
            }
            spacing={{ xs: 3, md: 10 }}
            sx={{ alignItems: "center" }}
          >
            <Box sx={{
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              alignItems: 'center',
              gap: 2,
            }}>
              <Box component="img" src="./UnicornBG.png" sx={{
                width: '100px',
                height: '100px',
              }} />
              <Typography variant="h5" sx={{ color: 'white', fontWeight: 'bold' }}>
                Unicorn Assembly
              </Typography>
            </Box>

            <Stack
              direction="column"
              divider={<Divider orientation="horizontal" flexItem />}
              spacing={1}
              sx={{ alignItems: { xs: "center", md: "stretch" } }}
            >
              <Typography sx={{ color: 'white' }}>Inicio</Typography>
              <Typography sx={{ color: 'white' }}>Sobre mí</Typography>
              <Typography sx={{ color: 'white' }}>Proyectos</Typography>
              <Typography sx={{ color: 'white' }}>Contacto</Typography>

              <Box sx={{
                gap: 3,
                display: "flex",
              }}>
                <GitHub sx={{ color: 'white' }} />
                <YouTube sx={{ color: 'white' }} />
                <LinkedIn sx={{ color: 'white' }} />
              </Box>
            </Stack>
          </Stack>
        </Box>

        <Box sx={{
          marginTop: "30px",
          pt: 2,
          borderTop: "1px solid #ffffff3b",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}>
          <Typography sx={{ color: "#ffffff" }}>
            Derechos Reservados 2026®
          </Typography>
        </Box>
      </Container>
    </Box>
  )
}

export default Footer
