import { useNavigate } from "react-router-dom";
import { ChartNoAxesCombined } from "lucide-react";
import { LayoutDashboard, ShoppingBasket } from "lucide-react";
import { AiOutlineFileDone } from "react-icons/ai";

export const adminSidebarMenuItems = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: <LayoutDashboard />,
    path: "/admin/dashboard",
  },
  {
    id: "products",
    label: "Products",
    icon: <ShoppingBasket />,
    path: "/admin/products",
  },
  {
    id: "orders",
    label: "Orders",
    icon: <AiOutlineFileDone size={25} />,
    path: "/admin/orders",
  },
];

interface AdminSidebarProps {
  isMobile?: boolean;
  setIsOpen?: (open: boolean) => void;
}

export function AdminSidebar({ isMobile, setIsOpen }: AdminSidebarProps) {
  const navigate = useNavigate();

  const handleClick = (path: string) => {
    navigate(path);
    if (isMobile && setIsOpen) {
      setIsOpen(false);
    }
  };

  return (
    <aside
      className={`${
        isMobile ? "block" : "hidden lg:flex"
      } flex-col border-r bg-background p-6 w-64`}
    >
      <div
        className="flex items-center gap-2 cursor-pointer mb-6"
        onClick={() => handleClick("/admin/dashboard")}
      >
        <ChartNoAxesCombined />
        <h1 className="text-xl font-bold">Admin Panel</h1>
      </div>

      <nav className="flex flex-col gap-2">
        {adminSidebarMenuItems.map((menuItem) => (
          <div
            key={menuItem.id}
            className="flex items-center gap-2 rounded-md px-3 py-2 cursor-pointer text-muted-foreground hover:bg-muted hover:text-foreground text-xl"
            onClick={() => handleClick(menuItem.path)}
          >
            {menuItem.icon}
            <span>{menuItem.label}</span>
          </div>
        ))}
      </nav>
    </aside>
  );
}
