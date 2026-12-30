function Card({ title, description, image, action }){
    return (
        <div className="bg-[#1D182E] border border-purple-900 rounded-xl p-6 hover:border-[#B59AFF]">
       {image && <img src={image} alt={title} className="w-full h-40 object-cover rounded-lg mb-4" />}
       <h2 className="text-xl font-bold text-[#B59AFF] mb-3">{title}</h2>
        <p className="text-gray-300 text-sm leading-relaxed mb-4">{description}</p>
       {action && <button className="bg-[#B59AFF] text-black px-4 py-2 rounded-lg font-medium hover:bg-purple-400">{action}</button>}
    </div>
);

}
export default Card;
