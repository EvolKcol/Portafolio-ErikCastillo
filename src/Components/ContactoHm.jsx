import { EmailOutlined, PhoneAndroidOutlined, Place, PlaceOutlined, Send } from "@mui/icons-material"
import { Box, Card, CardContent, Container, Divider, Stack, Typography, Grow, Grid, CardActions, Slide, Slider, TextField, Button } from "@mui/material"

function ContactoHm(){
    return (
        <Box sx={{
            display: 'flex',
            minHeight: { xs: 420, md: 480 },
            alignItems: 'center',
            
            
            py: 6,
        }}>
            <Container maxWidth="lg">
                <Box sx={{
                    display:"flex",
                    gap: 5,
                }}>
                    <Box alt="Texto">
                        <Typography variant="h4" sx={{
                            fontWeight:"bold"
                        }}>
                            Contacto
                        </Typography>

                        <Typography variant="h5" sx={{
                            marginTop:"10px"
                        }}>
                            ¿Tienes un proyecto o necesitas soporte tecnico? !Escribeme¡
                        </Typography>
                        
                        <Typography variant="h6" sx={{
                            marginTop:"10px"
                        }}>
                            <EmailOutlined sx={{
                                color:"#F52D70", 
                                width:"27px",
                                height:"30px",
                                
                            }}/> 000016920@upotosina.edu.mx
                        </Typography>

                        <Typography variant="h6">
                            <PhoneAndroidOutlined sx={{
                                color:"#F52D70", 
                                width:"27px",
                                height:"30px",
                            }}/> +52 4443306767
                        </Typography>
                        <Typography variant="h6">
                            <PlaceOutlined sx={{
                                color:"#F52D70", 
                                width:"27px",
                                height:"30px",
                            }} /> San Luis Potosi
                        </Typography>
                    </Box>
                    <Box>
                        <Card sx={{
                            width: "700px",
                            height: "310px",
                            borderRadius: "1%",
                        }}>
                            <CardContent>
                                <Box sx={{
                                    display: 'flex',
                                    gap:2,
                                    marginTop: 2,

                                }}>
                                    <TextField id="Nombre" label="Nombre" variant="outlined" sx={{ width: '50%' }} />
                                    <TextField id="Email" label="Email" variant="outlined" sx={{ width: '50%' }} />
                                </Box>
                                <Box sx={{
                                    marginTop: 2,
                                    
                                }}>
                                    <TextField multiline rows={4} id="Mensaje" label="Mensaje" variant="outlined" sx={{
                                        width: '100%'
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