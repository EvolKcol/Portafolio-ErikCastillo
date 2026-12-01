import { EmailOutlined, PhoneAndroidOutlined, Place, PlaceOutlined } from "@mui/icons-material"
import { Box, Card, CardContent, Container, Divider, Stack, Typography, Grow, Grid, CardActions, Slide, Slider } from "@mui/material"

function ContactoHm(){
    return (
        <Box sx={{
            display: 'flex',
            minHeight: '380px',
            alignItems: 'center',
            
            
            py: 6,
        }}>
            <Container maxWidth="lg">
                <Box sx={{
                    display:"flex"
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
                        <Card>
                            <CardContent>

                            </CardContent>
                            <CardActions>
                                
                            </CardActions>
                        </Card>
                    </Box>
                </Box>
            </Container>
        </Box>

    )
}

export default ContactoHm