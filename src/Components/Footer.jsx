import { EmailOutlined, PhoneAndroidOutlined, Place, PlaceOutlined, Send, GitHub, YouTube, LinkedIn } from "@mui/icons-material"
import { Box, Card, CardContent, Container, Divider, Stack, Typography, Grow, Grid, CardActions, Slide, Slider, TextField, Button } from "@mui/material"

function Footer() {
    return (
        <Box sx={{
            display: 'flex',
            minHeight: { xs: 420, md: 480 },
            alignItems: 'center',
            backgroundColor: '#1a1a2e',
            
            py: 6,
        }}>
            <Container maxWidth="lg" >
                <Box sx={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    py: 4,
                    alignItems:"center"
                }}>
                    <Box sx={{
                        display: 'flex',
                        gap: 10,
                    }}>
                        <Stack direction="row" divider={<Divider orientation="vertical" flexItem />} spacing={10} sx={{
                            display:"flex"
                        }}>
                            <Box sx={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 2,
                            }}>    
                                <Box component="img" src="public/UnicornBG.png" sx={{
                                    width: '100px',
                                    height: '100px',
                                    borderRight:"2px"
                                }}>
                                    
                                </Box>
                                <Typography variant="h5" sx={{ color: 'white', fontWeight: 'bold', borderRight:"2px" }}>Unicorn Assembly</Typography>
                            </Box>
                            <Stack direction="column" divider={<Divider orientation="horizontal" flexItem />} spacing={1} sx={{ 
                            
                                
                                
                                borderWidth:"30px",
                            }}>
                                <Typography sx={{ color: 'white' }}>
                                    Inicio
                                </Typography>
                                <Typography sx={{ color: 'white' }} >
                                    Sobre mí
                                </Typography>
                                <Typography sx={{ color: 'white' }}>
                                    Proyectos
                                </Typography>
                                <Typography sx={{ color: 'white' }}>
                                    Contacto
                                </Typography>
                                
                                <Box sx={{
                                    gap:3,
                                    display:"flex"
                                }}>
                                    <GitHub sx={{ color: 'white', }} />
                                    <YouTube sx={{ color: 'white', }} />
                                    <LinkedIn sx={{ color: 'white', }} />
                                </Box>
                                
                            </Stack>
                        </Stack>
                        
                    </Box>
                    
                </Box>
                <Box sx={{
                    marginTop:"30px",
                    borderTop:"10px",
                    borderColor:"#ffffff",
                    display:"flex",
                    justifyContent:"center",
                    alignItems:"center"
                }}>
                    <Typography sx={{
                        color:"#ffffff"
                    }}>
                        Derechos Reservados 2026®
                    </Typography>
                </Box>
            </Container>
        </Box>
    )
}

export default Footer