LA TIENDITA - Sumativa 3

RESUMEN
Aplicación web para explorar ejercicios de fuerza y cardio, ver su detalle
y agregarlos a un planificador personal. Funciona como un carrito de compras,
pero sin pagos. Los datos se simulan en el navegador, sin un backend real.

TECNOLOGÍAS
- React y Vite
- React Router
- Bootstrap CSS
- API REST y GraphQL simuladas con Mock Service Worker (MSW)
- Vitest y Testing Library (pruebas y cobertura)
- Cypress (pruebas E2E)

FUNCIONALIDADES
- Listado de entrenamientos.
- Detalle de cada entrenamiento: imagen, categoría, zona, descripción
  y recomendación de series o duración.
- Agregar y quitar entrenamientos del planificador.
- Ver el total de entrenamientos agregados y vaciar el planificador.
- Formulario de contacto con validación (demostrativo, no envía mensajes).

INSTALACIÓN Y USO
    npm install
    npm run dev

PRUEBAS
    npx vitest run --coverage      Pruebas unitarias y cobertura
    npm run cy:open                Cypress (con la aplicación en ejecución)
    npm run test:e2e               Inicia la aplicación y ejecuta Cypress

NOTA
El planificador se guarda en memoria, por lo que se vacía al recargar la página. No existe base de datos asociada.
