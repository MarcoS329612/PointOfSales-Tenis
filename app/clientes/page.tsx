"use client"

import { ProtectedRoute } from "@/components/protected-route"
import { DashboardLayout } from "@/components/dashboard-layout"
import { useStore } from "@/contexts/store-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Plus, Search, Users, Mail, Phone } from "lucide-react"
import { useState } from "react"
import Link from "next/link"

export default function ClientesPage() {
  const { clientes, ventas, itemsVenta } = useStore()
  const [searchTerm, setSearchTerm] = useState("")

  const filteredClientes = clientes.filter(
    (c) =>
      c.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.telefono?.includes(searchTerm),
  )

  const getClienteStats = (clienteId: string) => {
    const clienteVentas = ventas.filter((v) => v.clienteId === clienteId && v.estado === "completada")
    const totalCompras = clienteVentas.reduce((sum, v) => sum + v.total, 0)
    return {
      totalCompras,
      numeroCompras: clienteVentas.length,
    }
  }

  return (
    <ProtectedRoute allowedRoles={["propietario", "encargado", "vendedor"]}>
      <DashboardLayout>
        <div className="space-y-4 md:space-y-6">
          {/* Page Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 md:gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Clientes</h1>
              <p className="text-sm md:text-base text-muted-foreground">
                Gestiona la base de clientes
              </p>
            </div>
            <Link href="/clientes/nuevo" className="w-full sm:w-auto">
              <Button className="w-full sm:w-auto">
                <Plus className="h-4 w-4 mr-2" />
                Nuevo Cliente
              </Button>
            </Link>
          </div>

          {/* Search Bar */}
          <div className="flex items-center gap-2">
            <div className="relative flex-1 sm:max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar por nombre, email o teléfono..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Customers List */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base md:text-lg">Lista de Clientes</CardTitle>
            </CardHeader>
            <CardContent>
              {filteredClientes.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-8 md:py-12">
                  <Users className="h-10 w-10 md:h-12 md:w-12 text-muted-foreground mb-4" />
                  <p className="text-base md:text-lg font-medium">No se encontraron clientes</p>
                  <p className="text-sm text-muted-foreground text-center">
                    {searchTerm ? "Intenta con otros términos de búsqueda" : "Comienza agregando un nuevo cliente"}
                  </p>
                </div>
              ) : (
                <>
                  {/* Mobile Card View */}
                  <div className="grid gap-3 md:hidden">
                    {filteredClientes.map((cliente) => {
                      const stats = getClienteStats(cliente.id)
                      return (
                        <Card key={cliente.id}>
                          <CardContent className="p-4">
                            <div className="space-y-3">
                              <div className="flex justify-between items-start">
                                <div className="flex-1 min-w-0">
                                  <h3 className="font-semibold truncate">{cliente.nombre}</h3>
                                  <p className="text-xs text-muted-foreground">
                                    Registro: {new Date(cliente.fechaRegistro).toLocaleDateString()}
                                  </p>
                                </div>
                              </div>

                              {/* Contact Info */}
                              <div className="space-y-1 text-sm">
                                {cliente.email && (
                                  <div className="flex items-center gap-2 text-muted-foreground">
                                    <Mail className="h-3 w-3 shrink-0" />
                                    <span className="truncate">{cliente.email}</span>
                                  </div>
                                )}
                                {cliente.telefono && (
                                  <div className="flex items-center gap-2 text-muted-foreground">
                                    <Phone className="h-3 w-3 shrink-0" />
                                    <span>{cliente.telefono}</span>
                                  </div>
                                )}
                              </div>

                              {/* Stats */}
                              <div className="grid grid-cols-2 gap-2 pt-2 border-t text-sm">
                                <div>
                                  <p className="text-muted-foreground text-xs">Compras</p>
                                  <p className="font-semibold">{stats.numeroCompras}</p>
                                </div>
                                <div className="text-right">
                                  <p className="text-muted-foreground text-xs">Total Gastado</p>
                                  <p className="font-semibold text-primary">
                                    ${stats.totalCompras.toLocaleString()}
                                  </p>
                                </div>
                              </div>

                              {/* Action */}
                              <Link href={`/clientes/${cliente.id}`} className="block">
                                <Button variant="outline" className="w-full" size="sm">
                                  Ver Detalles
                                </Button>
                              </Link>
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
                          <TableHead>Nombre</TableHead>
                          <TableHead>Contacto</TableHead>
                          <TableHead>Fecha Registro</TableHead>
                          <TableHead className="text-right">Compras</TableHead>
                          <TableHead className="text-right">Total Gastado</TableHead>
                          <TableHead>Acciones</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredClientes.map((cliente) => {
                          const stats = getClienteStats(cliente.id)
                          return (
                            <TableRow key={cliente.id}>
                              <TableCell className="font-medium">{cliente.nombre}</TableCell>
                              <TableCell>
                                <div className="space-y-1 text-sm">
                                  {cliente.email && (
                                    <div className="flex items-center gap-2 text-muted-foreground">
                                      <Mail className="h-3 w-3" />
                                      {cliente.email}
                                    </div>
                                  )}
                                  {cliente.telefono && (
                                    <div className="flex items-center gap-2 text-muted-foreground">
                                      <Phone className="h-3 w-3" />
                                      {cliente.telefono}
                                    </div>
                                  )}
                                </div>
                              </TableCell>
                              <TableCell>{new Date(cliente.fechaRegistro).toLocaleDateString()}</TableCell>
                              <TableCell className="text-right">{stats.numeroCompras}</TableCell>
                              <TableCell className="text-right font-medium">
                                ${stats.totalCompras.toLocaleString()}
                              </TableCell>
                              <TableCell>
                                <Link href={`/clientes/${cliente.id}`}>
                                  <Button variant="ghost" size="sm">
                                    Ver Detalles
                                  </Button>
                                </Link>
                              </TableCell>
                            </TableRow>
                          )
                        })}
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
