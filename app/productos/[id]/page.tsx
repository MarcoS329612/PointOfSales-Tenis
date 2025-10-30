"use client"

import { ProtectedRoute } from "@/components/protected-route"
import { DashboardLayout } from "@/components/dashboard-layout"
import { useStore } from "@/contexts/store-context"
import { useAuth } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ArrowLeft, Edit, Plus, Package, AlertTriangle } from "lucide-react"
import Link from "next/link"
import { useParams } from "next/navigation"
import Image from "next/image"

export default function ProductoDetailPage() {
  const params = useParams()
  const { productosMaestros, getVariantesByProducto, getInventarioByVariante, sucursales } = useStore()
  const { user } = useAuth()

  const producto = productosMaestros.find((p) => p.id === params.id)
  const variantes = producto ? getVariantesByProducto(producto.id) : []

  if (!producto) {
    return (
      <ProtectedRoute allowedRoles={["propietario", "encargado"]}>
        <DashboardLayout>
          <div className="flex flex-col items-center justify-center py-12">
            <Package className="h-12 w-12 text-muted-foreground mb-4" />
            <p className="text-lg font-medium">Producto no encontrado</p>
          </div>
        </DashboardLayout>
      </ProtectedRoute>
    )
  }

  return (
    <ProtectedRoute allowedRoles={["propietario", "encargado"]}>
      <DashboardLayout>
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <Link href="/productos">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div className="flex-1">
              <h1 className="text-3xl font-bold tracking-tight">{producto.nombre}</h1>
              <p className="text-muted-foreground">{producto.descripcion}</p>
            </div>
            <Button variant="outline">
              <Edit className="h-4 w-4 mr-2" />
              Editar
            </Button>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <Card className="md:col-span-1">
              <CardHeader>
                <CardTitle>Información General</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="aspect-square relative bg-muted rounded-md overflow-hidden">
                  {producto.imagenUrl ? (
                    <Image
                      src={producto.imagenUrl || "/placeholder.svg"}
                      alt={producto.nombre}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Package className="h-16 w-16 text-muted-foreground" />
                    </div>
                  )}
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Marca:</span>
                    <span className="font-medium">{producto.marca}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Categoría:</span>
                    <span className="font-medium">{producto.categoria}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Género:</span>
                    <span className="font-medium capitalize">{producto.genero}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Estado:</span>
                    <Badge variant={producto.activo ? "default" : "secondary"}>
                      {producto.activo ? "Activo" : "Inactivo"}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="md:col-span-2">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Variantes y Stock</CardTitle>
                  <Button size="sm">
                    <Plus className="h-4 w-4 mr-2" />
                    Nueva Variante
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="variantes">
                  <TabsList>
                    <TabsTrigger value="variantes">Variantes</TabsTrigger>
                    <TabsTrigger value="inventario">Inventario por Sucursal</TabsTrigger>
                  </TabsList>

                  <TabsContent value="variantes" className="space-y-4">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>SKU</TableHead>
                          <TableHead>Color</TableHead>
                          <TableHead>Talla</TableHead>
                          <TableHead className="text-right">Precio Compra</TableHead>
                          <TableHead className="text-right">Precio Venta</TableHead>
                          <TableHead className="text-right">Stock Total</TableHead>
                          <TableHead>Estado</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {variantes.map((variante) => {
                          const inventarios = getInventarioByVariante(variante.id)
                          const totalStock = inventarios.reduce((sum, inv) => sum + inv.cantidad, 0)
                          const hasLowStock = inventarios.some((inv) => inv.cantidad <= inv.stockMinimo)

                          return (
                            <TableRow key={variante.id}>
                              <TableCell className="font-mono text-sm">{variante.sku}</TableCell>
                              <TableCell>{variante.color}</TableCell>
                              <TableCell>{variante.talla}</TableCell>
                              <TableCell className="text-right">${variante.precioCompra.toLocaleString()}</TableCell>
                              <TableCell className="text-right">${variante.precioVenta.toLocaleString()}</TableCell>
                              <TableCell className="text-right">
                                <div className="flex items-center justify-end gap-2">
                                  {totalStock}
                                  {hasLowStock && <AlertTriangle className="h-4 w-4 text-destructive" />}
                                </div>
                              </TableCell>
                              <TableCell>
                                <Badge variant={variante.activo ? "default" : "secondary"}>
                                  {variante.activo ? "Activo" : "Inactivo"}
                                </Badge>
                              </TableCell>
                            </TableRow>
                          )
                        })}
                      </TableBody>
                    </Table>
                  </TabsContent>

                  <TabsContent value="inventario" className="space-y-4">
                    {variantes.map((variante) => {
                      const inventarios = getInventarioByVariante(variante.id)
                      if (inventarios.length === 0) return null

                      return (
                        <div key={variante.id} className="space-y-2">
                          <h4 className="font-medium text-sm">
                            {variante.color} - Talla {variante.talla} ({variante.sku})
                          </h4>
                          <Table>
                            <TableHeader>
                              <TableRow>
                                <TableHead>Sucursal</TableHead>
                                <TableHead className="text-right">Cantidad</TableHead>
                                <TableHead className="text-right">Stock Mínimo</TableHead>
                                <TableHead className="text-right">Stock Máximo</TableHead>
                                <TableHead>Estado</TableHead>
                              </TableRow>
                            </TableHeader>
                            <TableBody>
                              {inventarios.map((inv) => {
                                const sucursal = sucursales.find((s) => s.id === inv.sucursalId)
                                const isLow = inv.cantidad <= inv.stockMinimo
                                const isHigh = inv.cantidad >= inv.stockMaximo

                                return (
                                  <TableRow key={inv.id}>
                                    <TableCell>{sucursal?.nombre}</TableCell>
                                    <TableCell className="text-right font-medium">{inv.cantidad}</TableCell>
                                    <TableCell className="text-right text-muted-foreground">
                                      {inv.stockMinimo}
                                    </TableCell>
                                    <TableCell className="text-right text-muted-foreground">
                                      {inv.stockMaximo}
                                    </TableCell>
                                    <TableCell>
                                      {isLow ? (
                                        <Badge variant="destructive">Bajo Stock</Badge>
                                      ) : isHigh ? (
                                        <Badge variant="secondary">Stock Alto</Badge>
                                      ) : (
                                        <Badge variant="default">Normal</Badge>
                                      )}
                                    </TableCell>
                                  </TableRow>
                                )
                              })}
                            </TableBody>
                          </Table>
                        </div>
                      )
                    })}
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  )
}
