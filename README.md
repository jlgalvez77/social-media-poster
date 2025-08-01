# Social Media Poster

Una aplicación web moderna para publicar contenido en múltiples redes sociales desde un solo lugar.

## 🚀 Características

- **Interfaz moderna y atractiva** con diseño responsivo
- **Publicación simultánea** en Twitter/X, Instagram, Facebook y TikTok
- **Soporte para multimedia** (imágenes y videos)
- **Contador de caracteres** en tiempo real
- **Preview de archivos** antes de subir
- **Validación de formularios** completa
- **Feedback visual** del estado de publicación

## 📋 Requisitos

- Node.js (versión 14 o superior)
- npm o yarn

## 🛠️ Instalación

1. **Clona o descarga el proyecto**
   ```bash
   cd J:\Proyectos\social-media-poster
   ```

2. **Instala las dependencias**
   ```bash
   npm install
   ```

3. **Inicia el servidor**
   ```bash
   npm start
   ```

4. **Abre tu navegador**
   Ve a `http://localhost:3000`

## 🎯 Uso

1. **Escribe tu mensaje** en el área de texto
2. **Selecciona las redes sociales** donde quieres publicar
3. **Sube un archivo multimedia** (opcional)
4. **Haz clic en "Publicar"**

## 🔧 Configuración de APIs

Para que la aplicación funcione completamente, necesitarás configurar las APIs de cada red social:

### Twitter/X API
1. Ve a [Twitter Developer Portal](https://developer.twitter.com/)
2. Crea una aplicación
3. Obtén las credenciales de API
4. Agrega las variables de entorno en `.env`:
   ```
   TWITTER_API_KEY=tu_api_key
   TWITTER_API_SECRET=tu_api_secret
   TWITTER_ACCESS_TOKEN=tu_access_token
   TWITTER_ACCESS_TOKEN_SECRET=tu_access_token_secret
   ```

### Instagram API
1. Ve a [Facebook for Developers](https://developers.facebook.com/)
2. Crea una aplicación
3. Configura Instagram Basic Display API
4. Agrega las variables de entorno:
   ```
   INSTAGRAM_ACCESS_TOKEN=tu_access_token
   ```

### Facebook API
1. Usa la misma aplicación de Facebook for Developers
2. Configura Facebook Login
3. Agrega las variables de entorno:
   ```
   FACEBOOK_APP_ID=tu_app_id
   FACEBOOK_APP_SECRET=tu_app_secret
   FACEBOOK_ACCESS_TOKEN=tu_access_token
   ```

### TikTok API
1. Ve a [TikTok for Developers](https://developers.tiktok.com/)
2. Crea una aplicación
3. Obtén las credenciales
4. Agrega las variables de entorno:
   ```
   TIKTOK_CLIENT_KEY=tu_client_key
   TIKTOK_CLIENT_SECRET=tu_client_secret
   ```

## 📁 Estructura del Proyecto

```
social-media-poster/
├── public/
│   ├── index.html      # Página principal
│   ├── styles.css      # Estilos CSS
│   └── script.js       # JavaScript del frontend
├── uploads/            # Directorio para archivos subidos
├── server.js           # Servidor Express
├── package.json        # Dependencias del proyecto
└── README.md          # Este archivo
```

## 🎨 Personalización

### Colores
Puedes personalizar los colores editando las variables CSS en `public/styles.css`:

```css
:root {
  --primary-color: #667eea;
  --secondary-color: #764ba2;
  --success-color: #28a745;
  --error-color: #dc3545;
}
```

### Plataformas
Para agregar más redes sociales, edita:
1. `public/index.html` - Agrega el checkbox
2. `public/script.js` - Agrega el icono y nombre
3. `server.js` - Agrega la función de publicación

## 🔒 Seguridad

- Los archivos subidos se almacenan temporalmente
- Implementa autenticación antes de usar en producción
- Usa HTTPS en producción
- Valida todos los archivos de entrada

## 🚀 Despliegue

### Heroku
1. Crea una cuenta en Heroku
2. Instala Heroku CLI
3. Ejecuta:
   ```bash
   heroku create tu-app-name
   git push heroku main
   ```

### Vercel
1. Conecta tu repositorio a Vercel
2. Configura las variables de entorno
3. Despliega automáticamente

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature
3. Commit tus cambios
4. Push a la rama
5. Abre un Pull Request

## 📝 Licencia

Este proyecto está bajo la Licencia MIT.

## 🆘 Soporte

Si tienes problemas o preguntas:
1. Revisa la documentación de las APIs
2. Verifica las variables de entorno
3. Revisa los logs del servidor

## 🔄 Actualizaciones Futuras

- [ ] Autenticación de usuarios
- [ ] Programación de publicaciones
- [ ] Analytics de engagement
- [ ] Soporte para más plataformas
- [ ] Editor de imágenes integrado
- [ ] Plantillas de contenido 