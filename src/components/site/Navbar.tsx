import { useEffect, useState } from "react";
import { Menu, X, LogOut } from "lucide-react";
import { useAuth } from "../AuthProvider";
import { logoutUser } from "@/lib/auth";
import { useNavigate, useLocation } from "@tanstack/react-router";
import brandLogo from "@/assets/new_logo.jpeg";

const links = [
  { href: "#about", label: "About" },
  { href: "#why", label: "Why Us" },
  { href: "#services", label: "Services" },
  { href: "#gallery", label: "Gallery" },
  { href: "#stories", label: "Stories" },
  { href: "#process", label: "Process" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, loading } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const isHomePage = location.pathname === "/";

  // Handle navigation to section
  const handleSectionClick = (sectionId: string) => {
    if (isHomePage) {
      // If already on home page, just scroll to section
      const element = document.getElementById(sectionId.replace("#", ""));
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      // If not on home page, navigate to home and then scroll
      navigate({ to: "/" }).then(() => {
        setTimeout(() => {
          const element = document.getElementById(sectionId.replace("#", ""));
          if (element) {
            element.scrollIntoView({ behavior: "smooth" });
          }
        }, 100);
      });
    }
  };

  // Handle logo click
  const handleLogoClick = () => {
    if (isHomePage) {
      // If on home page, scroll to top
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      // If not on home page, navigate to home
      navigate({ to: "/" });
    }
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4">
        <nav
          className={`flex items-center justify-between rounded-2xl px-4 py-3 transition-all duration-300 ${
            scrolled ? "glass shadow-card" : "bg-transparent"
          }`}
        >
          <button onClick={handleLogoClick} className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity">
            <img
              src={brandLogo}
              alt="Junior Kids Fashion Week"
              className="h-12 w-auto max-w-32 rounded-lg object-contain"
            />
            <span className="hidden font-display text-sm font-bold leading-tight sm:block">
              Junior Kids
              <br />
              <span className="text-gradient-minimal">Fashion Week</span>
            </span>
          </button>

          <ul className="hidden items-center gap-7 lg:flex">
            {links.map((l) => (
              <li key={l.href}>
                <button
                  onClick={() => handleSectionClick(l.href)}
                  className="text-sm font-medium text-foreground/80 transition-colors hover:text-mist"
                >
                  {l.label}
                </button>
              </li>
            ))}
          </ul>

          <div className="hidden lg:flex items-center gap-3">
            {loading ? (
              <div className="text-sm text-muted-foreground">Loading...</div>
            ) : user ? (
              <>
                <span className="text-sm text-muted-foreground">
                  Welcome, {user.displayName || user.email}
                </span>
                <button
                  onClick={() => navigate({ to: "/dashboard" })}
                  className="inline-flex items-center rounded-full border border-mist/40 px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-accent transition-colors"
                >
                  Dashboard
                </button>
                <button
                  onClick={async () => {
                    await logoutUser();
                    navigate({ to: "/" });
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-red-500/20 text-red-600 px-5 py-2.5 text-sm font-semibold hover:bg-red-500/30 transition-colors"
                >
                  <LogOut size={16} />
                  Logout
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => navigate({ to: "/login" })}
                  className="inline-flex items-center rounded-full border border-mist/40 px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-accent transition-colors"
                >
                  Login
                </button>
                <button
                  onClick={() => navigate({ to: "/register" })}
                  className="inline-flex items-center rounded-full bg-gradient-minimal px-5 py-2.5 text-sm font-semibold text-secondary-foreground shadow-card transition-transform hover:scale-[1.03]"
                >
                  Register
                </button>
              </>
            )}
          </div>

          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-xl border border-border lg:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </nav>

        {open && (
          <div className="mt-2 rounded-2xl glass p-4 shadow-card lg:hidden">
            <ul className="flex flex-col gap-1">
              {links.map((l) => (
                <li key={l.href}>
                  <button
                    onClick={() => {
                      handleSectionClick(l.href);
                      setOpen(false);
                    }}
                    className="block w-full text-left rounded-lg px-3 py-2 text-sm font-medium hover:bg-accent"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
              <li className="mt-2 border-t border-border pt-2">
                {loading ? (
                  <div className="text-sm text-muted-foreground px-3 py-2">Loading...</div>
                ) : user ? (
                  <>
                    <div className="px-3 py-2 text-sm text-muted-foreground">
                      Welcome, {user.displayName || user.email}
                    </div>
                    <button
                      onClick={() => {
                        navigate({ to: "/dashboard" });
                        setOpen(false);
                      }}
                      className="w-full rounded-lg border border-mist/40 px-3 py-2 text-sm font-semibold text-foreground hover:bg-accent transition-colors"
                    >
                      Dashboard
                    </button>
                    <button
                      onClick={async () => {
                        await logoutUser();
                        setOpen(false);
                        navigate({ to: "/" });
                      }}
                      className="w-full mt-2 rounded-lg bg-red-500/20 text-red-600 px-3 py-2 text-center text-sm font-semibold"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => {
                        navigate({ to: "/login" });
                        setOpen(false);
                      }}
                      className="w-full rounded-lg border border-mist/40 px-3 py-2 text-center text-sm font-semibold hover:bg-accent"
                    >
                      Login
                    </button>
                    <button
                      onClick={() => {
                        navigate({ to: "/register" });
                        setOpen(false);
                      }}
                      className="w-full mt-2 rounded-lg bg-gradient-minimal px-3 py-2 text-center text-sm font-semibold text-secondary-foreground"
                    >
                      Register
                    </button>
                  </>
                )}
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}