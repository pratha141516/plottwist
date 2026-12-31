import Navbar from '../components/Navbar';
import Card from '../components/Card';
import Footer from '../components/Footer';
function Dashboard() {
    return (
        <>
  <Navbar />
  <section className="px-8 py-16">
  <h1 className="text-4xl font-bold text-[#B59AFF] mb-4">
    Your Dashboard
  </h1>
  <p className="text-gray-300 mb-12">
    Track your progress and continue your coding journey.
    </p>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
<Card
  title="Total Missions"
  description="6"
/>
<Card
  title="Completed Missions"
  description="0"
/>
<Card
    title="Overall Progress"
    description="0%"
/>
</div>
<div className="mt-10">
<Card
    title="Current Mission: Hello World"
    description="Continue your journey by writing your first program."
    action="Continue Mission"
/>
</div>
</section>

  <Footer />
</>

    )
}
export default Dashboard 
