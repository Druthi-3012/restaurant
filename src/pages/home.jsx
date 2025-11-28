import React from 'react'
import Herosection from '../components/Herosection'
import About from '../components/About'
import Qualities from '../components/Quailities'
import Menu from '../components/menu'
import WhoAreWe from '../components/WhoAreWe'
import Reservation from '../components/Reservation'
const Home = () => {
  return (
    <><Herosection/>
    <About/>
    <Qualities/>
    <Menu/>
    <WhoAreWe/>
    <Reservation/>
    </>
  )
}

export default Home