import SolarCalculator from "./CalculateSolarHm"
import CertificationSection from "./CertificationSection"
import SolarAboutSection from "./HmAbout"
import HeroSection from "./HmHero"
import SolarServicesSection from "./HmService"
import SolarFAQ from "./SolarFAQ"
import SolarStatsSection from "./SolarStatsSection"
import SolarTestimonials from "./SolarTestimonials"


const HomeMain = () => {
  return (
    <>
      
      <HeroSection/>
      <SolarStatsSection/>
      <SolarCalculator/>
      <SolarAboutSection/>
      <SolarServicesSection/>
      <CertificationSection/>
      <SolarTestimonials/>
      <SolarFAQ/>
    </>
  )
}

export default HomeMain
