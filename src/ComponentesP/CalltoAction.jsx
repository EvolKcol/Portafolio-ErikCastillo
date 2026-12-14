import { Send, Build } from "@mui/icons-material"
import { Box, Card, CardContent, Container, Typography, CardActions, Button } from "@mui/material"

function CalltoAction() {
  return (
    <Box sx={{
      display: 'flex',
      minHeight: "180px",
      position: "relative",
      overflow: "hidden",
      alignItems: 'center',
      backgroundColor: 'rgba(255, 255, 255, 0.15)',
      backdropFilter: 'blur(10px)',
      borderRadius: 2,
      border: '1px solid rgba(255, 255, 255, 0.3)',
      p: 4,
      py: 1,
    }}>
      <Container maxWidth="lg">
        <Box>
          <Card sx={{
            backgroundColor: '#0d1241',
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            alignItems: "center",
            textAlign: { xs: "center", md: "left" },
            borderRadius: "20px",
            gap: { xs: 2, md: 5 },
            width: "100%",
            height: { xs: "auto", md: "100px" },
            py: { xs: 3, md: 0 },
          }}>
            <Box sx={{
              marginLeft: { xs: 0, md: "20px" },
              marginTop: { xs: 0, md: "20px" },
            }}>
              <Build sx={{
                color: "#F52D70",
                width: "60px",
                height: "60px",
              }} />
            </Box>

            <CardContent sx={{ gap: 2 }}>
              <Typography variant="h5" sx={{ color: 'white' }}>
                ¿Necesitas asistencia técnica?
              </Typography>
              <Typography variant="body1" sx={{ color: 'white' }}>
                Estoy listo para ayudarte con cualquier servicio relacionado con tus equipos de cómputo.
              </Typography>
            </CardContent>

            <CardActions sx={{
              display: "flex",
              justifyContent: { xs: "center", md: "flex-end" },
              marginLeft: { xs: 0, md: "auto" },
              marginRight: { xs: 0, md: "20px" },
            }}>
              <Button startIcon={<Send />} variant="contained" sx={{
                backgroundColor: '#F52D70',
                borderRadius: "20px",
                textTransform: "none",
                height: "50px",
                color: "#ffffff",
              }}>
                Contáctame
              </Button>
            </CardActions>
          </Card>
        </Box>
      </Container>
    </Box>
  )
}

export default CalltoAction
