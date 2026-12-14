import { Box, Container, Divider, Stack, Typography, useTheme, useMediaQuery } from "@mui/material"

const stats = [
  { value: "120+", label: "Equipos ensamblados" },
  { value: "+5", label: "Años de experiencia" },
  { value: "100%", label: "Compromiso" },
]

function MiSobre() {
  const theme = useTheme()
  const isMd = useMediaQuery(theme.breakpoints.up('md'))

  return (
    <Box sx={{
      display: 'flex',
      minHeight: { xs: 420, md: 480 },
      position: "relative",
      overflow: "hidden",
      alignItems: 'center',
      backgroundColor: 'rgba(255, 255, 255, 0.15)',
      backdropFilter: 'blur(10px)',
      borderRadius: 2,
      border: '1px solid rgba(255, 255, 255, 0.3)',
      p: 4,
      py: 6,
    }}>
      <Container maxWidth="lg">
        <Box sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          gap: 2,
          alignItems: "center",
        }}>
          <Box sx={{
            width: { xs: "100%", md: "50%" },
            display: "flex",
            justifyContent: { xs: "center", md: "flex-start" },
            marginRight: { xs: 0, md: "20px" },
          }}>
            <Box component="img" src="./Doro.jpg" sx={{
              width: { xs: "60%", md: "50%" },
              height: "auto",
            }} />
          </Box>

          <Box sx={{
            width: "100%",
            textAlign: "left",
            display: "block",
          }}>
            <Typography variant="h4" sx={{
              fontWeight: "bold",
              color: "#000000f9",
              marginTop: "15px",
            }}>
              Sobre mí
            </Typography>

            <Typography variant="subtitle1" sx={{
              fontWeight: "bold",
              color: "#000000",
            }}>
              Soy un técnico en ensamblaje y mantenimiento de computadoras, con interés en la tecnología y el aprendizaje continuo.
            </Typography>

            <Stack
              direction={{ xs: "column", md: "row" }}
              divider={
                <Divider
                  orientation={isMd ? "vertical" : "horizontal"}
                  flexItem
                  sx={{ borderColor: "#F52D70" }}
                />
              }
              spacing={{ xs: 3, md: 12 }}
              sx={{ marginTop: { xs: "30px", md: "50px" } }}
            >
              {stats.map((s) => (
                <Box key={s.label}>
                  <Typography variant="h4" sx={{
                    color: "#F52D70",
                    fontWeight: "bold",
                  }}>
                    {s.value}
                  </Typography>
                  <Typography variant="h6" sx={{ color: "#000000" }}>
                    {s.label}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </Box>
        </Box>
      </Container>
    </Box>
  )
}

export default MiSobre
