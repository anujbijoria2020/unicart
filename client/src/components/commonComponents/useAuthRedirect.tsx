import { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

interface UseAuthRedirectProps {
  isAuthenticated: boolean;
  user?: { role: string } | null;
  isLoading: boolean;
}

export const useAuthRedirect = ({ isAuthenticated, user, isLoading }: UseAuthRedirectProps) => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (isLoading) return; 

    const path = location.pathname;

    if (!isAuthenticated && path.includes("/admin")) {
      navigate("/unauth-page", { replace: true });
      return;
    }

    if (isAuthenticated && (path.includes("/auth/login") || path.includes("/auth/register"))) {
      if (user?.role === "admin") navigate("/admin/dashboard", { replace: true });
      else navigate("/shop/home", { replace: true });
      return;
    }

    if (isAuthenticated && user?.role !== "admin" && path.includes("/admin")) {
      navigate("/unauth-page", { replace: true });
      return;
    }

    if (isAuthenticated && user?.role === "admin" && path.includes("/shop")) {
      navigate("/admin/dashboard", { replace: true });
      return;
    }
  }, [isAuthenticated, user?.role, isLoading, location.pathname, navigate]);
};
