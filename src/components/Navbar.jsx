import { Link } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';
import { useState } from 'react';
function Navbar(){
    const [isOpen, setIsOpen] = useState(false);
    return (
       <nav className="flex flex-wrap justify-between items-center px-8 py-4 bg-[#100D1D]">
           <div className="text-2xl font-bold text-[#B59AFF]">PlotTwist</div>
            <div className="hidden md:flex gap-8 items-center text-white">
                <Link to="/">Home</Link>
                <Link to="/missions">Missions</Link>
                <Link to="/about">About</Link>
                <Link to="/dashboard">Dashboard</Link>
            </div>
           <div className="hidden md:flex gap-4 items-center">
                <a href="/login" className="text-white hover:text-[#B59AFF]">Login</a>
                <a href="/signup" className="bg-[#B59AFF] text-black px-5 py-2 rounded-lg font-semibold">Sign Up</a> 
            </div>
            <button
            className="md:hidden text-[#B59AFF] text-2xl"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
            >
  {isOpen ? <FaTimes /> : <FaBars />}
</button>
{isOpen && (
    <div className="md:hidden w-full flex flex-col gap-4 pt-4 text-white">
        <Link to="/" onClick={() => setIsOpen(false)}>Home</Link>
        <Link to="/missions" onClick={() => setIsOpen(false)}>Missions</Link>
        <Link to="/about" onClick={() => setIsOpen(false)}>About</Link>
        <Link to="/dashboard">Dashboard</Link>
        <a href="/login" className="text-white hover:text-[#B59AFF]">Login</a>
        <a href="/signup" className="bg-[#B59AFF] text-black px-5 py-2 rounded-lg font-semibold">Sign Up</a> 
    </div>
)}
        </nav>
    );
}
export default Navbar;