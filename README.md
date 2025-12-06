## 🚀 Inicio Rápido con Docker (Recomendado)

Si tienes Docker instalado, esta es la forma más sencilla de ejecutar toda la aplicación.

1.  **Clonar el repositorio** (si aún no lo has hecho):
    ```bash
    git clone <repository_url>
    cd prueba-tecnica-fullstack
    ```

2.  **Construir y ejecutar contenedores**:
    ```bash
    docker-compose up --build
    ```
    Este comando descargará las imágenes necesarias, construirá el frontend y backend, e iniciará los servicios.

3.  **Acceder a la aplicación**:
    *   **Frontend**: [http://localhost:3000](http://localhost:3000)
    *   **Documentación API (Swagger)**: [http://localhost:8000/docs](http://localhost:8000/docs)

Para detener la aplicación, usa `Ctrl+C` en la terminal o ejecuta `docker-compose down`.

---

## 🛠 Instalación y Ejecución Manual

Si prefieres ejecutar los servicios individualmente en tu máquina local.

### Prerrequisitos
*   Python 3.9+
*   Node.js 18+
*   Git Bash (Recomendado en Windows)

### 1. Configuración del Backend

1.  Navega a la carpeta del backend:
    ```bash
    cd backend
    ```

2.  Crea un entorno virtual:
    ```bash
    python -m venv venv
    ```

3.  Activa el entorno virtual:
    *   **Windows (Git Bash):** `source venv/Scripts/activate`
    *   **Windows (CMD/PowerShell):** `.\venv\Scripts\activate`
    *   **Mac/Linux:** `source venv/bin/activate`

4.  Instala las dependencias:
    ```bash
    pip install -r requirements.txt
    ```

5.  Carga los datos iniciales (Seed de la base de datos):
    ```bash
    python seed.py
    ```
    *Nota: Esto creará un archivo `campaigns.db` local SQLite.*

6.  Inicia el servidor de desarrollo:
    ```bash
    python -m uvicorn app.main:app --reload
    ```
    El backend estará corriendo en `http://localhost:8000`.

### 2. Configuración del Frontend

1.  Abre una nueva terminal y navega a la carpeta del frontend:
    ```bash
    cd frontend
    ```

2.  Instala las dependencias de Node:
    ```bash
    npm install
    ```

3.  Inicia el servidor de desarrollo:
    ```bash
    npm run dev
    ```
    El frontend estará disponible generalmente en `http://localhost:5173` (la terminal te confirmará el puerto exacto).

---

## 🧪 Ejecutar Tests

El proyecto incluye tests unitarios para verificar la integridad de la API.

1.  Asegúrate de tener el entorno virtual del backend activado.
2.  Desde la carpeta `backend/`:
    ```bash
    pytest
    ```

---

## 📁 Estructura del Proyecto

*   `backend/`: API REST construida con FastAPI, SQLAlchemy y SQLite.
*   `frontend/`: SPA construida con React, TypeScript, Vite y Recharts.
*   `instrucciones.md`: Instrucciones originales de la prueba técnica.
*   `docker-compose.yml`: Orquestación de contenedores para despliegue simplificado.
