import {
  Send,
  CheckCircle,
  Handyman,
  Computer,
  SupportAgent,
  Share,
  Memory,
  Handshake,
} from "@mui/icons-material";
import {
  Box,
  Card,
  CardContent,
  Container,
  Divider,
  Stack,
  Typography,
  CardActions,
  Slider,
  Button,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import png from "../assets/png.jpg";

const PINK = "#F52D70";

const skills = [
  { Icon: Memory, title: "Ensamblaje de equipos", value: 95 },
  { Icon: Handyman, title: "Mantenimiento preventivo", value: 95 },
  { Icon: Computer, title: "Diagnóstico y reparación", value: 90 },
  { Icon: Share, title: "Redes y conectividad", value: 95 },
  { Icon: SupportAgent, title: "Soporte técnico", value: 89 },
];

const services = [
  "Ensamblaje de PC a la medida",
  "Mantenimiento preventivo y correctivo",
  "Actualización de hardware",
  "Solución de problemas de rendimiento.",
  "Asesoría personalizada",
];

function SobreMi() {
  const theme = useTheme();
  const isMd = useMediaQuery(theme.breakpoints.up("md"));

  return (
    <Box
      sx={{
        display: "flex",
        minHeight: { xs: 420, md: 500 },
        position: "relative",
        overflow: "hidden",
        alignItems: "center",
        backgroundImage: `url(${png})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <Container maxWidth="lg">
        <Box>
          
          <Box
            component="section"
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              alignItems: "center",
              gap: 5,
              marginTop: "30px",
            }}
          >
            <Box
              sx={{
                display: "flex",
                textAlign: "left",
                flexDirection: "column",
                gap: 1,
                width: { xs: "100%", md: "60%" },
              }}
            >
              <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                Sobre Mí
              </Typography>
              <Typography
                variant="h2"
                sx={{
                  fontWeight: "bold",
                  fontSize: { xs: "2rem", md: "3.75rem" },
                }}
              >
                Técnico en ensamblaje y mantenimiento de equipos de cómputo
              </Typography>
              <Typography variant="body1" sx={{ fontWeight: "bold" }}>
                Apasionado por la tecnología y comprometido con brindar
                soluciones confiables, eficientes y a la medida de tus
                necesidades
              </Typography>
            </Box>

            <Box
              component="img"
              src="./PC.png"
              alt="Computadora"
              sx={{
                width: { xs: "80%", md: "40%" },
                height: "auto",
              }}
            />
          </Box>

          
          <Box
            sx={{
              marginTop: "30px",
              backgroundColor: "rgba(255, 255, 255, 0.15)",
              backdropFilter: "blur(10px)",
              borderRadius: 2,
              border: "1px solid rgba(255, 255, 255, 0.3)",
              p: { xs: 2, md: 4 },
            }}
          >
            <Stack
              direction={{ xs: "column", md: "row" }}
              divider={
                <Divider
                  orientation={isMd ? "vertical" : "horizontal"}
                  flexItem
                />
              }
              spacing={{ xs: 3, md: 6 }}
            >
              <Box sx={{ width: { xs: "100%", md: "50%" } }}>
                <Typography variant="h5" sx={{ fontWeight: "bold" }}>
                  ¿Quién soy?
                </Typography>
                <Typography>
                  Soy un técnico en ensamblaje y mantenimiento de computadoras,
                  con experiencia en la reparación, optimización y actualización
                  de hardware. Mi objetivo es ofrecer un servicio profesional,
                  claro y confiable, ayudando a que tus equipos funcionen al
                  máximo.
                </Typography>
              </Box>

              <Box>
                {services.map((text) => (
                  <Typography key={text}>
                    <CheckCircle sx={{ color: PINK, width: "25px" }} /> {text}
                  </Typography>
                ))}
              </Box>
            </Stack>
          </Box>

          
          <Box sx={{ marginBottom: "30px" }}>
            <Typography
              variant="h5"
              sx={{ fontWeight: "bold", marginTop: "30px" }}
            >
              Habilidades
            </Typography>

            <Box
              sx={{
                display: "flex",
                gap: 5,
                alignItems: "center",
                alignContent: "center",
                justifyContent: "center",
                flexWrap: "wrap",
                marginLeft: "auto",
                marginRight: "auto",
                marginTop: "20px",
              }}
            >
              {skills.map(({ Icon, title, value }) => (
                <Card key={title} sx={{ width: "170px", height: "200px" }}>
                  <CardContent
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                    }}
                  >
                    <Icon sx={{ color: PINK, width: "50px", height: "50px" }} />
                    <Typography variant="body1" sx={{ fontWeight: "bold" }}>
                      {title}
                    </Typography>
                  </CardContent>
                  <CardActions
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <Slider
                      defaultValue={value}
                      aria-label="Nivel de habilidad"
                      sx={{
                        color: PINK,
                        pointerEvents: "none",
                        width: "92%",
                      }}
                    />
                    <Typography variant="caption">{value}%</Typography>
                  </CardActions>
                </Card>
              ))}
            </Box>
          </Box>

          
          <Box sx={{ marginBottom: "30px" }}>
            <Card
              sx={{
                backgroundColor: "#0d1241",
                display: "flex",
                flexDirection: { xs: "column", md: "row" },
                alignItems: "center",
                textAlign: { xs: "center", md: "left" },
                borderRadius: "20px",
                gap: { xs: 2, md: 5 },
                py: { xs: 3, md: 0 },
              }}
            >
              <Box sx={{ ml: { xs: 0, md: "20px" }, mt: { xs: 0, md: "20px" } }}>
                <Handshake sx={{ color: PINK, width: "60px", height: "60px" }} />
              </Box>

              <CardContent sx={{ gap: 2 }}>
                <Typography variant="h5" sx={{ color: "white" }}>
                  ¿Necesitas asistencia técnica?
                </Typography>
                <Typography variant="body1" sx={{ color: "white" }}>
                  Estoy listo para ayudarte con cualquier servicio relacionado
                  con tus equipos de cómputo.
                </Typography>
              </CardContent>

              <CardActions
                sx={{
                  display: "flex",
                  justifyContent: { xs: "center", md: "flex-end" },
                  ml: { xs: 0, md: "auto" },
                  mr: { xs: 0, md: "20px" },
                }}
              >
                <Button
                  startIcon={<Send />}
                  variant="contained"
                  sx={{
                    backgroundColor: PINK,
                    borderRadius: "20px",
                    textTransform: "none",
                    height: "50px",
                    color: "#ffffff",
                  }}
                >
                  Contáctame
                </Button>
              </CardActions>
            </Card>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

export default SobreMi;
