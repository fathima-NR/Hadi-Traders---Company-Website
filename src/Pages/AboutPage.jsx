import React from 'react'
import AboutHero from '../Components/Aboutus/Abouthero'
import AboutUs from '../Components/Aboutus'
import VisionMission from '../Components/Aboutus/Mission'
import CounterSection from '../Components/Aboutus/Counter'
import ProductsSlider from '../Components/Productslide'
import ContactUs from '../Components/ContactForm'
import CTASection from '../Components/Cta'
import WhyChooseUs from '../Components/Why'

function AboutPage() {
  return (
    <>
    <AboutHero/>
  <AboutUs showButton={false} />
  <CounterSection/>
  <VisionMission/>
  <WhyChooseUs/>
  <ProductsSlider/>
<CTASection/>
    </>
  )
}

export default AboutPage