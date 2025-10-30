"use client"

import type React from "react"

import { ProtectedRoute } from "@/components/protected-route"
import { DashboardLayout } from "@/components/dashboard-layout"
import { useStore } from "@/contexts/store-context"
import { useAuth } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ArrowLeft, Plus, Trash2 } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { useToast } from "@/hooks/use-toast"
import type { OrdenCompra, ItemOrdenCompra } from "@/lib/types"

interface OrderItem {
  varianteId: string
  cantidad: number
  precioUnitario: number
}

export default function NuevaOrdenCompraPage() {
  const { proveedores, variantesProducto, productosMaestros, addOrdenCompra } = useStore()
  const { user } = useAuth()
  const router = useRouter()
  const { toast } = useToast()

  const [proveedorId, setProveedorId] = useState("")
  const [items, setItems] = useState<OrderItem[]>([])
  const [selectedVariante, setSelectedVariante] = useState("")
  const [cantidad, setCantidad] = useState(1)
  const [precioUnitario, setPrecioUnitario] = useState(0)

  const addItem = () => {
    if (!selectedVariante || cantidad <= 0 || precioUnitario <= 0) {
      toast({
        title: "Error",
        description: "Completa todos los campos del producto",
        variant: "destructive",
      })
      return
    }

    const existingItem = items.find((item) => item.varianteId === selectedVariante)
    if (existingItem) {
      toast({
        title: "Producto duplicado",
        description: "Este producto ya está en la orden",
        variant: "destructive",
      })
      return
    }

    setItems([...items, { varianteId: selectedVariante, cantidad, precioUnitario }])
    setSelectedVariante("")
    setCantidad(1)
    setPrecioUnitario(0)
  }

  const removeItem = (varianteId: string) => {
    setItems(items.filter((item) => item.varianteId !== varianteId))
  }

  const calculateTotal = () => {
    return items.reduce((sum, item) => sum + item.cantidad * item.precioUnitario, 0)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!proveedorId) {
      toast({
        title: "Error",
        description: "Selecciona un proveedor",
        variant: "destructive",
      })
      return
    }

    if (items.length === 0) {
      toast({
        title: "Error",
        description: "Agrega al menos un producto a la orden",
        variant: "destructive",
      })
      return
    }

    if (!user) return

    const subtotal = calculateTotal()
    const impuestos = subtotal * 0.16 // 16% IVA
    const total = subtotal + impuestos

    const orden: OrdenCompra = {
      id: `orden-${Date.now()}`,
      folio: `OC-${Date.now().toString().slice(-8)}`,
      proveedorId,
      sucursalId: user.sucursalId,
      fecha: new Date().toISOString(),
      subtotal,
      impuestos,
      total,
      estado: "pendiente",
    }

    const orderItems: ItemOrdenCompra[] = items.map((item) => ({
      id: `item-${Date.now()}-${Math.random()}`,
      ordenCompraId: orden.id,
      varianteProductoId: item.varianteId,
      cantidad: item.cantidad,
      precioUnitario: item.precioUnitario,
      subtotal: item.cantidad * item.precioUnitario,
    }))

    addOrdenCompra(orden, orderItems)

    toast({
      title: "Orden creada",
      description: `Orden ${orden.folio} creada exitosamente`,
    })

    router.push(`/compras/${orden.id}`)
  }

  const getVarianteInfo = (varianteId: string) => {
    const variante = variantesProducto.find((v) => v.id === varianteId)
    if (!variante) return null
    const producto = productosMaestros.find((p) => p.id === variante.productoMaestroId)
    return { variante, producto }
  }

  return (
    <ProtectedRoute allowedRoles={["propietario", "encargado"]}>
      <DashboardLayout>
        <div className="space-y-6 max-w-4xl">
          <div className="flex items-center gap-4">
            <Link href="/compras">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Nueva Orden de Compra</h1>
              <p className="text-muted-foreground">Crea una orden de compra a proveedor</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Información General</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="proveedor">Proveedor *</Label>
                  <Select value={proveedorId} onValueChange={setProveedorId}>
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar proveedor" />
                    </SelectTrigger>
                    <SelectContent>
                      {proveedores
                        .filter((p) => p.activo)
                        .map((proveedor) => (
                          <SelectItem key={proveedor.id} value={proveedor.id}>
                            {proveedor.nombre}
                          </SelectItem>
                        ))}
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Productos</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-4">
                  <div className="space-y-2 sm:col-span-2">
                    <Label htmlFor="variante">Producto</Label>
                    <Select value={selectedVariante} onValueChange={setSelectedVariante}>
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccionar producto" />
                      </SelectTrigger>
                      <SelectContent>
                        {variantesProducto
                          .filter((v) => v.activo)
                          .map((variante) => {
                            const producto = productosMaestros.find((p) => p.id === variante.productoMaestroId)
                            return (
                              <SelectItem key={variante.id} value={variante.id}>
                                {producto?.nombre} - {variante.color} - Talla {variante.talla}
                              </SelectItem>
                            )
                          })}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cantidad">Cantidad</Label>
                    <Input
                      id="cantidad"
                      type="number"
                      min="1"
                      value={cantidad}
                      onChange={(e) => setCantidad(Number(e.target.value))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="precio">Precio Unit.</Label>
                    <Input
                      id="precio"
                      type="number"
                      min="0"
                      step="0.01"
                      value={precioUnitario}
                      onChange={(e) => setPrecioUnitario(Number(e.target.value))}
                    />
                  </div>
                </div>
                <Button type="button" onClick={addItem} variant="outline" className="w-full bg-transparent">
                  <Plus className="h-4 w-4 mr-2" />
                  Agregar Producto
                </Button>

                {items.length > 0 && (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Producto</TableHead>
                        <TableHead className="text-right">Cantidad</TableHead>
                        <TableHead className="text-right">Precio Unit.</TableHead>
                        <TableHead className="text-right">Subtotal</TableHead>
                        <TableHead></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {items.map((item) => {
                        const info = getVarianteInfo(item.varianteId)
                        if (!info) return null
                        return (
                          <TableRow key={item.varianteId}>
                            <TableCell>
                              <div>
                                <p className="font-medium">{info.producto?.nombre}</p>
                                <p className="text-sm text-muted-foreground">
                                  {info.variante.color} - Talla {info.variante.talla}
                                </p>
                              </div>
                            </TableCell>
                            <TableCell className="text-right">{item.cantidad}</TableCell>
                            <TableCell className="text-right">${item.precioUnitario.toLocaleString()}</TableCell>
                            <TableCell className="text-right font-medium">
                              ${(item.cantidad * item.precioUnitario).toLocaleString()}
                            </TableCell>
                            <TableCell>
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                onClick={() => removeItem(item.varianteId)}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </TableCell>
                          </TableRow>
                        )
                      })}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>

            {items.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Resumen</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal:</span>
                    <span className="font-medium">${calculateTotal().toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">IVA (16%):</span>
                    <span className="font-medium">${(calculateTotal() * 0.16).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold pt-2 border-t">
                    <span>Total:</span>
                    <span className="text-primary">${(calculateTotal() * 1.16).toLocaleString()}</span>
                  </div>
                </CardContent>
              </Card>
            )}

            <div className="flex gap-3">
              <Button type="submit" className="flex-1" disabled={items.length === 0}>
                Crear Orden de Compra
              </Button>
              <Link href="/compras" className="flex-1">
                <Button type="button" variant="outline" className="w-full bg-transparent">
                  Cancelar
                </Button>
              </Link>
            </div>
          </form>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  )
}
