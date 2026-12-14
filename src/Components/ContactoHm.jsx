import { EmailOutlined, PhoneAndroidOutlined, PlaceOutlined, Send } from "@mui/icons-material"
import { Box, Card, CardContent, Container, Typography, CardActions, TextField, Button } from "@mui/material"

function ContactoHm() {
  return (
    <Box sx={{
      display: 'flex',
      minHeight: { xs: 420, md: 480 },
      alignItems: 'center',
      py: 6,
    }}>
      <Container maxWidth="lg">
        <Box sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          gap: 5,
        }}>
          <Box>
            <Typography variant="h4" sx={{ fontWeight: "bold" }}>
              Contacto
            </Typography>

            <Typography variant="h5" sx={{ marginTop: "10px" }}>
              ¿Tienes un proyecto o necesitas soporte técnico? ¡Escríbeme!
            </Typography>

            <Typography variant="h6" sx={{
              marginTop: "10px",
              wordBreak: "break-word",
            }}>
              <EmailOutlined sx={{
                color: "#F52D70",
                width: "27px",
                height: "30px",
              }} /> 000016920@upotosina.edu.mx
            </Typography>

            <Typography variant="h6">
              <PhoneAndroidOutlined sx={{
                color: "#F52D70",
                width: "27px",
                height: "30px",
              }} /> +52 4443306767
            </Typography>

            <Typography variant="h6">
              <PlaceOutlined sx={{
                color: "#F52D70",
                width: "27px",
                height: "30px",
              }} /> San Luis Potosí
            </Typography>
          </Box>

          <Box sx={{ width: { xs: "100%", md: "auto" } }}>
            <Card sx={{
              width: { xs: "100%", md: "700px" },
              height: { xs: "auto", md: "310px" },
              borderRadius: "1%",
            }}>
              <CardContent>
                <Box sx={{
                  display: 'flex',
                  flexDirection: { xs: 'column', md: 'row' },
                  gap: 2,
                  marginTop: 2,
                }}>
                  <TextField id="Nombre" label="Nombre" variant="outlined" sx={{ width: { xs: '100%', md: '50%' } }} />
                  <TextField id="Email" label="Email" variant="outlined" sx={{ width: { xs: '100%', md: '50%' } }} />
                </Box>
                <Box sx={{ marginTop: 2 }}>
                  <TextField multiline rows={4} id="Mensaje" label="Mensaje" variant="outlined" sx={{
                    width: '100%',
                  }} />
                </Box>
              </CardContent>
              <CardActions>
                <Button variant="contained" startIcon={<Send />} sx={{
                  width: '100%',
                  backgroundColor: '#F52D70',
                  fontWeight: 'bold',
                }}>
                  Enviar mensaje
                </Button>
              </CardActions>
            </Card>
          </Box>
        </Box>
      </Container>
    </Box>
  )
}

export default ContactoHm
