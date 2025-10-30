"use client"

import type React from "react"

import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  TrendingUp,
  Settings,
  LogOut,
  Store,
  FileText,
  DollarSign,
  ArrowLeftRight,
  UserCircle,
  Menu,
} from "lucide-react"
import Link from "next/link"
import { useState } from "react"

interface DashboardLayoutProps {
  children: React.ReactNode
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const { user, logout, hasRole } = useAuth()
  const router = useRouter()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleLogout = () => {
    logout()
    router.push("/login")
  }

  const navigation = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard, roles: ["propietario", "encargado", "vendedor"] },
    { name: "Productos", href: "/productos", icon: Package, roles: ["propietario", "encargado"] },
    { name: "Punto de Venta", href: "/pos", icon: ShoppingCart, roles: ["propietario", "encargado", "vendedor"] },
    { name: "Ventas", href: "/ventas", icon: TrendingUp, roles: ["propietario", "encargado", "vendedor"] },
    { name: "Clientes", href: "/clientes", icon: Users, roles: ["propietario", "encargado", "vendedor"] },
    { name: "Compras", href: "/compras", icon: FileText, roles: ["propietario", "encargado"] },
    { name: "Traspasos", href: "/traspasos", icon: ArrowLeftRight, roles: ["propietario", "encargado"] },
    { name: "Caja", href: "/caja", icon: DollarSign, roles: ["propietario", "encargado", "vendedor"] },
    { name: "Reportes", href: "/reportes", icon: TrendingUp, roles: ["propietario", "encargado"] },
    { name: "Usuarios", href: "/usuarios", icon: UserCircle, roles: ["propietario"] },
    { name: "Configuración", href: "/configuracion", icon: Settings, roles: ["propietario", "encargado"] },
  ]

  const filteredNavigation = navigation.filter((item) => hasRole(item.roles as any))

  const NavigationItems = () => (
    <>
      {filteredNavigation.map((item) => (
        <Link key={item.name} href={item.href} onClick={() => setMobileMenuOpen(false)}>
          <Button variant="ghost" className="w-full justify-start gap-3 h-11">
            <item.icon className="h-5 w-5" />
            <span>{item.name}</span>
          </Button>
        </Link>
      ))}
    </>
  )

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-card">
        <div className="flex h-14 md:h-16 items-center gap-3 md:gap-4 px-4">
          {/* Hamburger menu - only on mobile */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileMenuOpen(true)}
            className="md:hidden h-9 w-9"
          >
            <Menu className="h-5 w-5" />
            <span className="sr-only">Abrir menu</span>
          </Button>

          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shrink-0">
              <Store className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-semibold text-base md:text-lg hidden sm:inline">
              Sistema POS
            </span>
          </div>

          {/* User menu */}
          <div className="ml-auto flex items-center gap-2 md:gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium">{user?.nombre}</p>
              <p className="text-xs text-muted-foreground capitalize">{user?.rol}</p>
            </div>
            <Button variant="ghost" size="icon" onClick={handleLogout} className="h-9 w-9">
              <LogOut className="h-4 w-4 md:h-5 md:w-5" />
              <span className="sr-only">Cerrar sesion</span>
            </Button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Desktop Sidebar - hidden on mobile */}
        <aside className="hidden md:block fixed left-0 top-14 md:top-16 bottom-0 w-64 border-r bg-card z-40 overflow-y-auto">
          <nav className="flex flex-col gap-1 p-4">
            <NavigationItems />
          </nav>
        </aside>

        {/* Mobile Sheet Drawer */}
        <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
          <SheetContent side="left" className="w-72 p-0">
            <SheetHeader className="border-b p-4">
              <SheetTitle className="flex items-center gap-2 text-left">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Store className="w-5 h-5 text-primary-foreground" />
                </div>
                <span>Menu de Navegación</span>
              </SheetTitle>
            </SheetHeader>
            <nav className="flex flex-col gap-1 p-4">
              <NavigationItems />
            </nav>
          </SheetContent>
        </Sheet>

        {/* Main Content */}
        <main className="flex-1 md:ml-64 min-h-[calc(100vh-3.5rem)] md:min-h-[calc(100vh-4rem)]">
          <div className="p-4 md:p-6">{children}</div>
        </main>
      </div>
    </div>
  )
}
