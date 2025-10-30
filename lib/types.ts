// User roles
export type UserRole = "propietario" | "encargado" | "vendedor"

// User interface
export interface User {
  id: string
  nombre: string
  email: string
  password: string
  rol: UserRole
  sucursalId: string
  activo: boolean
  fechaCreacion: string
}

// Location interface
export interface Sucursal {
  id: string
  nombre: string
  direccion: string
  telefono: string
  activa: boolean
}

// Master Product interface
export interface ProductoMaestro {
  id: string
  nombre: string
  descripcion: string
  marca: string
  categoria: string
  genero: "hombre" | "mujer" | "unisex" | "niño"
  imagenUrl?: string
  activo: boolean
  fechaCreacion: string
}

// Product Variant interface
export interface VarianteProducto {
  id: string
  productoMaestroId: string
  color: string
  talla: string
  sku: string
  precioCompra: number
  precioVenta: number
  activo: boolean
}

// Inventory interface
export interface Inventario {
  id: string
  varianteProductoId: string
  sucursalId: string
  cantidad: number
  stockMinimo: number
  stockMaximo: number
  ultimaActualizacion: string
}

// Customer interface
export interface Cliente {
  id: string
  nombre: string
  email?: string
  telefono?: string
  direccion?: string
  fechaNacimiento?: string
  notas?: string
  fechaRegistro: string
}

// Sale interface
export interface Venta {
  id: string
  folio: string
  sucursalId: string
  vendedorId: string
  clienteId?: string
  fecha: string
  subtotal: number
  descuento: number
  total: number
  metodoPago: "efectivo" | "tarjeta" | "transferencia" | "mixto"
  estado: "completada" | "cancelada" | "devuelta"
  notas?: string
}

// Sale Item interface
export interface ItemVenta {
  id: string
  ventaId: string
  varianteProductoId: string
  cantidad: number
  precioUnitario: number
  descuento: number
  subtotal: number
}

// Supplier interface
export interface Proveedor {
  id: string
  nombre: string
  contacto?: string
  telefono?: string
  email?: string
  direccion?: string
  activo: boolean
  fechaRegistro: string
}

// Purchase Order interface
export interface OrdenCompra {
  id: string
  folio: string
  proveedorId: string
  sucursalId: string
  fecha: string
  fechaEntregaEstimada?: string
  fechaEntregaReal?: string
  subtotal: number
  impuestos: number
  total: number
  estado: "pendiente" | "recibida" | "cancelada"
  notas?: string
}

// Purchase Order Item interface
export interface ItemOrdenCompra {
  id: string
  ordenCompraId: string
  varianteProductoId: string
  cantidad: number
  precioUnitario: number
  subtotal: number
}

// Transfer interface
export interface Traspaso {
  id: string
  folio: string
  sucursalOrigenId: string
  sucursalDestinoId: string
  solicitanteId: string
  aprobadorId?: string
  fechaSolicitud: string
  fechaAprobacion?: string
  fechaEnvio?: string
  fechaRecepcion?: string
  estado: "pendiente" | "aprobado" | "rechazado" | "en_transito" | "recibido" | "cancelado"
  notas?: string
  motivoRechazo?: string
}

// Transfer Item interface
export interface ItemTraspaso {
  id: string
  traspasoId: string
  varianteProductoId: string
  cantidadSolicitada: number
  cantidadEnviada?: number
  cantidadRecibida?: number
}

// Cash Register Closing interface
export interface CierreCaja {
  id: string
  sucursalId: string
  usuarioId: string
  fecha: string
  montoInicial: number
  ventasEfectivo: number
  ventasTarjeta: number
  ventasTransferencia: number
  totalVentas: number
  gastos: number
  montoFinal: number
  montoCierre: number
  diferencia: number
  notas?: string
}

// Expense interface
export interface Gasto {
  id: string
  sucursalId: string
  usuarioId: string
  fecha: string
  concepto: string
  categoria: string
  monto: number
  metodoPago: "efectivo" | "tarjeta" | "transferencia"
  notas?: string
}

// Notification interface
export interface Notificacion {
  id: string
  usuarioId: string
  tipo: "info" | "advertencia" | "error" | "exito"
  titulo: string
  mensaje: string
  leida: boolean
  fecha: string
  accionUrl?: string
}
