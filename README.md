# Proyecto Web AVG

## Resumen del workspace
Este repositorio contiene varios componentes relacionados con una aplicación web y su API.

Carpetas principales:
- `proyecto/web-avg-app`: aplicación integrada con backend Node.js y frontend Django.
- `api/`: carpeta raíz adicional que contiene un esqueleto de backend en desarrollo.
- `web/`: carpeta raíz adicional que contiene un esqueleto de frontend en desarrollo.

## Estructura principal
- `proyecto/web-avg-app/api`: API REST mínima.
- `proyecto/web-avg-app/web`: aplicación Django.
- `proyecto/web-avg-app/docker-compose.yml`: orquesta MySQL, API y Django.
- `proyecto/web-avg-app/run-local.ps1`: arranca API y Django localmente en Windows.
- `proyecto/web-avg-app/docs`: documentación del subproyecto.

## Ejecución rápida
### Con Docker
1. Abrir PowerShell en `proyecto/web-avg-app`
2. Ejecutar:
```powershell
docker compose up --build
```
3. Acceder a:
- `http://localhost:3000` para la API
- `http://localhost:8000` para la aplicación Django

### Sin Docker (Windows)
1. Abrir PowerShell en `proyecto/web-avg-app`
2. Ejecutar:
```powershell
.\run-local.ps1
```

## Endpoints útiles
- `http://localhost:3000/api/catalogo`
- `http://localhost:3000/health`

## Documentación adicional
- `proyecto/web-avg-app/README.md`
- `proyecto/web-avg-app/api/README.md`
- `proyecto/web-avg-app/web/README.md`
- `proyecto/web-avg-app/docs/`

## Notas
- Requiere Node.js 18+ y Python 3.11.
- Los directorios `api/` y `web/` en la raíz del workspace son componentes con estructura base que pueden requerir implementación adicional.
- La documentación principal y los comandos de arranque están centralizados en `proyecto/web-avg-app`.
