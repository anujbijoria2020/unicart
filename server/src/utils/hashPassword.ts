import bcrypt from 'bcryptjs';
import { hash } from 'zod';


interface Hashingtype{
    password:string,
    saltRounds:number
}

interface comparePasswordType{
    password:string,
    hashedPassword:string
}

export const HashPassword = async ({password,saltRounds}:Hashingtype):Promise<string>=>{
return await bcrypt.hash(password,saltRounds);
}

export const comparePassword = async({password,hashedPassword}:comparePasswordType)=>{
    return await bcrypt.compare(password,hashedPassword);
}