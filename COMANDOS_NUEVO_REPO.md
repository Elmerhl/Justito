# 🚀 Comandos para NUEVO Repositorio de GitHub

## 📝 Pasos a seguir:

### 1️⃣ Navegar al proyecto
```powershell
cd "C:\Users\elmer\Downloads\App Justito 1 (1) 2\AppJustito\Appj\project"
```

### 2️⃣ Inicializar Git (si no existe)
```powershell
git init
```

### 3️⃣ Agregar TODOS los archivos
```powershell
git add .
```

### 4️⃣ Hacer el primer commit
```powershell
git commit -m "feat: versión inicial con 52+ recetas tradicionales bolivianas"
```

### 5️⃣ Renombrar la rama a 'main'
```powershell
git branch -M main
```

### 6️⃣ Conectar con el NUEVO repositorio
⚠️ **REEMPLAZA** esta URL con la de tu nuevo repositorio:

```powershell
git remote add origin https://github.com/TU-USUARIO/TU-NUEVO-REPO.git
```

Ejemplo:
```powershell
git remote add origin https://github.com/elmer/app-justito.git
```

### 7️⃣ Verificar que está conectado
```powershell
git remote -v
```

Deberías ver algo como:
```
origin  https://github.com/TU-USUARIO/TU-NUEVO-REPO.git (fetch)
origin  https://github.com/TU-USUARIO/TU-NUEVO-REPO.git (push)
```

### 8️⃣ Subir todo a GitHub
```powershell
git push -u origin main
```

---

## ✅ ¡Listo! Tu código está en GitHub

Ahora ve a tu repositorio en el navegador:
```
https://github.com/TU-USUARIO/TU-NUEVO-REPO
```

---

## 🚀 SIGUIENTE PASO: Desplegar en Vercel

### Opción más fácil (recomendada):

1. Ve a: **https://vercel.com**
2. **Login** con tu cuenta de GitHub
3. Clic en **"Add New Project"**
4. **Selecciona** tu nuevo repositorio
5. **Configuración automática** (Vercel detecta que es Vite):
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
6. Clic en **"Deploy"**
7. ¡Espera 2-3 minutos! ☕

---

## 🎉 Resultado:

Tu app estará en una URL como:
- `https://app-justito.vercel.app`
- O `https://tu-proyecto-xxxxx.vercel.app`

---

## ⚠️ Solución de problemas comunes:

### Si ya existe un remote anterior:
```powershell
git remote remove origin
git remote add origin https://github.com/TU-USUARIO/TU-NUEVO-REPO.git
```

### Si te pide autenticación:
- **Usuario**: Tu nombre de usuario de GitHub
- **Contraseña**: Usa un **Personal Access Token**
  - Créalo aquí: https://github.com/settings/tokens
  - Marca: `repo` (todos los permisos)
  - Copia el token y úsalo como contraseña

### Si dice "failed to push":
```powershell
git pull origin main --allow-unrelated-histories
git push origin main
```

---

## 📱 Actualizaciones futuras:

Cada vez que hagas cambios:

```powershell
git add .
git commit -m "descripción del cambio"
git push origin main
```

Vercel desplegará automáticamente. ✨

