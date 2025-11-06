import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Nav from './Nav'
import Header from './Header'
import Section2 from './Section2'
import Section3 from './Section3'
import Secton4 from './Section4'
import Section5 from './Section5'
import Footer from './Footer'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Nav/>
    <Header/>
    <Section2/>
    <Section3/>
    <Secton4/>
    <Section5/>
    <Footer/>
  </StrictMode>,
)
