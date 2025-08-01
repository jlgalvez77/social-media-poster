const express = require('express');
const multer = require('multer');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Configuración de middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Configuración de multer para subida de archivos
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const uploadDir = 'uploads/';
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ 
  storage: storage,
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB límite
  }
});

// Rutas
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Ruta para publicar en redes sociales
app.post('/api/post', upload.single('media'), async (req, res) => {
  try {
    const { text, platforms } = req.body;
    const mediaFile = req.file;
    
    console.log('Datos recibidos:', {
      text,
      platforms: JSON.parse(platforms),
      mediaFile: mediaFile ? mediaFile.filename : null
    });

    // Simular publicación en redes sociales
    const results = await postToSocialMedia(text, platforms, mediaFile);
    
    res.json({
      success: true,
      message: 'Contenido publicado exitosamente',
      results
    });
  } catch (error) {
    console.error('Error al publicar:', error);
    res.status(500).json({
      success: false,
      message: 'Error al publicar el contenido',
      error: error.message
    });
  }
});

// Función para publicar en redes sociales
async function postToSocialMedia(text, platforms, mediaFile) {
  const results = {};
  const platformsArray = JSON.parse(platforms);
  
  for (const platform of platformsArray) {
    try {
      switch (platform) {
        case 'twitter':
          results.twitter = await postToTwitter(text, mediaFile);
          break;
        case 'instagram':
          results.instagram = await postToInstagram(text, mediaFile);
          break;
        case 'facebook':
          results.facebook = await postToFacebook(text, mediaFile);
          break;
        case 'tiktok':
          results.tiktok = await postToTikTok(text, mediaFile);
          break;
      }
    } catch (error) {
      results[platform] = { success: false, error: error.message };
    }
  }
  
  return results;
}

// Funciones simuladas para cada plataforma
async function postToTwitter(text, mediaFile) {
  // Aquí iría la integración real con la API de Twitter/X
  console.log('Publicando en Twitter/X:', { text, mediaFile });
  return { success: true, message: 'Publicado en Twitter/X' };
}

async function postToInstagram(text, mediaFile) {
  // Aquí iría la integración real con la API de Instagram
  console.log('Publicando en Instagram:', { text, mediaFile });
  return { success: true, message: 'Publicado en Instagram' };
}

async function postToFacebook(text, mediaFile) {
  // Aquí iría la integración real con la API de Facebook
  console.log('Publicando en Facebook:', { text, mediaFile });
  return { success: true, message: 'Publicado en Facebook' };
}

async function postToTikTok(text, mediaFile) {
  // Aquí iría la integración real con la API de TikTok
  console.log('Publicando en TikTok:', { text, mediaFile });
  return { success: true, message: 'Publicado en TikTok' };
}

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
}); 