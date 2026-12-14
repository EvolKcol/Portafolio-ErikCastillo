import { Box, Card, CardContent, CardMedia, Container, Typography, Button } from "@mui/material"
import {ArrowForward} from "@mui/icons-material"

function ProyectosLP(){
    return(
        <Box sx={{
            display: 'flex',
            minHeight: { xs: 420, md: 480 },
            alignItems: 'center',
            
            
            py: 6,
        }}>
            <Container maxWidth="lg">
                <Box>
                    <Box sx={{
                        display:"flex",
                        flexDirection:"column",

                    }}>
                        <Box sx={{
                            position:"relative",
                            zIndex:1,
                            display:"flex",
                            alignItems:"center",
                            justifyContent:"space-between",
                            gap:"8px"
                        }}>
                            <Box alt="text" 
                            sx={{
                                width:"50%"

                            }}>
                                <Typography variant='h4' sx={{
                                    
                                    fontWidth:"bold"
                                }}>
                                    Proyectos
                                    
                                </Typography>

                            </Box>
                            
                        </Box>
                    </Box>
                    <Box sx={{
                        display:"block",
                        
                        marginLeft:"25px",
                        marginTop:"10px"
                    }}>
                        <Box sx={{
                            display:"flex",
                            gap:5
                        }}>
                            <Card sx={{
                                width:"360px",
                                height:"300px"
                            }}>
                                <CardMedia 
                                component="img"
                                height="50%"
                                width="100%"
                                image="./Screenshot 2026-11-27 194817.png"
                                >

                                </CardMedia>
                                <CardContent sx={{
                                    display:"block",
                                    alignContent:"start"
                                }}>
                                    <Typography variant="subtitle1" sx={{
                                        fontWeight:"bold",
                                    }}>
                                        PC gamer de alto rendimiento
                                    </Typography>
                                    <Typography variant="body2">
                                        Esamblaje personalización con componentes de ultima generación.
                                    </Typography>
                                    <Button sx={{
                                        width:"110px",
                                        height:"30px",
                                        marginTop:"25px",
                                        alignContent:"flex-start"
                                    }}>
                                        <Typography variant="caption" sx={{
                                            color:"#F52D70",
                                            fontSize:9.9,
                                            display:"flex"
                                        }}>
                                            Ver detalle <ArrowForward sx={{
                                                width:"10px",
                                                height:"15px"
                                            }}/>
                                        </Typography>

                                    </Button>
                                </CardContent>
                            </Card>
                            <Card sx={{
                                width:"360px",
                                height:"300px"
                            }}>
                                <CardMedia 
                                component="img"
                                height="50%"
                                width="100%"
                                image="./Screenshot 2026-11-27 203104.png"
                                >

                                </CardMedia>
                                <CardContent sx={{
                                    display:"block",
                                    alignContent:"start"
                                }}>
                                    <Typography variant="subtitle1" sx={{
                                        fontWeight:"bold",
                                    }}>
                                        Mantenimiento de laptops
                                    </Typography>
                                    <Typography variant="body2">
                                        Limpieza, optimización y reparación de equipos.
                                    </Typography>
                                    <Button sx={{
                                        width:"110px",
                                        height:"30px",
                                        marginTop:"25px",
                                        alignContent:"flex-start"
                                    }}>
                                        <Typography variant="caption" sx={{
                                            color:"#F52D70",
                                            fontSize:9.9,
                                            display:"flex"
                                        }}>
                                            Ver detalle <ArrowForward sx={{
                                                width:"10px",
                                                height:"15px"
                                            }}/>
                                        </Typography>

                                    </Button>
                                </CardContent>
                            </Card>
                            <Card sx={{
                                width:"360px",
                                height:"300px"
                            }}>
                                <CardMedia 
                                component="img"
                                height="50%"
                                width="100%"
                                image="./Screenshot 2026-11-27 203313.png"
                                >

                                </CardMedia>
                                <CardContent sx={{
                                    display:"block",
                                    alignContent:"start"
                                }}>
                                    <Typography variant="subtitle1" sx={{
                                        fontWeight:"bold",
                                    }}>
                                        Equipos para oficina.
                                    </Typography>
                                    <Typography variant="body2">
                                        Ensamblaje y mantenimiento para entornos laborales.
                                    </Typography>
                                    <Button sx={{
                                        width:"110px",
                                        height:"30px",
                                        marginTop:"25px",
                                        alignContent:"flex-start"
                                    }}>
                                        <Typography variant="caption" sx={{
                                            color:"#F52D70",
                                            fontSize:9.9,
                                            display:"flex"
                                        }}>
                                            Ver detalle <ArrowForward sx={{
                                                width:"10px",
                                                height:"15px"
                                            }}/>
                                        </Typography>

                                    </Button>
                                </CardContent>
                            </Card>
                        </Box>
                        <Box sx={{
                            display:"flex",
                            gap:5,
                            marginTop:"30px"
                        }}>
                            <Card sx={{
                                width:"360px",
                                height:"300px"
                            }}>
                                <CardMedia 
                                component="img"
                                height="50%"
                                width="100%"
                                image="./Ensamblaje.webp"
                                >

                                </CardMedia>
                                <CardContent sx={{
                                    display:"block",
                                    alignContent:"start"
                                }}>
                                    <Typography variant="subtitle1" sx={{
                                        fontWeight:"bold",
                                    }}>
                                        Actualización de componentes
                                    </Typography>
                                    <Typography variant="body2">
                                        Mejora el rendimiento de tu equipo.
                                    </Typography>
                                    <Button sx={{
                                        width:"110px",
                                        height:"30px",
                                        marginTop:"25px",
                                        alignContent:"flex-start"
                                    }}>
                                        <Typography variant="caption" sx={{
                                            color:"#F52D70",
                                            fontSize:9.9,
                                            display:"flex"
                                        }}>
                                            Ver detalle <ArrowForward sx={{
                                                width:"10px",
                                                height:"15px"
                                            }}/>
                                        </Typography>

                                    </Button>
                                </CardContent>
                            </Card>
                            <Card sx={{
                                width:"360px",
                                height:"300px"
                            }}>
                                <CardMedia 
                                component="img"
                                height="50%"
                                width="100%"
                                image="./Cableado.webp"
                                >

                                </CardMedia>
                                <CardContent sx={{
                                    display:"block",
                                    alignContent:"start"
                                }}>
                                    <Typography variant="subtitle1" sx={{
                                        fontWeight:"bold",
                                    }}>
                                        Cableado y configuración
                                    </Typography>
                                    <Typography variant="body2">
                                        Orden, rendimiento y estabilidad.
                                    </Typography>
                                    <Button sx={{
                                        width:"110px",
                                        height:"30px",
                                        marginTop:"25px",
                                        alignContent:"flex-start"
                                    }}>
                                        <Typography variant="caption" sx={{
                                            color:"#F52D70",
                                            fontSize:9.9,
                                            display:"flex"
                                        }}>
                                            Ver detalle <ArrowForward sx={{
                                                width:"10px",
                                                height:"15px"
                                            }}/>
                                        </Typography>

                                    </Button>
                                </CardContent>
                            </Card>
                            <Card sx={{
                                width:"360px",
                                height:"300px"
                            }}>
                                <CardMedia 
                                component="img"
                                height="50%"
                                width="100%"
                                image="./Liempieza.webp"
                                >

                                </CardMedia>
                                <CardContent sx={{
                                    display:"block",
                                    alignContent:"start"
                                }}>
                                    <Typography variant="subtitle1" sx={{
                                        fontWeight:"bold",
                                    }}>
                                        Limpieza profunda.
                                    </Typography>
                                    <Typography variant="body2">
                                        Mayor vida útil para tu equipo.
                                    </Typography>
                                    <Button sx={{
                                        width:"110px",
                                        height:"30px",
                                        marginTop:"25px",
                                        alignContent:"flex-start"
                                    }}>
                                        <Typography variant="caption" sx={{
                                            color:"#F52D70",
                                            fontSize:9.9,
                                            display:"flex"
                                        }}>
                                            Ver detalle <ArrowForward sx={{
                                                width:"10px",
                                                height:"15px"
                                            }}/>
                                        </Typography>

                                    </Button>
                                </CardContent>
                            </Card>
                        </Box>
                    </Box>
                </Box>
            </Container>
        </Box>
    )
}

export default ProyectosLP