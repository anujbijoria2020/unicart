import { motion } from "framer-motion"
import { Handbag } from "lucide-react"
import { Outlet } from "react-router-dom"

const AuthLayOut = () => {
  return (

        <div className="flex flex-col gap-20 min-h-screen w-full items-center py-10">
      
      <motion.div 
      initial={{ opacity: 0, scale: 0.8 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{
    duration: 1.5,
    delay: 0.5,
    ease: [0, 0.71, 0.2, 1.01],
  }}
      
      

      className="space-y-6 text-center text-black flex ">
      <span className=" bg-black dark:bg-white rounded-sm p-2"> <Handbag height={30} width={30}  className="p-1 text-white dark:text-black"/></span>
        <h1 className="text-5xl px-2 font-extrabold cinzel tracking-tight dark:text-white">
            UNICART
        </h1>
      </motion.div>
      <div className="">
        <Outlet/>
      </div>
    </div>
 
  )
}

export default AuthLayOut
