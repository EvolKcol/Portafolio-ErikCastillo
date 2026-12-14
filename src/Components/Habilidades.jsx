import { Box, Card, CardContent, CardActions, Container, Typography, Slider } from "@mui/material"
import {
  MemoryOutlined,
  MultilineChartOutlined,
  BoltOutlined,
  WaterDropOutlined,
  AreaChartOutlined,
  SpeedOutlined,
} from "@mui/icons-material"

const habilidades = [
  { Icon: MemoryOutlined, title: "Ensamblado", value: 95 },
  { Icon: MultilineChartOutlined, title: "Cableado limpio", value: 90 },
  { Icon: BoltOutlined, title: "Overclock", value: 75 },
  { Icon: WaterDropOutlined, title: "Water Cooling", value: 80 },
  { Icon: AreaChartOutlined, title: "Diagnóstico", value: 90 },
  { Icon: SpeedOutlined, title: "Optimización", value: 85 },
]

function Habilidades() {
  return (
    <Box sx={{
      display: 'flex',
      minHeight: { xs: 420, md: 480 },
      alignItems: 'center',
      backgroundColor: 'rgba(255, 255, 255, 0.15)',
      backdropFilter: 'blur(10px)',
      borderRadius: 2,
      border: '1px solid rgba(255, 255, 255, 0.3)',
      py: 6,
    }}>
      <Container maxWidth="lg">
        <Typography variant="h4" sx={{ fontWeight: "bold" }}>
          Habilidades
        </Typography>

        <Box sx={{
          marginTop: "20px",
          display: "flex",
          flexWrap: "wrap",
          gap: { xs: 3, md: 8 },
          justifyContent: "center",
        }}>
          {habilidades.map(({ Icon, title, value }) => (
            <Card key={title} sx={{
              width: "300px",
              maxWidth: "100%",
              height: "150px",
              borderRadius: "9%",
            }}>
              <CardContent sx={{
                position: "relative",
                zIndex: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}>
                <Icon sx={{
                  color: "#F52D70",
                  width: "1.7em",
                  height: "1.7em",
                }} />
                <Typography sx={{
                  color: "#F52D70",
                  fontWeight: "bold",
                }}>
                  {value}%
                </Typography>
              </CardContent>
              <CardActions sx={{ display: "block" }}>
                <Typography sx={{
                  marginLeft: "10px",
                  fontWeight: "bold",
                }}>
                  {title}
                </Typography>
                <Slider
                  defaultValue={value}
                  aria-label="Nivel de habilidad"
                  sx={{
                    color: '#F52D70',
                    pointerEvents: "none",
                    width: "92%",
                  }}
                />
              </CardActions>
            </Card>
          ))}
        </Box>
      </Container>
    </Box>
  )
}

export default Habilidades
