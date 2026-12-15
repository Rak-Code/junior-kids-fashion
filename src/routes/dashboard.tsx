import { createFileRoute } from "@tanstack/react-router";
import { useAuth } from "@/components/AuthProvider";
import { logoutUser, getUserData } from "@/lib/auth";
import { useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Mail, User, LogOut, CreditCard, DollarSign, CheckCircle, Building2, Phone, MapPin } from "lucide-react";
import { Navbar } from "@/components/site/Navbar";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/dashboard")({
  component: DashboardPage,
});

function DashboardPage() {
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const [userData, setUserData] = useState<any>(null);
  const [loadingData, setLoadingData] = useState(true);

  useEffect(() => {
    const loadUserData = async () => {
      if (user) {
        try {
          const data = await getUserData(user.uid);
          setUserData(data);

          // Redirect to payment if payment not completed
          if (!data?.paymentStatus || data.paymentStatus === "pending") {
            navigate({ to: "/payment" });
          }
        } catch (error) {
          console.error("Error loading user data:", error);
        } finally {
          setLoadingData(false);
        }
      }
    };

    if (!loading && user) {
      loadUserData();
    }
  }, [user, loading, navigate]);

  if (loading || loadingData) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-lg text-muted-foreground">Loading...</div>
      </div>
    );
  }

  if (!user) {
    // Redirect to login if not authenticated
    navigate({ to: "/login" });
    return null;
  }

  const handleLogout = async () => {
    await logoutUser();
    navigate({ to: "/" });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 py-12 pt-24">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground">Welcome!</h1>
          <p className="text-muted-foreground mt-2">Manage your profile and opportunities</p>
        </div>

        {/* Profile Card */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Your Profile</CardTitle>
            <CardDescription>Your account information</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="h-20 w-20 rounded-full bg-gradient-minimal flex items-center justify-center text-white font-bold text-2xl">
                {user.displayName?.charAt(0) || user.email?.charAt(0) || "U"}
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-foreground">{user.displayName || "User"}</h3>
                <p className="text-sm text-muted-foreground flex items-center gap-2 mt-1">
                  <Mail size={16} />
                  {user.email}
                </p>
                <p className="text-sm text-muted-foreground flex items-center gap-2 mt-1">
                  <User size={16} />
                  UID: {user.uid}
                </p>
              </div>
            </div>

            <div className="border-t border-border pt-6">
              <h4 className="font-semibold text-foreground mb-4">Account Actions</h4>
              <div className="space-y-3">
                <Button variant="outline" className="w-full justify-start">
                  Edit Profile
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  Change Password
                </Button>
                <Button
                  variant="destructive"
                  onClick={handleLogout}
                  className="w-full justify-start"
                >
                  <LogOut size={16} className="mr-2" />
                  Logout
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Business Information */}
        {userData?.businessName && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 size={24} className="text-mist" />
                Business Information
              </CardTitle>
              <CardDescription>Your business details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">Business Name</p>
                <p className="font-medium">{userData?.businessName}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Business Type</p>
                <p className="font-medium">{userData?.businessType || "Not provided"}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground flex items-center gap-1">
                  <Phone size={14} />
                  Phone
                </p>
                <p className="font-medium">{userData?.phone || "Not provided"}</p>
              </div>
              {userData?.address && (
                <div>
                  <p className="text-sm text-muted-foreground flex items-center gap-1">
                    <MapPin size={14} />
                    Address
                  </p>
                  <p className="font-medium">{userData.address}</p>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Payment Section */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard size={24} className="text-mist" />
              Payment Status
            </CardTitle>
            <CardDescription>Your registration payment details</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Payment Status */}
            <div className="bg-gradient-to-r from-mist/10 to-mist/5 rounded-lg p-4 border border-mist/20">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <CheckCircle size={24} className="text-mist" />
                  <div>
                    <p className="font-semibold text-foreground">Registration Payment</p>
                    <p className="text-sm text-muted-foreground">
                      Status: <Badge variant={userData?.paymentStatus === "verified" ? "default" : "secondary"}>
                        {userData?.paymentStatus === "verified" ? "Verified" : userData?.paymentStatus || "Pending"}
                      </Badge>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Details */}
            {userData?.paymentId && (
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-muted-foreground">Payment ID</p>
                  <p className="font-mono text-sm">{userData.paymentId}</p>
                </div>
                {userData?.orderId && (
                  <div>
                    <p className="text-sm text-muted-foreground">Order ID</p>
                    <p className="font-mono text-sm">{userData.orderId}</p>
                  </div>
                )}
                {userData?.paidAt && (
                  <div>
                    <p className="text-sm text-muted-foreground">Paid At</p>
                    <p className="text-sm">{new Date(userData.paidAt).toLocaleString()}</p>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Links */}
        <Card>
          <CardHeader>
            <CardTitle>Next Steps</CardTitle>
            <CardDescription>Complete your profile to get started</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-mist"></div>
                <span className="text-sm text-foreground">Complete your profile</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-mist"></div>
                <span className="text-sm text-foreground">Upload portfolio photos</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-mist"></div>
                <span className="text-sm text-foreground">Apply for opportunities</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-mist"></div>
                <span className="text-sm text-foreground">View notifications</span>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
