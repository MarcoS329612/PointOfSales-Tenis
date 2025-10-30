"use client"

import { ProtectedRoute } from "@/components/protected-route"
import { DashboardLayout } from "@/components/dashboard-layout"
import { useStore } from "@/contexts/store-context"
import { useAuth } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DollarSign, Plus, Receipt } from "lucide-react"
import { useState, useMemo } from "react"
import { useToast } from "@/hooks/use-toast"

export default function CajaPage() {
  const { ventas } = useStore()
  const { user } = useAuth()
  const { toast } = useToast()

  const [showExpenseDialog, setShowExpenseDialog] = useState(false)
  const [showClosingDialog, setShowClosingDialog] = useState(false)

  const [expenseForm, setExpenseForm] = useState({
    concepto: "",
    categoria: "",
    monto: 0,
    metodoPago: "efectivo" as "efectivo" | "tarjeta" | "transferencia",
    notas: "",
  })

  const [closingForm, setClosingForm] = useState({
    montoInicial: 0,
    montoCierre: 0,
    notas: "",
  })

  // Calculate today's sales
  const today = new Date().toISOString().split("T")[0]
  const todaySales = useMemo(() => {
    return ventas.filter(
      (v) =>
        v.sucursalId === user?.sucursalId &&
        v.estado === "completada" &&
        new Date(v.fecha).toISOString().split("T")[0] === today,
    )
  }, [ventas, user?.sucursalId, today])

  const salesByPaymentMethod = useMemo(() => {
    return {
      efectivo: todaySales.filter((v) => v.metodoPago === "efectivo").reduce((sum, v) => sum + v.total, 0),
      tarjeta: todaySales.filter((v) => v.metodoPago === "tarjeta").reduce((sum, v) => sum + v.total, 0),
      transferencia: todaySales.filter((v) => v.metodoPago === "transferencia").reduce((sum, v) => sum + v.total, 0),
    }
  }, [todaySales])

  const totalSales = salesByPaymentMethod.efectivo + salesByPaymentMethod.tarjeta + salesByPaymentMethod.transferencia

  const handleAddExpense = () => {
    if (!expenseForm.concepto || expenseForm.monto <= 0) {
      toast({
        title: "Error",
        description: "Completa todos los campos requeridos",
        variant: "destructive",
      })
      return
    }

    // In a real app, this would save to the store
    toast({
      title: "Gasto registrado",
      description: `Gasto de $${expenseForm.monto.toLocaleString()} registrado`,
    })

    setExpenseForm({
      concepto: "",
      categoria: "",
      monto: 0,
      metodoPago: "efectivo",
      notas: "",
    })
    setShowExpenseDialog(false)
  }

  const handleCloseCashRegister = () => {
    if (closingForm.montoCierre <= 0) {
      toast({
        title: "Error",
        description: "Ingresa el monto de cierre",
        variant: "destructive",
      })
      return
    }

    const expectedCash = closingForm.montoInicial + salesByPaymentMethod.efectivo
    const difference = closingForm.montoCierre - expectedCash

    toast({
      title: "Caja cerrada",
      description: `Diferencia: $${difference.toLocaleString()}`,
      variant: difference === 0 ? "default" : "destructive",
    })

    setClosingForm({
      montoInicial: 0,
      montoCierre: 0,
      notas: "",
    })
    setShowClosingDialog(false)
  }

  return (
    <ProtectedRoute allowedRoles={["propietario", "encargado", "vendedor"]}>
      <DashboardLayout>
        <div className="space-y-4 md:space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 md:gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Caja</h1>
              <p className="text-sm md:text-base text-muted-foreground mt-1">Gestión de caja y gastos</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
              <Dialog open={showExpenseDialog} onOpenChange={setShowExpenseDialog}>
                <DialogTrigger asChild>
                  <Button variant="outline" className="bg-transparent h-11 w-full sm:w-auto">
                    <Plus className="h-4 w-4 mr-2" />
                    Registrar Gasto
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Registrar Gasto</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="concepto">Concepto *</Label>
                      <Input
                        id="concepto"
                        value={expenseForm.concepto}
                        onChange={(e) => setExpenseForm({ ...expenseForm, concepto: e.target.value })}
                        placeholder="Ej: Papelería"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="categoria">Categoría</Label>
                      <Input
                        id="categoria"
                        value={expenseForm.categoria}
                        onChange={(e) => setExpenseForm({ ...expenseForm, categoria: e.target.value })}
                        placeholder="Ej: Suministros"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="monto">Monto *</Label>
                      <Input
                        id="monto"
                        type="number"
                        min="0"
                        step="0.01"
                        value={expenseForm.monto}
                        onChange={(e) => setExpenseForm({ ...expenseForm, monto: Number(e.target.value) })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="metodoPago">Método de Pago</Label>
                      <Select
                        value={expenseForm.metodoPago}
                        onValueChange={(value: any) => setExpenseForm({ ...expenseForm, metodoPago: value })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="efectivo">Efectivo</SelectItem>
                          <SelectItem value="tarjeta">Tarjeta</SelectItem>
                          <SelectItem value="transferencia">Transferencia</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="notas">Notas</Label>
                      <Textarea
                        id="notas"
                        value={expenseForm.notas}
                        onChange={(e) => setExpenseForm({ ...expenseForm, notas: e.target.value })}
                        rows={2}
                      />
                    </div>
                    <Button onClick={handleAddExpense} className="w-full">
                      Registrar Gasto
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>

              <Dialog open={showClosingDialog} onOpenChange={setShowClosingDialog}>
                <DialogTrigger asChild>
                  <Button className="h-11 w-full sm:w-auto">
                    <Receipt className="h-4 w-4 mr-2" />
                    Cerrar Caja
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Cierre de Caja</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="p-4 bg-muted rounded-lg space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Ventas Efectivo:</span>
                        <span className="font-medium">${salesByPaymentMethod.efectivo.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Ventas Tarjeta:</span>
                        <span className="font-medium">${salesByPaymentMethod.tarjeta.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Ventas Transferencia:</span>
                        <span className="font-medium">${salesByPaymentMethod.transferencia.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between pt-2 border-t">
                        <span className="font-medium">Total Ventas:</span>
                        <span className="font-bold">${totalSales.toLocaleString()}</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="montoInicial">Monto Inicial en Caja</Label>
                      <Input
                        id="montoInicial"
                        type="number"
                        min="0"
                        step="0.01"
                        value={closingForm.montoInicial}
                        onChange={(e) => setClosingForm({ ...closingForm, montoInicial: Number(e.target.value) })}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="montoCierre">Monto Contado en Caja *</Label>
                      <Input
                        id="montoCierre"
                        type="number"
                        min="0"
                        step="0.01"
                        value={closingForm.montoCierre}
                        onChange={(e) => setClosingForm({ ...closingForm, montoCierre: Number(e.target.value) })}
                      />
                    </div>

                    {closingForm.montoCierre > 0 && (
                      <div className="p-4 bg-muted rounded-lg">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-muted-foreground">Efectivo Esperado:</span>
                          <span className="font-medium">
                            ${(closingForm.montoInicial + salesByPaymentMethod.efectivo).toLocaleString()}
                          </span>
                        </div>
                        <div className="flex justify-between items-center mt-2">
                          <span className="text-sm font-medium">Diferencia:</span>
                          <span
                            className={`font-bold ${
                              closingForm.montoCierre - (closingForm.montoInicial + salesByPaymentMethod.efectivo) === 0
                                ? "text-secondary"
                                : "text-destructive"
                            }`}
                          >
                            $
                            {(
                              closingForm.montoCierre -
                              (closingForm.montoInicial + salesByPaymentMethod.efectivo)
                            ).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    )}

                    <div className="space-y-2">
                      <Label htmlFor="notasCierre">Notas</Label>
                      <Textarea
                        id="notasCierre"
                        value={closingForm.notas}
                        onChange={(e) => setClosingForm({ ...closingForm, notas: e.target.value })}
                        rows={2}
                      />
                    </div>

                    <Button onClick={handleCloseCashRegister} className="w-full">
                      Cerrar Caja
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-xs md:text-sm font-medium text-muted-foreground">Ventas Efectivo</CardTitle>
                <DollarSign className="h-4 w-4 md:h-5 md:w-5 text-secondary shrink-0" />
              </CardHeader>
              <CardContent>
                <div className="text-xl md:text-2xl font-bold">${salesByPaymentMethod.efectivo.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground mt-1">Hoy</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-xs md:text-sm font-medium text-muted-foreground">Ventas Tarjeta</CardTitle>
                <DollarSign className="h-4 w-4 md:h-5 md:w-5 text-primary shrink-0" />
              </CardHeader>
              <CardContent>
                <div className="text-xl md:text-2xl font-bold">${salesByPaymentMethod.tarjeta.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground mt-1">Hoy</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-xs md:text-sm font-medium text-muted-foreground">Ventas Transferencia</CardTitle>
                <DollarSign className="h-4 w-4 md:h-5 md:w-5 text-accent shrink-0" />
              </CardHeader>
              <CardContent>
                <div className="text-xl md:text-2xl font-bold">${salesByPaymentMethod.transferencia.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground mt-1">Hoy</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-xs md:text-sm font-medium text-muted-foreground">Total Ventas</CardTitle>
                <DollarSign className="h-4 w-4 md:h-5 md:w-5 text-secondary shrink-0" />
              </CardHeader>
              <CardContent>
                <div className="text-xl md:text-2xl font-bold">${totalSales.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground mt-1">{todaySales.length} transacciones</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-base md:text-lg">Resumen del Día</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid gap-3 md:gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <p className="text-xs md:text-sm text-muted-foreground">Número de Ventas</p>
                    <p className="text-xl md:text-2xl font-bold">{todaySales.length}</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-xs md:text-sm text-muted-foreground">Ticket Promedio</p>
                    <p className="text-xl md:text-2xl font-bold">
                      ${todaySales.length > 0 ? Math.round(totalSales / todaySales.length).toLocaleString() : 0}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  )
}
