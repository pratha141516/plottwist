import '../App.css'
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Card from '../components/Card';
import Footer from '../components/Footer';
function Home() {
 return (
    <>
       <Navbar />
       <Hero />
       <section className="px-8 py-12">
        <h2 className="text-3xl font-bold text-[#B59AFF] mb-8">Why PlotTwist?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card
    title="Story-Based Missions"
    description="Learn coding through stories and complete missions as you progress."
    action="Explore Missions"
/>
     <Card
    title="Interactive Challenges"
    description="Practice coding by solving challenges from beginner to advanced levels."
    action="View Challenges"
/>
    <Card
    title="AI Coding Assistant"
    description="Get helpful AI hints when you get stuck while solving coding problems."
    action="Get AI Hints"
/>
  </div>
  </section>
  <Footer />
</>
)

}
export default Home