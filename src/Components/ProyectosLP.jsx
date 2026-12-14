import { Box, Card, CardContent, CardMedia, Container, Typography, Button } from "@mui/material"
import { ArrowForward } from "@mui/icons-material"

const proyectos = [
  {
    image: "./Screenshot 2026-11-27 194817.png",
    title: "PC gamer de alto rendimiento",
    text: "Ensamblaje y configuración completa.",
  },
  {
    image: "./Screenshot 2026-11-27 203104.png",
    title: "Mantenimiento de laptops",
    text: "Limpieza y optimización.",
  },
  {
    image: "./Screenshot 2026-11-27 203313.png",
    title: "Equipos de oficina.",
    text: "Ensamblaje profesional.",
  },
]

function ProyectosLP() {
  return (
    <Box sx={{
      display: 'flex',
      minHeight: { xs: 420, md: 480 },
      alignItems: 'center',
      py: 6,
    }}>
      <Container maxWidth="lg">
        <Box>
          <Box sx={{
            position: "relative",
            zIndex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "8px",
          }}>
            <Typography variant="h4" sx={{ fontWeight: "bold" }}>
              Proyectos
            </Typography>

            <Button size="small" sx={{
              color: "#F52D70",
              padding: '4px 8px',
              fontSize: '0.75rem',
              minWidth: '0',
              minHeight: "0",
            }}>
              <Typography variant="caption" sx={{ fontSize: "9px" }}>
                Ver todos <ArrowForward sx={{
                  width: "18px",
                  height: "10px",
                }} />
              </Typography>
            </Button>
          </Box>

          <Box sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            alignItems: { xs: "center", md: "stretch" },
            gap: { xs: 3, md: 10 },
            marginLeft: { xs: 0, md: "25px" },
            marginTop: "10px",
          }}>
            {proyectos.map((p) => (
              <Card key={p.title} sx={{
                width: { xs: "100%", md: "310px" },
                maxWidth: { xs: 360, md: "none" },
                height: "240px",
              }}>
                <CardMedia
                  component="img"
                  height="50%"
                  width="100%"
                  image={p.image}
                />
                <CardContent sx={{
                  display: "block",
                  alignContent: "start",
                }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: "bold" }}>
                    {p.title}
                  </Typography>
                  <Typography variant="body2">
                    {p.text}
                  </Typography>
                  <Button sx={{
                    width: "110px",
                    height: "30px",
                    marginTop: "25px",
                    alignContent: "flex-start",
                  }}>
                    <Typography variant="caption" sx={{
                      color: "#F52D70",
                      fontSize: 9.9,
                      display: "flex",
                    }}>
                      Ver detalle <ArrowForward sx={{
                        width: "10px",
                        height: "15px",
                      }} />
                    </Typography>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  )
}

export default ProyectosLP
