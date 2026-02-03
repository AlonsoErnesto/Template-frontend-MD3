# Template Frontend Next.js - Material Design 3

Template de Next.js con **Feature-Based Architecture** y Material Design 3.

## 📋 Tabla de Contenidos

- [Estructura del Proyecto](#estructura-del-proyecto)
- [Instalación](#instalación)
- [Uso](#uso)
- [Arquitectura](#arquitectura)
- [Ejemplos](#ejemplos)
- [Convenciones](#convenciones)

## 🏗️ Estructura del Proyecto

```
template-material-design-3/
├── app/                    # Next.js App Router
├── src/                    # Código fuente
│   ├── features/          # Características del negocio
│   ├── shared/            # Componentes compartidos
│   ├── core/              # Funcionalidad central
│   ├── lib/               # Integraciones externas
│   ├── styles/            # Estilos y temas
│   ├── assets/            # Recursos estáticos
│   ├── config/            # Configuraciones
│   ├── constants/         # Constantes globales
│   ├── types/             # Tipos TypeScript
│   ├── hooks/             # Hooks globales
│   └── utils/             # Utilidades globales
├── public/                # Archivos públicos
└── ARCHITECTURE.md        # Documentación de arquitectura
```

## 📦 Instalación

```bash
# Instalar dependencias
pnpm install

# Ejecutar en desarrollo
pnpm dev

# Compilar para producción
pnpm build

# Ejecutar en producción
pnpm start
```

## 🚀 Uso

### Crear una Nueva Feature

```bash
# Estructura de una feature
src/features/mi-feature/
├── components/        # Componentes React
├── hooks/            # Hooks personalizados
├── services/         # Lógica de negocio y API
├── types/            # Tipos TypeScript
├── utils/            # Utilidades
├── constants/        # Constantes
└── index.ts          # Barrel export
```

### Ejemplo de Feature

```typescript
// src/features/products/services/productService.ts
export const productService = {
  async getProducts() {
    // Lógica para obtener productos
  },

  async getProductById(id: string) {
    // Lógica para obtener un producto
  }
};

// src/features/products/components/ProductList.tsx
import { useProducts } from '../hooks/useProducts';

export function ProductList() {
  const { products, loading } = useProducts();

  if (loading) return <div>Cargando...</div>;

  return (
    <div>
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

// src/features/products/hooks/useProducts.ts
import { useState, useEffect } from 'react';
import { productService } from '../services/productService';

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    productService.getProducts()
      .then(setProducts)
      .finally(() => setLoading(false));
  }, []);

  return { products, loading };
}

// src/features/products/index.ts
export * from './components/ProductList';
export * from './hooks/useProducts';
export * from './services/productService';
```

### Usar Componentes Compartidos

```typescript
// src/shared/components/ui/Button.tsx
export interface ButtonProps {
  variant?: 'filled' | 'outlined' | 'text';
  children: React.ReactNode;
  onClick?: () => void;
}

export function Button({ variant = 'filled', children, onClick }: ButtonProps) {
  return (
    <button className={`btn btn-${variant}`} onClick={onClick}>
      {children}
    </button>
  );
}

// Uso en una feature
import { Button } from '@/shared/components';

export function MyComponent() {
  return <Button variant="filled">Click me</Button>;
}
```

## 🏛️ Arquitectura

Este proyecto sigue **Feature-Based Architecture**. Para más detalles, consulta [ARCHITECTURE.md](./ARCHITECTURE.md).

### Principios Clave

1. **Separación por Características**: Cada feature es autocontenida
2. **Reutilización**: Componentes compartidos en `shared/`
3. **Escalabilidad**: Fácil agregar nuevas features
4. **Mantenibilidad**: Código relacionado junto
5. **Testabilidad**: Features independientes

### Flujo de Dependencias

```
Features → Shared → Core → Lib
```

## 📝 Ejemplos

### Ejemplo 1: Feature de Autenticación

```typescript
// src/features/auth/services/authService.ts
export const authService = {
  async login(email: string, password: string) {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });
    return response.json();
  },

  async logout() {
    await fetch('/api/auth/logout', { method: 'POST' });
  }
};

// src/features/auth/hooks/useAuth.ts
import { useState } from 'react';
import { authService } from '../services/authService';

export function useAuth() {
  const [user, setUser] = useState(null);

  const login = async (email: string, password: string) => {
    const userData = await authService.login(email, password);
    setUser(userData);
  };

  const logout = async () => {
    await authService.logout();
    setUser(null);
  };

  return { user, login, logout };
}

// src/features/auth/components/LoginForm.tsx
import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { Button } from '@/shared/components';

export function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await login(email, password);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <Button type="submit">Login</Button>
    </form>
  );
}
```

### Ejemplo 2: Componente Compartido

```typescript
// src/shared/components/ui/Card.tsx
export interface CardProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
}

export function Card({ title, children, className = '' }: CardProps) {
  return (
    <div className={`card ${className}`}>
      {title && <h3 className="card-title">{title}</h3>}
      <div className="card-content">{children}</div>
    </div>
  );
}

// src/shared/components/ui/index.ts
export * from './Card';
export * from './Button';
export * from './Input';

// Uso
import { Card, Button } from '@/shared/components';

export function MyFeature() {
  return (
    <Card title="Mi Tarjeta">
      <p>Contenido de la tarjeta</p>
      <Button>Acción</Button>
    </Card>
  );
}
```

### Ejemplo 3: Hook Compartido

```typescript
// src/shared/hooks/useLocalStorage.ts
import { useState, useEffect } from 'react';

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    if (typeof window === 'undefined') return initialValue;

    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : initialValue;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue] as const;
}

// Uso en una feature
import { useLocalStorage } from '@/shared/hooks';

export function MyComponent() {
  const [theme, setTheme] = useLocalStorage('theme', 'light');

  return (
    <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
      Toggle Theme (Current: {theme})
    </button>
  );
}
```

## 🎨 Convenciones

### Nombres de Archivos

- **Componentes**: `PascalCase.tsx` → `Button.tsx`, `UserProfile.tsx`
- **Hooks**: `camelCase.ts` con prefijo `use` → `useAuth.ts`, `useProducts.ts`
- **Utilidades**: `camelCase.ts` → `formatDate.ts`, `validateEmail.ts`
- **Tipos**: `PascalCase.ts` o `types.ts` → `User.ts`, `types.ts`
- **Constantes**: `UPPER_SNAKE_CASE.ts` → `API_ENDPOINTS.ts`, `constants.ts`

### Nombres de Carpetas

- Usar `kebab-case` → `user-profile/`, `product-list/`

### Imports

```typescript
// ✅ Correcto - Usar alias de path
import { Button } from '@/shared/components';
import { useAuth } from '@/features/auth';

// ❌ Incorrecto - Imports relativos largos
import { Button } from '../../../shared/components/ui/Button';
```

### Estructura de Componentes

```typescript
// 1. Imports
import { useState } from 'react';
import { Button } from '@/shared/components';

// 2. Types/Interfaces
interface MyComponentProps {
  title: string;
  onSubmit: () => void;
}

// 3. Component
export function MyComponent({ title, onSubmit }: MyComponentProps) {
  // 3.1 Hooks
  const [value, setValue] = useState('');

  // 3.2 Handlers
  const handleClick = () => {
    onSubmit();
  };

  // 3.3 Render
  return (
    <div>
      <h1>{title}</h1>
      <Button onClick={handleClick}>Submit</Button>
    </div>
  );
}
```

## 📚 Recursos

- [Documentación de Arquitectura](./ARCHITECTURE.md)
- [Next.js Documentation](https://nextjs.org/docs)
- [Material Design 3](https://m3.material.io/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)

## 📄 Licencia

MIT
