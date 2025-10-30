"use client"

import { ProtectedRoute } from "@/components/protected-route"
import { DashboardLayout } from "@/components/dashboard-layout"
import { useStore } from "@/contexts/store-context"
import { useAuth } from "@/contexts/auth-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { ShoppingCart, TrendingUp } from "lucide-react"
import Link from "next/link"
import { mockUsers } from "@/lib/mock-data"

export default function VentasPage() {
  const { ventas, clientes, sucursales } = useStore()
  const { user } = useAuth()

  // Filter sales by user's location
  const relevantVentas = ventas.filter((v) => v.sucursalId === user?.sucursalId)

  const getClienteNombre = (clienteId?: string) => {
    if (!clienteId) return "Cliente General"
    return clientes.find((c) => c.id === clienteId)?.nombre || "Desconocido"
  }

  const getVendedorNombre = (vendedorId: string) => {
    return mockUsers.find((u) => u.id === vendedorId)?.nombre || "Desconocido"
  }

  const getEstadoBadge = (estado: string) => {
    switch (estado) {
      case "completada":
        return <Badge variant="default">Completada</Badge>
      case "cancelada":
        return <Badge variant="destructive">Cancelada</Badge>
      case "devuelta":
        return <Badge variant="secondary">Devuelta</Badge>
      default:
        return <Badge>{estado}</Badge>
    }
  }

  const getMetodoPagoBadge = (metodo: string) => {
    switch (metodo) {
      case "efectivo":
        return <Badge variant="secondary">Efectivo</Badge>
      case "tarjeta":
        return <Badge className="bg-blue-500">Tarjeta</Badge>
      case "transferencia":
        return <Badge className="bg-purple-500">Transferencia</Badge>
      case "mixto":
        return <Badge className="bg-amber-500">Mixto</Badge>
      default:
        return <Badge>{metodo}</Badge>
    }
  }

  const totalVentas = relevantVentas.filter((v) => v.estado === "completada").reduce((sum, v) => sum + v.total, 0)

  const sortedVentas = relevantVentas.sort((a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime())

  return (
    <ProtectedRoute allowedRoles={["propietario", "encargado", "vendedor"]}>
      <DashboardLayout>
        <div className="space-y-4 md:space-y-6">
          {/* Page Header */}
          <div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Ventas</h1>
            <p className="text-sm md:text-base text-muted-foreground">
              Historial de ventas realizadas
            </p>
          </div>

          {/* KPI Cards - 1 col mobile, 3 col desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-xs md:text-sm font-medium text-muted-foreground">
                  Total Ventas
                </CardTitle>
                <TrendingUp className="h-4 w-4 md:h-5 md:w-5 text-secondary shrink-0" />
              </CardHeader>
              <CardContent>
                <div className="text-xl md:text-2xl font-bold">${totalVentas.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground mt-1">Ventas completadas</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-xs md:text-sm font-medium text-muted-foreground">
                  Número de Ventas
                </CardTitle>
                <ShoppingCart className="h-4 w-4 md:h-5 md:w-5 text-primary shrink-0" />
              </CardHeader>
              <CardContent>
                <div className="text-xl md:text-2xl font-bold">
                  {relevantVentas.filter((v) => v.estado === "completada").length}
                </div>
                <p className="text-xs text-muted-foreground mt-1">Transacciones completadas</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-xs md:text-sm font-medium text-muted-foreground">
                  Ticket Promedio
                </CardTitle>
                <TrendingUp className="h-4 w-4 md:h-5 md:w-5 text-accent shrink-0" />
              </CardHeader>
              <CardContent>
                <div className="text-xl md:text-2xl font-bold">
                  $
                  {relevantVentas.filter((v) => v.estado === "completada").length > 0
                    ? Math.round(
                        totalVentas / relevantVentas.filter((v) => v.estado === "completada").length,
                      ).toLocaleString()
                    : 0}
                </div>
                <p className="text-xs text-muted-foreground mt-1">Promedio por venta</p>
              </CardContent>
            </Card>
          </div>

          {/* Sales History */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base md:text-lg">Historial de Ventas</CardTitle>
            </CardHeader>
            <CardContent>
              {relevantVentas.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-8 md:py-12">
                  <ShoppingCart className="h-10 w-10 md:h-12 md:w-12 text-muted-foreground mb-4" />
                  <p className="text-base md:text-lg font-medium">No hay ventas registradas</p>
                  <p className="text-sm text-muted-foreground mb-4">Las ventas aparecerán aquí</p>
                  <Link href="/pos">
                    <Button className="w-full sm:w-auto">Ir al Punto de Venta</Button>
                  </Link>
                </div>
              ) : (
                <>
                  {/* Mobile Card View */}
                  <div className="grid gap-3 md:hidden">
                    {sortedVentas.map((venta) => (
                      <Card key={venta.id}>
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start mb-3">
                            <div>
                              <p className="font-mono text-sm font-medium">{venta.folio}</p>
                              <p className="text-xs text-muted-foreground">
                                {new Date(venta.fecha).toLocaleDateString()}
                              </p>
                            </div>
                            <div className="flex flex-col gap-1 items-end">
                              {getEstadoBadge(venta.estado)}
                              {getMetodoPagoBadge(venta.metodoPago)}
                            </div>
                          </div>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Cliente:</span>
                              <span className="font-medium truncate ml-2">
                                {getClienteNombre(venta.clienteId)}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Vendedor:</span>
                              <span className="font-medium truncate ml-2">
                                {getVendedorNombre(venta.vendedorId)}
                              </span>
                            </div>
                            <div className="flex justify-between items-center pt-2 border-t">
                              <span className="text-muted-foreground font-medium">Total:</span>
                              <span className="text-lg font-bold text-primary">
                                ${venta.total.toLocaleString()}
                              </span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  {/* Desktop Table View */}
                  <div className="hidden md:block">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Folio</TableHead>
                          <TableHead>Cliente</TableHead>
                          <TableHead>Vendedor</TableHead>
                          <TableHead>Fecha</TableHead>
                          <TableHead className="text-right">Total</TableHead>
                          <TableHead>Método Pago</TableHead>
                          <TableHead>Estado</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {sortedVentas.map((venta) => (
                          <TableRow key={venta.id}>
                            <TableCell className="font-mono">{venta.folio}</TableCell>
                            <TableCell>{getClienteNombre(venta.clienteId)}</TableCell>
                            <TableCell>{getVendedorNombre(venta.vendedorId)}</TableCell>
                            <TableCell>
                              {new Date(venta.fecha).toLocaleDateString()}{" "}
                              {new Date(venta.fecha).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                            </TableCell>
                            <TableCell className="text-right font-medium">${venta.total.toLocaleString()}</TableCell>
                            <TableCell>{getMetodoPagoBadge(venta.metodoPago)}</TableCell>
                            <TableCell>{getEstadoBadge(venta.estado)}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  )
}
