"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import type {
  ProductoMaestro,
  VarianteProducto,
  Inventario,
  Sucursal,
  Cliente,
  Venta,
  ItemVenta,
  Proveedor,
  OrdenCompra,
  ItemOrdenCompra,
  Traspaso,
  ItemTraspaso,
} from "@/lib/types"
import {
  mockProductosMaestros,
  mockVariantesProducto,
  mockInventario,
  mockSucursales,
  mockClientes,
  mockProveedores,
} from "@/lib/mock-data"

interface StoreContextType {
  // Products
  productosMaestros: ProductoMaestro[]
  variantesProducto: VarianteProducto[]
  inventario: Inventario[]
  addProductoMaestro: (producto: ProductoMaestro) => void
  updateProductoMaestro: (id: string, producto: Partial<ProductoMaestro>) => void
  deleteProductoMaestro: (id: string) => void
  addVarianteProducto: (variante: VarianteProducto) => void
  updateVarianteProducto: (id: string, variante: Partial<VarianteProducto>) => void
  deleteVarianteProducto: (id: string) => void
  updateInventario: (id: string, inventario: Partial<Inventario>) => void
  addInventario: (inventario: Inventario) => void
  getVariantesByProducto: (productoMaestroId: string) => VarianteProducto[]
  getInventarioByVariante: (varianteId: string, sucursalId?: string) => Inventario[]

  // Locations
  sucursales: Sucursal[]

  // Customers
  clientes: Cliente[]
  addCliente: (cliente: Cliente) => void
  updateCliente: (id: string, cliente: Partial<Cliente>) => void

  // Sales
  ventas: Venta[]
  itemsVenta: ItemVenta[]
  addVenta: (venta: Venta, items: ItemVenta[]) => void

  // Suppliers
  proveedores: Proveedor[]
  addProveedor: (proveedor: Proveedor) => void
  updateProveedor: (id: string, proveedor: Partial<Proveedor>) => void

  // Purchase Orders
  ordenesCompra: OrdenCompra[]
  itemsOrdenCompra: ItemOrdenCompra[]
  addOrdenCompra: (orden: OrdenCompra, items: ItemOrdenCompra[]) => void
  updateOrdenCompra: (id: string, orden: Partial<OrdenCompra>) => void

  // Transfers
  traspasos: Traspaso[]
  itemsTraspaso: ItemTraspaso[]
  addTraspaso: (traspaso: Traspaso, items: ItemTraspaso[]) => void
  updateTraspaso: (id: string, traspaso: Partial<Traspaso>) => void
}

const StoreContext = createContext<StoreContextType | undefined>(undefined)

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [productosMaestros, setProductosMaestros] = useState<ProductoMaestro[]>([])
  const [variantesProducto, setVariantesProducto] = useState<VarianteProducto[]>([])
  const [inventario, setInventario] = useState<Inventario[]>([])
  const [sucursales] = useState<Sucursal[]>(mockSucursales)
  const [clientes, setClientes] = useState<Cliente[]>([])
  const [ventas, setVentas] = useState<Venta[]>([])
  const [itemsVenta, setItemsVenta] = useState<ItemVenta[]>([])
  const [proveedores, setProveedores] = useState<Proveedor[]>([])
  const [ordenesCompra, setOrdenesCompra] = useState<OrdenCompra[]>([])
  const [itemsOrdenCompra, setItemsOrdenCompra] = useState<ItemOrdenCompra[]>([])
  const [traspasos, setTraspasos] = useState<Traspaso[]>([])
  const [itemsTraspaso, setItemsTraspaso] = useState<ItemTraspaso[]>([])

  // Load data from localStorage on mount
  useEffect(() => {
    const storedProductos = localStorage.getItem("productosMaestros")
    const storedVariantes = localStorage.getItem("variantesProducto")
    const storedInventario = localStorage.getItem("inventario")
    const storedClientes = localStorage.getItem("clientes")
    const storedVentas = localStorage.getItem("ventas")
    const storedItemsVenta = localStorage.getItem("itemsVenta")
    const storedProveedores = localStorage.getItem("proveedores")
    const storedOrdenesCompra = localStorage.getItem("ordenesCompra")
    const storedItemsOrdenCompra = localStorage.getItem("itemsOrdenCompra")
    const storedTraspasos = localStorage.getItem("traspasos")
    const storedItemsTraspaso = localStorage.getItem("itemsTraspaso")

    setProductosMaestros(storedProductos ? JSON.parse(storedProductos) : mockProductosMaestros)
    setVariantesProducto(storedVariantes ? JSON.parse(storedVariantes) : mockVariantesProducto)
    setInventario(storedInventario ? JSON.parse(storedInventario) : mockInventario)
    setClientes(storedClientes ? JSON.parse(storedClientes) : mockClientes)
    setVentas(storedVentas ? JSON.parse(storedVentas) : [])
    setItemsVenta(storedItemsVenta ? JSON.parse(storedItemsVenta) : [])
    setProveedores(storedProveedores ? JSON.parse(storedProveedores) : mockProveedores)
    setOrdenesCompra(storedOrdenesCompra ? JSON.parse(storedOrdenesCompra) : [])
    setItemsOrdenCompra(storedItemsOrdenCompra ? JSON.parse(storedItemsOrdenCompra) : [])
    setTraspasos(storedTraspasos ? JSON.parse(storedTraspasos) : [])
    setItemsTraspaso(storedItemsTraspaso ? JSON.parse(storedItemsTraspaso) : [])
  }, [])

  // Save to localStorage whenever data changes
  useEffect(() => {
    localStorage.setItem("productosMaestros", JSON.stringify(productosMaestros))
  }, [productosMaestros])

  useEffect(() => {
    localStorage.setItem("variantesProducto", JSON.stringify(variantesProducto))
  }, [variantesProducto])

  useEffect(() => {
    localStorage.setItem("inventario", JSON.stringify(inventario))
  }, [inventario])

  useEffect(() => {
    localStorage.setItem("clientes", JSON.stringify(clientes))
  }, [clientes])

  useEffect(() => {
    localStorage.setItem("ventas", JSON.stringify(ventas))
  }, [ventas])

  useEffect(() => {
    localStorage.setItem("itemsVenta", JSON.stringify(itemsVenta))
  }, [itemsVenta])

  useEffect(() => {
    localStorage.setItem("proveedores", JSON.stringify(proveedores))
  }, [proveedores])

  useEffect(() => {
    localStorage.setItem("ordenesCompra", JSON.stringify(ordenesCompra))
  }, [ordenesCompra])

  useEffect(() => {
    localStorage.setItem("itemsOrdenCompra", JSON.stringify(itemsOrdenCompra))
  }, [itemsOrdenCompra])

  useEffect(() => {
    localStorage.setItem("traspasos", JSON.stringify(traspasos))
  }, [traspasos])

  useEffect(() => {
    localStorage.setItem("itemsTraspaso", JSON.stringify(itemsTraspaso))
  }, [itemsTraspaso])

  // Product functions
  const addProductoMaestro = (producto: ProductoMaestro) => {
    setProductosMaestros((prev) => [...prev, producto])
  }

  const updateProductoMaestro = (id: string, producto: Partial<ProductoMaestro>) => {
    setProductosMaestros((prev) => prev.map((p) => (p.id === id ? { ...p, ...producto } : p)))
  }

  const deleteProductoMaestro = (id: string) => {
    setProductosMaestros((prev) => prev.map((p) => (p.id === id ? { ...p, activo: false } : p)))
  }

  const addVarianteProducto = (variante: VarianteProducto) => {
    setVariantesProducto((prev) => [...prev, variante])
  }

  const updateVarianteProducto = (id: string, variante: Partial<VarianteProducto>) => {
    setVariantesProducto((prev) => prev.map((v) => (v.id === id ? { ...v, ...variante } : v)))
  }

  const deleteVarianteProducto = (id: string) => {
    setVariantesProducto((prev) => prev.map((v) => (v.id === id ? { ...v, activo: false } : v)))
  }

  const updateInventario = (id: string, inv: Partial<Inventario>) => {
    setInventario((prev) => prev.map((i) => (i.id === id ? { ...i, ...inv } : i)))
  }

  const addInventario = (inv: Inventario) => {
    setInventario((prev) => [...prev, inv])
  }

  const getVariantesByProducto = (productoMaestroId: string) => {
    return variantesProducto.filter((v) => v.productoMaestroId === productoMaestroId && v.activo)
  }

  const getInventarioByVariante = (varianteId: string, sucursalId?: string) => {
    return inventario.filter((i) => i.varianteProductoId === varianteId && (!sucursalId || i.sucursalId === sucursalId))
  }

  // Customer functions
  const addCliente = (cliente: Cliente) => {
    setClientes((prev) => [...prev, cliente])
  }

  const updateCliente = (id: string, cliente: Partial<Cliente>) => {
    setClientes((prev) => prev.map((c) => (c.id === id ? { ...c, ...cliente } : c)))
  }

  // Sales functions
  const addVenta = (venta: Venta, items: ItemVenta[]) => {
    setVentas((prev) => [...prev, venta])
    setItemsVenta((prev) => [...prev, ...items])

    // Update inventory
    items.forEach((item) => {
      const inv = inventario.find(
        (i) => i.varianteProductoId === item.varianteProductoId && i.sucursalId === venta.sucursalId,
      )
      if (inv) {
        updateInventario(inv.id, {
          cantidad: inv.cantidad - item.cantidad,
          ultimaActualizacion: new Date().toISOString(),
        })
      }
    })
  }

  // Supplier functions
  const addProveedor = (proveedor: Proveedor) => {
    setProveedores((prev) => [...prev, proveedor])
  }

  const updateProveedor = (id: string, proveedor: Partial<Proveedor>) => {
    setProveedores((prev) => prev.map((p) => (p.id === id ? { ...p, ...proveedor } : p)))
  }

  // Purchase Order functions
  const addOrdenCompra = (orden: OrdenCompra, items: ItemOrdenCompra[]) => {
    setOrdenesCompra((prev) => [...prev, orden])
    setItemsOrdenCompra((prev) => [...prev, ...items])
  }

  const updateOrdenCompra = (id: string, orden: Partial<OrdenCompra>) => {
    setOrdenesCompra((prev) => {
      const updated = prev.map((o) => (o.id === id ? { ...o, ...orden } : o))

      // If order is being received, update inventory
      if (orden.estado === "recibida") {
        const orderToReceive = updated.find((o) => o.id === id)
        if (orderToReceive) {
          const orderItems = itemsOrdenCompra.filter((item) => item.ordenCompraId === id)
          orderItems.forEach((item) => {
            const existingInv = inventario.find(
              (inv) =>
                inv.varianteProductoId === item.varianteProductoId && inv.sucursalId === orderToReceive.sucursalId,
            )

            if (existingInv) {
              updateInventario(existingInv.id, {
                cantidad: existingInv.cantidad + item.cantidad,
                ultimaActualizacion: new Date().toISOString(),
              })
            } else {
              // Create new inventory entry
              addInventario({
                id: `inv-${Date.now()}-${Math.random()}`,
                varianteProductoId: item.varianteProductoId,
                sucursalId: orderToReceive.sucursalId,
                cantidad: item.cantidad,
                stockMinimo: 5,
                stockMaximo: 30,
                ultimaActualizacion: new Date().toISOString(),
              })
            }
          })
        }
      }

      return updated
    })
  }

  // Transfer functions
  const addTraspaso = (traspaso: Traspaso, items: ItemTraspaso[]) => {
    setTraspasos((prev) => [...prev, traspaso])
    setItemsTraspaso((prev) => [...prev, ...items])
  }

  const updateTraspaso = (id: string, traspaso: Partial<Traspaso>) => {
    setTraspasos((prev) => {
      const updated = prev.map((t) => (t.id === id ? { ...t, ...traspaso } : t))

      // If transfer is being sent, reduce inventory at origin
      if (traspaso.estado === "en_transito" && traspaso.fechaEnvio) {
        const transferToSend = updated.find((t) => t.id === id)
        if (transferToSend) {
          const transferItems = itemsTraspaso.filter((item) => item.traspasoId === id)
          transferItems.forEach((item) => {
            if (item.cantidadEnviada) {
              const originInv = inventario.find(
                (inv) =>
                  inv.varianteProductoId === item.varianteProductoId &&
                  inv.sucursalId === transferToSend.sucursalOrigenId,
              )
              if (originInv) {
                updateInventario(originInv.id, {
                  cantidad: originInv.cantidad - item.cantidadEnviada,
                  ultimaActualizacion: new Date().toISOString(),
                })
              }
            }
          })
        }
      }

      // If transfer is being received, add inventory at destination
      if (traspaso.estado === "recibido" && traspaso.fechaRecepcion) {
        const transferToReceive = updated.find((t) => t.id === id)
        if (transferToReceive) {
          const transferItems = itemsTraspaso.filter((item) => item.traspasoId === id)
          transferItems.forEach((item) => {
            if (item.cantidadRecibida) {
              const destInv = inventario.find(
                (inv) =>
                  inv.varianteProductoId === item.varianteProductoId &&
                  inv.sucursalId === transferToReceive.sucursalDestinoId,
              )
              if (destInv) {
                updateInventario(destInv.id, {
                  cantidad: destInv.cantidad + item.cantidadRecibida,
                  ultimaActualizacion: new Date().toISOString(),
                })
              } else {
                // Create new inventory entry at destination
                addInventario({
                  id: `inv-${Date.now()}-${Math.random()}`,
                  varianteProductoId: item.varianteProductoId,
                  sucursalId: transferToReceive.sucursalDestinoId,
                  cantidad: item.cantidadRecibida,
                  stockMinimo: 5,
                  stockMaximo: 30,
                  ultimaActualizacion: new Date().toISOString(),
                })
              }
            }
          })
        }
      }

      return updated
    })
  }

  return (
    <StoreContext.Provider
      value={{
        productosMaestros,
        variantesProducto,
        inventario,
        addProductoMaestro,
        updateProductoMaestro,
        deleteProductoMaestro,
        addVarianteProducto,
        updateVarianteProducto,
        deleteVarianteProducto,
        updateInventario,
        addInventario,
        getVariantesByProducto,
        getInventarioByVariante,
        sucursales,
        clientes,
        addCliente,
        updateCliente,
        ventas,
        itemsVenta,
        addVenta,
        proveedores,
        addProveedor,
        updateProveedor,
        ordenesCompra,
        itemsOrdenCompra,
        addOrdenCompra,
        updateOrdenCompra,
        traspasos,
        itemsTraspaso,
        addTraspaso,
        updateTraspaso,
      }}
    >
      {children}
    </StoreContext.Provider>
  )
}

export function useStore() {
  const context = useContext(StoreContext)
  if (context === undefined) {
    throw new Error("useStore must be used within a StoreProvider")
  }
  return context
}
