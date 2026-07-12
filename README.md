# Red Social Completa 🚀

Una red social completa con todas las funcionalidades modernas. Construida con React, Node.js, Express y PostgreSQL.

## Funcionalidades ✨

- ✅ **Autenticación**: Registro e inicio de sesión con JWT
- ✅ **Perfiles de Usuario**: Crear y editar perfiles
- ✅ **Posts**: Crear, editar y eliminar posts
- ✅ **Likes**: Sistema de likes para posts
- ✅ **Comentarios**: Agregar comentarios a posts
- ✅ **Seguir/Dejar de Seguir**: Sistema de seguidores
- ✅ **Mensajes Privados**: Chat entre usuarios
- ✅ **Notificaciones**: Sistema de notificaciones

## Estructura del Proyecto 📁

```
red-social/
├── backend/           # API REST (Node.js + Express + Prisma)
│   ├── src/
│   │   ├── index.ts
│   │   ├── middleware/
│   │   │   └── auth.ts
│   │   └── routes/
│   │       ├── auth.ts
│   │       ├── user.ts
│   │       ├── post.ts
│   │       ├── comment.ts
│   │       ├── like.ts
│   │       ├── message.ts
│   │       └── notification.ts
│   ├── prisma/
│   │   └── schema.prisma
│   └── package.json
└── frontend/          # UI (React + TypeScript + Tailwind)
    ├── src/
    │   ├── pages/
    │   │   ├── Login.tsx
    │   │   ├── Register.tsx
    │   │   ├── Home.tsx
    │   │   ├── Profile.tsx
    │   │   └── Messages.tsx
    │   ├── components/
    │   ├── utils/
    │   ├── App.tsx
    │   └── main.tsx
    └── package.json
```

## Instalación 🛠️

### Backend
```bash
cd backend
npm install
cp .env.example .env
npm run prisma:migrate
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

El frontend estará en http://localhost:3000

## Tecnologías 🔧

- **Backend**: Node.js, Express, TypeScript, Prisma, PostgreSQL
- **Frontend**: React, TypeScript, Tailwind CSS, Vite

¡Disfruta de tu red social! 🎉