import Hero from './sections/Hero'
import MotionNavbar from './components/Navbar'
import Skills from './sections/Skills'
import Work from './sections/Work';
import Services from './sections/Services';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

const Page = () => {
  return (
    <div className=''>
      <MotionNavbar />
      <main>
        <Hero />
        <Skills />
        <Work />
        <Services />
        <Contact />
        <Footer />
      </main>
    </div>
  );
}

export default Page;