import { EmailOutlined, PhoneAndroidOutlined, Place, PlaceOutlined, Send, GitHub, YouTube, LinkedIn, CheckCircle, Handyman, Computer, SupportAgent, Share, Memory, Handshake } from "@mui/icons-material"
import { Box, Card, CardContent, Container, Divider, Stack, Typography, Grow, Grid, CardActions, Slide, Slider, TextField, Button } from "@mui/material"
import {GlobalStyles} from "@mui/material"
import png from '../assets/png.jpg'
import bghero from '../assets/bghero.png'
function SobreMi() {
  return (
    
    <Box sx={{
      display: 'flex',
      minHeight: { xs: 420, md: 500 },
      position: 'relative',
      overflow: 'hidden',
      alignItems: 'center',
      backgroundImage: `url(${png})`,   // backticks, no comillas
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      
    }}>
      <Container maxWidth="lg">
        <Box alt="general" sx={{
          
        }}>
          <Box component="section" maxWidth="lg" alt="hero" sx={{
            display: 'flex',
            gap: 5,
            marginTop:"30px",
          }}>
            <Box alt="hero" sx={{
              display:"flex",
              textAlign:"left",
              flexDirection:"column",
              gap: 1,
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
            <Box component="img" src="./PC.png" sx={{
              width: '40%',
              height: 'auto',
            }}>

            </Box>
          </Box>
          <Box alt="Quien soy?" sx={{
            marginTop:"30px",
            backgroundColor: 'rgba(255, 255, 255, 0.15)',
            backdropFilter: 'blur(10px)',
            borderRadius: 2,
            border: '1px solid rgba(255, 255, 255, 0.3)',
            p: 4,
            flexDirection: {xs: "column", md:"row"},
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
          <Box alt="Habilidades" sx={{
            marginBottom:"30px",
            
          }}>
            <Typography variant="h5" sx={{
              fontWeight:"bold",
              marginTop:"30px",
            }}>
              Habilidades
            </Typography>
            <Box sx={{
              display:"flex",
              gap: 5,
              alingItems:"center",
              alinContent:"center",
              marginLeft:"auto",
              marginRight:"auto",
              justifyContent:"center",
              flexWrap:"wrap",
              marginTop:"20px",
            }}>
              <Card sx={{
                width:"170px",
                height:"200px"
              }}>
                <CardContent sx={{
                 
                  display:"flex",
                  flexDirection:"column",
                  alignItems:"center",
                }}>
                  <Memory sx={{
                    color:"#F52D70",
                    width:"50px",
                    height:"50px"
                  }} />

                  <Typography variant="body1" sx={{
                    fontWeight:"bold",
                    
                  }}>
                    Ensamblaje de equipos
                  </Typography>
                </CardContent>
                <CardActions sx={{
                  display:"flex",
                  flexDirection:"column",
                  
                }}>
                  <Slider  defaultValue={95} aria-label="Disabled-slider" sx={{
                    color:'#F52D70',
                    pointerEvents:"none",
                    width:"92%"
                  }}>

                  </Slider>
                  <Typography variant="caption" sx={{
                    
                  }}>
                    95%
                  </Typography>
                </CardActions>
              </Card>
              <Card sx={{
                width:"170px",
                height:"200px"
              }}>
                <CardContent sx={{
                 
                  display:"flex",
                  flexDirection:"column",
                  alignItems:"center",
                }}>
                  <Handyman sx={{
                    color:"#F52D70",
                    width:"50px",
                    height:"50px"
                  }} />

                  <Typography variant="body1" sx={{
                    fontWeight:"bold",
                    
                  }}>
                    Mantenimiento preventivo
                  </Typography>
                </CardContent>
                <CardActions sx={{
                  display:"flex",
                  flexDirection:"column",
                  
                }}>
                  <Slider  defaultValue={95} aria-label="Disabled-slider" sx={{
                    color:'#F52D70',
                    pointerEvents:"none",
                    width:"92%"
                  }}>

                  </Slider>
                  <Typography variant="caption" sx={{
                    
                  }}>
                    95%
                  </Typography>
                </CardActions>
              </Card>
              <Card sx={{
                width:"170px",
                height:"200px"
              }}>
                <CardContent sx={{
                 
                  display:"flex",
                  flexDirection:"column",
                  alignItems:"center",
                }}>
                  <Computer sx={{
                    color:"#F52D70",
                    width:"50px",
                    height:"50px"
                  }} />

                  <Typography variant="body1" sx={{
                    fontWeight:"bold",
                    
                  }}>
                    Diagnóstico y reparación
                  </Typography>
                </CardContent>
                <CardActions sx={{
                  display:"flex",
                  flexDirection:"column",
                  
                }}>
                  <Slider  defaultValue={90} aria-label="Disabled-slider" sx={{
                    color:'#F52D70',
                    pointerEvents:"none",
                    width:"92%"
                  }}>

                  </Slider>
                  <Typography variant="caption" sx={{
                    
                  }}>
                    90%
                  </Typography>
                </CardActions>
              </Card>
              <Card sx={{
                width:"170px",
                height:"200px"
              }}>
                <CardContent sx={{
                 
                  display:"flex",
                  flexDirection:"column",
                  alignItems:"center",
                }}>
                  <Share sx={{
                    color:"#F52D70",
                    width:"50px",
                    height:"50px"
                  }} />

                  <Typography variant="body1" sx={{
                    fontWeight:"bold",
                    
                  }}>
                    Redes y conectividad
                  </Typography>
                </CardContent>
                <CardActions sx={{
                  display:"flex",
                  flexDirection:"column",
                  
                }}>
                  <Slider  defaultValue={95} aria-label="Disabled-slider" sx={{
                    color:'#F52D70',
                    pointerEvents:"none",
                    width:"92%"
                  }}>

                  </Slider>
                  <Typography variant="caption" sx={{
                    
                  }}>
                    95%
                  </Typography>
                </CardActions>
              </Card>
              <Card sx={{
                width:"170px",
                height:"200px"
              }}>
                <CardContent sx={{
                 
                  display:"flex",
                  flexDirection:"column",
                  alignItems:"center",
                }}>
                  <SupportAgent sx={{
                    color:"#F52D70",
                    width:"50px",
                    height:"50px"
                  }} />

                  <Typography variant="body1" sx={{
                    fontWeight:"bold",
                    
                  }}>
                    Soporte técnico
                  </Typography>
                </CardContent>
                <CardActions sx={{
                  display:"flex",
                  flexDirection:"column",
                  marginTop:"25px",
                }}>
                  <Slider  defaultValue={89} aria-label="Disabled-slider" sx={{
                    color:'#F52D70',
                    pointerEvents:"none",
                    width:"92%"
                  }}>

                  </Slider>
                  <Typography variant="caption" sx={{
                    
                  }}>
                    89%
                  </Typography>
                </CardActions>
              </Card>
            </Box>
          </Box>
          <Box alt="Call to action" sx={{
            marginBottom:"30px",
          }}>
            <Card sx={{
              backgroundColor: '#0d1241',
              display:"flex",
              borderRadius:"20px",
              gap: 5,
            }}>
              <Box sx={{
                marginLeft:"20px",
                marginTop:"20px",
                
              }}>
                <Handshake sx={{
                    color:"#F52D70",
                    width:"60px",
                    height:"60px"
                  }} />
              </Box>
              <CardContent sx={{
                
                gap: 2,
              }}>
                
                <Typography variant="h5" sx={{ color: 'white' }}>
                  ¿Necesitas asisntencia técnica?
                </Typography>
                <Typography varaiant="body1" sx={{ color: 'white' }}>
                  Estoy listo para ayudarte con cualquier servicio relacionado con tus equipos de cómputo.
                </Typography>
              </CardContent>
              <CardActions sx={{
                display:"flex",
                justifyContent:"flex-end",
                marginLeft:"auto",
                marginRight:"20px",
              }}>
                <Button startIcon={<Send />} variant="contained" sx={{
                  backgroundColor: '#F52D70',
                  borderRadius:"20px",
                  textTransform:"none",
                  height:"50px",
                  color:"#ffffff"
                }}>
                  Contáctame
                </Button>
              </CardActions>
            </Card>
          </Box>
        </Box>
      </Container>
    </Box>
  )
}

export default SobreMi
