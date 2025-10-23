import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { getLoginOtp, loginUser } from "@/store/authslice";
import type { AppDispatch, Rootstate } from "@/store/store";
import { motion } from "framer-motion";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom"
import { toast } from "sonner";
import { SyncLoader} from 'react-spinners'

export function AuthLoginPage() {
  const [email,setEmail] = useState<string|undefined>("");
  const [password,setPassword] = useState<string|undefined>("");
  const [otp,setOtp] = useState<string|undefined>("");

  const dispatch = useDispatch<AppDispatch>();
   const {isLoading,error}:any = useSelector<Rootstate>((state:any)=>state.auth);

  async function getOtp() {
    if(!email) return;
    const result =await dispatch(getLoginOtp(email as string));
    if(result.payload.success){
      toast.success(`Otp sent successfully`);
    }
    console.log(result)
  }

  async function handleLogin() {
    const loginData= {
      email,
      password,
      otp
    }
    const result = await dispatch(loginUser(loginData));
    if(result.payload.success){
      toast.success("Login successfull");
    }
    console.log(result);
  }

  return (

    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5, ease: "easeInOut" }}
    >
    <div className="flex flex-col gap-4 bg-white dark:bg-neutral-900 w-full max-w-md mx-auto p-6 rounded-lg shadow-md shadow-gray-600/40 transition-all duration-200 ease-in-out">
      <h1 className="text-2xl cinzel text-center mb-2 text-shadow-sm text-shadow-gray-600/50">
        Welcome back to UniCart
      </h1>

      <Input type="email" placeholder="Email" value={email} onChange={(e)=>{
           setEmail(e.target.value);
      }} />
      <Input type="password" placeholder="Password" value={password} onChange={(e)=>{
        setPassword(e.target.value)
      }}/>

      <div className="flex gap-3">
        <Input type="text" placeholder="Enter OTP" className="flex-1" value={otp} onChange={(e)=>{
          setOtp(e.target.value)
        }}/>
        <Button variant="default" className="w-1/3 text-sm"
        onClick={getOtp}
        disabled={!email} 
        >
          {isLoading?<SyncLoader size={5} color="white"/>:"Get OTP"}
        </Button>
      </div>

      <Button type="submit" className="w-full mt-2"
      onClick={handleLogin}
      >
        {isLoading?"Logging in":"Login"}
      </Button>
      {error && <p className="text-red-600 text-sm text-center">{error.message}</p>}

      <p className="text-center text-sm text-gray-600 dark:text-gray-400 mt-2">
        Don't have an account?{" "}
        <Link
          to="/auth/register"
          className="text-blue-600 dark:text-blue-400 hover:underline"
        >
         Register
        </Link>
      </p>
    </div>
    </motion.div>
  )
}
