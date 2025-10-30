"use client"

import { ProtectedRoute } from "@/components/protected-route"
import { DashboardLayout } from "@/components/dashboard-layout"
import { useStore } from "@/contexts/store-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Store, MapPin, Phone } from "lucide-react"

export default function ConfiguracionPage() {
  const { sucursales } = useStore()

  return (
    <ProtectedRoute allowedRoles={["propietario", "encargado"]}>
      <DashboardLayout>
        <div className="space-y-4 md:space-y-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Configuración</h1>
            <p className="text-sm md:text-base text-muted-foreground mt-1">Configuración del sistema</p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Store className="h-5 w-5" />
                Sucursales
              </CardTitle>
            </CardHeader>
            <CardContent>
              {/* Mobile Card View */}
              <div className="grid gap-3 md:hidden">
                {sucursales.map((sucursal) => (
                  <Card key={sucursal.id}>
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start mb-3">
                        <h3 className="font-semibold">{sucursal.nombre}</h3>
                        <Badge variant={sucursal.activa ? "default" : "secondary"} className="shrink-0 ml-2">
                          {sucursal.activa ? "Activa" : "Inactiva"}
                        </Badge>
                      </div>

                      <div className="space-y-2 text-sm">
                        <div className="flex items-start gap-2 text-muted-foreground">
                          <MapPin className="h-3 w-3 shrink-0 mt-0.5" />
                          <span>{sucursal.direccion}</span>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Phone className="h-3 w-3 shrink-0" />
                          <span>{sucursal.telefono}</span>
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
                      <TableHead>Nombre</TableHead>
                      <TableHead>Dirección</TableHead>
                      <TableHead>Teléfono</TableHead>
                      <TableHead>Estado</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {sucursales.map((sucursal) => (
                      <TableRow key={sucursal.id}>
                        <TableCell className="font-medium">{sucursal.nombre}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <MapPin className="h-3 w-3" />
                            {sucursal.direccion}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Phone className="h-3 w-3" />
                            {sucursal.telefono}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant={sucursal.activa ? "default" : "secondary"}>
                            {sucursal.activa ? "Activa" : "Inactiva"}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base md:text-lg">Información del Sistema</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 md:space-y-3 text-xs md:text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Versión:</span>
                <span className="font-medium">1.0.0</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Tipo:</span>
                <span className="font-medium">Prototipo (In-Memory)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Almacenamiento:</span>
                <span className="font-medium">LocalStorage</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  )
}
