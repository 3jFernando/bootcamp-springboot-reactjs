"use client";

import { Navbar } from "@/components/layout/Navbar";
import "./globals.css";

import { Toaster } from "@/components/ui/sonner"
import { Providers } from "./providers";
import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/users/auth";
import { usePathname, useRouter } from "next/navigation";
import { DrawerWithSides } from "@/components/layout/Drawer";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  const pathname = usePathname();
  const router = useRouter();
  const { token: isAuthenticated, loadingLogin: isLoading } = useAuth();
  const [isOpenDrawer, setIsOpenDrawer] = useState<boolean>(false)

  useEffect(() => {
    if (isLoading) return;

    if (isAuthenticated && pathname === "/auth") {
      router.push("/"); // Or your main route
    }
  }, [isAuthenticated, pathname, isLoading, router]);

  const handleControlDrawer = () => {
    setIsOpenDrawer(!isOpenDrawer)
  }

  return (
    <html lang="en">
      <body
        className={`antialiased`}
      >
        <Providers>
          <Navbar setOpen={handleControlDrawer} />
          { isAuthenticated && <DrawerWithSides isOpenDrawer={isOpenDrawer} setOpen={handleControlDrawer} />}
          <div className="p-4">{children}</div>
        </Providers>
        <Toaster />
      </body>
    </html>
  );
}
