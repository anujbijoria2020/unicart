import { AlignJustify, LogOut } from "lucide-react";
import { ModeToggle } from "../mode-toggle";
import { Button } from "../ui/button";
import { Sheet, SheetTrigger, SheetContent } from "../ui/sheet";
import { useState } from "react";
import { AdminSidebar } from "./SideBar";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, Rootstate } from "@/store/store";
import { logOutUser } from "@/store/authslice";

export function AdminHeader() {
  const [isOpen, setIsOpen] = useState(false); 
  const dispatch = useDispatch<AppDispatch>();
  const {isLoading}:any = useSelector<Rootstate>((state:any)=>state.auth);

  const handleLogout = ()=>{
    dispatch(logOutUser());
  }

  return (
    <header className="flex items-center justify-between px-4 py-3 lg:px-6">
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetTrigger asChild>
          <Button className="lg:hidden">
            <AlignJustify />
            <span className="sr-only">Toggle Menu</span>
          </Button>
        </SheetTrigger>

        <SheetContent side="left" className="p-0 w-64">
          {/* Pass setIsOpen to close sidebar when a menu item is clicked */}
          <AdminSidebar isMobile setIsOpen={setIsOpen} />
        </SheetContent>
      </Sheet>

      {/* Right Section */}
      <div className="flex flex-1 justify-end items-center gap-4">
        <ModeToggle />
        <Button className="inline-flex gap-2 items-center rounded-md px-4 py-2 text-sm font-medium shadow"
        onClick={handleLogout}
        >
          
          <LogOut /> {isLoading?"Loggin Out":"Logout"}
        </Button>
      </div>
    </header>
  );
}
