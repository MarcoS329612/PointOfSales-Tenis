"use client"

import { ProtectedRoute } from "@/components/protected-route"
import { DashboardLayout } from "@/components/dashboard-layout"
import { useStore } from "@/contexts/store-context"
import { useAuth } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, ShoppingCart, Trash2, Plus, Minus, User, CreditCard, Banknote, Smartphone } from "lucide-react"
import { useState } from "react"
import { useToast } from "@/hooks/use-toast"
import type { VarianteProducto, Cliente, Venta, ItemVenta } from "@/lib/types"
import Image from "next/image"

interface CartItem {
  variante: VarianteProducto
  productoNombre: string
  cantidad: number
  precioUnitario: number
  descuento: number
}

export default function POSPage() {
  const { productosMaestros, variantesProducto, inventario, clientes, addVenta, addCliente } = useStore()
  const { user } = useAuth()
  const { toast } = useToast()

  const [searchTerm, setSearchTerm] = useState("")
  const [cart, setCart] = useState<CartItem[]>([])
  const [selectedCliente, setSelectedCliente] = useState<Cliente | null>(null)
  const [showPaymentDialog, setShowPaymentDialog] = useState(false)
  const [showClientDialog, setShowClientDialog] = useState(false)
  const [cartSheetOpen, setCartSheetOpen] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState<"efectivo" | "tarjeta" | "transferencia">("efectivo")
  const [descuentoGlobal, setDescuentoGlobal] = useState(0)

  // New client form
  const [newClientForm, setNewClientForm] = useState({
    nombre: "",
    telefono: "",
    email: "",
  })

  // Get available variants with stock in current location
  const availableVariants = variantesProducto
    .filter((v) => {
      const inv = inventario.find((i) => i.varianteProductoId === v.id && i.sucursalId === user?.sucursalId)
      return v.activo && inv && inv.cantidad > 0
    })
    .map((v) => {
      const producto = productosMaestros.find((p) => p.id === v.productoMaestroId)
      const inv = inventario.find((i) => i.varianteProductoId === v.id && i.sucursalId === user?.sucursalId)
      return {
        ...v,
        productoNombre: producto?.nombre || "",
        stockDisponible: inv?.cantidad || 0,
      }
    })

  const filteredVariants = availableVariants.filter(
    (v) =>
      searchTerm === "" ||
      v.productoNombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.color.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const addToCart = (variant: (typeof availableVariants)[0]) => {
    const existingItem = cart.find((item) => item.variante.id === variant.id)

    if (existingItem) {
      if (existingItem.cantidad < variant.stockDisponible) {
        setCart(cart.map((item) => (item.variante.id === variant.id ? { ...item, cantidad: item.cantidad + 1 } : item)))
      } else {
        toast({
          title: "Stock insuficiente",
          description: "No hay más unidades disponibles",
          variant: "destructive",
        })
      }
    } else {
      setCart([
        ...cart,
        {
          variante: variant,
          productoNombre: variant.productoNombre,
          cantidad: 1,
          precioUnitario: variant.precioVenta,
          descuento: 0,
        },
      ])
    }
  }

  const updateQuantity = (varianteId: string, newQuantity: number) => {
    const variant = availableVariants.find((v) => v.id === varianteId)
    if (!variant) return

    if (newQuantity <= 0) {
      removeFromCart(varianteId)
    } else if (newQuantity <= variant.stockDisponible) {
      setCart(cart.map((item) => (item.variante.id === varianteId ? { ...item, cantidad: newQuantity } : item)))
    } else {
      toast({
        title: "Stock insuficiente",
        description: `Solo hay ${variant.stockDisponible} unidades disponibles`,
        variant: "destructive",
      })
    }
  }

  const removeFromCart = (varianteId: string) => {
    setCart(cart.filter((item) => item.variante.id !== varianteId))
  }

  const updateItemDiscount = (varianteId: string, descuento: number) => {
    setCart(cart.map((item) => (item.variante.id === varianteId ? { ...item, descuento } : item)))
  }

  const calculateSubtotal = () => {
    return cart.reduce((sum, item) => sum + item.precioUnitario * item.cantidad, 0)
  }

  const calculateItemDiscount = () => {
    return cart.reduce((sum, item) => sum + (item.precioUnitario * item.cantidad * item.descuento) / 100, 0)
  }

  const calculateTotal = () => {
    const subtotal = calculateSubtotal()
    const itemDiscount = calculateItemDiscount()
    const globalDiscount = (subtotal * descuentoGlobal) / 100
    return subtotal - itemDiscount - globalDiscount
  }

  const handleAddClient = () => {
    if (!newClientForm.nombre) {
      toast({
        title: "Error",
        description: "El nombre del cliente es requerido",
        variant: "destructive",
      })
      return
    }

    const newClient: Cliente = {
      id: `cliente-${Date.now()}`,
      nombre: newClientForm.nombre,
      telefono: newClientForm.telefono || undefined,
      email: newClientForm.email || undefined,
      fechaRegistro: new Date().toISOString(),
    }

    addCliente(newClient)
    setSelectedCliente(newClient)
    setNewClientForm({ nombre: "", telefono: "", email: "" })
    setShowClientDialog(false)

    toast({
      title: "Cliente agregado",
      description: "El cliente se ha registrado exitosamente",
    })
  }

  const handleCompleteSale = () => {
    if (cart.length === 0) {
      toast({
        title: "Carrito vacío",
        description: "Agrega productos al carrito para completar la venta",
        variant: "destructive",
      })
      return
    }

    if (!user) return

    const subtotal = calculateSubtotal()
    const descuento = calculateItemDiscount() + (subtotal * descuentoGlobal) / 100
    const total = calculateTotal()

    const venta: Venta = {
      id: `venta-${Date.now()}`,
      folio: `V-${Date.now().toString().slice(-8)}`,
      sucursalId: user.sucursalId,
      vendedorId: user.id,
      clienteId: selectedCliente?.id,
      fecha: new Date().toISOString(),
      subtotal,
      descuento,
      total,
      metodoPago: paymentMethod,
      estado: "completada",
    }

    const items: ItemVenta[] = cart.map((item) => ({
      id: `item-${Date.now()}-${Math.random()}`,
      ventaId: venta.id,
      varianteProductoId: item.variante.id,
      cantidad: item.cantidad,
      precioUnitario: item.precioUnitario,
      descuento: (item.precioUnitario * item.cantidad * item.descuento) / 100,
      subtotal: item.precioUnitario * item.cantidad - (item.precioUnitario * item.cantidad * item.descuento) / 100,
    }))

    addVenta(venta, items)

    toast({
      title: "Venta completada",
      description: `Folio: ${venta.folio} - Total: $${total.toLocaleString()}`,
    })

    // Reset
    setCart([])
    setSelectedCliente(null)
    setDescuentoGlobal(0)
    setShowPaymentDialog(false)
  }

  // Cart Content Component (reused in both desktop and mobile)
  const CartContent = () => (
    <>
      {/* Client Selection */}
      <div className="space-y-2">
        <Label>Cliente (Opcional)</Label>
        <div className="flex gap-2">
          <Select
            value={selectedCliente?.id || ""}
            onValueChange={(value) => {
              const cliente = clientes.find((c) => c.id === value)
              setSelectedCliente(cliente || null)
            }}
          >
            <SelectTrigger className="flex-1">
              <SelectValue placeholder="Seleccionar cliente" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="none">Sin cliente</SelectItem>
              {clientes.map((cliente) => (
                <SelectItem key={cliente.id} value={cliente.id}>
                  {cliente.nombre}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Dialog open={showClientDialog} onOpenChange={setShowClientDialog}>
            <DialogTrigger asChild>
              <Button size="icon" variant="outline">
                <Plus className="h-4 w-4" />
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Nuevo Cliente</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="clientName">Nombre *</Label>
                  <Input
                    id="clientName"
                    value={newClientForm.nombre}
                    onChange={(e) => setNewClientForm({ ...newClientForm, nombre: e.target.value })}
                    placeholder="Nombre completo"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="clientPhone">Teléfono</Label>
                  <Input
                    id="clientPhone"
                    value={newClientForm.telefono}
                    onChange={(e) => setNewClientForm({ ...newClientForm, telefono: e.target.value })}
                    placeholder="55-1234-5678"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="clientEmail">Email</Label>
                  <Input
                    id="clientEmail"
                    type="email"
                    value={newClientForm.email}
                    onChange={(e) => setNewClientForm({ ...newClientForm, email: e.target.value })}
                    placeholder="cliente@email.com"
                  />
                </div>
                <Button onClick={handleAddClient} className="w-full">
                  Agregar Cliente
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Separator />

      {/* Cart Items */}
      <div className="space-y-3 max-h-[300px] overflow-y-auto">
        {cart.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <ShoppingCart className="h-12 w-12 mx-auto mb-2 opacity-50" />
            <p className="text-sm">El carrito está vacío</p>
          </div>
        ) : (
          cart.map((item) => (
            <div key={item.variante.id} className="space-y-2 p-3 border rounded-lg">
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm truncate">{item.productoNombre}</p>
                  <p className="text-xs text-muted-foreground">
                    {item.variante.color} - Talla {item.variante.talla}
                  </p>
                </div>
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-6 w-6 shrink-0"
                  onClick={() => removeFromCart(item.variante.id)}
                >
                  <Trash2 className="h-3 w-3" />
                </Button>
              </div>

              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1">
                  <Button
                    size="icon"
                    variant="outline"
                    className="h-8 w-8"
                    onClick={() => updateQuantity(item.variante.id, item.cantidad - 1)}
                  >
                    <Minus className="h-3 w-3" />
                  </Button>
                  <span className="w-10 text-center text-sm font-medium">{item.cantidad}</span>
                  <Button
                    size="icon"
                    variant="outline"
                    className="h-8 w-8"
                    onClick={() => updateQuantity(item.variante.id, item.cantidad + 1)}
                  >
                    <Plus className="h-3 w-3" />
                  </Button>
                </div>
                <p className="text-sm font-medium">
                  ${(item.precioUnitario * item.cantidad).toLocaleString()}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <Label htmlFor={`desc-${item.variante.id}`} className="text-xs whitespace-nowrap">
                  Desc %:
                </Label>
                <Input
                  id={`desc-${item.variante.id}`}
                  type="number"
                  min="0"
                  max="100"
                  value={item.descuento}
                  onChange={(e) => updateItemDiscount(item.variante.id, Number(e.target.value))}
                  className="h-7 text-xs flex-1"
                />
              </div>
            </div>
          ))
        )}
      </div>

      <Separator />

      {/* Totals */}
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Subtotal:</span>
          <span className="font-medium">${calculateSubtotal().toLocaleString()}</span>
        </div>
        <div className="flex items-center justify-between gap-2">
          <Label htmlFor="globalDiscount" className="text-sm text-muted-foreground whitespace-nowrap">
            Descuento Global %:
          </Label>
          <Input
            id="globalDiscount"
            type="number"
            min="0"
            max="100"
            value={descuentoGlobal}
            onChange={(e) => setDescuentoGlobal(Number(e.target.value))}
            className="h-8 w-20 text-sm"
          />
        </div>
        {(calculateItemDiscount() > 0 || descuentoGlobal > 0) && (
          <div className="flex justify-between text-sm text-destructive">
            <span>Descuentos:</span>
            <span>
              -${(calculateItemDiscount() + (calculateSubtotal() * descuentoGlobal) / 100).toLocaleString()}
            </span>
          </div>
        )}
        <Separator />
        <div className="flex justify-between text-lg font-bold">
          <span>Total:</span>
          <span className="text-primary">${calculateTotal().toLocaleString()}</span>
        </div>
      </div>

      {/* Payment Dialog */}
      <Dialog open={showPaymentDialog} onOpenChange={setShowPaymentDialog}>
        <DialogTrigger asChild>
          <Button className="w-full" size="lg" disabled={cart.length === 0}>
            <CreditCard className="h-5 w-5 mr-2" />
            Procesar Pago
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Método de Pago</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-3">
              <Button
                variant={paymentMethod === "efectivo" ? "default" : "outline"}
                className="h-20 flex-col gap-2"
                onClick={() => setPaymentMethod("efectivo")}
              >
                <Banknote className="h-6 w-6" />
                <span className="text-xs">Efectivo</span>
              </Button>
              <Button
                variant={paymentMethod === "tarjeta" ? "default" : "outline"}
                className="h-20 flex-col gap-2"
                onClick={() => setPaymentMethod("tarjeta")}
              >
                <CreditCard className="h-6 w-6" />
                <span className="text-xs">Tarjeta</span>
              </Button>
              <Button
                variant={paymentMethod === "transferencia" ? "default" : "outline"}
                className="h-20 flex-col gap-2"
                onClick={() => setPaymentMethod("transferencia")}
              >
                <Smartphone className="h-6 w-6" />
                <span className="text-xs">Transferencia</span>
              </Button>
            </div>

            <div className="p-4 bg-muted rounded-lg space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Total a pagar:</span>
                <span className="text-xl font-bold">${calculateTotal().toLocaleString()}</span>
              </div>
              {selectedCliente && (
                <div className="flex items-center gap-2 text-sm">
                  <User className="h-4 w-4" />
                  <span>{selectedCliente.nombre}</span>
                </div>
              )}
            </div>

            <Button onClick={handleCompleteSale} className="w-full" size="lg">
              Completar Venta
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )

  return (
    <ProtectedRoute allowedRoles={["propietario", "encargado", "vendedor"]}>
      <DashboardLayout>
        <div className="space-y-4 md:space-y-6">
          {/* Page Header */}
          <div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Punto de Venta</h1>
            <p className="text-sm md:text-base text-muted-foreground">
              Realiza ventas y gestiona el carrito
            </p>
          </div>

          {/* Main Layout - Desktop */}
          <div className="hidden lg:grid lg:grid-cols-[1fr_400px] gap-6">
            {/* Product Selection - Desktop */}
            <Card>
              <CardHeader>
                <CardTitle>Productos Disponibles</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Buscar por nombre, SKU o color..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>

                <div className="grid gap-3 max-h-[calc(100vh-300px)] overflow-y-auto">
                  {filteredVariants.slice(0, 20).map((variant) => {
                    const producto = productosMaestros.find((p) => p.id === variant.productoMaestroId)
                    return (
                      <div
                        key={variant.id}
                        className="flex items-center gap-3 p-3 border rounded-lg hover:bg-accent/50 cursor-pointer transition-colors"
                        onClick={() => addToCart(variant)}
                      >
                        <div className="w-16 h-16 bg-muted rounded-md overflow-hidden shrink-0">
                          {producto?.imagenUrl ? (
                            <Image
                              src={producto.imagenUrl || "/placeholder.svg"}
                              alt={variant.productoNombre}
                              width={64}
                              height={64}
                              className="object-cover w-full h-full"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <ShoppingCart className="h-6 w-6 text-muted-foreground" />
                            </div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium truncate">{variant.productoNombre}</p>
                          <p className="text-sm text-muted-foreground">
                            {variant.color} - Talla {variant.talla}
                          </p>
                          <p className="text-xs text-muted-foreground font-mono">{variant.sku}</p>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="font-bold text-lg">${variant.precioVenta.toLocaleString()}</p>
                          <Badge variant={variant.stockDisponible > 5 ? "default" : "secondary"}>
                            Stock: {variant.stockDisponible}
                          </Badge>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Shopping Cart - Desktop */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ShoppingCart className="h-5 w-5" />
                  Carrito ({cart.length})
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <CartContent />
              </CardContent>
            </Card>
          </div>

          {/* Main Layout - Mobile/Tablet */}
          <div className="lg:hidden space-y-4">
            {/* Product Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar productos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Product Grid - Mobile */}
            <div className="grid grid-cols-2 gap-3 max-h-[calc(100vh-250px)] overflow-y-auto">
              {filteredVariants.slice(0, 20).map((variant) => {
                const producto = productosMaestros.find((p) => p.id === variant.productoMaestroId)
                return (
                  <div
                    key={variant.id}
                    className="flex flex-col gap-2 p-3 border rounded-lg hover:bg-accent/50 active:bg-accent cursor-pointer transition-colors"
                    onClick={() => {
                      addToCart(variant)
                      setCartSheetOpen(true)
                    }}
                  >
                    <div className="aspect-square bg-muted rounded-md overflow-hidden">
                      {producto?.imagenUrl ? (
                        <Image
                          src={producto.imagenUrl || "/placeholder.svg"}
                          alt={variant.productoNombre}
                          width={150}
                          height={150}
                          className="object-cover w-full h-full"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <ShoppingCart className="h-8 w-8 text-muted-foreground" />
                        </div>
                      )}
                    </div>
                    <div className="space-y-1">
                      <p className="font-medium text-sm line-clamp-2 min-h-[2.5rem]">
                        {variant.productoNombre}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {variant.color} - {variant.talla}
                      </p>
                      <div className="flex items-center justify-between">
                        <p className="font-bold">${variant.precioVenta.toLocaleString()}</p>
                        <Badge variant={variant.stockDisponible > 5 ? "default" : "secondary"} className="text-xs">
                          {variant.stockDisponible}
                        </Badge>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Floating Cart Button - Mobile */}
          <Button
            size="lg"
            className="lg:hidden fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg z-50"
            onClick={() => setCartSheetOpen(true)}
          >
            <ShoppingCart className="h-6 w-6" />
            {cart.length > 0 && (
              <Badge className="absolute -top-2 -right-2 h-6 w-6 rounded-full p-0 flex items-center justify-center">
                {cart.length}
              </Badge>
            )}
            <span className="sr-only">Abrir carrito</span>
          </Button>

          {/* Mobile Cart Sheet */}
          <Sheet open={cartSheetOpen} onOpenChange={setCartSheetOpen}>
            <SheetContent side="bottom" className="h-[85vh] p-0 flex flex-col">
              <SheetHeader className="border-b p-4 shrink-0">
                <SheetTitle className="flex items-center gap-2">
                  <ShoppingCart className="h-5 w-5" />
                  Carrito de Compras ({cart.length})
                </SheetTitle>
              </SheetHeader>
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                <CartContent />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  )
}
