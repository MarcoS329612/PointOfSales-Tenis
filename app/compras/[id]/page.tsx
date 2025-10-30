"use client"

import { ProtectedRoute } from "@/components/protected-route"
import { DashboardLayout } from "@/components/dashboard-layout"
import { useStore } from "@/contexts/store-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ArrowLeft, Package, CheckCircle, XCircle } from "lucide-react"
import Link from "next/link"
import { useParams } from "next/navigation"
import { useToast } from "@/hooks/use-toast"

export default function OrdenCompraDetailPage() {
  const params = useParams()
  const {
    ordenesCompra,
    itemsOrdenCompra,
    proveedores,
    sucursales,
    variantesProducto,
    productosMaestros,
    updateOrdenCompra,
  } = useStore()
  const { toast } = useToast()

  const orden = ordenesCompra.find((o) => o.id === params.id)
  const items = itemsOrdenCompra.filter((item) => item.ordenCompraId === params.id)
  const proveedor = orden ? proveedores.find((p) => p.id === orden.proveedorId) : null
  const sucursal = orden ? sucursales.find((s) => s.id === orden.sucursalId) : null

  const handleReceiveOrder = () => {
    if (!orden) return

    updateOrdenCompra(orden.id, {
      estado: "recibida",
      fechaEntregaReal: new Date().toISOString(),
    })

    toast({
      title: "Orden recibida",
      description: "El inventario ha sido actualizado",
    })
  }

  const handleCancelOrder = () => {
    if (!orden) return

    updateOrdenCompra(orden.id, {
      estado: "cancelada",
    })

    toast({
      title: "Orden cancelada",
      description: "La orden ha sido cancelada",
    })
  }

  if (!orden) {
    return (
      <ProtectedRoute allowedRoles={["propietario", "encargado"]}>
        <DashboardLayout>
          <div className="flex flex-col items-center justify-center py-12">
            <Package className="h-12 w-12 text-muted-foreground mb-4" />
            <p className="text-lg font-medium">Orden no encontrada</p>
          </div>
        </DashboardLayout>
      </ProtectedRoute>
    )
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
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/compras">
                <Button variant="ghost" size="icon">
                  <ArrowLeft className="h-5 w-5" />
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold tracking-tight">Orden {orden.folio}</h1>
                <p className="text-muted-foreground">{proveedor?.nombre}</p>
              </div>
            </div>
            <div className="flex gap-2">
              {orden.estado === "pendiente" && (
                <>
                  <Button onClick={handleReceiveOrder} variant="default">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Recibir Orden
                  </Button>
                  <Button onClick={handleCancelOrder} variant="destructive">
                    <XCircle className="h-4 w-4 mr-2" />
                    Cancelar
                  </Button>
                </>
              )}
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle>Información General</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Estado:</span>
                  {getEstadoBadge(orden.estado)}
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Proveedor:</span>
                  <span className="font-medium">{proveedor?.nombre}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Sucursal:</span>
                  <span className="font-medium">{sucursal?.nombre}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Fecha:</span>
                  <span className="font-medium">{new Date(orden.fecha).toLocaleDateString()}</span>
                </div>
                {orden.fechaEntregaReal && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Fecha Recepción:</span>
                    <span className="font-medium">{new Date(orden.fechaEntregaReal).toLocaleDateString()}</span>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle>Resumen Financiero</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal:</span>
                  <span className="font-medium">${orden.subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">IVA:</span>
                  <span className="font-medium">${orden.impuestos.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-lg font-bold pt-2 border-t">
                  <span>Total:</span>
                  <span className="text-primary">${orden.total.toLocaleString()}</span>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Productos</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Producto</TableHead>
                    <TableHead>SKU</TableHead>
                    <TableHead className="text-right">Cantidad</TableHead>
                    <TableHead className="text-right">Precio Unit.</TableHead>
                    <TableHead className="text-right">Subtotal</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {items.map((item) => {
                    const variante = variantesProducto.find((v) => v.id === item.varianteProductoId)
                    const producto = variante
                      ? productosMaestros.find((p) => p.id === variante.productoMaestroId)
                      : null
                    return (
                      <TableRow key={item.id}>
                        <TableCell>
                          <div>
                            <p className="font-medium">{producto?.nombre}</p>
                            <p className="text-sm text-muted-foreground">
                              {variante?.color} - Talla {variante?.talla}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell className="font-mono text-sm">{variante?.sku}</TableCell>
                        <TableCell className="text-right">{item.cantidad}</TableCell>
                        <TableCell className="text-right">${item.precioUnitario.toLocaleString()}</TableCell>
                        <TableCell className="text-right font-medium">${item.subtotal.toLocaleString()}</TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  )
}
