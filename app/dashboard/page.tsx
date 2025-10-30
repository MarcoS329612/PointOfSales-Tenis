"use client"

import { ProtectedRoute } from "@/components/protected-route"
import { DashboardLayout } from "@/components/dashboard-layout"
import { useAuth } from "@/contexts/auth-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Package, ShoppingCart, TrendingUp, Users, AlertTriangle, DollarSign } from "lucide-react"

export default function DashboardPage() {
  const { user } = useAuth()

  const stats = [
    {
      title: "Ventas Hoy",
      value: "$12,450",
      icon: DollarSign,
      description: "+15% vs ayer",
      color: "text-secondary",
    },
    {
      title: "Productos",
      value: "248",
      icon: Package,
      description: "12 bajo stock",
      color: "text-primary",
    },
    {
      title: "Clientes",
      value: "156",
      icon: Users,
      description: "+8 este mes",
      color: "text-accent",
    },
    {
      title: "Ventas del Mes",
      value: "$285,600",
      icon: TrendingUp,
      description: "+22% vs mes anterior",
      color: "text-secondary",
    },
  ]

  return (
    <ProtectedRoute>
      <DashboardLayout>
        <div className="space-y-4 md:space-y-6">
          {/* Page Header */}
          <div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Dashboard</h1>
            <p className="text-sm md:text-base text-muted-foreground mt-1">
              Bienvenido, {user?.nombre}
            </p>
          </div>

          {/* KPI Cards - 1 col mobile, 2 col tablet, 4 col desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
            {stats.map((stat) => (
              <Card key={stat.title}>
                <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                  <CardTitle className="text-xs md:text-sm font-medium text-muted-foreground">
                    {stat.title}
                  </CardTitle>
                  <stat.icon className={`h-4 w-4 md:h-5 md:w-5 ${stat.color} shrink-0`} />
                </CardHeader>
                <CardContent>
                  <div className="text-xl md:text-2xl font-bold">{stat.value}</div>
                  <p className="text-xs text-muted-foreground mt-1">{stat.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Detail Cards - 1 col mobile, 2 col tablet+ */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base md:text-lg">
                  <AlertTriangle className="h-4 w-4 md:h-5 md:w-5 text-accent shrink-0" />
                  <span>Productos Bajo Stock</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center gap-2">
                    <span className="text-sm truncate flex-1">Tenis Runner Pro - Negro 25</span>
                    <span className="text-sm font-medium text-accent shrink-0">3 unidades</span>
                  </div>
                  <div className="flex justify-between items-center gap-2">
                    <span className="text-sm truncate flex-1">Zapato Elegance - Café 26</span>
                    <span className="text-sm font-medium text-accent shrink-0">2 unidades</span>
                  </div>
                  <div className="flex justify-between items-center gap-2">
                    <span className="text-sm truncate flex-1">Bota Explorer - Marrón 27</span>
                    <span className="text-sm font-medium text-accent shrink-0">4 unidades</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base md:text-lg">
                  <ShoppingCart className="h-4 w-4 md:h-5 md:w-5 text-primary shrink-0" />
                  <span>Últimas Ventas</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center gap-2">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium">Venta #1234</p>
                      <p className="text-xs text-muted-foreground">Hace 5 minutos</p>
                    </div>
                    <span className="text-sm font-medium shrink-0">$1,200</span>
                  </div>
                  <div className="flex justify-between items-center gap-2">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium">Venta #1233</p>
                      <p className="text-xs text-muted-foreground">Hace 15 minutos</p>
                    </div>
                    <span className="text-sm font-medium shrink-0">$2,400</span>
                  </div>
                  <div className="flex justify-between items-center gap-2">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium">Venta #1232</p>
                      <p className="text-xs text-muted-foreground">Hace 32 minutos</p>
                    </div>
                    <span className="text-sm font-medium shrink-0">$600</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  )
}
