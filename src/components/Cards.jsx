const Cards = () => {
  return (
    <div className="w-full h-screen bg-zinc-900 flex items-center px-32 gap-5">
        <div className="cardcontainer h-[50vh] w-1/2">
            <div className=" relative card rounded-xl w-full h-full bg-[#004D43] flex items-center justify-center">
                <img className='w-36' src="https://ochi.design/wp-content/uploads/2022/04/logo001.svg" alt="" />
                <button className="absolute px-5 py-1 rounded-full border-2 left-10 bottom-10 tracking-tighter font-medium">&copy;2019-2025</button>
            </div>
        </div>
         <div className="cardcontainer w-1/2 flex gap-5 h-[50vh]">
                <div className=" relative card w-1/2 rounded-xl h-full bg-[rgb(1,33,29)] flex items-center justify-center">
                <img className="w-36" src="https://ochi.design/wp-content/uploads/2022/04/logo002.svg" alt="" />
                <button className="absolute px-5 py-1 rounded-full border-2 left-10 bottom-10 uppercase tracking-tighter font-medium">Rating 5.0 on clutch</button>
                </div>
                    <div className="relative card w-1/2 rounded-xl h-full bg-[#011e1a] flex items-center justify-center">
                    <img className="w-36" src="https://ochi.design/wp-content/uploads/2022/04/logo003.png" alt="" />
                    <button className="absolute px-5 py-1 rounded-full border-2 left-10 bottom-10 uppercase tracking-tighter font-medium">Business Bootcamp Alumini</button>
                    </div>      
        </div>
    </div>
  )
}
export default Cards