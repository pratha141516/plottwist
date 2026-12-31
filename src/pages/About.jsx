import Navbar from '../components/Navbar';
import Card from '../components/Card';
import Footer from '../components/Footer';
function About() {
    return(
    <>
  <Navbar />
  <section className="px-8 py-16">
  <h1 className="text-4xl font-bold text-[#B59AFF] mb-4">
    About PlotTwist
  </h1>

  <p className="text-gray-300 mb-12">
    PlotTwist makes learning programming an exciting journey
    through interactive missions, coding challenges and
    AI-powered guidance.
  </p>
  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
<Card
  title="Our Vision"
  description="Make coding enjoyable and accessible for everyone."
/>
<Card
    title= "Our Approach"
    description="Learn programming through interactive missions and practical challenges."
/>
<Card
    title= "AI Guidance"
    description="Get helpful hints whenever you feel stuck while coding."
/>
</div>
</section>

  <Footer />
</>
    )
}
export default About;   