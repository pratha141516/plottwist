function Hero(){
    return (
       <section className="flex flex-col items-center justify-center text-center py-24 px-6">
         <h1 className="text-5xl font-bold text-[#B59AFF] mb-6">Every Line of Code Has a Story.</h1>
          <p className="text-lg text-gray-300 max-w-2xl mb-8">Learn to code through exciting missions, solve interactive challenges, and get AI-powered hints whenever you feel stuck.</p>
        <div className="flex flex-wrap justify-center gap-4">
        <button className="bg-[#B59AFF] text-black px-6 py-3 rounded-lg font-semibold hover:bg-purple-400">Start Your Mission</button>
       <button className="border border-[#B59AFF] text-[#B59AFF] px-6 py-3 rounded-lg font-semibold hover:bg-purple-950">Explore Challenges</button>
        </div>
        </section>
    );
}
export default Hero;