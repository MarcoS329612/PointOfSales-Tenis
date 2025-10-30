"use client"

import { ProtectedRoute } from "@/components/protected-route"
import { DashboardLayout } from "@/components/dashboard-layout"
import { useStore } from "@/contexts/store-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Plus, FileText } from "lucide-react"
import Link from "next/link"

export default function ComprasPage() {
  const { ordenesCompra, proveedores, sucursales } = useStore()

  const getProveedorNombre = (proveedorId: string) => {
    return proveedores.find((p) => p.id === proveedorId)?.nombre || "Desconocido"
  }

  const getSucursalNombre = (sucursalId: string) => {
    return sucursales.find((s) => s.id === sucursalId)?.nombre || "Desconocida"
  }

  const getEstadoBadge = (estado: string) => {
    switch (estado) {
      case "pendiente":
        return <Badge variant="secondary">Pendiente</Badge>
      case "recibida":
        return <Badge variant="default">Recibida</Badge>
      case "cancelada":
        return <Badge variant="destructive">Cancelada</Badge>
      default:
        return <Badge>{estado}</Badge>
    }
  }

  return (
    <ProtectedRoute allowedRoles={["propietario", "encargado"]}>
      <DashboardLayout>
        <div className="space-y-4 md:space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 md:gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Órdenes de Compra</h1>
              <p className="text-sm md:text-base text-muted-foreground mt-1">Gestiona las compras a proveedores</p>
            </div>
            <Link href="/compras/nueva">
              <Button className="w-full sm:w-auto h-11">
                <Plus className="h-4 w-4 mr-2" />
                Nueva Orden
              </Button>
            </Link>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Órdenes de Compra</CardTitle>
            </CardHeader>
            <CardContent>
              {ordenesCompra.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12">
                  <FileText className="h-12 w-12 text-muted-foreground mb-4" />
                  <p className="text-base md:text-lg font-medium">No hay órdenes de compra</p>
                  <p className="text-sm text-muted-foreground">Crea una nueva orden para comenzar</p>
                </div>
              ) : (
                <>
                  {/* Mobile Card View */}
                  <div className="grid gap-3 md:hidden">
                    {ordenesCompra
                      .sort((a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime())
                      .map((orden) => (
                        <Card key={orden.id}>
                          <CardContent className="p-4">
                            <div className="flex justify-between items-start mb-3">
                              <div>
                                <p className="font-mono text-sm font-medium">{orden.folio}</p>
                                <p className="text-xs text-muted-foreground">
                                  {new Date(orden.fecha).toLocaleDateString()}
                                </p>
                              </div>
                              {getEstadoBadge(orden.estado)}
                            </div>

                            <div className="space-y-2 text-sm mb-3">
                              <div>
                                <span className="text-muted-foreground">Proveedor:</span>{" "}
                                <span className="font-medium">{getProveedorNombre(orden.proveedorId)}</span>
                              </div>
                              <div>
                                <span className="text-muted-foreground">Sucursal:</span>{" "}
                                <span className="font-medium">{getSucursalNombre(orden.sucursalId)}</span>
                              </div>
                              <div>
                                <span className="text-muted-foreground">Total:</span>{" "}
                                <span className="font-semibold text-primary">${orden.total.toLocaleString()}</span>
                              </div>
                            </div>

                            <Link href={`/compras/${orden.id}`} className="block">
                              <Button variant="outline" size="sm" className="w-full h-11">
                                Ver Detalles
                              </Button>
                            </Link>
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
                          <TableHead>Proveedor</TableHead>
                          <TableHead>Sucursal</TableHead>
                          <TableHead>Fecha</TableHead>
                          <TableHead className="text-right">Total</TableHead>
                          <TableHead>Estado</TableHead>
                          <TableHead>Acciones</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {ordenesCompra
                          .sort((a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime())
                          .map((orden) => (
                            <TableRow key={orden.id}>
                              <TableCell className="font-mono">{orden.folio}</TableCell>
                              <TableCell>{getProveedorNombre(orden.proveedorId)}</TableCell>
                              <TableCell>{getSucursalNombre(orden.sucursalId)}</TableCell>
                              <TableCell>{new Date(orden.fecha).toLocaleDateString()}</TableCell>
                              <TableCell className="text-right font-medium">${orden.total.toLocaleString()}</TableCell>
                              <TableCell>{getEstadoBadge(orden.estado)}</TableCell>
                              <TableCell>
                                <Link href={`/compras/${orden.id}`}>
                                  <Button variant="ghost" size="sm">
                                    Ver Detalles
                                  </Button>
                                </Link>
                              </TableCell>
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
