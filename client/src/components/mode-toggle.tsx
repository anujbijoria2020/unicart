import { Moon, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useTheme } from "./Theme-Provider"

export function ModeToggle() {
  const { theme, setTheme } = useTheme()

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark")
  }

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={toggleTheme}
      className="relative transition-all cursor-pointer"
    >
      {theme === "dark" ? (
        <Sun className="h-[1.2rem] w-[1.2rem] text-white transition-transform" />
      ) : (
        <Moon className="h-[1.2rem] w-[1.2rem] text-gray-700 transition-transform" />
      )}
      <span className="sr-only">Toggle theme</span>
    </Button>
  )
}
