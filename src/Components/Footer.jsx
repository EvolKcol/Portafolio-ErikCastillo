import { EmailOutlined, PhoneAndroidOutlined, Place, PlaceOutlined, Send, GitHub, YouTube, LinkedIn } from "@mui/icons-material"
import { Box, Card, CardContent, Container, Divider, Stack, Typography, Grow, Grid, CardActions, Slide, Slider, TextField, Button } from "@mui/material"

function Footer() {
    return (
        <Box sx={{
            display: 'flex',
            minHeight: '180px',
            alignItems: 'center',
            backgroundColor: '#1a1a2e',
            
            py: 6,
        }}>
            <Container maxWidth="lg" >
                <Box sx={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    py: 6,
                }}>
                    <Box sx={{
                        display: 'flex',
                        gap: 10,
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
                        <Stack direction="row" spacing={2} sx={{ 
                            
                            borderColor:'#f5f5f5', 
                            borderRightWidth:"2",
                            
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
                            
                            
                        </Stack>
                        <Box>
                            <GitHub sx={{ color: 'white', marginLeft: '10px' }} />
                            <YouTube sx={{ color: 'white', marginLeft: '10px' }} />
                            <LinkedIn sx={{ color: 'white', marginLeft: '10px' }} />
                        </Box>
                    </Box>
                </Box>
            </Container>
        </Box>
    )
}

export default Footer