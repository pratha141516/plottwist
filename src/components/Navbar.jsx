function Navbar(){
    return (
       <nav className="flex justify-between items-center px-8 py-4 bg-[#100D1D]">
           <div className="text-2xl font-bold text-[#B59AFF]">PlotTwist</div>
            <div className="flex gap-8 items-center text-white">
                <a href="/">Home</a>
                <a href="/missions">Missions</a>
                <a href="/about">About</a>
            </div>
            <div className="flex gap-4 items-center">
                <a href="/login" className="text-white hover:text-[#B59AFF]">Login</a>
                <a href="/signup" className="bg-[#B59AFF] text-black px-5 py-2 rounded-lg font-semibold">Sign Up</a> 
            </div>
        </nav>
    );
}
export default Navbar;