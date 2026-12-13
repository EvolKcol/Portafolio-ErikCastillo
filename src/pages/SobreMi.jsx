import { EmailOutlined, PhoneAndroidOutlined, Place, PlaceOutlined, Send, GitHub, YouTube, LinkedIn, CheckCircle, Handyman, Computer, SupportAgent, Share, Memory } from "@mui/icons-material"
import { Box, Card, CardContent, Container, Divider, Stack, Typography, Grow, Grid, CardActions, Slide, Slider, TextField, Button } from "@mui/material"
import {GlobalStyles} from "@mui/material"

function SobreMi() {
  return (
    
    <Box sx={{
      display: 'flex',
      minHeight: { xs: 420, md: 480 },
      position:"relative",
      overflow:"hidden",
      alignItems: 'center',
      backgroundColor: '#fffffffc',
    }}>
      <Container maxWidth="lg">
        <Box alt="general" sx={{
          
        }}>
          <Box alt="hero" sx={{
            display:"flex",
            textAlign:"left",
            flexDirection:"column",
            gap: 2,
            alinItems:"center",
            width:"60%",
          }}>
            <Typography variant="h6" sx={{
              FontWeight:"bold",
            }}>
              Sobre Mí
            </Typography>
            <Typography variant="h2" sx={{
              FontWeight:"bold",
            }}>
              Técnico en ensamblaje y mantenimiento de equpos de cómputo
            </Typography>
            <Typography variant="body1" sx={{
              FontWeight:"bold",
            }}>
              Apasionado por la tecnologia y comprometido con brindar soluciones conafiables, eficientes y a la medida de tus necesidades
            </Typography>

          </Box>
          <Box alt="Quien soy?" sx={{
            marginTop:"30px"
          }} >
            <Stack direction="row" divider={<Divider orientation="vertical" flexItem />} spacing={6} sx={{
              display:"flex",
            }}>
              <Box alt="text" sx={{
                width:"50%"
              }}>
                <Typography variant="h5" sx={{
                  fontWeight:"bold"
                }}>
                  ¿Quién soy?
                </Typography>
                <Typography>
                  Soy un tecnico en ensamblaje y mantenimiento de computadoras, con experiencia  en la reparación, optimización y actualización de hardware. Mi objetivo es ofrecer un servicio profesional, claro y confiable, ayudando a que tus equipos funcionen al maximo.
                </Typography>
              </Box>
              <Box alt="Skill">
                <Typography>
                  <CheckCircle sx={{
                    color:"#F52D70",
                    width:"25px",
                    
                  }} /> Ensamblaje de PC a la medida
                </Typography>
                <Typography>
                  <CheckCircle sx={{
                    color:"#F52D70",
                    width:"25px",
                    
                  }} /> Manteninimiento preventivo y correctivo
                </Typography>
                <Typography>
                  <CheckCircle sx={{
                    color:"#F52D70",
                    width:"25px",
                    
                  }} /> Actualizacion de hardware
                </Typography>
                <Typography>
                  <CheckCircle sx={{
                    color:"#F52D70",
                    width:"25px",
                    
                  }} /> Solución de problemas de rendimiento.
                </Typography>
                <Typography>
                  <CheckCircle sx={{
                    color:"#F52D70",
                    width:"25px",
                    
                  }} /> Asesoria personalizada
                </Typography>
              </Box>
            </Stack>

          </Box>
          <Box alt="Habilidades">
            <Typography variant="h5" sx={{
              fontWeight:"bold",
              marginTop:"30px",
            }}>
              Habilidades
            </Typography>
            <Box sx={{
              display:"flex",
              gap: 2,
            }}>
              <Card sx={{
                width:"180px",
                height:"160px"
              }}>
                <CardContent sx={{
                  alingContent:"center",
                  display:"flex",
                  flexDirection:"column",
                  gap:2,
                  alignItems:"center"
                }}>
                  <Memory sx={{
                    color:"#F52D70",
                    width:"50px",
                    height:"50px"
                  }} />

                  <Typography variant="body1" sx={{
                    fontWeight:"bold",
                    TextAlign:"center"
                  }}>
                    Ensamblaje de equipos
                  </Typography>
                </CardContent>
              </Card>
            </Box>
          </Box>
          <Box alt="Call to action"></Box>

        </Box>
      </Container>
    </Box>
  )
}

export default SobreMi
