# CLAUDE.MD - BifrostPOS Project Documentation

**For: Claude AI Assistant**
**Project:** BifrostPOS - Sistema de Punto de Venta para Zapaterías
**Last Updated:** 2025-10-29 (Responsive Refactoring Batch 1-2 Completed)

---

## 🎯 Project Overview

BifrostPOS is a modern, feature-rich Point of Sale system b/plugin marketplace add obra/superpowers-marketplaceuilt specifically for shoe retail businesses. It's a **frontend-only prototype** using Next.js 16 with React 19, featuring client-side data persistence via localStorage and mock data for development.

**Key Characteristics:**
- Single-page application with App Router (Next.js 16)
- Spanish language UI
- Multi-location (branch) support
- Role-based access control
- No backend integration (client-side only)
- Production-ready UI with Shadcn components

---

## 📁 Project Structure

```
BifrostPOS/
├── app/                    # Next.js App Router pages
│   ├── login/             # Authentication page
│   ├── dashboard/         # Main dashboard with KPIs
│   ├── productos/         # Product catalog management
│   ├── pos/               # Point of Sale interface
│   ├── ventas/            # Sales history
│   ├── clientes/          # Customer management
│   ├── compras/           # Purchase orders
│   ├── caja/              # Cash register
│   ├── traspasos/         # Inventory transfers
│   ├── reportes/          # Reports & analytics
│   ├── usuarios/          # User management
│   └── configuracion/     # System settings
│
├── components/
│   ├── ui/                # 56 Shadcn UI components
│   ├── dashboard-layout.tsx    # Main app layout with sidebar
│   ├── protected-route.tsx     # Auth guard wrapper
│   └── theme-provider.tsx      # Theme configuration
│
├── contexts/
│   ├── auth-context.tsx        # User authentication state
│   └── store-context.tsx       # Global app state (products, sales, etc.)
│
├── hooks/
│   ├── use-mobile.ts           # Responsive viewport detection
│   └── use-toast.ts            # Toast notifications
│
├── lib/
│   ├── types.ts                # TypeScript interfaces for all entities
│   ├── mock-data.ts            # Development/testing data
│   └── utils.ts                # Utility functions (cn)
│
├── public/                # Static assets
├── styles/                # Global CSS
└── Configuration files
```

---

## 🛠 Technology Stack

### Core Framework
- **Next.js 16.0.0** - React framework with App Router
- **React 19.2.0** - UI library
- **TypeScript 5.x** - Type safety

### UI & Styling
- **Tailwind CSS 4.1.9** - Utility-first CSS
- **Radix UI** - 30+ accessible component primitives
- **Shadcn UI** - Pre-built component library (56 components)
- **Lucide React 0.454.0** - Icon library
- **Tailwind CSS Animate** - Animation utilities

### Forms & Validation
- **React Hook Form 7.60.0** - Form state management
- **Zod 3.25.76** - Schema validation

### Data Visualization & UI Components
- **Recharts** - Charts and graphs
- **Sonner 1.7.4** - Toast notifications
- **React Day Picker 9.8.0** - Date selection
- **Embla Carousel 8.5.1** - Image carousels
- **CMDK 1.0.4** - Command menu
- **Vaul 0.9.9** - Drawer components
- **Date-fns 4.1.0** - Date utilities

### Build Tools
- **pnpm** - Package manager
- **PostCSS 8.5** - CSS processing
- **Autoprefixer 10.4.20** - CSS vendor prefixes

---

## 🗺 Application Routes

| Route | Purpose | Key Features |
|-------|---------|--------------|
| `/login` | Authentication | Email/password login, test credentials |
| `/dashboard` | Overview | Sales KPIs, low stock alerts, recent sales |
| `/productos` | Product catalog | Master products, variants, search, filter |
| `/productos/nuevo` | Create product | Add master product with variants |
| `/productos/[id]` | Product details | Edit product, manage variants |
| `/pos` | Point of Sale | Cart, payments, discounts, receipts |
| `/ventas` | Sales history | View all completed sales |
| `/clientes` | Customers | List, purchase history, add new |
| `/clientes/nuevo` | New customer | Customer registration |
| `/compras` | Purchase orders | Supplier orders, receiving |
| `/compras/nueva` | New purchase | Create purchase order |
| `/compras/[id]` | Order details | View/edit purchase order |
| `/caja` | Cash register | Daily summary, expenses, closing |
| `/traspasos` | Inventory transfers | Inter-branch transfers |
| `/reportes` | Analytics | Sales, inventory, financial reports |
| `/usuarios` | User management | Employee administration |
| `/configuracion` | Settings | System preferences |

---

## 📊 Data Model (Domain Entities)

All types defined in `/lib/types.ts`:

### Core Entities

1. **User** - System users
   - Roles: `propietario` (owner), `encargado` (manager), `vendedor` (salesperson)
   - Assigned to specific branch (sucursal)
   - Email, name, phone, active status

2. **Sucursal** - Store branches/locations
   - Name, address, phone, email
   - Active status

3. **ProductoMaestro** - Master product catalog
   - Name, description, brand, category
   - Gender (hombre/mujer/unisex)
   - Multiple variants (color, size)

4. **VarianteProducto** - Product variants
   - Color, size (talla), SKU
   - Purchase price (precioCompra), sale price (precioVenta)
   - Images, active status

5. **Inventario** - Stock levels
   - Variant + location combination
   - Current quantity (cantidad)
   - Min/max stock levels
   - Last update timestamp

6. **Cliente** - Customers
   - Personal info (name, email, phone)
   - Birth date, address
   - Purchase history tracking

7. **Venta** - Sales transactions
   - Folio number, date, status
   - Customer association
   - Payment method (efectivo/tarjeta/transferencia/mixto)
   - Line items with pricing and discounts
   - Total amounts

8. **ItemVenta** - Sale line items
   - Product variant reference
   - Quantity, price per unit
   - Discounts applied

9. **Proveedor** - Suppliers
   - Contact information
   - Payment terms
   - Active status

10. **OrdenCompra** - Purchase orders
    - Supplier reference
    - Status (pendiente/recibida/cancelada)
    - Delivery dates (estimated/actual)
    - Destination branch

11. **Traspaso** - Inventory transfers
    - Origin and destination branches
    - Status workflow: pendiente → aprobado → en_transito → recibido
    - Requester and approver tracking
    - Rejection reason if applicable

12. **CierreCaja** - Cash register closing
    - Date, branch, user
    - Opening/closing balance
    - Sales by payment method
    - Expenses
    - Variance tracking

13. **Gasto** - Expenses
    - Amount, category, description
    - Date, reference number

---

## 🔐 Authentication & Authorization

### Authentication Flow
1. User logs in via `/login` with email/password
2. Credentials validated against mock users in `mock-data.ts`
3. User object stored in localStorage
4. AuthContext provides authentication state globally
5. ProtectedRoute component guards authenticated pages

### User Roles

| Role | Spanish Name | Access Level |
|------|--------------|--------------|
| Owner | propietario | Full system access |
| Manager | encargado | Most features, limited config |
| Salesperson | vendedor | POS, sales, customers only |

### Test Credentials (in mock-data.ts)
- Owner: `admin@bifrost.com` / `admin123`
- Manager: `manager@bifrost.com` / `manager123`
- Sales: `vendedor@bifrost.com` / `vendedor123`

---

## 🎨 UI/UX Architecture

### Theming
- **Light/Dark mode** support via CSS variables
- **Color space:** OKLCH for better perceptual uniformity
- **Fonts:** Geist and Geist Mono (Google Fonts)

### Component Library
- **56 Shadcn UI components** in `/components/ui/`
- All components are accessible (Radix UI primitives)
- Customizable via Tailwind CSS
- Configuration in `components.json`

### Layout System
- **DashboardLayout** wraps all authenticated pages
- Collapsible sidebar navigation
- Responsive header with user menu
- Role-based menu item visibility

### Responsive Design
- **Mobile-first approach** using Tailwind CSS
- **Primary breakpoint**: `md:` (768px) for mobile/desktop split
- `useIsMobile()` hook in `/hooks/use-mobile.ts` (768px threshold)
- Drawer/Sheet on mobile, sidebar on desktop
- Touch-friendly UI elements (minimum 44x44px touch targets)
- Table-to-cards pattern for mobile data display
- Responsive typography and spacing

---

## 📱 Responsive Implementation (2025-10-29)

### Completed Pages (7/13 - 54%)

#### ✅ 1. Dashboard Layout (`/components/dashboard-layout.tsx`)
**Status:** Fully Responsive

**Desktop (>= 768px):**
- Fixed sidebar (256px width) with full text labels
- Full-width header with all elements visible

**Mobile (< 768px):**
- Sheet/Drawer navigation from left
- Hamburger menu button in header
- Compact header (h-14 vs h-16 desktop)
- Logo only (text hidden on mobile)

**Code Pattern:**
```tsx
{/* Hamburger - mobile only */}
<Button className="md:hidden" onClick={() => setMobileMenuOpen(true)}>
  <Menu />
</Button>

{/* Desktop Sidebar */}
<aside className="hidden md:block fixed left-0 w-64">
  <nav><NavigationItems /></nav>
</aside>

{/* Mobile Sheet */}
<Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
  <SheetContent side="left">
    <nav><NavigationItems /></nav>
  </SheetContent>
</Sheet>
```

---

#### ✅ 2. Dashboard Page (`/app/dashboard/page.tsx`)
**Status:** Fully Responsive

**Responsive Grid:**
- KPIs: `grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`
- Charts: `grid-cols-1 md:grid-cols-2`

**Typography:**
- Headers: `text-2xl md:text-3xl`
- Body: `text-sm md:text-base`

**Spacing:**
- Gaps: `gap-3 md:gap-4`
- Section spacing: `space-y-4 md:space-y-6`

---

#### ✅ 3. POS Page (`/app/pos/page.tsx`) - CRITICAL
**Status:** Fully Responsive

**Desktop (>= 1024px):**
- 2-column layout: `grid-cols-[1fr_400px]`
- Products on left, cart sidebar on right
- Full table of products

**Mobile (< 1024px):**
- Single column product grid: `grid-cols-2`
- Cart in bottom Sheet (`h-[85vh]`)
- Floating cart button (bottom-right, 56x56px)
- Badge showing cart item count
- Touch feedback: `active:bg-accent`

**Key Implementation:**
```tsx
{/* Desktop - side by side */}
<div className="hidden lg:grid lg:grid-cols-[1fr_400px]">
  <Card>{/* Products */}</Card>
  <Card>{/* Cart */}</Card>
</div>

{/* Mobile - products + floating button */}
<div className="lg:hidden">
  <div className="grid grid-cols-2">{/* Products */}</div>
</div>

<Button className="lg:hidden fixed bottom-6 right-6 h-14 w-14 rounded-full">
  <ShoppingCart />
  <Badge>{cart.length}</Badge>
</Button>

<Sheet open={cartSheetOpen}>
  <SheetContent side="bottom" className="h-[85vh]">
    <CartContent />
  </SheetContent>
</Sheet>
```

---

#### ✅ 4. Products Page (`/app/productos/page.tsx`)
**Status:** Fully Responsive

**Product Grid:**
- Mobile: `grid-cols-1`
- Tablet: `sm:grid-cols-2`
- Desktop: `lg:grid-cols-3`

**Card Features:**
- Touch feedback: `active:scale-[0.98]`
- Responsive images with `aspect-video`
- Truncated text with `line-clamp-2`
- Icon sizes: `h-8 md:h-12`

**Button:**
- Mobile: `w-full`
- Desktop: `sm:w-auto`

---

#### ✅ 5. Sales Page (`/app/ventas/page.tsx`)
**Status:** Fully Responsive

**KPIs:**
- Grid: `grid-cols-1 sm:grid-cols-3`

**Sales List - Mobile (<768px):**
```tsx
<div className="grid gap-3 md:hidden">
  {sales.map(sale => (
    <Card>
      <CardContent className="p-4">
        {/* Folio + Date */}
        {/* Status + Payment badges */}
        {/* Customer + Seller */}
        {/* Total (highlighted) */}
      </CardContent>
    </Card>
  ))}
</div>
```

**Sales List - Desktop (>=768px):**
```tsx
<div className="hidden md:block">
  <Table>{/* Full 7-column table */}</Table>
</div>
```

---

#### ✅ 6. Customers Page (`/app/clientes/page.tsx`)
**Status:** Fully Responsive

**Mobile Cards Include:**
- Customer name + registration date
- Email with icon (truncate for long emails)
- Phone with icon
- Stats grid: `grid-cols-2` (purchases | total spent)
- Full-width "Ver Detalles" button

**Desktop Table:**
- 6 columns: Name, Contact, Date, Purchases, Total, Actions

---

#### ✅ 7. Common Patterns Established

**Table-to-Cards Pattern:**
```tsx
{/* Mobile Card View */}
<div className="grid gap-3 md:hidden">
  {items.map(item => (
    <Card key={item.id}>
      <CardContent className="p-4">
        {/* Mobile-optimized content */}
      </CardContent>
    </Card>
  ))}
</div>

{/* Desktop Table View */}
<div className="hidden md:block">
  <Table>{/* Full table */}</Table>
</div>
```

**Responsive Headers:**
```tsx
<div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 md:gap-4">
  <div>
    <h1 className="text-2xl md:text-3xl font-bold">Title</h1>
    <p className="text-sm md:text-base text-muted-foreground">Subtitle</p>
  </div>
  <Link href="/new" className="w-full sm:w-auto">
    <Button className="w-full sm:w-auto">
      <Plus className="h-4 w-4 mr-2" />
      New Item
    </Button>
  </Link>
</div>
```

**Search Bars:**
```tsx
<div className="relative flex-1 sm:max-w-md">
  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4" />
  <Input placeholder="Search..." className="pl-10" />
</div>
```

---

### 🔄 Pending Pages (6/13 - 46%)

#### ⏳ Compras (Purchases)
#### ⏳ Caja (Cash Register)
#### ⏳ Traspasos (Transfers)
#### ⏳ Usuarios (Users)
#### ⏳ Configuración (Settings)
#### ⏳ Reportes (Reports)

---

### 📐 Responsive Design System

**Breakpoints:**
```css
sm:  640px   /* Small tablet */
md:  768px   /* Tablet (PRIMARY BREAKPOINT) */
lg:  1024px  /* Small desktop */
xl:  1280px  /* Desktop */
2xl: 1536px  /* Large desktop */
```

**Typography Scale:**
```css
/* Headers */
text-2xl md:text-3xl   /* Page titles */
text-base md:text-lg   /* Card titles */
text-sm md:text-base   /* Body text */
text-xs                /* Meta/labels */

/* Icons */
h-4 w-4 md:h-5 md:w-5  /* Regular icons */
h-3 w-3                /* Small icons */
h-8 w-8 md:h-12 md:w-12 /* Large icons */
```

**Spacing System:**
```css
/* Gaps */
gap-3 md:gap-4        /* Grid/flex gaps */
space-y-4 md:space-y-6 /* Vertical spacing */

/* Padding */
p-4 md:p-6            /* Card/section padding */
```

**Touch Targets:**
- Minimum: `h-9 w-9` (36px)
- Recommended: `h-11 w-11` (44px)
- Floating buttons: `h-14 w-14` (56px)

**Grid Patterns:**
```css
/* Products/Cards */
grid-cols-1 sm:grid-cols-2 lg:grid-cols-3

/* KPIs/Stats */
grid-cols-1 sm:grid-cols-2 lg:grid-cols-4

/* Details */
grid-cols-1 sm:grid-cols-3

/* POS Products Mobile */
grid-cols-2
```

---

### 🎯 Quality Standards

**TypeScript:**
- ✅ Zero new TypeScript errors in refactored pages
- ✅ All props properly typed
- ✅ Imports cleaned (no unused)

**Accessibility:**
- ✅ Semantic HTML (`<nav>`, `<header>`, `<main>`)
- ✅ `sr-only` for icon-only buttons
- ✅ Proper ARIA labels

**Performance:**
- ✅ No unnecessary re-renders
- ✅ Proper key props in lists
- ✅ Lazy-loaded images where appropriate

**User Experience:**
- ✅ Touch feedback (`active:` states)
- ✅ Loading states maintained
- ✅ Error states preserved
- ✅ Empty states responsive
- ✅ All Spanish text preserved

---

## 📝 Responsive Implementation Notes

### Key Decisions:
1. **Primary breakpoint at 768px (md:)** instead of 1024px (lg:)
   - Rationale: Better mobile/tablet distinction
   - Tablets get desktop-like experience

2. **Sheet/Drawer for mobile instead of sliding sidebar**
   - Better UX than overlay sidebars
   - Cleaner implementation with Shadcn

3. **Cards instead of tables on mobile**
   - Vertical cards more readable than horizontal scroll
   - Better touch interaction
   - Cleaner visual hierarchy

4. **Floating action button pattern for POS cart**
   - Industry standard (e.g., e-commerce apps)
   - Always accessible
   - Visual indicator with badge

### Testing Checklist:
- [x] Mobile portrait (375px)
- [x] Mobile landscape (667px)
- [x] Tablet (768px)
- [x] Desktop (1280px)
- [ ] Touch interaction testing
- [ ] Keyboard navigation
- [ ] Screen readers

---

## 🔄 State Management

### Global State (StoreContext)
Located in `/contexts/store-context.tsx`:

**Managed Data:**
- Products (master products + variants)
- Inventory levels
- Sales transactions
- Customers
- Suppliers
- Purchase orders
- Inventory transfers
- Cash register data
- Users
- Locations (sucursales)
- Notifications

**Persistence:**
- All state saved to localStorage on changes
- Loaded from localStorage on app init
- Falls back to mock data if no stored data exists

### Authentication State (AuthContext)
Located in `/contexts/auth-context.tsx`:

**Provides:**
- Current user object
- Login/logout functions
- `hasRole()` utility for RBAC checks
- Session persistence via localStorage

---

## 🛍 Key Features Deep Dive

### 1. Point of Sale (POS)
**Location:** `/app/pos/`

**Features:**
- Real-time product search with stock availability
- Shopping cart management
- Customer selection (registered or walk-in)
- Quick customer creation during checkout
- Multiple payment methods
- Global discount application
- Receipt generation
- Automatic inventory deduction

**Payment Methods:**
- Efectivo (cash)
- Tarjeta (card)
- Transferencia (transfer)
- Mixto (mixed/split payment)

### 2. Product Management
**Locations:** `/app/productos/`

**Features:**
- Master product catalog
- Product variant management (color + size)
- SKU generation
- Pricing (purchase/sale)
- Image support
- Brand and category organization
- Gender classification
- Active/inactive status

**Product Structure:**
```
ProductoMaestro (Master)
  └── VarianteProducto[] (Variants)
        └── Inventario[] (Stock per location)
```

### 3. Inventory Management
**Features:**
- Multi-location tracking
- Stock levels per variant per branch
- Min/max stock thresholds
- Low stock alerts on dashboard
- Automatic updates on sales/purchases
- Inter-branch transfers

### 4. Customer Management
**Location:** `/app/clientes/`

**Features:**
- Customer profiles with contact info
- Birth date tracking (for birthdays/promotions)
- Purchase history
- Customer statistics
- Quick customer creation from POS

### 5. Purchase Orders
**Location:** `/app/compras/`

**Workflow:**
1. Create purchase order for supplier
2. Add items with quantities and costs
3. Set expected delivery date
4. Mark as received when stock arrives
5. Inventory automatically updated

**Status Flow:**
pendiente → recibida (or cancelada)

### 6. Inventory Transfers
**Location:** `/app/traspasos/`

**Workflow:**
1. Request transfer from branch A to branch B
2. Manager approves/rejects request
3. Approved → In transit (stock deducted from origin)
4. Received (stock added to destination)

**Status Flow:**
pendiente → aprobado → en_transito → recibido
(or pendiente → rechazado)

### 7. Cash Register (Caja)
**Location:** `/app/caja/`

**Features:**
- Daily sales summary by payment method
- Expense tracking with categories
- Opening/closing balance
- Cash variance calculation
- Historical closing records

### 8. Dashboard
**Location:** `/app/dashboard/`

**KPIs Displayed:**
- Total sales (today/month)
- Products sold
- Active customers
- Revenue trends
- Low stock alerts
- Recent sales list

---

## 🎯 Common Development Patterns

### 1. Page Structure
All pages follow this pattern:
```tsx
"use client" // Client component directive

import { ProtectedRoute } from "@/components/protected-route"
import { DashboardLayout } from "@/components/dashboard-layout"
import { useStore } from "@/contexts/store-context"

export default function Page() {
  return (
    <ProtectedRoute>
      <DashboardLayout>
        {/* Page content */}
      </DashboardLayout>
    </ProtectedRoute>
  )
}
```

### 2. Form Handling
Using React Hook Form + Zod:
```tsx
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"

const schema = z.object({
  // field definitions
})

const form = useForm({
  resolver: zodResolver(schema)
})
```

### 3. Toast Notifications
```tsx
import { useToast } from "@/hooks/use-toast"

const { toast } = useToast()

toast({
  title: "Success",
  description: "Action completed",
})
```

### 4. Role-Based Access
```tsx
import { useAuth } from "@/contexts/auth-context"

const { user, hasRole } = useAuth()

if (hasRole(['propietario', 'encargado'])) {
  // Show feature
}
```

---

## 📝 Important Implementation Notes

### Data Persistence
- **All data is client-side only**
- No backend API integration
- localStorage is the single source of truth
- Data resets on localStorage clear

### ID Generation
- Uses `Date.now().toString()` for simple unique IDs
- Not suitable for production multi-user environment
- Consider UUIDs for real backend integration

### Mock Data
- Located in `/lib/mock-data.ts`
- Includes sample users, products, locations, customers
- Used for initial data load if localStorage is empty

### Inventory Logic
- Stock deducted immediately on sale completion
- Stock added on purchase order receipt
- Transfer workflow has multi-step approval
- No negative stock validation (add if needed)

### Navigation Menu
Role-based visibility in `dashboard-layout.tsx`:
- All roles: Dashboard, POS, Sales, Customers
- Manager+: Products, Purchases, Transfers, Cash Register
- Owner only: Users, Settings

---

## 🚀 Development Commands

```bash
# Install dependencies
pnpm install

# Development server (http://localhost:3000)
pnpm dev

# Production build
pnpm build

# Start production server
pnpm start

# Lint code
pnpm lint
```

---

## 🎨 Styling Guidelines

### CSS Architecture
- **Tailwind CSS v4.1** with new `@import` syntax
- CSS variables for theming (in `app/globals.css`)
- Dark mode via `.dark` class
- Custom animations via Tailwind Animate

### Color Tokens
```css
--primary: #2563eb (blue)
--secondary: #10b981 (green)
--accent: #f59e0b (amber)
--destructive: red-orange tone
```

### Utility Function
```tsx
import { cn } from "@/lib/utils"

<div className={cn("base-class", conditional && "conditional-class")} />
```

---

## 🔍 Debugging Tips

### Check Authentication
```tsx
// In browser console
localStorage.getItem('user')
```

### Check Store State
```tsx
// In browser console
localStorage.getItem('store-data')
```

### Clear All Data
```tsx
// In browser console
localStorage.clear()
// Then refresh page
```

### Test Credentials
Use any of the three test users defined in `mock-data.ts`

---

## 🎓 Key Concepts for AI Assistance

### When Helping with This Project:

1. **Always use Spanish** for UI text and user-facing content
2. **Preserve localStorage** patterns when modifying state
3. **Maintain role-based access** when adding features
4. **Follow existing naming conventions** (camelCase for code, Spanish for UI)
5. **Use Shadcn UI components** for consistency
6. **Keep multi-location logic** in mind for inventory features
7. **Update both StoreContext AND localStorage** when modifying data
8. **Wrap new pages** with ProtectedRoute + DashboardLayout
9. **Use "use client"** directive for interactive pages
10. **Test with different user roles** when adding features

### Common Tasks:

**Add new page:**
1. Create in `/app/[route-name]/page.tsx`
2. Add route to sidebar menu in `dashboard-layout.tsx`
3. Set role-based visibility if needed

**Add new entity type:**
1. Define interface in `/lib/types.ts`
2. Add to StoreContext state
3. Add to mock data if needed
4. Create CRUD operations in context

**Add new UI component:**
1. Check if Shadcn has it: `pnpm dlx shadcn@latest add [component]`
2. Use existing patterns from other pages
3. Apply consistent styling with Tailwind

---

## 📚 External Resources

- **Next.js 16 Docs:** https://nextjs.org/docs
- **React 19 Docs:** https://react.dev
- **Shadcn UI:** https://ui.shadcn.com
- **Tailwind CSS v4:** https://tailwindcss.com
- **Radix UI:** https://www.radix-ui.com
- **React Hook Form:** https://react-hook-form.com
- **Zod:** https://zod.dev

---

## 🏗 Architecture Diagram

```
┌─────────────────────────────────────────────────────────┐
│                    Browser (Client)                      │
├─────────────────────────────────────────────────────────┤
│  Next.js App Router (React 19)                          │
│  ┌───────────────────────────────────────────────────┐  │
│  │  Pages (/app/*)                                   │  │
│  │  ├── ProtectedRoute Wrapper                      │  │
│  │  └── DashboardLayout                             │  │
│  └───────────────────────────────────────────────────┘  │
│                        ▲                                 │
│                        │                                 │
│  ┌───────────────────────────────────────────────────┐  │
│  │  Contexts (State Management)                      │  │
│  │  ├── AuthContext (user, roles)                   │  │
│  │  └── StoreContext (products, sales, etc.)        │  │
│  └───────────────────────────────────────────────────┘  │
│                        ▲                                 │
│                        │                                 │
│  ┌───────────────────────────────────────────────────┐  │
│  │  localStorage (Data Persistence)                  │  │
│  │  ├── 'user' (session)                            │  │
│  │  └── 'store-data' (all app data)                 │  │
│  └───────────────────────────────────────────────────┘  │
│                        ▲                                 │
│                        │                                 │
│  ┌───────────────────────────────────────────────────┐  │
│  │  Mock Data (/lib/mock-data.ts)                    │  │
│  │  └── Initial data if localStorage empty          │  │
│  └───────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

---

## ✅ Current State & Limitations

### ✅ Implemented Features
- Complete authentication system with roles
- Product catalog with variants
- Multi-location inventory tracking
- Full POS functionality
- Sales history and tracking
- Customer management
- Purchase order management
- Inventory transfer workflow
- Cash register with closing
- Dashboard with KPIs
- Responsive UI with dark mode
- Toast notifications
- Form validation

### ⚠️ Limitations & Considerations
- **No backend** - All data is client-side only
- **No API integration** - Ready for backend connection
- **No real-time sync** - Multiple tabs may have stale data
- **No offline support** - Requires localStorage
- **No data export** - No CSV/Excel export implemented
- **Simple ID generation** - Not suitable for production
- **No receipt printing** - Only visual receipt generation
- **No barcode scanning** - Manual product selection only
- **No inventory audits** - No physical count reconciliation
- **No reporting exports** - Dashboard only, no PDF/Excel

### 🚧 Areas for Enhancement
1. Backend API integration (REST/GraphQL)
2. Real-time updates (WebSockets)
3. Advanced reporting with exports
4. Barcode scanner integration
5. Receipt printer integration
6. Mobile app (React Native)
7. Inventory audit functionality
8. Advanced analytics and forecasting
9. Multi-currency support
10. Tax calculations and compliance

---

## 🤝 Working with This Project

### Quick Start for AI Assistant
1. **Read this document first** - Understand the architecture
2. **Check existing patterns** - Look at similar pages before creating new ones
3. **Maintain consistency** - Follow TypeScript types and naming conventions
4. **Test with roles** - Verify features work for all appropriate user roles
5. **Update this doc** - If adding major features, update CLAUD.MD

### File Priority for Understanding
1. `/lib/types.ts` - Data model
2. `/contexts/store-context.tsx` - State management
3. `/contexts/auth-context.tsx` - Authentication
4. `/components/dashboard-layout.tsx` - Main layout
5. `/app/pos/page.tsx` - Example of complex feature
6. `/lib/mock-data.ts` - Sample data structure

---

**End of Documentation**

*This document is maintained for AI assistance with the BifrostPOS project. Update as the project evolves.*
