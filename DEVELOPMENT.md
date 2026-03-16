# 🎓 Generador de Certificados - Frontend

Frontend completo para la generación, edición y visualización de certificados con editor canvas.

## 📋 Características

- **Editor Interactivo**: Edita certificados usando fabric.js
- **Carga de Imágenes**: Soporta PNG y JPG
- **Plantillas**: Utiliza plantillas predefinidas del backend
- **Visualización**: Consulta el estado de certificados en tiempo real
- **UI Moderna**: Interfaz responsiva y atractiva

## 🚀 Estructura del Proyecto

```
src/
├── components/
│   ├── CertificateEditor/          # Editor de certificados
│   │   ├── CertificateEditor.tsx
│   │   ├── CertificateEditor.css
│   │   ├── CertificateCanvas.tsx   # Canvas con fabric.js
│   │   ├── CertificateCanvas.css
│   │   ├── ImageUploader.tsx       # Cargador de imágenes
│   │   └── ImageUploader.css
│   └── CertificateViewer/           # Visor de certificados
│       ├── CertificateViewer.tsx
│       ├── CertificateViewer.css
│       ├── CertificateStatus.tsx   # Estado del certificado
│       ├── CertificateStatus.css
│       ├── CertificatePreview.tsx  # Previsualización
│       └── CertificatePreview.css
├── pages/
│   ├── HomePage.tsx                 # Página de inicio
│   ├── HomePage.css
│   ├── EditorPage.tsx              # Página del editor
│   ├── EditorPage.css
│   ├── ViewerPage.tsx              # Página del visor
│   └── ViewerPage.css
├── services/
│   ├── api.ts                      # Cliente HTTP con axios
│   ├── certificateService.ts       # Servicio de certificados
│   └── templateService.ts          # Servicio de plantillas
├── types/
│   └── index.ts                    # Tipos TypeScript
├── Router.tsx                       # Rutas de la aplicación
├── Router.css
├── App.tsx
├── index.css
└── main.tsx
```

## 🔧 Instalación

### Requisitos Previos
- Node.js 16+
- npm o yarn

### Pasos de Instalación

1. **Instalar dependencias**:
```bash
npm install
```

2. **Crear archivo .env**:
```bash
cp .env.example .env
# Editar .env con la URL de tu backend
```

3. **Iniciar servidor de desarrollo**:
```bash
npm run dev
```

4. **Compilar para producción**:
```bash
npm run build
```

## 📦 Dependencias Principales

- **React 19**: Framework UI
- **React Router 7**: Enrutamiento
- **Axios**: Cliente HTTP
- **Fabric.js**: Editor canvas
- **Zustand**: State management (opcional)
- **html2canvas**: Exportación de imágenes
- **Vite**: Build tool

## 🌐 Servicios API

### Endpoints Utilizados

#### Plantillas
- `GET /internal/templates` - Obtener todas las plantillas
- `GET /internal/templates/:id` - Obtener plantilla por ID
- `POST /internal/templates` - Crear plantilla
- `PATCH /internal/templates/:id` - Actualizar plantilla
- `DELETE /internal/templates/:id` - Eliminar plantilla

#### Certificados
- `POST /api/v1/certificates/generate` - Generar certificado
- `GET /api/v1/certificates/:id` - Obtener estado de certificado

## 🎯 Páginas Principales

### 1. Inicio (`/`)
- Página de bienvenida
- Descripción de características
- Enlaces a editor y visor

### 2. Editor (`/editor`)
- Selector de plantillas
- Cargador de imágenes PNG/JPG
- Editor canvas con fabric.js
- Formulario para generar certificado

### 3. Visor (`/viewer`)
- Búsqueda de certificados por ID
- Visualización de estado
- Previsualización del certificado
- Botón de descarga

## 📝 Tipos de Datos

### Template
```typescript
interface Template {
  _id: string;
  name: string;
  description?: string;
  backgroundUrl: string;
  width: number;
  height: number;
  status: 'ACTIVE' | 'INACTIVE';
  createdAt: Date;
  updatedAt: Date;
}
```

### Certificate
```typescript
interface Certificate {
  _id: string;
  templateId: string;
  data: Record<string, unknown>;
  format: 'PNG' | 'PDF';
  filePath?: string;
  fileUrl?: string;
  status: 'PENDING' | 'COMPLETED' | 'FAILED';
  errorMessage?: string;
  generatedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}
```

## 🎨 Estilos

Se utiliza CSS puro con:
- Gradientes modernos
- Animaciones suaves
- Diseño responsivo
- Mobile-first approach
- Variables CSS personalizadas (opcional para mejorar)

## 🔄 Flujo de Trabajo

1. **Usuario llega a la página de inicio**
2. **Selecciona "Ir al Editor"**
3. **Elige una plantilla disponible**
4. **Carga una imagen PNG/JPG (opcional)**
5. **Edita los campos de texto en el canvas**
6. **Presiona "Guardar Certificado"**
7. **Se genera el certificado en el backend**
8. **Usuario puede ir a "Ver Certificado"**
9. **Ingresa el ID del certificado**
10. **Ve el estado y previsualización**
11. **Descarga cuando esté listo**

## 🚨 Configuración Importante

### Variables de Entorno
```env
VITE_API_URL=http://localhost:3000
```

### CORS
Asegúrate de que tu backend permite CORS desde el origen del frontend.

### Polling para Certificados
El visor verifica el estado cada 2 segundos cuando el certificado está en estado PENDING.

## 🐛 Troubleshooting

### El editor no carga
- Verifica que fabric.js esté instalado: `npm install fabric`
- Revisa la consola del navegador para errores

### No se conecta al backend
- Verifica que `VITE_API_URL` sea correcto en `.env`
- Comprueba que el backend esté corriendo
- Verifica CORS en el backend

### Las imágenes no se cargan
- Asegúrate de que el archivo sea PNG o JPG
- Verifica que el tamaño sea menor a 5MB
- Prueba con otra imagen

## 📚 Recursos Útiles

- [React Documentation](https://react.dev/)
- [Fabric.js Documentation](http://fabricjs.com/)
- [Axios Documentation](https://axios-http.com/)
- [React Router Documentation](https://reactrouter.com/)

## 📄 Licencia

Este proyecto está bajo licencia propietaria.

## 👨‍💻 Desenvolvimiento

Para agregar nuevas funcionalidades:

1. Crea un nuevo componente en `src/components/` si es necesario
2. Actualiza los tipos en `src/types/` si es necesario
3. Crea nuevos servicios en `src/services/` si es necesario
4. Crea páginas en `src/pages/` si es necesario
5. Importa y usa en `Router.tsx`

## 🎯 Próximas Características

- [ ] Exportación a PDF
- [ ] Más tipos de fuentes
- [ ] Undo/Redo en editor
- [ ] Guardado de borradores
- [ ] Generación en lote
- [ ] Historial de certificados
