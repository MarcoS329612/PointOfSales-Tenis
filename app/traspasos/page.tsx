"use client"

import { ProtectedRoute } from "@/components/protected-route"
import { DashboardLayout } from "@/components/dashboard-layout"
import { useStore } from "@/contexts/store-context"
import { useAuth } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Plus, ArrowLeftRight } from "lucide-react"
import Link from "next/link"

export default function TraspasosPage() {
  const { traspasos, sucursales } = useStore()
  const { user } = useAuth()

  const getSucursalNombre = (sucursalId: string) => {
    return sucursales.find((s) => s.id === sucursalId)?.nombre || "Desconocida"
  }

  const getEstadoBadge = (estado: string) => {
    switch (estado) {
      case "pendiente":
        return <Badge variant="secondary">Pendiente Aprobación</Badge>
      case "aprobado":
        return <Badge className="bg-blue-500">Aprobado</Badge>
      case "rechazado":
        return <Badge variant="destructive">Rechazado</Badge>
      case "en_transito":
        return <Badge className="bg-amber-500">En Tránsito</Badge>
      case "recibido":
        return <Badge variant="default">Recibido</Badge>
      case "cancelado":
        return <Badge variant="destructive">Cancelado</Badge>
      default:
        return <Badge>{estado}</Badge>
    }
  }

  // Filter transfers relevant to user's location
  const relevantTraspasos = traspasos.filter(
    (t) => t.sucursalOrigenId === user?.sucursalId || t.sucursalDestinoId === user?.sucursalId,
  )

  return (
    <ProtectedRoute allowedRoles={["propietario", "encargado"]}>
      <DashboardLayout>
        <div className="space-y-4 md:space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 md:gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Traspasos entre Sucursales</h1>
              <p className="text-sm md:text-base text-muted-foreground mt-1">Gestiona el movimiento de inventario</p>
            </div>
            <Link href="/traspasos/nuevo">
              <Button className="w-full sm:w-auto h-11">
                <Plus className="h-4 w-4 mr-2" />
                Nuevo Traspaso
              </Button>
            </Link>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Traspasos</CardTitle>
            </CardHeader>
            <CardContent>
              {relevantTraspasos.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12">
                  <ArrowLeftRight className="h-12 w-12 text-muted-foreground mb-4" />
                  <p className="text-base md:text-lg font-medium">No hay traspasos</p>
                  <p className="text-sm text-muted-foreground">Crea un nuevo traspaso para comenzar</p>
                </div>
              ) : (
                <>
                  {/* Mobile Card View */}
                  <div className="grid gap-3 md:hidden">
                    {relevantTraspasos
                      .sort((a, b) => new Date(b.fechaSolicitud).getTime() - new Date(a.fechaSolicitud).getTime())
                      .map((traspaso) => (
                        <Card key={traspaso.id}>
                          <CardContent className="p-4">
                            <div className="flex justify-between items-start mb-3">
                              <div>
                                <p className="font-mono text-sm font-medium">{traspaso.folio}</p>
                                <p className="text-xs text-muted-foreground">
                                  {new Date(traspaso.fechaSolicitud).toLocaleDateString()}
                                </p>
                              </div>
                              {getEstadoBadge(traspaso.estado)}
                            </div>

                            <div className="space-y-2 text-sm mb-3">
                              <div className="flex items-center gap-2">
                                <span className="text-muted-foreground">Origen:</span>
                                <span className="font-medium">{getSucursalNombre(traspaso.sucursalOrigenId)}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <ArrowLeftRight className="h-3 w-3 text-muted-foreground" />
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="text-muted-foreground">Destino:</span>
                                <span className="font-medium">{getSucursalNombre(traspaso.sucursalDestinoId)}</span>
                              </div>
                            </div>

                            <Link href={`/traspasos/${traspaso.id}`} className="block">
                              <Button variant="outline" size="sm" className="w-full h-11">
                                Ver Detalles
                              </Button>
                            </Link>
                          </CardContent>
                        </Card>
                      ))}
                  </div>

                  {/* Desktop Table View */}
                  <div className="hidden md:block">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Folio</TableHead>
                          <TableHead>Origen</TableHead>
                          <TableHead>Destino</TableHead>
                          <TableHead>Fecha Solicitud</TableHead>
                          <TableHead>Estado</TableHead>
                          <TableHead>Acciones</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {relevantTraspasos
                          .sort((a, b) => new Date(b.fechaSolicitud).getTime() - new Date(a.fechaSolicitud).getTime())
                          .map((traspaso) => (
                            <TableRow key={traspaso.id}>
                              <TableCell className="font-mono">{traspaso.folio}</TableCell>
                              <TableCell>{getSucursalNombre(traspaso.sucursalOrigenId)}</TableCell>
                              <TableCell>{getSucursalNombre(traspaso.sucursalDestinoId)}</TableCell>
                              <TableCell>{new Date(traspaso.fechaSolicitud).toLocaleDateString()}</TableCell>
                              <TableCell>{getEstadoBadge(traspaso.estado)}</TableCell>
                              <TableCell>
                                <Link href={`/traspasos/${traspaso.id}`}>
                                  <Button variant="ghost" size="sm">
                                    Ver Detalles
                                  </Button>
                                </Link>
                              </TableCell>
                            </TableRow>
                          ))}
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
