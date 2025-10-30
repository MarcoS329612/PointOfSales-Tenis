"use client"

import { ProtectedRoute } from "@/components/protected-route"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { UserCircle } from "lucide-react"
import { mockUsers, mockSucursales } from "@/lib/mock-data"

export default function UsuariosPage() {
  const getSucursalNombre = (sucursalId: string) => {
    return mockSucursales.find((s) => s.id === sucursalId)?.nombre || "Desconocida"
  }

  const getRolBadge = (rol: string) => {
    switch (rol) {
      case "propietario":
        return <Badge className="bg-purple-500">Propietario</Badge>
      case "encargado":
        return <Badge className="bg-blue-500">Encargado</Badge>
      case "vendedor":
        return <Badge variant="secondary">Vendedor</Badge>
      default:
        return <Badge>{rol}</Badge>
    }
  }

  return (
    <ProtectedRoute allowedRoles={["propietario"]}>
      <DashboardLayout>
        <div className="space-y-4 md:space-y-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Usuarios</h1>
            <p className="text-sm md:text-base text-muted-foreground mt-1">Gestión de usuarios del sistema</p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <UserCircle className="h-5 w-5" />
                Lista de Usuarios
              </CardTitle>
            </CardHeader>
            <CardContent>
              {/* Mobile Card View */}
              <div className="grid gap-3 md:hidden">
                {mockUsers.map((usuario) => (
                  <Card key={usuario.id}>
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold truncate">{usuario.nombre}</h3>
                          <p className="text-xs text-muted-foreground truncate">{usuario.email}</p>
                        </div>
                        <Badge variant={usuario.activo ? "default" : "secondary"} className="ml-2 shrink-0">
                          {usuario.activo ? "Activo" : "Inactivo"}
                        </Badge>
                      </div>

                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2">
                          <span className="text-muted-foreground">Rol:</span>
                          {getRolBadge(usuario.rol)}
                        </div>
                        <div>
                          <span className="text-muted-foreground">Sucursal:</span>{" "}
                          <span className="font-medium">{getSucursalNombre(usuario.sucursalId)}</span>
                        </div>
                        <div className="text-xs text-muted-foreground pt-2 border-t">
                          Creado: {new Date(usuario.fechaCreacion).toLocaleDateString()}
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
                      <TableHead>Email</TableHead>
                      <TableHead>Rol</TableHead>
                      <TableHead>Sucursal</TableHead>
                      <TableHead>Estado</TableHead>
                      <TableHead>Fecha Creación</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockUsers.map((usuario) => (
                      <TableRow key={usuario.id}>
                        <TableCell className="font-medium">{usuario.nombre}</TableCell>
                        <TableCell>{usuario.email}</TableCell>
                        <TableCell>{getRolBadge(usuario.rol)}</TableCell>
                        <TableCell>{getSucursalNombre(usuario.sucursalId)}</TableCell>
                        <TableCell>
                          <Badge variant={usuario.activo ? "default" : "secondary"}>
                            {usuario.activo ? "Activo" : "Inactivo"}
                          </Badge>
                        </TableCell>
                        <TableCell>{new Date(usuario.fechaCreacion).toLocaleDateString()}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  )
}
