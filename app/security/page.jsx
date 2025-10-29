import { useAuth } from "@/app/providers";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
export default function SecurityPage() {
  const { user, logout, isLoading } = useAuth();
  const navigate = useNavigate();
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    if (!user && !isLoading) {
      navigate("/login");
    }
  }, [user, isLoading, navigate]);
  const handleDeleteAccount = async () => {
    setError("");
    setIsDeleting(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500));

      // Remove user from users list
      const users = JSON.parse(localStorage.getItem("users") || "[]");
      const filteredUsers = users.filter((u) => u.id !== user?.id);
      localStorage.setItem("users", JSON.stringify(filteredUsers));

      // Logout
      logout();
      navigate("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete account");
      setIsDeleting(false);
    }
  };
  if (isLoading || !user) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-background to-secondary flex items-center justify-center p-4">
        <div className="text-center">
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </main>
    );
  }
  return (
    <main className="min-h-screen bg-gradient-to-br from-background to-secondary p-4">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Security</h1>
          <p className="text-muted-foreground">Manage your account security and privacy</p>
        </div>

        <div className="grid gap-6">
          {/* Security Status Card */}
          <Card>
            <CardHeader>
              <CardTitle>Security Status</CardTitle>
              <CardDescription>Your account security overview</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-green-500/10 border border-green-500/20 rounded">
                <div>
                  <p className="font-medium text-foreground">Password Protection</p>
                  <p className="text-sm text-muted-foreground">Your account is password protected</p>
                </div>
                <span className="text-green-600 dark:text-green-400 font-medium">✓ Secure</span>
              </div>

              <div className="flex items-center justify-between p-3 bg-blue-500/10 border border-blue-500/20 rounded">
                <div>
                  <p className="font-medium text-foreground">Account Status</p>
                  <p className="text-sm text-muted-foreground">Your account is active and verified</p>
                </div>
                <span className="text-blue-600 dark:text-blue-400 font-medium">✓ Active</span>
              </div>
            </CardContent>
          </Card>

          {/* Active Sessions Card */}
          <Card>
            <CardHeader>
              <CardTitle>Active Sessions</CardTitle>
              <CardDescription>Manage your active sessions</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-3 bg-muted rounded">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-foreground">Current Session</p>
                    <p className="text-sm text-muted-foreground">This browser</p>
                  </div>
                  <span className="text-xs bg-green-500/20 text-green-700 dark:text-green-400 px-2 py-1 rounded">Active</span>
                </div>
              </div>
              <Button variant="outline" className="w-full bg-transparent">Sign Out All Other Sessions</Button>
            </CardContent>
          </Card>

          {/* Danger Zone Card */}
          <Card className="border-destructive/50">
            <CardHeader>
              <CardTitle className="text-destructive">Danger Zone</CardTitle>
              <CardDescription>Irreversible actions</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {!showDeleteConfirm ? (
                <Button variant="destructive" className="w-full" onClick={() => setShowDeleteConfirm(true)}>
                  Delete Account
                </Button>
              ) : (
                <div className="space-y-4 p-4 bg-destructive/10 border border-destructive/20 rounded">
                  <div>
                    <p className="font-medium text-foreground mb-2">Are you sure?</p>
                    <p className="text-sm text-muted-foreground mb-4">
                      This action cannot be undone. All your data will be permanently deleted.
                    </p>
                  </div>

                  {error && <div className="p-3 bg-destructive/10 border border-destructive/20 rounded text-destructive text-sm">{error}</div>}

                  <div className="flex gap-2">
                    <Button variant="outline" className="flex-1 bg-transparent" onClick={() => setShowDeleteConfirm(false)} disabled={isDeleting}>Cancel</Button>
                    <Button variant="destructive" className="flex-1" onClick={handleDeleteAccount} disabled={isDeleting}>{isDeleting ? "Deleting..." : "Delete My Account"}</Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
