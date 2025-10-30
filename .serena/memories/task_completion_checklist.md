# BifrostPOS - Task Completion Checklist

When completing a development task, follow this checklist to ensure quality:

## 1. Code Quality
- [ ] TypeScript compiles without errors: `pnpm tsc --noEmit`
- [ ] ESLint passes: `pnpm lint`
- [ ] All imports are correct and use `@/` alias
- [ ] No unused imports or variables
- [ ] Proper TypeScript types for all props and functions

## 2. Functionality
- [ ] Feature works as expected
- [ ] All edge cases handled
- [ ] Error states properly displayed
- [ ] Loading states implemented where needed
- [ ] Success/error toast notifications added

## 3. UI/UX
- [ ] Spanish language preserved in all UI text
- [ ] Responsive design implemented (mobile, tablet, desktop)
- [ ] Touch targets minimum 44x44px on mobile
- [ ] No horizontal overflow on any viewport
- [ ] Proper spacing and alignment
- [ ] Consistent with existing design patterns

## 4. Responsive Design (Critical)
- [ ] Tested at 375px (mobile portrait)
- [ ] Tested at 768px (tablet)
- [ ] Tested at 1280px (desktop)
- [ ] Tables convert to cards on mobile (<768px)
- [ ] Modals use Drawer on mobile, Dialog on desktop
- [ ] Forms are touch-friendly on mobile
- [ ] Navigation works on all viewports

## 5. State Management
- [ ] State updates correctly in context
- [ ] localStorage persistence works
- [ ] No unnecessary re-renders
- [ ] Proper cleanup in useEffect hooks

## 6. Accessibility
- [ ] Semantic HTML elements used
- [ ] Proper aria labels where needed
- [ ] Keyboard navigation works
- [ ] Focus states visible

## 7. Performance
- [ ] No console errors in browser
- [ ] No console warnings (React keys, etc.)
- [ ] Images optimized and lazy-loaded if needed
- [ ] Large lists virtualized if >100 items

## 8. Code Organization
- [ ] Component follows project structure conventions
- [ ] Business logic separated from UI
- [ ] Reusable code extracted to utilities
- [ ] Proper file naming (kebab-case or PascalCase)

## 9. Spanish Business Terms
- [ ] All Spanish business terms preserved:
  - sucursal, producto, venta, compra, traspaso
  - caja, cliente, usuario, talla
  - propietario, encargado, vendedor

## 10. Testing (When test suite is implemented)
- [ ] Unit tests pass: `pnpm test`
- [ ] Integration tests pass
- [ ] E2E tests pass (if applicable)
- [ ] Test coverage meets requirements

## 11. Build & Deploy Readiness
- [ ] Production build succeeds: `pnpm build`
- [ ] No build warnings
- [ ] Bundle size reasonable

## 12. Documentation (If needed)
- [ ] Complex logic commented
- [ ] Props documented with JSDoc (if complex)
- [ ] README updated if new setup required
- [ ] CLAUDE.MD updated if architecture changed

## Quick Verification Commands

```bash
# Full verification sequence
pnpm tsc --noEmit && \
pnpm lint && \
pnpm build && \
echo "✓ All checks passed!"
```

## Before Marking Task Complete
1. Run verification commands above
2. Manual test in browser at all breakpoints
3. Check browser console for errors
4. Verify Spanish text preserved
5. Confirm no functionality broken
