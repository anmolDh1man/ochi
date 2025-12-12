// import { motion } from "framer-motion"

// function Marquee()  {
  
//   return (
//     <div className="w-full py-20 rounded-tl-3xl rounded-tr-3xl  bg-[#004D43]">
//         <div className="text border-t-2 border-b-2 border-zinc-300  flex overflow-hidden whitespace-nowrap">
//             <motion.h1 initial={{x: '0'}} animate={{x: '-100%'}} transition={{ repeat: Infinity , ease: 'linear', duration:}} className="text-[10vw] leading-none font-founders tracking-tighter font-bold uppercase  mb-20 pt-20 pr-20">we are ochi</motion.h1>
//             <motion.h1 initial={{x: '0'}} animate={{x: '-100%'}} transition={{ repeat: Infinity , ease: 'linear', duration:}} className="text-[10vw] leading-none font-founders tracking-tighter font-bold uppercase mb-20 pt-20 pr-20 ">we are ochi</motion.h1>
//         </div>
//     </div>
//   )
// }
// export default Marquee


import { motion } from "framer-motion";

const Marquee = () => {
  return (
    <div
      data-scroll
      data-scroll-section
      data-scroll-speed="0.2" // Locomotive scroll speed
      className="w-full py-20 rounded-tl-3xl rounded-tr-3xl bg-[#004D43] overflow-hidden"
    >
      <div className="border-t-4 border-b-4 border-zinc-300 whitespace-nowrap flex">
        <motion.div
          initial={{ x: "0%" }}
          animate={{ x: "-50%" }}
          transition={{
            repeat: Infinity,
            repeatType: "loop",
            ease: "linear",
            duration: 40, // control marquee speed
          }}
          className="flex"
        >
          {/* Do baar repeat taaki loop kabhi cut na ho */}
          {Array(2).fill(0).map((_, i) => (
            <div key={i} className="flex">
              {Array(10).fill("we are ochi").map((text, j) => (
                <h1
                  key={`${i}-${j}`}
                  className="text-[10vw] leading-none font-founders font-bold uppercase pr-20"
                >
                  {text}
                </h1>
              ))}
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Marquee;
