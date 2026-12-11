# Mesa Lista

Una base web para administrar menú, pedidos, punto de venta, caja y ventas. Está preparada para compilarse como sitio Vite/React y publicarse en Vercel.

## Empezar

```bash
npm install
npm run dev
```

Abre la dirección local que indique Vite. Los cambios se guardan en el almacenamiento del navegador del dispositivo.

## Publicar en Vercel

1. Sube este proyecto a un repositorio de GitHub.
2. En Vercel, selecciona **Add New → Project** y conecta ese repositorio.
3. Deja el preset **Vite**, el comando `npm run build` y la carpeta de salida `dist`.
4. Pulsa **Deploy**. El archivo `vercel.json` permite abrir rutas de la aplicación directamente.

## Antes de operar un local real

Esta primera entrega es una demostración funcional. Guarda datos por navegador; los equipos no comparten pedidos, los reportes parten de registros de ejemplo y el QR mostrado es una ilustración. Antes de usarla como sistema de caja hay que conectar una base de datos persistente, habilitar acceso con roles, implementar un código QR real y guardar imágenes en un servicio de archivos. Las integraciones de Rappi, pagos electrónicos y facturación dependen de credenciales y accesos propios de cada proveedor.
