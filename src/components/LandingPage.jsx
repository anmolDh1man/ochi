import { motion } from "framer-motion";
import { FaArrowUpLong } from "react-icons/fa6";
const LandingPage = () => {
  
  return (
    <div data-scroll data-scroll-section data-scroll-speed='-0.3' className="w-full h-screen bg-zinc-900  pt-1 ">
      <div className="textstructure mt-52 px-20">
        {["We Create", "Eye Opening", "Presentations"].map((item, index) => {
          return (
            <div className="masker">
              <div className="w-fit flex ">
                {index === 1 && (
                  <motion.div initial={{width: 0}} animate={{width: '7.5vw'}} transition={{ease: [0.76, 0, 0.24, 1],duration: 1}} className=" w-[7.5vw] h-[5.5vw] bg-red-500 relative top-[0.38vw] rounded-md mr-[1vw]">
                    <img
                      src="https://ochi.design/wp-content/uploads/2022/04/content-image01.jpg"
                      alt="ochi"
                      className="w-full h-full object-cover rounded-md"
                    />
                  </motion.div>
                )}

                <h1 className="uppercase text-[7.5vw] leading-[6.5vw] font-founders tracking-tighter font-semibold">
                  {item}
                </h1>
              </div>
            </div>
          );
        })}
      </div>
      <div className="text-white border-t-[1px] border-zinc-800 mt-20 flex justify-between items-center py-5 px-20 ">
        {["For public and private company", "From the first pitch to IPO"].map(
          (item, index) => (
            <p className=" text-white font-normal text-lg  tracking-tight leading-none">
              {item}
            </p>
          )
        )}
        <div className="start flex items-center gap-5">
          <div className=" text-white px-5 py-2 border-[1px] border-zinc-600 rounded-full font-normal text-lg uppercase">
            start the project
          </div>
          <div className="w-10 h-10 flex items-center justify-center rounded-full  border-[1px] border-zinc-600">
            <span className="rotate-[45deg]">
              <FaArrowUpLong />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
