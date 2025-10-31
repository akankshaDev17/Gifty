import React from 'react'
import HeroSection from '../components/HeroSection'
import Celebration from '../components/Celebration'
import AppLink from '../components/AppLink'
import FAQ from '../components/FAQ'
import JoinUs from '../components/JoinUs'
const Home = () => {
  return (
    <div>
      <HeroSection/>
      <Celebration/>
      <AppLink/>
      <JoinUs/>
      <FAQ/>
    </div>
  )
}

export default Home
