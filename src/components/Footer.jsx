import { FaGithub } from 'react-icons/fa';
import { Link } from 'react-router-dom';
function Footer(){

    return (
   <footer className="bg-[#100D1D] border-t border-purple-900 px-8 py-10 mt-12">
   <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
           <h2 className="text-2xl font-bold text-[#B59AFF] mb-3">PlotTwist</h2>
           <p className="text-gray-400 text-sm">Every Line of Code Has a Story.</p>
        </div>
       <div className="flex flex-col gap-2">
   <h3 className="text-lg font-semibold text-white mb-2">Quick Links</h3>
            <Link to="/" className="text-gray-400 text-sm hover:text-[#B59AFF]">Home</Link>
            <Link to="/missions" className="text-gray-400 text-sm hover:text-[#B59AFF]">Missions</Link>
            <Link to="/about" className="text-gray-400 text-sm hover:text-[#B59AFF]">About</Link>
            <Link to="/dashboard" className="text-gray-400 text-sm hover:text-[#B59AFF]">Dashboard</Link>
        </div>
        <div>
           <h3 className="text-lg font-semibold text-white mb-3">Connect</h3>
           <a href="https://github.com/pratha141516/plottwist" className="flex items-center justify-center gap-2 text-gray-400 text-sm hover:text-[#B59AFF]"><FaGithub /> GitHub</a>
           </div>
        </div>
       <p className="text-gray-500 text-sm text-center border-t border-purple-900 mt-8 pt-6">© 2026 PlotTwist. All rights reserved.</p>
</footer>
);
}
export default Footer;