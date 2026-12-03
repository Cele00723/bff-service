# Monitor de Indicadores Económicos de Chile (React 19 + NestJS BFF)
Se busca crear una aplicación web en donde se pueda separar la parte visual (frontend) con la parte que busca los datos (backend), con el fin de que, si buscamos cambiar una parte del diseño, por ejemplo, este no afecta al servidor y viceversa. 

## Integrante:
Celestina Piniao Ortega 21.639.245-0 

## Como funciona el proyecto
* **bff-service:** Es un servidor hecho en NestJS creado exclusivamente para ayudar a tu página web. Usa Axios (una herramienta para hacer llamadas por internet) para ir a pedirle información a mindicador.cl, evitando que React tenga que hacerlo directamente
* **frontend-cliente:** Es todo lo que se ve y se hace click en la pantalla del navegador. React hace que la página sea interactiva, Material UI entrega los elementos visuales listos (como tarjetas, tablas, alertas) y Bootstrap los ordena en filas y columnas para que se vean bien en cualquier pantalla.

## Instrucciones de Ejecución del proyecto

### 1. Ejecutar Capa BFF
```bash
cd bff-service-
npm install
npm run start:dev
```
El servicio quedará disponible en `http://localhost:3000`

### 2. Ejecutar Capa Frontend
En una segunda terminal:
```bash
cd frontend-cliente
npm install
npm run dev
```
La aplicación quedará disponible en `http://localhost:5173`.
