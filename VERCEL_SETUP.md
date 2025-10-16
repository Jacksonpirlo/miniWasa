# Configuración de Variables de Entorno en Vercel

Para que tu aplicación funcione correctamente en Vercel, necesitas configurar las siguientes variables de entorno:

## Pasos:

1. Ve a tu proyecto en Vercel Dashboard
2. Navega a **Settings** → **Environment Variables**
3. Agrega las siguientes variables:

### Variables requeridas:

**MONGODB_URI**
```
mongodb+srv://jacksonflorezp:1234@clusterjf.dmwlza4.mongodb.net/wasap?retryWrites=true&w=majority
```

**MONGO_URI** (alternativa, ambas funcionan)
```
mongodb+srv://jacksonflorezp:1234@clusterjf.dmwlza4.mongodb.net/wasap?retryWrites=true&w=majority
```

4. Después de agregar las variables, haz un **Redeploy** de tu aplicación en Vercel

## Nota sobre WebSocket

⚠️ **Importante**: Vercel no soporta WebSockets de forma nativa porque usa serverless functions.

Para tiempo real en producción, tienes estas opciones:

1. **Desabilitar WebSocket en producción** (opción actual)
   - Los mensajes se guardan en la BD y se recargan cuando actualizas
   
2. **Usar un servicio externo para tiempo real**:
   - [Pusher](https://pusher.com/)
   - [Ably](https://ably.com/)
   - [Socket.io con adaptador Redis](https://socket.io/docs/v4/redis-adapter/)
   - [Supabase Realtime](https://supabase.com/docs/guides/realtime)

3. **Desplegar el servidor WebSocket por separado**:
   - Railway
   - Render
   - Heroku
   - AWS EC2

## Estado Actual

✅ La aplicación funciona en Vercel sin WebSocket
✅ Los mensajes se guardan en MongoDB Atlas
✅ Los mensajes se cargan cuando abres la aplicación
❌ No hay actualización en tiempo real (requiere recargar la página)
