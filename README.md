# API de Reservas Hoteleras

Aplicación de servicios construida con Node.js y Express para administrar las reservas de un hotel. La API incluye operaciones CRUD completas y seis filtros adicionales para responder a casos de uso comunes en la industria hotelera. Además, se expone documentación interactiva con Swagger (OpenAPI 3.0).

## Requisitos previos

- Node.js 18 o superior.
- npm 9 o superior.

## Configuración del proyecto

1. Clona el repositorio.
2. Instala las dependencias.

   ```bash
   npm install
   ```

3. Copia el archivo `.env` de ejemplo y ajusta los valores necesarios. El proyecto solo requiere la variable `PORT`.

   ```bash
   cp .env .env.local # Opcional si deseas mantener variables separadas
   ```

4. Inicia el servidor.

   ```bash
   npm start
   ```

   El servidor arrancará en `http://localhost:PORT` y la documentación estará disponible en `http://localhost:PORT/api/docs`.

## Scripts disponibles

- `npm start`: inicia el servidor en modo producción.
- `npm run dev`: inicia el servidor con _hot reload_ (requiere instalar `nodemon` de manera global o como dependencia de desarrollo).

## Arquitectura

```
├─ controllers
│  └─ reservationController.js
├─ routes
│  └─ reservationRoutes.js
├─ server.js
├─ .env
├─ .prettierrc
├─ package.json
└─ package-lock.json
```

## Endpoints principales

| Acción | Método | Endpoint | Descripción |
| ------ | ------ | -------- | ----------- |
| Crear reserva | POST | `/api/reservas` | Crea una nueva reserva con validación básica. |
| Listar reservas | GET | `/api/reservas` | Obtiene todas las reservas almacenadas. |
| Obtener por ID | GET | `/api/reservas/:id` | Recupera una reserva específica. |
| Actualizar | PUT | `/api/reservas/:id` | Actualiza parcialmente los datos de una reserva. |
| Eliminar | DELETE | `/api/reservas/:id` | Elimina una reserva por identificador. |

## Filtros adicionales

| Filtro | Método | Endpoint | Uso |
| ------ | ------ | -------- | --- |
| Por hotel | GET | `/api/reservas/hotel/:hotel` | Obtiene reservas por nombre de hotel. |
| Por rango de fechas | GET | `/api/reservas/rango-fechas?fechaInicio=YYYY-MM-DD&fechaFin=YYYY-MM-DD` | Filtra las reservas cuya fecha de entrada cae dentro del rango. |
| Por tipo de habitación | GET | `/api/reservas/tipo-habitacion/:tipoHabitacion` | Devuelve reservas por categoría de habitación. |
| Por estado | GET | `/api/reservas/estado/:estado` | Lista las reservas según su estado (confirmada, pendiente, cancelada, etc.). |
| Por duración de estadía | GET | `/api/reservas/estadia?minNoches=NUM&maxNoches=NUM` | Filtra por número de noches. |
| Por cantidad de huéspedes | GET | `/api/reservas/num-huespedes?minHuespedes=NUM&maxHuespedes=NUM` | Filtra por capacidad de huéspedes. |

## Datos de ejemplo

La API utiliza un arreglo en memoria como base de datos de ejemplo. Esto permite probar rápidamente la funcionalidad sin configurar un motor de base de datos externo. En un entorno productivo deberás reemplazar esta capa por una solución persistente (por ejemplo, PostgreSQL, MongoDB o un servicio administrado).

## Documentación OpenAPI

La documentación se genera automáticamente con `swagger-jsdoc` y se expone mediante `swagger-ui-express`. Puedes acceder a la especificación navegando a `/api/docs` una vez iniciado el servidor.

## Próximos pasos sugeridos

- Añadir persistencia real mediante una base de datos.
- Gestionar autenticación y autorización para proteger los recursos.
- Añadir pruebas unitarias e integración con herramientas como Jest o Supertest.
