import Hero from './components/Hero';
import Problem from './components/Problem';
import Transformation from './components/Transformation';
import Curriculum from './components/Curriculum';
import Benefits from './components/Benefits';
import Instructor from './components/Instructor';
import Testimonials from './components/Testimonials';
import CoursePreview from './components/CoursePreview';
import Pricing from './components/Pricing';
import Guarantee from './components/Guarantee';
import FAQ from './components/FAQ';
import Bonuses from './components/Bonuses';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <Problem />
      <Transformation />
      <Curriculum />
      <Benefits />
      <Instructor />
      <Testimonials />
      <CoursePreview />
      <Pricing />
      <Guarantee />
      <FAQ />
      <Bonuses />
      <FinalCTA />
      <Footer />
    </div>
  );
}

export default App;
