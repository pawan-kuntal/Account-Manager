import { useAuth } from "./providers";
import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
export default function Home() {
  const { user } = useAuth();
  const navigate = useNavigate();
  useEffect(() => {
    if (user) {
      navigate("/account");
    }
  }, [user, navigate]);
  return (
    <main className="min-h-screen bg-gradient-to-br from-background to-secondary flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-card rounded-lg shadow-lg p-8 space-y-6">
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-bold text-foreground">Welcome</h1>
            <p className="text-muted-foreground">Manage your account securely</p>
          </div>

          <div className="space-y-3">
            <Link to="/login" className="block">
              <Button className="w-full" size="lg">
                Sign In
              </Button>
            </Link>
            <Link to="/register" className="block">
              <Button variant="outline" className="w-full bg-transparent" size="lg">
                Create Account
              </Button>
            </Link>
          </div>

          <div className="pt-4 border-t border-border">
            <p className="text-sm text-muted-foreground text-center">
              Demo credentials: Use any email and password to register, then login with the same credentials.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
