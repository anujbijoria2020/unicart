import { Link, useNavigate } from "react-router-dom";
import { ModeToggle } from "../mode-toggle";
import {
  Handbag,
  LogOutIcon,
  Menu,
  ShoppingCart,
  UserIcon,
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "../ui/sheet";
import { Button } from "../ui/button";
import { ShoppingViewHeaderMenuItems } from "@/config";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "../ui/dropdown-menu";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { MagicCard } from "../ui/magic-card";
import { useTheme } from "../Theme-Provider";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, Rootstate } from "@/store/store";
import { logOutUser } from "@/store/authslice";

export interface UserAccountProps {
  user?: {
    firstname: string;
    lastname: string;
    email: string;
    role: "admin" | "user";
  };
  isAuthenticated: boolean;
  navigate: any;
  handleLogOut: () => void;
}

const MenuItems = () => (
  <nav className="flex flex-col lg:flex-row items-start lg:items-center gap-6 mb-4 lg:mb-0">
    {ShoppingViewHeaderMenuItems.map((item) => (
      <Link
        to={item.path}
        key={item.id}
        className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
      >
        {item.label}
      </Link>
    ))}
  </nav>
);

const HeaderRightContent = ({
  user,
  isAuthenticated,
  navigate,
  handleLogOut,
}: UserAccountProps) => (
  <div className="flex items-center gap-3">
    {/* Cart - always visible */}
    <Button variant="outline" size="icon" aria-label="User Cart">
      <ShoppingCart className="w-6 h-6" />
    </Button>

    {/* Profile dropdown - only visible on desktop */}
    <div className="hidden lg:block">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Avatar className="cursor-pointer bg-black dark:bg-white">
            <AvatarFallback className="bg-black dark:bg-white dark:text-black text-white font-bold">
              {user?.firstname?.[0]?.toUpperCase() || "U"}
            </AvatarFallback>
          </Avatar>
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end" className="w-56">
          {isAuthenticated && user ? (
            <>
              <DropdownMenuLabel>
                Logged in as{" "}
                <span className="font-semibold">
                  {user.firstname} {user.lastname}
                </span>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => navigate("/shop/account")}>
                <UserIcon className="mr-2 h-4 w-4" />
                Account
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogOut}>
                <LogOutIcon className="mr-2 h-4 w-4" />
                Logout
              </DropdownMenuItem>
            </>
          ) : (
            <DropdownMenuItem onClick={() => navigate("/auth/login")}>
              <UserIcon className="mr-2 h-4 w-4" />
              Login
            </DropdownMenuItem>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  </div>
);

const ShoppingHeader = () => {
  const { theme } = useTheme();
  const { isAuthenticated, user }: any = useSelector<Rootstate>(
    (state: any) => state.auth
  );

  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const handleLogOut = () => {
    dispatch(logOutUser());
  };

  return (
    <MagicCard gradientColor={theme === "light" ? "#262626" : "white"}>
      <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-md">
        <div className="flex h-16 items-center justify-between px-4 md:px-8">
          {/* Logo */}
          <Link
            to="/shop/home"
            className="flex items-center gap-2 group transition-all"
          >
            <span className="rounded-md p-2 bg-black dark:bg-white transition-all group-hover:scale-105">
              <Handbag
                height={25}
                width={25}
                className="p-1 text-white dark:text-black transition-all"
              />
            </span>
            <h1 className="text-lg font-extrabold tracking-tight dark:text-white">
              UNICART
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            <MenuItems />
          </div>

          <div className="flex items-center gap-3">
            <ModeToggle />
            <HeaderRightContent
              user={user}
              isAuthenticated={isAuthenticated}
              navigate={navigate}
              handleLogOut={handleLogOut}
            />

            {/* Mobile Menu */}
            <div className="lg:hidden">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" size="icon" aria-label="Toggle Menu">
                    <Menu className="h-6 w-6" />
                  </Button>
                </SheetTrigger>

                <SheetContent side="right" className="w-full max-w-xs p-4">
                  <div className="space-y-6 mt-4">
                    {/* Logo */}
                    <SheetTitle>
                      <Link
                        to="/shop/home"
                        className="flex items-center gap-2 group transition-all"
                      >
                        <span className="rounded-md p-2 bg-black dark:bg-white transition-all group-hover:scale-105">
                          <Handbag
                            height={25}
                            width={25}
                            className="p-1 text-white dark:text-black transition-all"
                          />
                        </span>
                        <h1 className="text-lg font-extrabold tracking-tight dark:text-white">
                          UNICART
                        </h1>
                      </Link>
                    </SheetTitle>

                    {/* Navigation Links */}
                    <div className="border-t pt-4">
                      <MenuItems />
                    </div>

                    {/* Profile Section for Mobile */}
                    <div className="border-t pt-4">
                      <h3 className="text-sm font-semibold text-black mb-3 dark:text-white">
                        Profile
                      </h3>
                      {isAuthenticated && user ? (
                        <>
                          <div className="flex items-center gap-3">
                            <Avatar className="bg-black dark:bg-white">
                              <AvatarFallback className="bg-black dark:bg-white dark:text-black text-white font-bold">
                                {user?.firstname?.[0]?.toUpperCase() || "U"}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex flex-col">
                              <span className="font-medium text-sm">
                                {user.firstname} {user.lastname}
                              </span>
                              <span className="text-xs text-muted-foreground">
                                {user.email}
                              </span>
                            </div>
                          </div>
                          <div className="mt-4 flex flex-col gap-3">
                            <Button
                              variant="ghost"
                              className="justify-start"
                              onClick={() => navigate("/shop/account")}
                            >
                              <UserIcon className="mr-2 h-4 w-4" />
                              Account
                            </Button>
                            <Button
                              variant="ghost"
                              className="justify-start text-red-500"
                              onClick={handleLogOut}
                            >
                              <LogOutIcon className="mr-2 h-4 w-4" />
                              Logout
                            </Button>
                          </div>
                        </>
                      ) : (
                        <Button
                          variant="ghost"
                          className="justify-start"
                          onClick={() => navigate("/auth/login")}
                        >
                          <UserIcon className="mr-2 h-4 w-4" />
                          Login
                        </Button>
                      )}
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </header>
    </MagicCard>
  );
};

export default ShoppingHeader;
