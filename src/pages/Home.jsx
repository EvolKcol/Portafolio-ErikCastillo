import Hero from "../Components/Hero"
import MiSobre from "../Components/MiSobre"
import ProyectosLP from "../Components/ProyectosLP"
import Habilidades from "../Components/Habilidades"
import { GlobalStyles } from "@mui/material"
import png from '../assets/png.jpg'
import ContactoHm from "../Components/ContactoHm"


function Home() {
  return (
    
    <>
      <GlobalStyles styles={{
        body: {
          backgroundImage: `url(${png})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundAttachment: 'fixed',

        }
      }}
      />
      <Hero />
      <MiSobre />
      <ProyectosLP/>
      <Habilidades/>
      <ContactoHm/>
    </>
  )
}

export default Home
