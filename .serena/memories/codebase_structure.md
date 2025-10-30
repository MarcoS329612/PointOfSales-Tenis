# BifrostPOS - Codebase Structure

## Directory Organization

```
BifrostPOS/
├── app/                      # Next.js App Router pages
│   ├── login/               # Authentication page
│   ├── dashboard/           # Main dashboard with KPIs
│   ├── productos/           # Product catalog management
│   ├── pos/                 # Point of Sale interface
│   ├── ventas/              # Sales history
│   ├── clientes/            # Customer management
│   ├── compras/             # Purchase orders
│   ├── caja/                # Cash register
│   ├── traspasos/           # Inventory transfers
│   ├── reportes/            # Reports & analytics
│   ├── usuarios/            # User management
│   ├── configuracion/       # System settings
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Home/landing page
│   └── globals.css          # Global styles
│
├── components/
│   ├── ui/                  # 56 Shadcn UI components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── dialog.tsx
│   │   ├── drawer.tsx
│   │   ├── sheet.tsx
│   │   ├── table.tsx
│   │   ├── form.tsx
│   │   ├── input.tsx
│   │   ├── select.tsx
│   │   └── ... (50+ more)
│   │
│   ├── dashboard-layout.tsx    # Main app layout with sidebar
│   ├── protected-route.tsx     # Auth guard wrapper
│   └── theme-provider.tsx      # Theme configuration
│
├── contexts/
│   ├── auth-context.tsx        # User authentication state
│   └── store-context.tsx       # Global app state (products, sales, etc.)
│
├── hooks/
│   ├── use-mobile.ts           # Responsive viewport detection (768px breakpoint)
│   └── use-toast.ts            # Toast notifications
│
├── lib/
│   ├── types.ts                # TypeScript interfaces & types
│   ├── utils.ts                # Utility functions (cn, etc.)
│   └── mock-data.ts            # Mock data generators
│
├── styles/                     # Additional stylesheets (if any)
├── public/                     # Static assets
├── .next/                      # Next.js build output
├── node_modules/               # Dependencies
│
├── package.json                # Dependencies and scripts
├── tsconfig.json               # TypeScript configuration
├── next.config.mjs             # Next.js configuration
├── postcss.config.mjs          # PostCSS configuration
├── components.json             # Shadcn UI configuration
├── CLAUDE.MD                   # Project documentation for AI
└── pnpm-lock.yaml              # Lockfile
```

## Key Architectural Patterns

### App Router Structure
- Each directory in `app/` is a route (Next.js 16 App Router)
- `page.tsx` = the page component for that route
- `layout.tsx` = shared layout wrapper

### Component Organization
- **UI components**: Reusable, styled components in `components/ui/`
- **Layout components**: App-wide layouts in `components/`
- **Page components**: Route-specific components in `app/[route]/`

### State Management
- **AuthContext**: User authentication, login/logout, role checking
- **StoreContext**: Global app data (products, sales, customers, inventory, etc.)
- **localStorage**: Persistence layer for all data

### Routing & Navigation
- Client-side routing via Next.js Link
- Role-based navigation filtering in DashboardLayout
- Protected routes wrapped with ProtectedRoute component
