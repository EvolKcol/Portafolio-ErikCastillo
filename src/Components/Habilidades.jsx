import { Box, Card, CardContent, Container, Divider, Stack, Typography, Grow, Grid, CardActions, Slide, Slider } from "@mui/material"
import { LaptopChromebook, Email, Memory, ShowChart, MultilineChart, WaterDrop, Bolt, Speed, MemoryOutlined, MultilineChartOutlined, BoltOutlined, WaterDropOutlined, ShowChartOutlined, AreaChart, AreaChartOutlined, SpeedOutlined } from "@mui/icons-material"

function Habilidades(){
    return(
        <Box sx={{
            display: 'flex',
            minHeight: { xs: 420, md: 480 },
            alignItems: 'center',
            backgroundColor: 'rgba(255, 255, 255, 0.15)',
            backdropFilter: 'blur(10px)',
            borderRadius: 2,
            border: '1px solid rgba(255, 255, 255, 0.3)',
            py:6
        }}>
            <Container maxWidth="lg">
                <Grid sx={{
                    display:"block"
                    
                }}>
                    <Typography variant="h4" sx={{
                        fontWeight:"bold"
                    }}>
                        Habilidades
                    </Typography>
                    <Box sx={{
                        marginTop:"20px",
                        display:"flex",
                        gap:8,
                        justifyContent:"center"
                    }}>
                        
                        <Card sx={{
                            width:"300px",
                            height:"150px",
                            borderRadius:"9%"
                        }}>
                            <CardContent sx={{
                                position:"relative",
                                zIndex:1,
                                display:"flex",
                                alignItems:"center",
                                justifyContent:"space-between",
                                gap:20
                            }}>
                                <MemoryOutlined sx={{
                                    color:"#F52D70",
                                    width:"1.7em",
                                    height:"1.7em"
                                }}/>
                                <Typography sx={{
                                    color:"#F52D70",
                                    fontWeight:"bold"
                                }}>
                                    95%
                                </Typography>



                            </CardContent>
                            <CardActions sx={{
                                display:"block"
                            }}>
                                <Typography sx={{
                                    marginLeft:"10px",
                                    fontWeight:"bold"
                                }}>
                                    Ensamblado
                                </Typography>
                                <Slider  defaultValue={95} aria-label="Disabled-slider" sx={{
                                    color:'#F52D70',
                                    pointerEvents:"none",
                                    width:"92%"
                                }}>

                                </Slider>
                            </CardActions>
                        </Card>
                        <Card sx={{
                            width:"300px",
                            height:"150px",
                            borderRadius:"9%"
                        }}>
                            <CardContent sx={{
                                position:"relative",
                                zIndex:1,
                                display:"flex",
                                alignItems:"center",
                                justifyContent:"space-between",
                                gap:20
                            }}>
                                <MultilineChartOutlined sx={{
                                    color:"#F52D70",
                                    width:"1.7em",
                                    height:"1.7em"
                                }}/>
                                <Typography sx={{
                                    color:"#F52D70",
                                    fontWeight:"bold"
                                }}>
                                    90%
                                </Typography>



                            </CardContent>
                            <CardActions sx={{
                                display:"block"
                            }}>
                                <Typography sx={{
                                    marginLeft:"10px",
                                    fontWeight:"bold"
                                }}>
                                    Cableado limpio
                                </Typography>
                                <Slider  defaultValue={90} aria-label="Disabled-slider" sx={{
                                    color:'#F52D70',
                                    pointerEvents:"none",
                                    width:"92%"
                                }}>

                                </Slider>
                            </CardActions>
                        </Card>
                        <Card sx={{
                            width:"300px",
                            height:"150px",
                            borderRadius:"9%"
                        }}>
                            <CardContent sx={{
                                position:"relative",
                                zIndex:1,
                                display:"flex",
                                alignItems:"center",
                                justifyContent:"space-between",
                                gap:20
                            }}>
                                <BoltOutlined sx={{
                                    color:"#F52D70",
                                    width:"1.7em",
                                    height:"1.7em"
                                }}/>
                                <Typography sx={{
                                    color:"#F52D70",
                                    fontWeight:"bold"
                                }}>
                                    75%
                                </Typography>



                            </CardContent>
                            <CardActions sx={{
                                display:"block"
                            }}>
                                <Typography sx={{
                                    marginLeft:"10px",
                                    fontWeight:"bold"
                                }}>
                                    Overclock
                                </Typography>
                                <Slider  defaultValue={75} aria-label="Disabled-slider" sx={{
                                    color:'#F52D70',
                                    pointerEvents:"none",
                                    width:"92%"
                                }}>

                                </Slider>
                            </CardActions>
                        </Card>
                    </Box>
                    <Box sx={{
                        marginTop:"10px",
                        display:"flex",
                        gap:8,
                        justifyContent:"center"
                    }}>
                        <Card sx={{
                            width:"300px",
                            height:"150px",
                            borderRadius:"9%"
                        }}>
                            <CardContent sx={{
                                position:"relative",
                                zIndex:1,
                                display:"flex",
                                alignItems:"center",
                                justifyContent:"space-between",
                                gap:20
                            }}>
                                <WaterDropOutlined sx={{
                                    color:"#F52D70",
                                    width:"1.7em",
                                    height:"1.7em"
                                }}/>
                                <Typography sx={{
                                    color:"#F52D70",
                                    fontWeight:"bold"
                                }}>
                                    80%
                                </Typography>



                            </CardContent>
                            <CardActions sx={{
                                display:"block"
                            }}>
                                <Typography sx={{
                                    marginLeft:"10px",
                                    fontWeight:"bold"
                                }}>
                                    Water Cooling
                                </Typography>
                                <Slider  defaultValue={80} aria-label="Disabled-slider" sx={{
                                    color:'#F52D70',
                                    pointerEvents:"none",
                                    width:"92%"
                                }}>

                                </Slider>
                            </CardActions>
                        </Card>
                        <Card sx={{
                            width:"300px",
                            height:"150px",
                            borderRadius:"9%"
                        }}>
                            <CardContent sx={{
                                position:"relative",
                                zIndex:1,
                                display:"flex",
                                alignItems:"center",
                                justifyContent:"space-between",
                                gap:20
                            }}>
                                <AreaChartOutlined sx={{
                                    color:"#F52D70",
                                    width:"1.7em",
                                    height:"1.7em"
                                }}/>
                                <Typography sx={{
                                    color:"#F52D70",
                                    fontWeight:"bold"
                                }}>
                                    90%
                                </Typography>



                            </CardContent>
                            <CardActions sx={{
                                display:"block"
                            }}>
                                <Typography sx={{
                                    marginLeft:"10px",
                                    fontWeight:"bold"
                                }}>
                                    Diagnóstico
                                </Typography>
                                <Slider  defaultValue={90} aria-label="Disabled-slider" sx={{
                                    color:'#F52D70',
                                    pointerEvents:"none",
                                    width:"92%"
                                }}>

                                </Slider>
                            </CardActions>
                        </Card>
                        <Card sx={{
                            width:"300px",
                            height:"150px",
                            borderRadius:"9%"
                        }}>
                            <CardContent sx={{
                                position:"relative",
                                zIndex:1,
                                display:"flex",
                                alignItems:"center",
                                justifyContent:"space-between",
                                gap:20
                            }}>
                                <SpeedOutlined sx={{
                                    color:"#F52D70",
                                    width:"1.7em",
                                    height:"1.7em"
                                }}/>
                                <Typography sx={{
                                    color:"#F52D70",
                                    fontWeight:"bold"
                                }}>
                                    85%
                                </Typography>



                            </CardContent>
                            <CardActions sx={{
                                display:"block"
                            }}>
                                <Typography sx={{
                                    marginLeft:"10px",
                                    fontWeight:"bold"
                                }}>
                                    Optimización
                                </Typography>
                                <Slider  defaultValue={85} aria-label="Disabled-slider" sx={{
                                    color:'#F52D70',
                                    pointerEvents:"none",
                                    width:"92%"
                                }}>

                                </Slider>
                            </CardActions>
                        </Card>

                    </Box>

                </Grid>
            </Container>
        </Box>
    )
}

export default Habilidades