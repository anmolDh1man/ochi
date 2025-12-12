const About = () => {
  return (
    <div className="w-full p-20 bg-[#CDEA68] rounded-tl-3xl rounded-tr-3xl text-black">
        <h1 className="font-['Neue_Montreal'] text-[4vw] leading-[4.5vw] tracking-tight">We craft category-defining presentations, brand identities, and digital experiences that drive funding, sales, and market leadership.</h1>
        <div className="w-full flex gap-5 border-t-[1px] pt-10 mt-16 border-[rgb(166,181,93)]">
            <div className="w-1/2 ">
                <h1 className="text-7xl ">How we can help:</h1>
                <button className=" flex uppercase gap-10 items-center px-10 py-6 mt-10 bg-zinc-900 rounded-full text-white">Read more
                    <div className="w-3 h-3 bg-zinc-100 rounded-full "></div>
                </button>
            </div>
            <div className="w-1/2 h-[70vh] rounded-3xl bg-[url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center"></div>
        </div>
    </div>
  )
}
export default About