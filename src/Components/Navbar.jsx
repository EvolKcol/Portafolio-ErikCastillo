import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AppBar, Box, Button, Container, Toolbar, Typography } from '@mui/material'

function Navbar() {
  const navigate = useNavigate()
  const { pathname } = useLocation()

  const irAContacto = () => {
    if (pathname === '/') {
      document.getElementById('ContactoHm')?.scrollIntoView({ behavior: 'smooth' })
    } else {
      navigate('/', { state: { scrollTo: 'ContactoHm' } })
    }
  }

  return (
    <AppBar color="transparent" position="static" elevation={0} sx={{
      borderBottom: "3px solid #ffffff3b",
    }}>
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{
          flexWrap: "wrap",
          gap: 1,
          py: { xs: 1, md: 0 },
        }}>
          <Box component="img" src='./UnicornBG.png' sx={{
            width: "50px",
          }} />

          <Box sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            flexGrow: 1,
          }}>
            <Typography variant="h6" sx={{
              fontWeight: 'bold',
              color: '#000000',
              fontSize: { xs: '1rem', md: '1.25rem' },
            }}>
              Unicorn Assembly
            </Typography>
          </Box>

          <Box sx={{
            display: 'flex',
            alignItems: 'center',
            gap: { xs: 1, md: 4 },
            flexWrap: "wrap",
          }}>
            <Box sx={{
              display: 'flex',
              alignItems: 'center',
              gap: { xs: 0, md: 1 },
            }}>
              <Button component={Link} to="/" sx={{
                color: '#ffffff',
                backgroundColor: '#F52D70',
                fontSize: { xs: '0.75rem', md: '0.875rem' },
                minWidth: 0,
                px: { xs: 1, md: 2 },
              }}>
                Home
              </Button>
              <Button component={Link} to="/sobre-mi" sx={{
                color: '#000000',
                fontWeight: 'bold',
                fontSize: { xs: '0.75rem', md: '0.875rem' },
                minWidth: 0,
                px: { xs: 1, md: 2 },
              }}>
                Sobre Mi
              </Button>
              <Button component={Link} to="/proyectos" sx={{
                color: '#000000',
                fontWeight: 'bold',
                fontSize: { xs: '0.75rem', md: '0.875rem' },
                minWidth: 0,
                px: { xs: 1, md: 2 },
              }}>
                Proyectos
              </Button>
            </Box>

            <Button onClick={irAContacto} variant="contained" color="primary" sx={{
              backgroundColor: '#F52D70',
              fontSize: { xs: '0.75rem', md: '0.875rem' },
              minWidth: 0,
              px: { xs: 1.5, md: 2 },
            }}>
              Contacto
            </Button>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  )
}

export default Navbar
