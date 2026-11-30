import Hero from "../Components/Hero"
import MiSobre from "../Components/MiSobre"
import ProyectosLP from "../Components/ProyectosLP"
import Habilidades from "../Components/Habilidades"
import { GlobalStyles } from "@mui/material"
import Fonditoestrellado from '../assets/Fonditoestrellado.jpg'
function Home() {
  return (
    
    <>
      {/* <GlobalStyles styles={{
        body: {
          backgroundImage: `url(${Fonditoestrellado})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundAttachment: 'fixed',

        }
      }}
      /> */}
      <Hero />
      <MiSobre />
      <ProyectosLP/>
      <Habilidades/>
    </>
  )
}

export default Home
