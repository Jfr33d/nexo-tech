# Nexo Tech

Aplicación web de una sola página (SPA) realizada para Diseño Web II, UPDS. Propuesta académica inspirada en las necesidades de un comercio tecnológico como JC Computers de Santa Cruz, Bolivia. No es su sitio oficial; los precios se tomaron como referencia de catálogos públicos y los datos de stock, novedades y popularidad son simulados. No existe pago, pedido ni autenticación real.

## Tecnologías

Vue 3 (Composition API), Vite, JavaScript ES6, Vue Router, Pinia, Axios, JSON Server, Swiper y Lucide. CSS responsive, transiciones e IntersectionObserver. El carrito usa localStorage.

## Ejecución en Visual Studio Code (CMD)

1. Abrir la carpeta del proyecto, ejecutar `npm ci`.
2. En una terminal: `npm run api` (http://localhost:3001/api/productos).
3. En otra terminal: `npm run dev` (http://localhost:5173).
4. Pruebas de lógica: `npm test`. Compilación: `npm run build`.

JSON Server crea db.json a partir de db.seed.json en el primer arranque. Para reiniciar los datos de demostración, detenga el servidor y elimine db.json (solo si desea perder los cambios), después ejecute npm run api nuevamente.

## Arquitectura

- src/components: encabezado, tarjetas de producto, imagen y pie reutilizables.
- src/views: Inicio, catálogo, detalle, setup, carrito y administración.
- src/services/api.js: Axios, GET, POST, PATCH, DELETE.
- src/stores: estado compartido y operaciones CRUD.
- src/router/index.js: navegación SPA con hash.
- src/utils/catalogo.js: filtrado, cálculo de descuentos y recomendación.
- db.seed.json: catálogo inicial; stock y popularidad son de demostración.
- tests/catalogo.test.js: pruebas de funciones puras.

## Configurador

Selecciona el producto disponible más barato de cada tipo según el perfil. Económico considera todos los productos disponibles del tipo, sin filtrar por perfil. Prioriza los artículos de menor precio para cubrir más tipos sin superar el presupuesto; informa los tipos faltantes y distingue un subtotal parcial del total de un setup completo. No comprueba compatibilidad técnica.

El formulario de administración permite editar los perfiles. El carrito sincroniza precio y stock al cargar el catálogo o modificar el inventario.

## Endpoints

| Método | Ruta | Uso |
| --- | --- | --- |
| GET | /api/productos | Consultar productos |
| GET | /api/categorias | Consultar categorías |
| POST | /api/productos | Crear producto (objeto JSON) |
| PATCH | /api/productos/:id | Editar producto |
| DELETE | /api/productos/:id | Eliminar producto |

## Publicación

Repositorio: https://github.com/Jfr33d/nexo-tech

API pública: https://nexo-tech.onrender.com/api/productos. Para crear otro Web Service en Render, conectar este repositorio y usar build command npm ci, start command npm start. Comprobar https://...onrender.com/health y https://...onrender.com/api/productos. La base JSON en alojamiento gratuito puede reiniciarse; no usar datos reales. La API es pública sin autenticación y permite cambios de demostración.

Frontend: importar repositorio en Vercel como Vite; agregar variable de entorno VITE_API_URL con la URL de Render + /api. Build npm run build, output dist. Comprobar que el catálogo se cargue desde la API pública. URL final: https://nexo-tech-two.vercel.app/

## Fuentes de referencia

- JC Computers: https://linktr.ee/jc_computers
- TLG: https://todoentlg.com/
- elgenioX: https://elgeniox.com/
- Multicenter: https://www.multicenter.com/tecnologia
- PcComponentes: https://www.pccomponentes.com/
- Cyberpuerta: https://www.cyberpuerta.mx/
- Micro Center: https://www.microcenter.com/

Imágenes de producto de los catálogos de referencia, usadas con fines ilustrativos académicos; sus derechos corresponden a sus titulares. Los 18 productos iniciales tienen fotografías WebP locales; si alguna imagen falla se utiliza un icono. No se copió el diseño de ninguna tienda.

Autor: Leonardo Freed Parada Sanchez.
