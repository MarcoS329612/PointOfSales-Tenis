"use client"

import { ProtectedRoute } from "@/components/protected-route"
import { DashboardLayout } from "@/components/dashboard-layout"
import { useStore } from "@/contexts/store-context"
import { useAuth } from "@/contexts/auth-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"
import { TrendingUp, Package, DollarSign, Users, AlertTriangle } from "lucide-react"
import { useMemo } from "react"

export default function ReportesPage() {
  const { ventas, itemsVenta, productosMaestros, variantesProducto, inventario, clientes } = useStore()
  const { user, hasRole } = useAuth()

  // Filter data by user's location if not owner
  const relevantVentas = useMemo(() => {
    if (hasRole(["propietario"])) return ventas
    return ventas.filter((v) => v.sucursalId === user?.sucursalId)
  }, [ventas, user?.sucursalId, hasRole])

  const relevantInventario = useMemo(() => {
    if (hasRole(["propietario"])) return inventario
    return inventario.filter((i) => i.sucursalId === user?.sucursalId)
  }, [inventario, user?.sucursalId, hasRole])

  // Sales Analytics
  const salesStats = useMemo(() => {
    const completedSales = relevantVentas.filter((v) => v.estado === "completada")
    const totalRevenue = completedSales.reduce((sum, v) => sum + v.total, 0)
    const totalDiscount = completedSales.reduce((sum, v) => sum + v.descuento, 0)
    const totalTransactions = completedSales.length

    // Sales by payment method
    const byPaymentMethod = {
      efectivo: completedSales.filter((v) => v.metodoPago === "efectivo").reduce((sum, v) => sum + v.total, 0),
      tarjeta: completedSales.filter((v) => v.metodoPago === "tarjeta").reduce((sum, v) => sum + v.total, 0),
      transferencia: completedSales
        .filter((v) => v.metodoPago === "transferencia")
        .reduce((sum, v) => sum + v.total, 0),
    }

    // Sales by day (last 7 days)
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const date = new Date()
      date.setDate(date.getDate() - (6 - i))
      return date.toISOString().split("T")[0]
    })

    const salesByDay = last7Days.map((date) => {
      const daySales = completedSales.filter((v) => v.fecha.split("T")[0] === date)
      return {
        date: new Date(date).toLocaleDateString("es-MX", { weekday: "short", day: "numeric" }),
        ventas: daySales.reduce((sum, v) => sum + v.total, 0),
        transacciones: daySales.length,
      }
    })

    return {
      totalRevenue,
      totalDiscount,
      totalTransactions,
      averageTicket: totalTransactions > 0 ? totalRevenue / totalTransactions : 0,
      byPaymentMethod,
      salesByDay,
    }
  }, [relevantVentas])

  // Product Performance
  const productPerformance = useMemo(() => {
    const completedSales = relevantVentas.filter((v) => v.estado === "completada")
    const salesItems = itemsVenta.filter((item) => completedSales.some((v) => v.id === item.ventaId))

    const productSales = new Map<string, { cantidad: number; revenue: number; producto: string }>()

    salesItems.forEach((item) => {
      const variante = variantesProducto.find((v) => v.id === item.varianteProductoId)
      if (!variante) return

      const producto = productosMaestros.find((p) => p.id === variante.productoMaestroId)
      if (!producto) return

      const key = producto.id
      const existing = productSales.get(key) || { cantidad: 0, revenue: 0, producto: producto.nombre }
      productSales.set(key, {
        cantidad: existing.cantidad + item.cantidad,
        revenue: existing.revenue + item.subtotal,
        producto: producto.nombre,
      })
    })

    return Array.from(productSales.values())
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 10)
  }, [relevantVentas, itemsVenta, variantesProducto, productosMaestros])

  // Inventory Status
  const inventoryStatus = useMemo(() => {
    const lowStock = relevantInventario.filter((i) => i.cantidad <= i.stockMinimo)
    const outOfStock = relevantInventario.filter((i) => i.cantidad === 0)
    const totalValue = relevantInventario.reduce((sum, inv) => {
      const variante = variantesProducto.find((v) => v.id === inv.varianteProductoId)
      return sum + (variante ? inv.cantidad * variante.precioCompra : 0)
    }, 0)

    return {
      lowStock: lowStock.length,
      outOfStock: outOfStock.length,
      totalValue,
      totalItems: relevantInventario.reduce((sum, i) => sum + i.cantidad, 0),
    }
  }, [relevantInventario, variantesProducto])

  // Customer Analytics
  const customerStats = useMemo(() => {
    const clientesConCompras = clientes.filter((c) => relevantVentas.some((v) => v.clienteId === c.id))

    const topClientes = clientesConCompras
      .map((cliente) => {
        const clienteVentas = relevantVentas.filter((v) => v.clienteId === cliente.id && v.estado === "completada")
        return {
          nombre: cliente.nombre,
          compras: clienteVentas.length,
          total: clienteVentas.reduce((sum, v) => sum + v.total, 0),
        }
      })
      .sort((a, b) => b.total - a.total)
      .slice(0, 5)

    return {
      totalClientes: clientes.length,
      clientesActivos: clientesConCompras.length,
      topClientes,
    }
  }, [clientes, relevantVentas])

  const COLORS = ["#2563eb", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"]

  const paymentMethodData = [
    { name: "Efectivo", value: salesStats.byPaymentMethod.efectivo },
    { name: "Tarjeta", value: salesStats.byPaymentMethod.tarjeta },
    { name: "Transferencia", value: salesStats.byPaymentMethod.transferencia },
  ].filter((item) => item.value > 0)

  return (
    <ProtectedRoute allowedRoles={["propietario", "encargado"]}>
      <DashboardLayout>
        <div className="space-y-4 md:space-y-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Reportes y Análisis</h1>
            <p className="text-sm md:text-base text-muted-foreground mt-1">Análisis detallado del negocio</p>
          </div>

          <Tabs defaultValue="ventas" className="space-y-4 md:space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="ventas" className="text-xs md:text-sm">Ventas</TabsTrigger>
              <TabsTrigger value="productos" className="text-xs md:text-sm">Productos</TabsTrigger>
              <TabsTrigger value="inventario" className="text-xs md:text-sm">Inventario</TabsTrigger>
              <TabsTrigger value="clientes" className="text-xs md:text-sm">Clientes</TabsTrigger>
            </TabsList>

            <TabsContent value="ventas" className="space-y-4 md:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                    <CardTitle className="text-xs md:text-sm font-medium text-muted-foreground">Ingresos Totales</CardTitle>
                    <DollarSign className="h-4 w-4 md:h-5 md:w-5 text-secondary shrink-0" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-xl md:text-2xl font-bold">${salesStats.totalRevenue.toLocaleString()}</div>
                    <p className="text-xs text-muted-foreground mt-1">{salesStats.totalTransactions} transacciones</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                    <CardTitle className="text-xs md:text-sm font-medium text-muted-foreground">Ticket Promedio</CardTitle>
                    <TrendingUp className="h-4 w-4 md:h-5 md:w-5 text-primary shrink-0" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-xl md:text-2xl font-bold">${Math.round(salesStats.averageTicket).toLocaleString()}</div>
                    <p className="text-xs text-muted-foreground mt-1">Por transacción</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                    <CardTitle className="text-xs md:text-sm font-medium text-muted-foreground">Descuentos</CardTitle>
                    <TrendingUp className="h-4 w-4 md:h-5 md:w-5 text-accent shrink-0" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-xl md:text-2xl font-bold">${salesStats.totalDiscount.toLocaleString()}</div>
                    <p className="text-xs text-muted-foreground mt-1">
                      {salesStats.totalRevenue > 0
                        ? (
                            (salesStats.totalDiscount / (salesStats.totalRevenue + salesStats.totalDiscount)) *
                            100
                          ).toFixed(1)
                        : 0}
                      % del total
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                    <CardTitle className="text-xs md:text-sm font-medium text-muted-foreground">Transacciones</CardTitle>
                    <TrendingUp className="h-4 w-4 md:h-5 md:w-5 text-secondary shrink-0" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-xl md:text-2xl font-bold">{salesStats.totalTransactions}</div>
                    <p className="text-xs text-muted-foreground mt-1">Ventas completadas</p>
                  </CardContent>
                </Card>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base md:text-lg">Ventas por Día (Últimos 7 días)</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={salesStats.salesByDay}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" />
                        <YAxis />
                        <Tooltip
                          formatter={(value: number) => `$${value.toLocaleString()}`}
                          labelStyle={{ color: "#000" }}
                        />
                        <Bar dataKey="ventas" fill="#2563eb" />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base md:text-lg">Ventas por Método de Pago</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={paymentMethodData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, percent }: any) => `${name} ${(percent * 100).toFixed(0)}%`}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {paymentMethodData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(value: number) => `$${value.toLocaleString()}`} />
                      </PieChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="productos" className="space-y-4 md:space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base md:text-lg">Top 10 Productos Más Vendidos</CardTitle>
                </CardHeader>
                <CardContent>
                  {/* Mobile Card View */}
                  <div className="grid gap-3 md:hidden">
                    {productPerformance.map((product, index) => (
                      <Card key={index}>
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start mb-2">
                            <span className="font-semibold text-sm">#{index + 1}</span>
                            <span className="font-bold text-primary">${product.revenue.toLocaleString()}</span>
                          </div>
                          <h3 className="font-medium mb-2">{product.producto}</h3>
                          <div className="text-sm text-muted-foreground">
                            {product.cantidad} unidades vendidas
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
                          <TableHead>Producto</TableHead>
                          <TableHead className="text-right">Unidades Vendidas</TableHead>
                          <TableHead className="text-right">Ingresos</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {productPerformance.map((product, index) => (
                          <TableRow key={index}>
                            <TableCell className="font-medium">{product.producto}</TableCell>
                            <TableCell className="text-right">{product.cantidad}</TableCell>
                            <TableCell className="text-right font-medium">${product.revenue.toLocaleString()}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="inventario" className="space-y-4 md:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                    <CardTitle className="text-xs md:text-sm font-medium text-muted-foreground">Valor Inventario</CardTitle>
                    <DollarSign className="h-4 w-4 md:h-5 md:w-5 text-secondary shrink-0" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-xl md:text-2xl font-bold">${inventoryStatus.totalValue.toLocaleString()}</div>
                    <p className="text-xs text-muted-foreground mt-1">Costo de compra</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                    <CardTitle className="text-xs md:text-sm font-medium text-muted-foreground">Total Unidades</CardTitle>
                    <Package className="h-4 w-4 md:h-5 md:w-5 text-primary shrink-0" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-xl md:text-2xl font-bold">{inventoryStatus.totalItems}</div>
                    <p className="text-xs text-muted-foreground mt-1">En inventario</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                    <CardTitle className="text-xs md:text-sm font-medium text-muted-foreground">Bajo Stock</CardTitle>
                    <AlertTriangle className="h-4 w-4 md:h-5 md:w-5 text-accent shrink-0" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-xl md:text-2xl font-bold">{inventoryStatus.lowStock}</div>
                    <p className="text-xs text-muted-foreground mt-1">Productos</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                    <CardTitle className="text-xs md:text-sm font-medium text-muted-foreground">Sin Stock</CardTitle>
                    <AlertTriangle className="h-4 w-4 md:h-5 md:w-5 text-destructive shrink-0" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-xl md:text-2xl font-bold">{inventoryStatus.outOfStock}</div>
                    <p className="text-xs text-muted-foreground mt-1">Productos</p>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base md:text-lg">Productos con Bajo Stock</CardTitle>
                </CardHeader>
                <CardContent>
                  {/* Mobile Card View */}
                  <div className="grid gap-3 md:hidden">
                    {relevantInventario
                      .filter((inv) => inv.cantidad <= inv.stockMinimo)
                      .slice(0, 10)
                      .map((inv) => {
                        const variante = variantesProducto.find((v) => v.id === inv.varianteProductoId)
                        const producto = variante
                          ? productosMaestros.find((p) => p.id === variante.productoMaestroId)
                          : null
                        return (
                          <Card key={inv.id}>
                            <CardContent className="p-4">
                              <div className="flex justify-between items-start mb-2">
                                <div>
                                  <h3 className="font-semibold">{producto?.nombre}</h3>
                                  <p className="text-xs text-muted-foreground">
                                    {variante?.color} - Talla {variante?.talla}
                                  </p>
                                  <p className="text-xs text-muted-foreground font-mono mt-1">{variante?.sku}</p>
                                </div>
                                {inv.cantidad === 0 ? (
                                  <Badge variant="destructive">Sin Stock</Badge>
                                ) : (
                                  <Badge variant="secondary">Bajo Stock</Badge>
                                )}
                              </div>
                              <div className="grid grid-cols-2 gap-2 text-sm mt-3 pt-3 border-t">
                                <div>
                                  <span className="text-muted-foreground">Actual:</span>{" "}
                                  <span className="font-semibold">{inv.cantidad}</span>
                                </div>
                                <div className="text-right">
                                  <span className="text-muted-foreground">Mínimo:</span>{" "}
                                  <span className="font-medium">{inv.stockMinimo}</span>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        )
                      })}
                  </div>

                  {/* Desktop Table View */}
                  <div className="hidden md:block">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Producto</TableHead>
                          <TableHead>SKU</TableHead>
                          <TableHead className="text-right">Stock Actual</TableHead>
                          <TableHead className="text-right">Stock Mínimo</TableHead>
                          <TableHead>Estado</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {relevantInventario
                          .filter((inv) => inv.cantidad <= inv.stockMinimo)
                          .slice(0, 10)
                          .map((inv) => {
                            const variante = variantesProducto.find((v) => v.id === inv.varianteProductoId)
                            const producto = variante
                              ? productosMaestros.find((p) => p.id === variante.productoMaestroId)
                              : null
                            return (
                              <TableRow key={inv.id}>
                                <TableCell>
                                  <div>
                                    <p className="font-medium">{producto?.nombre}</p>
                                    <p className="text-sm text-muted-foreground">
                                      {variante?.color} - Talla {variante?.talla}
                                    </p>
                                  </div>
                                </TableCell>
                                <TableCell className="font-mono text-sm">{variante?.sku}</TableCell>
                                <TableCell className="text-right font-medium">{inv.cantidad}</TableCell>
                                <TableCell className="text-right text-muted-foreground">{inv.stockMinimo}</TableCell>
                                <TableCell>
                                  {inv.cantidad === 0 ? (
                                    <Badge variant="destructive">Sin Stock</Badge>
                                  ) : (
                                    <Badge variant="secondary">Bajo Stock</Badge>
                                  )}
                                </TableCell>
                              </TableRow>
                            )
                          })}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="clientes" className="space-y-4 md:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                    <CardTitle className="text-xs md:text-sm font-medium text-muted-foreground">Total Clientes</CardTitle>
                    <Users className="h-4 w-4 md:h-5 md:w-5 text-primary shrink-0" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-xl md:text-2xl font-bold">{customerStats.totalClientes}</div>
                    <p className="text-xs text-muted-foreground mt-1">Registrados</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                    <CardTitle className="text-xs md:text-sm font-medium text-muted-foreground">Clientes Activos</CardTitle>
                    <Users className="h-4 w-4 md:h-5 md:w-5 text-secondary shrink-0" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-xl md:text-2xl font-bold">{customerStats.clientesActivos}</div>
                    <p className="text-xs text-muted-foreground mt-1">Con compras</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                    <CardTitle className="text-xs md:text-sm font-medium text-muted-foreground">Tasa de Retención</CardTitle>
                    <TrendingUp className="h-4 w-4 md:h-5 md:w-5 text-accent shrink-0" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-xl md:text-2xl font-bold">
                      {customerStats.totalClientes > 0
                        ? ((customerStats.clientesActivos / customerStats.totalClientes) * 100).toFixed(1)
                        : 0}
                      %
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">Clientes activos</p>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base md:text-lg">Top 5 Clientes</CardTitle>
                </CardHeader>
                <CardContent>
                  {/* Mobile Card View */}
                  <div className="grid gap-3 md:hidden">
                    {customerStats.topClientes.map((cliente, index) => (
                      <Card key={index}>
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start mb-2">
                            <span className="font-semibold text-sm">#{index + 1}</span>
                            <span className="font-bold text-primary">${cliente.total.toLocaleString()}</span>
                          </div>
                          <h3 className="font-medium mb-1">{cliente.nombre}</h3>
                          <div className="text-sm text-muted-foreground">
                            {cliente.compras} compras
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
                          <TableHead>Cliente</TableHead>
                          <TableHead className="text-right">Compras</TableHead>
                          <TableHead className="text-right">Total Gastado</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {customerStats.topClientes.map((cliente, index) => (
                          <TableRow key={index}>
                            <TableCell className="font-medium">{cliente.nombre}</TableCell>
                            <TableCell className="text-right">{cliente.compras}</TableCell>
                            <TableCell className="text-right font-medium">${cliente.total.toLocaleString()}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  )
}
