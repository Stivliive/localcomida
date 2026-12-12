# Mesa Lista

Una base web para administrar menú, pedidos, punto de venta, caja y ventas. Está preparada para compilarse como sitio Vite/React y publicarse en Vercel.

## Configurar Supabase

La aplicación puede usar Supabase Auth, Postgres y Realtime. Para activarlo:

1. En Vercel, confirma estas variables en **Production** y **Preview**: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_URL` y `SUPABASE_SECRET_KEY`. Las dos primeras son públicas. La clave secreta solo la usa `/api/employees` en el servidor; nunca la pongas en una variable `NEXT_PUBLIC_`.
2. En Supabase abre **SQL Editor**, pega y ejecuta todo `supabase/schema.sql`.
3. En **Authentication → Users**, crea el usuario dueño con tu correo y una contraseña segura.
4. Abre `supabase/create-owner.sql`, reemplaza `REEMPLAZA-POR-TU-CORREO` y ejecuta ese SQL.
5. Agrega productos desde el panel. La carta pública usa los productos activos guardados en la base.
6. En Vercel, redepliega la última versión y entra al panel con el correo y contraseña creados.

Los pedidos QR se crean mediante una función SQL que vuelve a calcular precios desde la base de datos. El cliente sigue el pedido con un token aleatorio; el personal inicia sesión con Supabase Auth y recibe cambios de pedidos en vivo. Las cuentas de empleados se crean y eliminan mediante una función de servidor que verifica el rol del dueño.

## Empezar localmente

```bash
npm install
npm run dev
```

Abre la dirección local que indique Vite. Para probar Supabase localmente, crea `.env.local` usando los nombres de `.env.example`; nunca guardes claves secretas en Git.

## Publicar en Vercel

1. Sube este proyecto a un repositorio de GitHub.
2. En Vercel, selecciona **Add New → Project** y conecta ese repositorio.
3. Deja el preset **Vite**, el comando `npm run build` y la carpeta de salida `dist`.
4. Pulsa **Deploy**. El archivo `vercel.json` permite abrir rutas de la aplicación directamente.

La conexión con Rappi, cobros en línea y facturación no está incluida; requiere acceso y credenciales de cada proveedor.
