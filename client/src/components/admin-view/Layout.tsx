import { Outlet } from "react-router-dom";
import { AdminSidebar } from "./SideBar";
import { AdminHeader } from "./Header";

 


 export function AdminLayout(){
    return(
        <div className="flex -min-h-screen w-full">
            <AdminSidebar/>
        <div className="flex flex-1 flex-col">
            <AdminHeader/>
             <main className="flex flex-1  p-4 md:p-6">
                <Outlet/>
             </main>
        </div>
        </div>
    )
 }