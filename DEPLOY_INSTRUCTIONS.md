# 🚀 Guía de Despliegue - App Justito

## 📋 Requisitos previos
- Cuenta en GitHub
- Cuenta en Vercel (https://vercel.com) - puedes usar tu cuenta de GitHub
- Node.js instalado

---

## PASO 1: Preparar el proyecto

### 1.1 Navegar a la carpeta del proyecto
```bash
cd "C:\Users\elmer\Downloads\App Justito 1 (1) 2\AppJustito\Appj\project"
```

---

## PASO 2: Configurar Git y subir a GitHub

### 2.1 Inicializar Git (si no está inicializado)
```bash
git init
```

### 2.2 Agregar todos los archivos
```bash
git add .
```

### 2.3 Hacer el primer commit
```bash
git commit -m "feat: actualización con nuevas recetas - Api orureño, Chicha de Maní, Aloja de cebada"
```

### 2.4 Conectar con tu repositorio de GitHub
**IMPORTANTE**: Reemplaza `TU-USUARIO` y `TU-REPOSITORIO` con tus datos reales

```bash
git remote add origin https://github.com/TU-USUARIO/TU-REPOSITORIO.git
```

Si ya tenías un remote configurado y necesitas cambiarlo:
```bash
git remote set-url origin https://github.com/TU-USUARIO/TU-REPOSITORIO.git
```

### 2.5 Verificar que el remote está configurado
```bash
git remote -v
```

### 2.6 Subir los cambios a GitHub
```bash
git branch -M main
git push -u origin main
```

Si te pide credenciales:
- Usuario: tu nombre de usuario de GitHub
- Contraseña: usa un **Personal Access Token** (no tu contraseña)
  - Crea uno aquí: https://github.com/settings/tokens
  - Permisos necesarios: `repo` completo

---

## PASO 3: Desplegar en Vercel

### Opción A: Desde el sitio web de Vercel (RECOMENDADO)

1. **Ir a Vercel**: https://vercel.com
2. **Iniciar sesión** con tu cuenta de GitHub
3. **Clic en "Add New Project"**
4. **Importar tu repositorio de GitHub**:
   - Busca tu repositorio
   - Clic en "Import"
5. **Configurar el proyecto**:
   - **Framework Preset**: Vite
   - **Root Directory**: `./` (dejar por defecto)
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
6. **Variables de entorno** (si las necesitas):
   - Agregar las variables de Firebase si no están en el código
7. **Clic en "Deploy"**
8. **¡Listo!** En 2-3 minutos tu app estará en línea

### Opción B: Desde la terminal con Vercel CLI

1. **Instalar Vercel CLI**:
```bash
npm install -g vercel
```

2. **Iniciar sesión en Vercel**:
```bash
vercel login
```

3. **Desplegar**:
```bash
vercel
```

Responde las preguntas:
- Set up and deploy: `Y`
- Which scope: Selecciona tu cuenta
- Link to existing project: `N` (si es la primera vez)
- Project name: `justito-app` (o el que quieras)
- Directory: `.` (presiona Enter)
- Override settings: `N`

4. **Desplegar a producción**:
```bash
vercel --prod
```

---

## PASO 4: Configurar dominio personalizado (Opcional)

1. En Vercel, ve a tu proyecto
2. Settings → Domains
3. Agrega tu dominio personalizado
4. Sigue las instrucciones para configurar el DNS

---

## 🔄 Actualizar la app en el futuro

Cada vez que hagas cambios:

```bash
# 1. Agregar cambios
git add .

# 2. Hacer commit
git commit -m "descripción de los cambios"

# 3. Subir a GitHub
git push origin main
```

**Vercel automáticamente detectará los cambios y desplegará la nueva versión** 🎉

---

## ⚠️ Solución de problemas

### Error: "remote origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/TU-USUARIO/TU-REPOSITORIO.git
```

### Error al hacer push
```bash
git pull origin main --rebase
git push origin main
```

### Error de build en Vercel
- Verifica que `npm run build` funcione localmente
- Revisa los logs en el dashboard de Vercel
- Asegúrate de que todas las dependencias estén en `package.json`

---

## 📱 Notas importantes

- Tu app está configurada con Capacitor para Android
- Para la web, solo se despliega el contenido de React
- Firebase funcionará automáticamente en la web
- Los likes y datos de usuarios se guardarán en Firebase
- Las imágenes deben estar en la carpeta `public/images`

---

## ✅ Checklist

- [ ] Git inicializado
- [ ] Archivos agregados con `git add .`
- [ ] Commit realizado
- [ ] Repositorio de GitHub conectado
- [ ] Cambios subidos a GitHub
- [ ] Proyecto importado en Vercel
- [ ] Build exitoso
- [ ] App funcionando en línea

---

¡Tu App Justito estará disponible en una URL como:
`https://justito-app.vercel.app` o tu dominio personalizado!

