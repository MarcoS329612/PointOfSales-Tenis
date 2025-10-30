"use client"

import { ProtectedRoute } from "@/components/protected-route"
import { DashboardLayout } from "@/components/dashboard-layout"
import { useStore } from "@/contexts/store-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plus, Search, Package, AlertTriangle } from "lucide-react"
import { useState } from "react"
import Link from "next/link"
import Image from "next/image"

export default function ProductosPage() {
  const { productosMaestros, getVariantesByProducto, getInventarioByVariante } = useStore()
  const [searchTerm, setSearchTerm] = useState("")

  const filteredProductos = productosMaestros.filter(
    (p) =>
      p.activo &&
      (p.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.marca.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.categoria.toLowerCase().includes(searchTerm.toLowerCase())),
  )

  const getProductoStats = (productoId: string) => {
    const variantes = getVariantesByProducto(productoId)
    let totalStock = 0
    let lowStock = false

    variantes.forEach((variante) => {
      const inventarios = getInventarioByVariante(variante.id)
      inventarios.forEach((inv) => {
        totalStock += inv.cantidad
        if (inv.cantidad <= inv.stockMinimo) {
          lowStock = true
        }
      })
    })

    return { totalStock, lowStock, variantesCount: variantes.length }
  }

  return (
    <ProtectedRoute allowedRoles={["propietario", "encargado"]}>
      <DashboardLayout>
        <div className="space-y-4 md:space-y-6">
          {/* Page Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 md:gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Productos</h1>
              <p className="text-sm md:text-base text-muted-foreground">
                Gestiona el catálogo de productos
              </p>
            </div>
            <Link href="/productos/nuevo" className="w-full sm:w-auto">
              <Button className="w-full sm:w-auto">
                <Plus className="h-4 w-4 mr-2" />
                Nuevo Producto
              </Button>
            </Link>
          </div>

          {/* Search Bar */}
          <div className="flex items-center gap-2">
            <div className="relative flex-1 sm:max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar por nombre, marca o categoría..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Product Grid - 1 col mobile, 2 col tablet, 3 col desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
            {filteredProductos.map((producto) => {
              const stats = getProductoStats(producto.id)
              return (
                <Link key={producto.id} href={`/productos/${producto.id}`}>
                  <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full active:scale-[0.98]">
                    <CardHeader className="pb-3">
                      <div className="aspect-video relative bg-muted rounded-md overflow-hidden mb-3">
                        {producto.imagenUrl ? (
                          <Image
                            src={producto.imagenUrl || "/placeholder.svg"}
                            alt={producto.nombre}
                            fill
                            className="object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <Package className="h-8 w-8 md:h-12 md:w-12 text-muted-foreground" />
                          </div>
                        )}
                      </div>
                      <div className="flex items-start justify-between gap-2">
                        <CardTitle className="text-base md:text-lg line-clamp-2">
                          {producto.nombre}
                        </CardTitle>
                        {stats.lowStock && (
                          <Badge variant="destructive" className="shrink-0 text-xs">
                            <AlertTriangle className="h-3 w-3 mr-1" />
                            Bajo
                          </Badge>
                        )}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2 text-xs md:text-sm">
                        <div className="flex justify-between gap-2">
                          <span className="text-muted-foreground">Marca:</span>
                          <span className="font-medium truncate">{producto.marca}</span>
                        </div>
                        <div className="flex justify-between gap-2">
                          <span className="text-muted-foreground">Categoría:</span>
                          <span className="font-medium truncate">{producto.categoria}</span>
                        </div>
                        <div className="flex justify-between gap-2">
                          <span className="text-muted-foreground">Género:</span>
                          <span className="font-medium capitalize">{producto.genero}</span>
                        </div>
                        <div className="flex justify-between gap-2">
                          <span className="text-muted-foreground">Variantes:</span>
                          <span className="font-medium">{stats.variantesCount}</span>
                        </div>
                        <div className="flex justify-between gap-2">
                          <span className="text-muted-foreground">Stock Total:</span>
                          <span className="font-medium">{stats.totalStock} unidades</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              )
            })}
          </div>

          {/* Empty State */}
          {filteredProductos.length === 0 && (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-8 md:py-12">
                <Package className="h-10 w-10 md:h-12 md:w-12 text-muted-foreground mb-4" />
                <p className="text-base md:text-lg font-medium">No se encontraron productos</p>
                <p className="text-sm text-muted-foreground text-center">
                  {searchTerm ? "Intenta con otros términos de búsqueda" : "Comienza agregando un nuevo producto"}
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  )
}
