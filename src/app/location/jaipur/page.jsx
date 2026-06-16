
import CitiesContentSection from '@/components/Jaipur/CitiesContentSection';
import ExploreCategoriesSection from '@/components/Jaipur/ExploreCategoriesSection';
import FeaturedProfilesSection from '@/components/Jaipur/FeaturedProfilesSection';
import HeroSection from '@/components/Jaipur/HeroSection';
import LuxuryExperienceSection from '@/components/Jaipur/LuxuryExperienceSection';
import PrivacyAndPlatformSection from '@/components/Jaipur/PrivacyAndPlatformSection';
import WhyChooseUsSection from '@/components/Jaipur/WhyChooseUsSection';
import AreasSection from '@/components/Jaipur/AreasSection';


const page = () => {
  return (
    <main>
    <HeroSection/>
    <FeaturedProfilesSection/>
    <CitiesContentSection/>
     <ExploreCategoriesSection/>
    <WhyChooseUsSection/>
    <LuxuryExperienceSection/>
    <PrivacyAndPlatformSection/>
   <AreasSection/>
    </main>
  )
}

export default page