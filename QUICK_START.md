# 🚀 Guía Rápida de Inicio - Generador de Certificados

## ✅ Lo que se ha implementado

### 1. **Configuración Base**
- ✅ Instalación de dependencias (fabric.js, html2canvas, zustand, react-toastify)
- ✅ Cliente API configurado con axios
- ✅ Tipos TypeScript completos

### 2. **Servicios API**
- ✅ `templateService.ts` - Gestión de plantillas
  - Obtener todas, por ID
  - Crear, actualizar, eliminar
  - Filtrar activas
- ✅ `certificateService.ts` - Generación y visualización
  - Generar certificados
  - Obtener estado
  - Monitoreo de certificados pendientes

### 3. **Componentes Principales**

#### Editor de Certificados
- ✅ `CertificateEditor` - Componente principal
- ✅ `CertificateCanvas` - Canvas con fabric.js
- ✅ `ImageUploader` - Carga de PNG/JPG

**Funcionalidades:**
- Selector de plantillas
- Carga de imágenes
- Editor visual tipo canvas
- Agregar campos de texto
- Editar posiciones y estilos
- Exportar como imagen

#### Visor de Certificados
- ✅ `CertificateViewer` - Componente principal
- ✅ `CertificateStatus` - Estado del certificado
- ✅ `CertificatePreview` - Previsualización

**Funcionalidades:**
- Búsqueda por ID
- Visualización de estado (PENDING/COMPLETED/FAILED)
- Polling automático para certificados pendientes
- Descarga de archivos
- Muestra detalles y errores

### 4. **Páginas**
- ✅ `HomePage` - Página de bienvenida
- ✅ `EditorPage` - Integración del editor
- ✅ `ViewerPage` - Integración del visor

### 5. **Navegación**
- ✅ `Router.tsx` - Enrutamiento con react-router
- ✅ Navbar con navegación principal

### 6. **Estilos**
- ✅ Diseño moderno y responsivo
- ✅ Gradientes y animaciones
- ✅ Mobile-first approach
- ✅ Paleta de colores consistente

## 🎯 Próximos Pasos para Usar

### 1. Configurar Backend
Asegúrate que tu backend está corriendo en `http://localhost:3000`

```bash
cd gen-certificate-backend
npm run start:dev
```

### 2. Iniciar Frontend en Desarrollo
```bash
cd gen-certificate-frontend
npm run dev
```

Accede a `http://localhost:5173` en tu navegador

### 3. Crear una Plantilla (Opcional)
Si no tienes plantillas, crea una via POST:
```bash
curl -X POST http://localhost:3000/internal/templates \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Certificado de Participación",
    "description": "Plantilla básica",
    "backgroundUrl": "https://via.placeholder.com/1000x600",
    "width": 1000,
    "height": 600,
    "status": "ACTIVE"
  }'
```

### 4. Usar la Aplicación
1. Ve a `/editor`
2. Selecciona una plantilla
3. Carga una imagen PNG/JPG
4. Edita los campos en el canvas
5. Presiona "Guardar Certificado"
6. Copia el ID generado
7. Ve a `/viewer`
8. Pega el ID y presiona buscar
9. Espera a que se genere
10. Descarga cuando esté listo

## 📁 Estructura Importante

```
src/
├── components/
│   ├── CertificateEditor/     # Editor principal
│   └── CertificateViewer/     # Visor principal
├── pages/
│   ├── HomePage.tsx           # Inicio
│   ├── EditorPage.tsx         # Página editor
│   └── ViewerPage.tsx         # Página visor
├── services/
│   ├── api.ts                 # Cliente HTTP
│   ├── certificateService.ts  # API certificados
│   └── templateService.ts     # API plantillas
├── types/
│   └── index.ts               # Tipos de datos
└── Router.tsx                 # Rutas
```

## 🔧 Variables de Entorno

Crea archivo `.env`:
```env
VITE_API_URL=http://localhost:3000
```

O usa `.env.development` para desarrollo:
```env
VITE_API_URL=http://localhost:3000
```

## 🎨 Características del Editor

- **Plantillas**: Selecciona de plantillas predefinidas
- **Imágenes**: Carga PNG/JPG personalizadas
- **Canvas**: Edita con fabric.js
  - Agregar texto
  - Cambiar posición
  - Cambiar tamaño
  - Cambiar color y fuente
- **Exportación**: Guarda como datos para backend

## 👁️ Características del Visor

- **Búsqueda**: Por ID de certificado
- **Estado**: Monitoreo en tiempo real
- **Previsualización**: Imagen del certificado
- **Descarga**: Cuando está completado
- **Polling**: Verificación automática cada 2s

## 🐛 Solución de Problemas

### Erro: "No encuentra fabric"
```bash
npm install fabric
```

### Error: "No se conecta al backend"
- Verifica que backend esté en puerto 3000
- Revisa `VITE_API_URL` en `.env`
- Verifica CORS en backend

### Error: "No se carga la imagen"
- Asegúrate que sea PNG o JPG
- Verifica que no exceda 5MB
- Comprueba la URL sea válida

## 📊 Diagrama de Flujo

```
Usuario
  ↓
[Inicio] → [Editor] → [Visor]
           ↓
      Selecciona plantilla
           ↓
      Carga imagen
           ↓
      Edita en canvas
           ↓
      Genera certificado
           ↓
           → [Visor]
                ↓
           Busca por ID
                ↓
           Ve estado (PENDING)
                ↓
           [Polling automático]
                ↓
           Estado cambia a COMPLETED
                ↓
           Ve previsualización
                ↓
           Descarga
```

## 🎯 Comandos Útiles

### Desarrollo
```bash
npm run dev      # Inicia servidor de desarrollo
npm run lint     # Lint del código
```

### Producción
```bash
npm run build    # Compilar para producción
npm run preview  # Preview de build
```

## 📚 Documentación Adicional

- Ver `DEVELOPMENT.md` para documentación completa
- Ver comentarios en el código para detalles de implementación
- Revisar tipos en `src/types/` para estructura de datos

## ✨ Mejoras Futuras

- [ ] Exportación a PDF
- [ ] Más tipos de fuentes
- [ ] Undo/Redo en editor
- [ ] Guardado de borradores
- [ ] Generación en lote
- [ ] Historial de certificados
- [ ] Autenticación de usuarios
- [ ] Compartir certificados

---

**¡Listo para empezar!** 🚀

Si tienes preguntas o problemas, revisa los logs en la consola del navegador.
