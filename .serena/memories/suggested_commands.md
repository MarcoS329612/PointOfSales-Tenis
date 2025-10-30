# BifrostPOS - Suggested Commands

## Package Management
```bash
# Install dependencies
pnpm install

# Add a new package
pnpm add <package-name>

# Add a dev dependency
pnpm add -D <package-name>

# Remove a package
pnpm remove <package-name>
```

## Development
```bash
# Start development server (http://localhost:3000)
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start

# Run linting
pnpm lint
```

## TypeScript
```bash
# Type check without building
pnpm tsc --noEmit
```

## Testing (Not yet configured)
```bash
# When vitest is installed:
# pnpm test
# pnpm test:watch
# pnpm test:ui
```

## Git Operations (Standard)
```bash
# Status
git status

# Stage changes
git add .

# Commit
git commit -m "message"

# Push
git push
```

## File Operations (Linux)
```bash
# List files
ls -la

# Find files
find . -name "*.tsx"

# Search in files
grep -r "searchterm" .

# View file
cat filename.txt

# Change directory
cd /path/to/directory
```

## Next.js Specific
```bash
# Clear Next.js cache
rm -rf .next

# Clear all caches and reinstall
rm -rf .next node_modules pnpm-lock.yaml && pnpm install
```

## Shadcn UI
```bash
# Add a new Shadcn component
npx shadcn@latest add <component-name>

# Example:
npx shadcn@latest add button
```

## Port Management
```bash
# Kill process on port 3000 (if stuck)
lsof -ti:3000 | xargs kill -9
```

## Common Workflows

### Starting Development
```bash
pnpm install  # First time only
pnpm dev      # Start dev server
```

### Adding a New Feature
```bash
# 1. Create branch (if using git)
git checkout -b feature/new-feature

# 2. Make changes
# 3. Test locally
pnpm dev

# 4. Check for TypeScript errors
pnpm tsc --noEmit

# 5. Lint
pnpm lint

# 6. Build to verify
pnpm build
```

### Troubleshooting
```bash
# Clear cache and rebuild
rm -rf .next && pnpm dev

# Reinstall dependencies
rm -rf node_modules pnpm-lock.yaml && pnpm install
```
