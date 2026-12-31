import Navbar from '../components/Navbar';
import Card from '../components/Card';
import Footer from '../components/Footer';
function Missions() {
  return (
    <>
      <Navbar />
      <section className="px-8 py-16">
        <h1 className="text-4xl font-bold text-[#B59AFF] mb-4">
            Choose Your Mission
        </h1>
        <p className="text-gray-300 mb-12">
            Start your coding journey, one mission at a time.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
<Card
    title="Mission 01: Hello World"
    description="Write your first program and begin your coding journey."
    action="Start Mission"
/>
<Card
  title="Mission 02: Variables"
  description="Learn how to store and manage data."
  action="Locked"
/>
<Card
  title="Mission 03: Conditions"
  description="Make decisions using conditional statements."
  action="Locked"
/>
<Card
  title="Mission 04: Loops"
  description="Learn how to repeat tasks efficiently."
  action="Locked"
/>
<Card
  title= "Mission 05: Functions"
  description="Create reusable blocks of code."
  action="Locked"
/>
<Card
  title="Mission 06: Arrays"
  description="Store and access multiple values."
  action="Locked"
/>
        </div>
      </section>

      <Footer />
    </>
  )
}

export default Missions;