# Vue 3 Design Patterns Demo

A comprehensive demonstration of advanced Vue 3 component design patterns including branching components, slots & template props, and form component patterns. This project showcases best practices for building scalable, maintainable Vue applications with TypeScript.

## 🎯 Project Overview

This application demonstrates three core Vue.js design patterns:

1. **Branching Component Pattern** - Conditional rendering strategies for different component states
2. **Slots & Template Props Pattern** - Flexible component composition with customizable content
3. **Form Component Pattern** - Two approaches to form handling (basic and validation-based)

## ✨ Features

- 🎨 **Modern UI Components** - Built with Tailwind CSS v4 and custom UI components
- 🔒 **Type Safety** - Full TypeScript support with strict type checking
- ✅ **Form Validation** - Advanced form validation using Zod and VeeValidate
- 🛡️ **Error Handling** - Global error boundaries to prevent app crashes
- 🎭 **Component Patterns** - Real-world examples of Vue composition patterns
- 🚀 **Hot Module Replacement** - Fast development with Vite
- 📱 **Responsive Design** - Mobile-first approach with Tailwind CSS

## 🛠️ Tech Stack

### Core

- **Vue 3.5.22** - Progressive JavaScript framework
- **TypeScript 5.9** - Type-safe development
- **Vite 7.1** - Next-generation frontend tooling
- **Vue Router 4.6** - Official routing library

### UI & Styling

- **Tailwind CSS 4.1** - Utility-first CSS framework
- **Reka UI 2.6** - Unstyled, accessible components
- **Class Variance Authority** - CSS variant management
- **Lucide Vue Next** - Beautiful icon set

### Form Handling

- **VeeValidate 4.15** - Form validation library
- **Zod 4.1** - TypeScript-first schema validation
- **@vee-validate/zod** - Zod integration for VeeValidate

### State Management

- **Pinia 3.0** - Intuitive state management
- **VueUse 14.0** - Collection of essential Vue composition utilities

### Development Tools

- **ESLint** - Code linting with Vue-specific rules
- **Prettier** - Code formatting
- **Oxlint** - Fast JavaScript linter
- **Vue DevTools** - Browser extension for debugging

## 📁 Project Structure

```
design-pattern/
├── src/
│   ├── componentfolder/          # Reusable components
│   │   ├── AppButton/            # Button with loading states
│   │   ├── FormComponent/        # Form pattern implementations
│   │   │   ├── UseForm.vue       # Basic form pattern
│   │   │   └── UseFormWithZod.vue # Form with Zod validation
│   │   ├── GithubCards/          # GitHub profile card examples
│   │   └── NavBar.vue            # Navigation component
│   ├── components/               # Base UI components
│   │   ├── ui/                   # Reusable UI elements
│   │   │   ├── avatar/
│   │   │   ├── button/
│   │   │   ├── form/
│   │   │   ├── input/
│   │   │   ├── skeleton/
│   │   │   └── spinner/
│   │   └── ErrorBoundary.vue     # Error handling wrapper
│   ├── pages/                    # Route pages
│   │   ├── 2-branching-component.vue
│   │   ├── 3-slots-and-template-props.vue
│   │   └── 4-form-component-pattern.vue
│   ├── router/                   # Vue Router configuration
│   ├── stores/                   # Pinia state stores
│   ├── style/                    # Global styles
│   ├── lib/                      # Utility functions
│   ├── App.vue                   # Root component
│   └── main.ts                   # Application entry point
├── components/                   # Root-level components (legacy)
├── public/                       # Static assets
└── package.json                  # Dependencies and scripts
```

## 🚀 Getting Started

### Prerequisites

- **Node.js**: `^20.19.0` or `>=22.12.0`
- **Package Manager**: pnpm (recommended), npm, or yarn

### Installation

1. **Clone the repository**

   ```sh
   git clone <repository-url>
   cd design-pattern
   ```

2. **Install dependencies**

   ```sh
   pnpm install
   ```

3. **Start development server**

   ```sh
   pnpm dev
   ```

   The application will be available at `http://localhost:5173`

### Available Scripts

```sh
# Development
pnpm dev              # Start dev server with hot reload

# Building
pnpm build            # Type-check and build for production
pnpm build-only       # Build without type checking
pnpm preview          # Preview production build locally

# Code Quality
pnpm lint             # Run all linters
pnpm lint:eslint      # Run ESLint
pnpm lint:oxlint      # Run Oxlint
pnpm format           # Format code with Prettier
pnpm type-check       # Run TypeScript type checking
```

## 📚 Design Patterns Explained

### 1. Branching Component Pattern

**Location**: `src/pages/2-branching-component.vue`

Demonstrates conditional rendering based on component state. Features:

- Loading states with skeleton screens
- Data fetching from GitHub API
- Error handling
- Conditional UI rendering

**Components Used**:

- `GithubCardBefore.vue` - Shows all states in one component
- `GithubCardAfter.vue` - Separates concerns into child components

### 2. Slots & Template Props Pattern

**Location**: `src/pages/3-slots-and-template-props.vue`

Shows how to build flexible, reusable components using slots. Features:

- **State Props**: Reactive state management (`loading`)
- **Configuration Props**: Component customization (`outline`)
- **Template Props/Slots**: Custom content insertion

**Key Concepts**:

```vue
<AppButton :loading="loading" :outline="true">
  Custom Button Text
</AppButton>
```

### 3. Form Component Pattern

**Location**: `src/pages/4-form-component-pattern.vue`

Two implementations demonstrating form handling approaches:

#### Basic Form (`UseForm.vue`)

- Simple HTML5 validation
- `defineModel()` for v-model binding
- Object cloning to prevent reference mutations
- Lightweight with no dependencies

#### Advanced Form (`UseFormWithZod.vue`)

- Zod schema validation
- VeeValidate integration
- Custom error messages
- Type-safe validation
- Professional UX with field-level errors

**Key Pattern - Object Cloning**:

```typescript
const clone = (value: unknown) => {
  if (!value) return null
  return JSON.parse(JSON.stringify(value))
}
```

Why? Objects are passed by reference in JavaScript. Cloning prevents unintended mutations of parent component data.

## 🛡️ Error Handling

The application includes a comprehensive error handling system:

- **Error Boundary Component** (`ErrorBoundary.vue`) - Catches child component errors
- **Global Error Handler** (`main.ts`) - Catches unhandled errors app-wide
- **Router Error Handler** (`router/index.ts`) - Handles navigation errors

This prevents one broken component from crashing the entire application.

## 🎨 UI Components

Custom UI components built on Reka UI:

- **Avatar** - User profile pictures with fallbacks
- **Button** - Variants (default, outline, ghost, etc.)
- **Form** - Field, Label, Message, Control components
- **Input** - Styled text inputs
- **Skeleton** - Loading placeholders
- **Spinner** - Loading indicators

All components are fully typed and customizable via props.

## 🔧 Configuration

### Path Aliases

TypeScript and Vite are configured with path aliases:

```typescript
// Use @ for src directory
import Component from '@/components/Component.vue'

// Use ~ for root directory (when needed)
import UI from '~/components/ui/button'
```

### TypeScript Configuration

- `tsconfig.json` - Base configuration
- `tsconfig.app.json` - Application-specific config
- `tsconfig.node.json` - Node.js environment config

## 🌐 Recommended IDE Setup

### Editor

[Visual Studio Code](https://code.visualstudio.com/) with extensions:

- [Vue Official (Volar)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) - ⚠️ Disable Vetur if installed
- [TypeScript Vue Plugin](https://marketplace.visualstudio.com/items?itemName=Vue.vscode-typescript-vue-plugin)
- [ESLint](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint)
- [Prettier](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode)
- [Tailwind CSS IntelliSense](https://marketplace.visualstudio.com/items?itemName=bradlc.vscode-tailwindcss)

### Browser DevTools

**Chrome/Edge/Brave**:

- [Vue.js DevTools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
- [Enable Custom Object Formatters](http://bit.ly/object-formatters)

**Firefox**:

- [Vue.js DevTools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
- [Enable Custom Object Formatters](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

## 📖 Learning Resources

- [Vue 3 Documentation](https://vuejs.org/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Vite Documentation](https://vite.dev/)
- [VeeValidate Guide](https://vee-validate.logaretm.com/v4/)
- [Zod Documentation](https://zod.dev/)
- [Tailwind CSS Docs](https://tailwindcss.com/)

## 🤝 Contributing

Contributions are welcome! Please ensure:

1. Code passes all linting checks (`pnpm lint`)
2. TypeScript types are correct (`pnpm type-check`)
3. Code is formatted (`pnpm format`)
4. Application builds successfully (`pnpm build`)

## 📝 License

This project is for educational purposes.

## 👤 Author

Mariam Alli

---

Built with ❤️ using Vue 3, TypeScript, and Vite
