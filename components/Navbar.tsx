"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, ChevronRight } from "lucide-react";
import { getNavbarPackageKeys } from "@/app/actions/package.actions";
import { Skeleton } from "./ui/skeleton";
import { HeaderSearch } from "@/components/HeaderSearch";
import { AnnouncementBar } from "@/components/AnnouncementBar";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Tour Packages", path: "/packages", hasDropdown: true },
  { name: "Gallery", path: "/gallery" },
  { name: "Blog", path: "/blog" },
  { name: "Contact", path: "/contact" },
];

export const Navbar = () => {
  const [loading, setLoading] = useState(true);
  const pathname = usePathname();
  const [packageList, setPackageList] = useState<
    { key: string; name: string }[]
  >([]);
  const hasFetchedRef = useRef(false);

  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobilePackagesOpen, setIsMobilePackagesOpen] = useState(false);

  const loadNavbarPackages = useCallback(() => {
    if (hasFetchedRef.current) return;
    hasFetchedRef.current = true;
    getNavbarPackageKeys()
      .then(({ data, success }) => {
        if (success) {
          setPackageList(data);
        }
      })
      .catch((err) => console.log(err))
      .finally(() => {
        setLoading(false);
      });
  }, []);

  // Defer package key fetch until browser idle so hydration/LCP stays unblocked
  useEffect(() => {
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (win.requestIdleCallback) {
      const id = win.requestIdleCallback(() => loadNavbarPackages());
      return () => win.cancelIdleCallback?.(id);
    }
    const timer = setTimeout(loadNavbarPackages, 1200);
    return () => clearTimeout(timer);
  }, [loadNavbarPackages]);

  /* Scroll shadow */
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Close menus on route change */
  useEffect(() => {
    setIsOpen(false);
    setIsDropdownOpen(false);
    setIsMobilePackagesOpen(false);
  }, [pathname]);

  /* Body scroll lock */
  useEffect(() => {
    if (isOpen) {
      const scrollY = window.scrollY;
      document.body.style.position = "fixed";
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = "100%";
    } else {
      const scrollY = document.body.style.top;
      document.body.style.position = "";
      document.body.style.top = "";
      if (scrollY) {
        window.scrollTo(0, parseInt(scrollY || "0", 10) * -1);
      }
    }
  }, [isOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-md shadow-soft"
          : "bg-transparent"
      }`}
    >
      {/* Announcement Bar: only shown at top of page, not fixed when scrolling */}
      <div
        className={`transition-all duration-300 overflow-hidden ${
          isScrolled
            ? "max-h-0 opacity-0 pointer-events-none -translate-y-2"
            : "max-h-12 opacity-100 translate-y-0"
        }`}
      >
        <AnnouncementBar isScrolled={false} />
      </div>

      <div className="container">
        <nav className="flex items-center justify-between h-20">
          {/* LOGO */}
          <Link href="/" className="z-50">
            <Image
              src="/assets/logo.png"
              width={160}
              height={50}
              alt="Logo"
              priority
              style={{ height: "auto" }}
              className="w-[120px] md:w-40 h-auto"
            />
          </Link>

          {/* DESKTOP NAV */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) =>
              link.hasDropdown ? (
                <div
                  key={link.path}
                  className="relative"
                  onMouseEnter={() => {
                    loadNavbarPackages();
                    setIsDropdownOpen(true);
                  }}
                  onMouseLeave={() => setIsDropdownOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => {
                      loadNavbarPackages();
                      setIsDropdownOpen((prev) => !prev);
                    }}
                    className={`flex items-center gap-1 font-medium transition ${
                      isScrolled
                        ? "text-foreground hover:text-secondary"
                        : "text-white hover:text-white/80"
                    }`}
                  >
                    {link.name}
                    <ChevronDown
                      className={`w-4 h-4 transition ${
                        isDropdownOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isDropdownOpen && (
                    <div className="absolute top-full left-0 mt-2 w-80 md:w-[380px]">
                      <div className="bg-card border border-border/60 rounded-xl shadow-elevated overflow-hidden py-1">
                        {loading ? (
                          <>
                            {[...Array(5)].map((_, index) => (
                              <div key={index} className="px-4 py-3">
                                <Skeleton className="h-4 w-full" />
                              </div>
                            ))}
                          </>
                        ) : (
                          <>
                            {packageList.map((pkg) => (
                              <Link
                                key={pkg.key}
                                href={`/packages/${pkg.key}`}
                                className="block px-5 py-3 text-sm font-medium text-foreground hover:bg-muted hover:text-secondary transition-colors border-b border-border/30 last:border-0"
                              >
                                {pkg.name}
                              </Link>
                            ))}
                            <Link
                              href="/contact"
                              className="block px-5 py-3 text-sm font-semibold text-secondary hover:bg-muted transition-colors"
                            >
                              Plan Your Custom Trip
                            </Link>
                          </>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.path}
                  href={link.path}
                  className={`font-medium transition ${
                    isScrolled
                      ? "text-foreground hover:text-secondary"
                      : "text-white hover:text-white/80"
                  }`}
                >
                  {link.name}
                </Link>
              )
            )}
          </div>

          {/* RIGHT SIDE ACTIONS */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <HeaderSearch />

            {/* MOBILE TOGGLE */}
            <button
              type="button"
              onClick={() => {
                loadNavbarPackages();
                setIsOpen(!isOpen);
              }}
              className="lg:hidden z-50 h-10 w-10 rounded-full bg-white text-slate-800 flex justify-center items-center shadow-sm"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>
      </div>

      {/* ---------------- MOBILE MENU ---------------- */}
      {isOpen && (
        <div className="fixed inset-0 z-80 bg-background w-full lg:hidden h-screen overflow-y-auto">
          <div className="flex flex-col justify-start pt-28 pb-10 px-6 gap-5">
            {navLinks.map((link) =>
              link.hasDropdown ? (
                <div key={link.path} className="border-b border-border/50 pb-4">
                  <button
                    type="button"
                    onClick={() => {
                      loadNavbarPackages();
                      setIsMobilePackagesOpen(!isMobilePackagesOpen);
                    }}
                    className="w-full flex items-center justify-between text-base font-semibold text-foreground/90 hover:text-primary transition"
                  >
                    <span>{link.name}</span>
                    <ChevronDown
                      className={`w-5 h-5 transition-transform duration-200 ${
                        isMobilePackagesOpen
                          ? "rotate-180 text-primary"
                          : "text-muted-foreground"
                      }`}
                    />
                  </button>

                  {isMobilePackagesOpen && (
                    <div className="overflow-hidden mt-4 space-y-2">
                      {loading ? (
                        <>
                          {[...Array(5)].map((_, index) => (
                            <div key={index} className="px-4 py-3">
                              <Skeleton className="h-4 w-full" />
                            </div>
                          ))}
                        </>
                      ) : (
                        <>
                          {packageList.map((pkg) => (
                            <Link
                              key={pkg.key}
                              href={`/packages/${pkg.key}`}
                              onClick={() => setIsOpen(false)}
                              className="flex items-center justify-between text-sm text-muted-foreground hover:text-primary py-2.5 pl-4 border-l border-border/60 transition"
                            >
                              <span>{pkg.name}</span>
                              <ChevronRight className="w-4 h-4 text-muted-foreground/55" />
                            </Link>
                          ))}
                          <Link
                            href="/contact"
                            onClick={() => setIsOpen(false)}
                            className="flex items-center justify-between text-sm text-muted-foreground hover:text-primary py-2.5 pl-4 border-l border-border/60 transition"
                          >
                            <span>Plan Your Custom Trip</span>
                            <ChevronRight className="w-4 h-4 text-muted-foreground/55" />
                          </Link>
                        </>
                      )}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.path}
                  href={link.path}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-between text-base font-semibold text-foreground/90 hover:text-primary border-b border-border/50 pb-4 transition"
                >
                  <span>{link.name}</span>
                  <ChevronRight className="w-5 h-5 text-muted-foreground hover:text-primary transition" />
                </Link>
              )
            )}
          </div>
        </div>
      )}
    </header>
  );
};
