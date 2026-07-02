import Navbar from "./sections/Navbar/Navbar";
import Hero from "./sections/Hero/Hero";
import Services from "./sections/Services/Services";
import FeaturedProjects from "./sections/FeatureProject/FeatureProject";
import Process from "./sections/Process/Process";
import WhyChoose from "./sections/WhyChoose/WhyChoose";
import CTA from "./sections/CTA/CTA";
import Footer from "./sections/Footer/Footer";
function App() {
  return (
    <>
      <Navbar />
      <Hero/>
      <Services/>
     <FeaturedProjects/>
     <Process/>
      <WhyChoose/>
        <CTA/>
        <Footer/>


    </>
  );
}

export default App;