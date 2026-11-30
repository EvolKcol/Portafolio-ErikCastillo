import { Box, Card, CardContent, Container, Divider, Stack, Typography } from "@mui/material"

function MiSobre(){
    return(
        <Box sx={{
            display: 'flex',
            minHeight: '350px',
            alignItems: 'center',
            backgroundColor: '#ffffff',
            py:6
        }}>
            <Container maxWidth="lg">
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
                            <Stack direction="row" divider={<Divider orientation="vertical" flexItem />} spacing={10} sx={{
                                borderColor:"#F52D70", 
                                borderRightWidth:"2",
                                marginTop:"50px"
                            }}>
                                <Typography variant="h4" sx={{
                                    color:"#F52D70",
                                    fontWeight:"bold"
                                }}>
                                    120+
                                </Typography>
                                <Typography variant="h4">
                                    +5
                                </Typography>
                                <Typography variant="h4">
                                    100%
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