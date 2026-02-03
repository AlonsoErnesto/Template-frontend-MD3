# Guía Rápida de Estructura de Carpetas

## 📂 Estructura Completa

```
src/
├── features/                    # 🎯 Características del Negocio
│   ├── analytics/              # Analíticas y reportes
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── types/
│   │   ├── utils/
│   │   └── index.ts
│   │
│   ├── auth/                   # Autenticación
│   │   ├── components/         # LoginForm, RegisterForm, etc.
│   │   ├── hooks/              # useAuth, useLogin, etc.
│   │   ├── services/           # authService.ts
│   │   ├── types/              # User, AuthState, etc.
│   │   ├── utils/              # validatePassword, etc.
│   │   ├── constants/          # AUTH_ROUTES, etc.
│   │   └── index.ts
│   │
│   ├── dashboard/              # Panel principal
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── types/
│   │   ├── utils/
│   │   └── index.ts
│   │
│   ├── notifications/          # Sistema de notificaciones
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── types/
│   │   ├── utils/
│   │   └── index.ts
│   │
│   ├── products/               # Gestión de productos
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── types/
│   │   ├── utils/
│   │   └── index.ts
│   │
│   ├── profile/                # Perfil de usuario
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── types/
│   │   ├── utils/
│   │   └── index.ts
│   │
│   ├── search/                 # Búsqueda
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── types/
│   │   ├── utils/
│   │   └── index.ts
│   │
│   ├── settings/               # Configuraciones
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── types/
│   │   ├── utils/
│   │   └── index.ts
│   │
│   └── users/                  # Gestión de usuarios
│       ├── components/
│       ├── hooks/
│       ├── services/
│       ├── types/
│       ├── utils/
│       └── index.ts
│
├── shared/                      # 🔄 Código Compartido
│   ├── components/
│   │   ├── ui/                 # Componentes básicos
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Card.tsx
│   │   │   └── index.ts
│   │   │
│   │   ├── layout/             # Componentes de layout
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   └── index.ts
│   │   │
│   │   ├── forms/              # Componentes de formularios
│   │   │   ├── Form.tsx
│   │   │   ├── FormField.tsx
│   │   │   └── index.ts
│   │   │
│   │   ├── feedback/           # Componentes de feedback
│   │   │   ├── Toast.tsx
│   │   │   ├── Alert.tsx
│   │   │   ├── Modal.tsx
│   │   │   └── index.ts
│   │   │
│   │   ├── navigation/         # Componentes de navegación
│   │   │   ├── Navbar.tsx
│   │   │   ├── Breadcrumb.tsx
│   │   │   ├── Tabs.tsx
│   │   │   └── index.ts
│   │   │
│   │   ├── data-display/       # Componentes para mostrar datos
│   │   │   ├── Table.tsx
│   │   │   ├── List.tsx
│   │   │   ├── Avatar.tsx
│   │   │   └── index.ts
│   │   │
│   │   ├── inputs/             # Componentes de entrada
│   │   │   ├── TextField.tsx
│   │   │   ├── Select.tsx
│   │   │   ├── Checkbox.tsx
│   │   │   └── index.ts
│   │   │
│   │   ├── overlays/           # Componentes overlay
│   │   │   ├── Dialog.tsx
│   │   │   ├── Drawer.tsx
│   │   │   ├── Popover.tsx
│   │   │   └── index.ts
│   │   │
│   │   ├── surfaces/           # Componentes de superficie
│   │   │   ├── Paper.tsx
│   │   │   ├── Card.tsx
│   │   │   └── index.ts
│   │   │
│   │   └── index.ts
│   │
│   ├── hooks/                  # Hooks compartidos
│   │   ├── useLocalStorage.ts
│   │   ├── useDebounce.ts
│   │   ├── useMediaQuery.ts
│   │   └── index.ts
│   │
│   ├── utils/                  # Utilidades compartidas
│   │   ├── formatDate.ts
│   │   ├── formatCurrency.ts
│   │   ├── validators.ts
│   │   └── index.ts
│   │
│   ├── types/                  # Tipos compartidos
│   │   ├── common.ts
│   │   ├── api.ts
│   │   └── index.ts
│   │
│   ├── constants/              # Constantes compartidas
│   │   ├── routes.ts
│   │   ├── config.ts
│   │   └── index.ts
│   │
│   ├── contexts/               # Contextos de React
│   │   ├── ThemeContext.tsx
│   │   ├── AuthContext.tsx
│   │   └── index.ts
│   │
│   └── index.ts
│
├── core/                        # ⚡ Funcionalidad Central
│   ├── api/                    # Cliente HTTP
│   │   ├── client.ts
│   │   ├── endpoints.ts
│   │   └── index.ts
│   │
│   ├── auth/                   # Lógica central de auth
│   │   ├── authManager.ts
│   │   ├── tokenManager.ts
│   │   └── index.ts
│   │
│   ├── storage/                # Gestión de almacenamiento
│   │   ├── localStorage.ts
│   │   ├── sessionStorage.ts
│   │   └── index.ts
│   │
│   ├── validation/             # Esquemas de validación
│   │   ├── schemas.ts
│   │   ├── validators.ts
│   │   └── index.ts
│   │
│   ├── error-handling/         # Manejo de errores
│   │   ├── errorHandler.ts
│   │   ├── errorTypes.ts
│   │   └── index.ts
│   │
│   ├── middleware/             # Middlewares
│   │   ├── authMiddleware.ts
│   │   ├── loggingMiddleware.ts
│   │   └── index.ts
│   │
│   ├── interceptors/           # Interceptores HTTP
│   │   ├── requestInterceptor.ts
│   │   ├── responseInterceptor.ts
│   │   └── index.ts
│   │
│   └── providers/              # Providers de React
│       ├── ThemeProvider.tsx
│       ├── AuthProvider.tsx
│       └── index.ts
│
├── lib/                         # 📚 Integraciones Externas
│   ├── material-design/        # Material Design 3
│   │   ├── theme.ts
│   │   ├── components.ts
│   │   └── index.ts
│   │
│   ├── analytics/              # Analytics
│   │   ├── analytics.ts
│   │   ├── events.ts
│   │   └── index.ts
│   │
│   ├── i18n/                   # Internacionalización
│   │   ├── config.ts
│   │   ├── translations/
│   │   └── index.ts
│   │
│   ├── logger/                 # Sistema de logging
│   │   ├── logger.ts
│   │   ├── logLevels.ts
│   │   └── index.ts
│   │
│   └── testing/                # Configuración de testing
│       ├── testUtils.ts
│       ├── mocks.ts
│       └── index.ts
│
├── styles/                      # 🎨 Estilos
│   ├── themes/                 # Temas
│   │   ├── light.ts
│   │   ├── dark.ts
│   │   └── index.ts
│   │
│   └── tokens/                 # Design tokens
│       ├── colors.ts
│       ├── typography.ts
│       ├── spacing.ts
│       └── index.ts
│
├── assets/                      # 🖼️ Recursos Estáticos
│   ├── images/                 # Imágenes
│   ├── icons/                  # Iconos
│   └── fonts/                  # Fuentes
│
├── config/                      # ⚙️ Configuraciones
│   ├── app.config.ts
│   ├── env.config.ts
│   └── index.ts
│
├── constants/                   # 📋 Constantes Globales
│   ├── app.constants.ts
│   ├── api.constants.ts
│   └── index.ts
│
├── types/                       # 🏷️ Tipos Globales
│   ├── global.d.ts
│   ├── env.d.ts
│   └── index.ts
│
├── hooks/                       # 🪝 Hooks Globales
│   ├── useApp.ts
│   └── index.ts
│
└── utils/                       # 🛠️ Utilidades Globales
    ├── helpers.ts
    ├── formatters.ts
    └── index.ts
```

## 🎯 Cuándo usar cada carpeta

### Features

- **Usar cuando**: La funcionalidad es específica de una característica del negocio
- **Ejemplo**: `LoginForm` va en `features/auth/components/`

### Shared

- **Usar cuando**: El código se usa en múltiples features
- **Ejemplo**: `Button` va en `shared/components/ui/`

### Core

- **Usar cuando**: Es funcionalidad crítica y central de la aplicación
- **Ejemplo**: `apiClient` va en `core/api/`

### Lib

- **Usar cuando**: Es una integración con una librería externa
- **Ejemplo**: Configuración de Material Design va en `lib/material-design/`

## 📝 Ejemplos de Archivos

### Feature Component

```typescript
// src/features/auth/components/LoginForm.tsx
import { useState } from 'react';
import { Button, Input } from '@/shared/components';
import { useAuth } from '../hooks/useAuth';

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
      <Input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <Input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <Button type="submit">Login</Button>
    </form>
  );
}
```

### Shared Component

```typescript
// src/shared/components/ui/Button.tsx
export interface ButtonProps {
  variant?: 'filled' | 'outlined' | 'text';
  children: React.ReactNode;
  onClick?: () => void;
}

export function Button({
  variant = 'filled',
  children,
  onClick
}: ButtonProps) {
  return (
    <button
      className={`btn btn-${variant}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
```

### Core Service

```typescript
// src/core/api/client.ts
import axios from 'axios';

export const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptores
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);
```

## 🚀 Flujo de Trabajo

1. **Crear una nueva feature**:

   ```bash
   src/features/mi-feature/
   ├── components/
   ├── hooks/
   ├── services/
   ├── types/
   ├── utils/
   └── index.ts
   ```

2. **Agregar componentes compartidos**:

   ```bash
   src/shared/components/ui/MiComponente.tsx
   ```

3. **Configurar servicios centrales**:

   ```bash
   src/core/api/miServicio.ts
   ```

4. **Integrar librerías externas**:
   ```bash
   src/lib/mi-libreria/config.ts
   ```

## 📖 Recursos

- [ARCHITECTURE.md](./ARCHITECTURE.md) - Documentación completa de arquitectura
- [README.md](./README.md) - Guía de uso y ejemplos
