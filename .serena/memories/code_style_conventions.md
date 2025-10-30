# BifrostPOS - Code Style & Conventions

## Language & Naming
- **UI Language**: Spanish (all user-facing text)
- **Code**: English variable names, Spanish entity/business terms

## TypeScript Conventions

### Type Definitions
- **Interfaces for objects**: `interface User { ... }`
- **Type aliases for unions**: `type UserRole = "propietario" | "encargado" | "vendedor"`
- **Explicit types for props**: Always type React component props

### Naming Conventions
- **Components**: PascalCase (`DashboardLayout`, `ProductCard`)
- **Files**: kebab-case for pages, PascalCase for components (`dashboard-layout.tsx`)
- **Functions**: camelCase (`handleLogout`, `addProducto`)
- **Constants**: UPPER_SNAKE_CASE (`MOBILE_BREAKPOINT`)
- **Interfaces**: PascalCase with descriptive names (`ProductoMaestro`, `VarianteProducto`)

## Component Structure

### Client Components
- Always include `"use client"` directive at top for interactive components
- Use React hooks (useState, useEffect, etc.)

### Component Organization
```tsx
"use client"

// 1. Imports (external first, then internal)
import React from "react"
import { Button } from "@/components/ui/button"

// 2. Type definitions
interface MyComponentProps {
  title: string
}

// 3. Component definition
export function MyComponent({ title }: MyComponentProps) {
  // 4. Hooks
  const [state, setState] = useState()
  
  // 5. Event handlers
  const handleClick = () => { ... }
  
  // 6. Render
  return <div>...</div>
}
```

## Styling Conventions

### Tailwind CSS
- **Mobile-first approach**: Base styles for mobile, use breakpoints for larger screens
- **Breakpoints**: `sm:640px`, `md:768px`, `lg:1024px`, `xl:1280px`, `2xl:1536px`
- **Utility function**: Use `cn()` from `@/lib/utils` for conditional classes

### Common Patterns
```tsx
// Responsive visibility
<div className="hidden md:block">Desktop only</div>
<div className="block md:hidden">Mobile only</div>

// Responsive layout
<div className="flex flex-col md:flex-row gap-4">

// Responsive grid
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

// Conditional classes
<Button className={cn("base-classes", isActive && "active-classes")}>
```

## Form Handling
- **React Hook Form** for form state
- **Zod schemas** for validation
- **@hookform/resolvers/zod** for integration

## State Management
- **Context API** for global state (AuthContext, StoreContext)
- **useState** for local component state
- **localStorage** for persistence

## Import Paths
- Use `@/` alias for absolute imports from root
- Example: `import { Button } from "@/components/ui/button"`

## Spanish Business Terms (Preserve in code)
- `sucursal` = branch/location
- `producto` = product
- `venta` = sale
- `compra` = purchase
- `traspaso` = transfer
- `caja` = cash register
- `cliente` = customer
- `usuario` = user
- `encargado` = manager
- `propietario` = owner
- `vendedor` = salesperson
- `talla` = size

## Error Handling
- Toast notifications for user feedback
- Console errors for development debugging

## No Emojis
- Do not use emojis in code, comments, or UI strings
- Keep code professional and clean
