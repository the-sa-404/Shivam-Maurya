import Hero from './sections/Hero'
import MotionNavbar from './components/Navbar'

const Page = () => {
  return (
    <div className=''>
      <MotionNavbar />
      <Hero />
      <div className='h-screen w-full'></div>
      <div className='h-screen w-full'></div>
    </div>
  );
}

export default Page;