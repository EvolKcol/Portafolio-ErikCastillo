import { Box, Card, CardContent, CardMedia, Container, Typography, Button } from "@mui/material"
import { ArrowForward } from "@mui/icons-material"

const proyectos = [
  {
    image: "./Screenshot 2026-11-27 194817.png",
    title: "PC gamer de alto rendimiento",
    text: "Ensamblaje y personalización con componentes de última generación.",
  },
  {
    image: "./Screenshot 2026-11-27 203104.png",
    title: "Mantenimiento de laptops",
    text: "Limpieza, optimización y reparación de equipos.",
  },
  {
    image: "./Screenshot 2026-11-27 203313.png",
    title: "Equipos para oficina.",
    text: "Ensamblaje y mantenimiento para entornos laborales.",
  },
  {
    image: "./Ensamblaje.webp",
    title: "Actualización de componentes",
    text: "Mejora el rendimiento de tu equipo.",
  },
  {
    image: "./Cableado.webp",
    title: "Cableado y configuración",
    text: "Orden, rendimiento y estabilidad.",
  },
  {
    image: "./Liempieza.webp",
    title: "Limpieza profunda.",
    text: "Mayor vida útil para tu equipo.",
  },
]

function ProyectosP() {
  return (
    <Box sx={{
      display: 'flex',
      minHeight: { xs: 420, md: 480 },
      alignItems: 'center',
      py: 6,
    }}>
      <Container maxWidth="lg">
        <Box>
          <Typography variant="h4" sx={{ fontWeight: "bold" }}>
            Proyectos
          </Typography>

          <Box sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            flexWrap: { xs: "nowrap", md: "wrap" },
            alignItems: { xs: "center", md: "stretch" },
            columnGap: 5,
            rowGap: "30px",
            marginLeft: { xs: 0, md: "25px" },
            marginTop: "10px",
          }}>
            {proyectos.map((p) => (
              <Card key={p.title} sx={{
                width: { xs: "100%", md: "calc((100% - 80px) / 3)" },
                maxWidth: { xs: 400, md: "none" },
                height: "300px",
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

export default ProyectosP
