# BifrostPOS - Project Overview

## Purpose
BifrostPOS is a modern Point of Sale (POS) system specifically designed for shoe retail businesses (zapaterías). It is a **frontend-only prototype** built for demonstration and development purposes, with no backend integration.

## Key Features
- Complete POS workflow (product selection, cart management, multiple payment methods, receipts)
- Product catalog management with master products and variants (color, size)
- Multi-location (branch/sucursal) support
- Role-based access control (propietario, encargado, vendedor)
- Inventory management (transfers between locations, stock tracking)
- Sales and purchase order management
- Customer management (CRM)
- Cash register (caja) operations
- Reports and analytics with charts
- Spanish-language user interface

## Business Model
- Designed for shoe stores with multiple locations
- Supports product variants (color + talla) for each master product
- Multi-currency support (MXN)
- Multiple payment methods (cash, card, transfer, mixed payments)

## Data Persistence
- Client-side only: localStorage for data persistence
- Mock data generators for development/demo
- No backend API integration (all state managed in React contexts)
