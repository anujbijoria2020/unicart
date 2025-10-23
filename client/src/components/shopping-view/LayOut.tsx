import { Outlet } from "react-router-dom";
import ShoppingHeader from "./Header";

export function ShoppingLayOut(){
    return(
        <div className="flex flex-col bg-white dark:bg-gray-900 overflow-hidden">
<ShoppingHeader/>
            <main className="flex flex-xol w-full">
                <Outlet/>
            </main>
        </div>
    )
}