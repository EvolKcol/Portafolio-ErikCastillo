import { Box, Card, CardContent, Container, Divider, Stack, Typography } from "@mui/material"

function MiSobre(){
    return(
        <Box sx={{
            display: 'flex',
            minHeight: { xs: 420, md: 480 },
            position:"relative",
            overflow:"hidden",
            alignItems: 'center',
            backgroundColor: 'rgba(255, 255, 255, 0.15)',
            backdropFilter: 'blur(10px)',
            borderRadius: 2,
            border: '1px solid rgba(255, 255, 255, 0.3)',
            p: 4,
            flexDirection: {xs: "column", md:"row"},
            py:6
        }}>
            <Container maxWidth="lg" >
                <Box sx={{
                    display:"flex",
                    gap:2,
                    alignItems:"center"
                    

                }}>
                    <Box sx={{
                        width:"50%",
                        alignItems:"start",
                        marginRight:"20px"
                        
                    }}>
                        <Box component="img" src="./Doro.jpg" sx={{
                            width:"50%",
                            height:"30%"
                        }}>

                        </Box>
                    </Box>
                    <Box sx={{
                        width:"100%",
                        textAlign:"left",
                        display:"block"
                    }}>
                        <Typography variant="h4" sx={{
                            fontWeight:"bold",
                            color:"#000000f9",
                            marginTop:"15px"
                        }}>
                            Sobre mí

                        </Typography>

                        <Typography variant="subtitle1" sx={{
                            fontWeight:"bold",
                            color:"#000000"
                        }}>
                            Soy un tecnico en ensamblaje y mantenimiento de computadoras, con interes en la tecnologia y el aprendizaje continuo.

                        </Typography>
                        <Box>
                            <Stack direction="row" divider={<Divider orientation="vertical" flexItem />} spacing={12} sx={{
                                borderColor:'#F52D70', 
                                borderRightWidth:"2",
                                marginTop:"50px",
                                borderWidth:"30px",
                                borderRightColor:"#F52D70"
                            }}>
                                <Typography variant="h4" sx={{
                                    color:"#F52D70",
                                    fontWeight:"bold"
                                }}>
                                    120+
                                    <Typography variant="h6" sx={{
                                        color:"#000000",

                                    }}>
                                        Equipos ensamblados
                                    </Typography>
                                </Typography>
                                <Typography variant="h4" sx={{
                                    color:"#F52D70",
                                    fontWeight:"bold"
                                }}>
                                    +5
                                    <Typography variant="h6" sx={{
                                        color:"#000000"
                                    }}>
                                        Años de experiencia
                                    </Typography>
                                </Typography>
                                <Typography variant="h4" sx={{
                                    color:"#F52D70",
                                    fontWeight:"bold"
                                }}>
                                    100%
                                    <Typography variant="h6" sx={{
                                        color:"#000000"
                                    }}>
                                        Compromiso
                                    </Typography>
                                </Typography>
                            </Stack>
                        </Box>

                    </Box>

                </Box>

            </Container>
        </Box>
    )
}

export default MiSobre