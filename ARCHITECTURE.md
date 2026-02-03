# Feature-Based Architecture - Estructura del Proyecto

Este proyecto sigue una **Feature-Based Architecture** (Arquitectura Basada en Características), que organiza el código por funcionalidades del negocio en lugar de por tipo de archivo técnico.

## 📁 Estructura Principal

```
src/
├── features/          # Características/Módulos del negocio
├── shared/            # Componentes y utilidades compartidas
├── core/              # Funcionalidad central de la aplicación
├── lib/               # Integraciones con librerías externas
├── styles/            # Estilos globales y tokens de diseño
├── assets/            # Recursos estáticos
├── config/            # Configuraciones de la aplicación
├── constants/         # Constantes globales
├── types/             # Tipos TypeScript globales
├── hooks/             # Hooks personalizados globales
└── utils/             # Utilidades globales
```

---

## 🎯 Features (Características)

Cada feature representa una funcionalidad completa del negocio y es **autocontenida**.

### Estructura de una Feature

```
features/
└── [feature-name]/
    ├── components/    # Componentes específicos de esta feature
    ├── hooks/         # Hooks personalizados de esta feature
    ├── services/      # Lógica de negocio y llamadas API
    ├── types/         # Tipos TypeScript específicos
    ├── utils/         # Utilidades específicas
    └── constants/     # Constantes específicas
```

### Features Incluidas

#### 🔐 **auth** - Autenticación y Autorización

- Login, registro, recuperación de contraseña
- Gestión de sesiones y tokens
- Protección de rutas

#### 📊 **dashboard** - Panel Principal

- Vista general de la aplicación
- Widgets y estadísticas
- Navegación principal

#### 👤 **profile** - Perfil de Usuario

- Información del usuario
- Edición de perfil
- Preferencias personales

#### ⚙️ **settings** - Configuraciones

- Configuraciones de la aplicación
- Preferencias del sistema
- Gestión de cuenta

#### 🔔 **notifications** - Notificaciones

- Sistema de notificaciones
- Alertas en tiempo real
- Historial de notificaciones

#### 🛍️ **products** - Productos

- Catálogo de productos
- Gestión de inventario
- Detalles de productos

#### 👥 **users** - Gestión de Usuarios

- Lista de usuarios
- Administración de usuarios
- Roles y permisos

#### 🔍 **search** - Búsqueda

- Motor de búsqueda
- Filtros avanzados
- Resultados de búsqueda

#### 📈 **analytics** - Analíticas

- Métricas y reportes
- Visualización de datos
- Estadísticas

---

## 🔄 Shared (Compartido)

Componentes, hooks y utilidades que se usan en **múltiples features**.

### Estructura

```
shared/
├── components/
│   ├── ui/            # Componentes básicos de UI (Button, Input, etc.)
│   ├── layout/        # Componentes de layout (Header, Footer, Sidebar)
│   ├── forms/         # Componentes de formularios
│   ├── feedback/      # Componentes de feedback (Toast, Alert, Modal)
│   ├── navigation/    # Componentes de navegación
│   ├── data-display/  # Componentes para mostrar datos (Table, Card, List)
│   ├── inputs/        # Componentes de entrada (TextField, Select, etc.)
│   ├── overlays/      # Componentes overlay (Dialog, Drawer, Popover)
│   └── surfaces/      # Componentes de superficie (Paper, Card, etc.)
├── hooks/             # Hooks compartidos
├── utils/             # Utilidades compartidas
├── types/             # Tipos compartidos
├── constants/         # Constantes compartidas
└── contexts/          # Contextos de React compartidos
```

---

## ⚡ Core (Núcleo)

Funcionalidad **central y crítica** de la aplicación.

```
core/
├── api/               # Cliente HTTP, configuración de API
├── auth/              # Lógica central de autenticación
├── storage/           # Gestión de almacenamiento (localStorage, sessionStorage)
├── validation/        # Esquemas de validación
├── error-handling/    # Manejo centralizado de errores
├── middleware/        # Middlewares de la aplicación
├── interceptors/      # Interceptores HTTP
└── providers/         # Providers de React (Theme, Auth, etc.)
```

---

## 📚 Lib (Librerías)

Integraciones y configuraciones de **librerías externas**.

```
lib/
├── material-design/   # Configuración de Material Design 3
├── analytics/         # Integración con herramientas de analytics
├── i18n/              # Internacionalización
├── logger/            # Sistema de logging
└── testing/           # Configuración de testing
```

---

## 🎨 Styles (Estilos)

Estilos globales y sistema de diseño.

```
styles/
├── themes/            # Temas de la aplicación (light, dark)
└── tokens/            # Design tokens (colores, tipografía, espaciado)
```

---

## 🖼️ Assets (Recursos)

Recursos estáticos de la aplicación.

```
assets/
├── images/            # Imágenes
├── icons/             # Iconos
└── fonts/             # Fuentes personalizadas
```

---

## 📋 Principios de la Arquitectura

### 1. **Separación por Características**

Cada feature es independiente y contiene todo lo necesario para funcionar.

### 2. **Reutilización**

Los componentes compartidos están en `shared/` para evitar duplicación.

### 3. **Escalabilidad**

Fácil agregar nuevas features sin afectar las existentes.

### 4. **Mantenibilidad**

El código relacionado está junto, facilitando el mantenimiento.

### 5. **Testabilidad**

Cada feature puede ser testeada de forma independiente.

---

## 🔄 Flujo de Dependencias

```
Features → Shared → Core → Lib
```

- **Features** pueden usar **Shared**, **Core** y **Lib**
- **Shared** puede usar **Core** y **Lib**
- **Core** puede usar **Lib**
- **Lib** no debe depender de nada interno

---

## 📝 Convenciones de Nombres

### Archivos

- Componentes: `PascalCase.tsx` (ej: `UserProfile.tsx`)
- Hooks: `camelCase.ts` con prefijo `use` (ej: `useAuth.ts`)
- Utilidades: `camelCase.ts` (ej: `formatDate.ts`)
- Tipos: `PascalCase.ts` o `types.ts`
- Constantes: `UPPER_SNAKE_CASE.ts` o `constants.ts`

### Carpetas

- `kebab-case` (ej: `user-profile/`)

---

## 🚀 Ejemplo de Uso

### Crear una nueva Feature

1. Crear carpeta en `src/features/[feature-name]/`
2. Agregar subcarpetas necesarias: `components/`, `hooks/`, `services/`, etc.
3. Implementar la funcionalidad
4. Exportar desde `index.ts` para facilitar imports

### Agregar un Componente Compartido

1. Identificar la categoría correcta en `src/shared/components/`
2. Crear el componente en la carpeta apropiada
3. Exportar desde `index.ts` de la carpeta

---

## 🎯 Beneficios

✅ **Organización clara** - Fácil encontrar código relacionado  
✅ **Escalable** - Agregar features sin afectar otras  
✅ **Mantenible** - Cambios localizados en features específicas  
✅ **Reutilizable** - Componentes compartidos bien organizados  
✅ **Testeable** - Features independientes fáciles de testear  
✅ **Colaborativo** - Equipos pueden trabajar en features separadas

---

## 📖 Recursos Adicionales

- [Feature-Sliced Design](https://feature-sliced.design/)
- [Bulletproof React](https://github.com/alan2207/bulletproof-react)
- [Next.js Project Structure](https://nextjs.org/docs/getting-started/project-structure)
