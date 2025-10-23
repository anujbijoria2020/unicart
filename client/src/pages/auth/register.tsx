import { useState } from "react"
import { motion } from "framer-motion"
import { Link, useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useDispatch, useSelector } from "react-redux"
import { registerUser } from "@/store/authslice"
import { toast } from "sonner"
// import {AppDispatch} from '@/store'

export function AuthRegisterPage() {
  const [firstname, setFirstName] = useState("")
  const [lastname, setLastName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const dispatch = useDispatch<any>();
  const {isLoading,error} = useSelector((state:any)=>state.auth);
  const navigate = useNavigate();

 async function onsubmit() {
    const registerData = {
    firstName:firstname,
    lastName:lastname,
    email,
    password
  }
   const result = await  dispatch(registerUser(registerData));
   if(result.payload.success){
    navigate("/auth/login");
    toast.success("Registration completed!")
   }
   console.log("Register response :",result);
 } 

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5, ease: "easeInOut" }}
    >
      <div className="flex flex-col gap-4 bg-white dark:bg-neutral-900 w-full max-w-md mx-auto p-6 rounded-lg shadow-md shadow-gray-600/40 transition-all duration-200 ease-in-out">
        <h1 className="text-2xl cinzel text-center mb-2 text-shadow-sm text-shadow-gray-600/50">
          Welcome to UniCart
        </h1>

        <div className="flex gap-3">
          <Input
            type="text"
            placeholder="First Name"
            className="flex-1"
            value={firstname}
            onChange={(e) => setFirstName(e.target.value)}
          />
          <Input
            type="text"
            placeholder="Last Name"
            className="flex-1"
            value={lastname}
            onChange={(e) => setLastName(e.target.value)}
          />
        </div>

        <Input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <Input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <Button type="submit" className="w-full mt-2" onClick={onsubmit}
        disabled={isLoading}
        >
            {isLoading?"Registering...":"Submit"}
        </Button>
        {error && <p className="text-red-500 text-sm text-center">{error?.message}</p>}

        <p className="text-center text-sm text-gray-600 dark:text-gray-400 mt-2">
          Already have an account?{" "}
          <Link
            to="/auth/login"
            className="text-blue-600 dark:text-blue-400 hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </motion.div>
  )
}
