import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
import reservationRoutes from './routes/reservationRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const swaggerDefinition = {
  openapi: '3.0.1',
  info: {
    title: 'API de Reservas de Hoteles',
    version: '1.0.0',
    description:
      'Servicio REST para la gestión de reservas de hotel, incluye operaciones CRUD y filtros avanzados.',
  },
  servers: [{ url: `http://localhost:${PORT}`, description: 'Servidor local' }],
};

const swaggerOptions = {
  swaggerDefinition,
  apis: ['./routes/*.js', './server.js'],
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);

app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get('/', (_req, res) => {
  res.json({
    message:
      'Bienvenido a la API de gestión de reservas hoteleras. Visita /api/docs para la documentación completa.',
  });
});

/**
 * @swagger
 * tags:
 *   name: Reservas
 *   description: Endpoints para gestionar reservas de hotel.
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Reserva:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *         hotel:
 *           type: string
 *         guestName:
 *           type: string
 *         checkIn:
 *           type: string
 *           format: date
 *         checkOut:
 *           type: string
 *           format: date
 *         roomType:
 *           type: string
 *         status:
 *           type: string
 *         guests:
 *           type: integer
 *         createdAt:
 *           type: string
 *           format: date
 *       required:
 *         - hotel
 *         - guestName
 *         - checkIn
 *         - checkOut
 *         - roomType
 */

/**
 * @swagger
 * /api/reservas:
 *   get:
 *     summary: Obtener todas las reservas.
 *     tags: [Reservas]
 *     responses:
 *       200:
 *         description: Lista de reservas.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Reserva'
 *   post:
 *     summary: Crear una nueva reserva.
 *     tags: [Reservas]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Reserva'
 *     responses:
 *       201:
 *         description: Reserva creada.
 *       400:
 *         description: Datos incompletos.
 */

/**
 * @swagger
 * /api/reservas/{id}:
 *   get:
 *     summary: Obtener una reserva por ID.
 *     tags: [Reservas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Reserva encontrada.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Reserva'
 *       404:
 *         description: Reserva no encontrada.
 *   put:
 *     summary: Actualizar una reserva por ID.
 *     tags: [Reservas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Reserva actualizada.
 *       404:
 *         description: Reserva no encontrada.
 *   delete:
 *     summary: Eliminar una reserva por ID.
 *     tags: [Reservas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Reserva eliminada.
 *       404:
 *         description: Reserva no encontrada.
 */

/**
 * @swagger
 * /api/reservas/hotel/{hotel}:
 *   get:
 *     summary: Filtrar reservas por hotel.
 *     tags: [Reservas]
 *     parameters:
 *       - in: path
 *         name: hotel
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Reservas filtradas por hotel.
 */

/**
 * @swagger
 * /api/reservas/rango-fechas:
 *   get:
 *     summary: Filtrar reservas por rango de fechas.
 *     tags: [Reservas]
 *     parameters:
 *       - in: query
 *         name: fechaInicio
 *         schema:
 *           type: string
 *           format: date
 *       - in: query
 *         name: fechaFin
 *         schema:
 *           type: string
 *           format: date
 *     responses:
 *       200:
 *         description: Reservas filtradas por fecha.
 *       400:
 *         description: Parámetros inválidos.
 */

/**
 * @swagger
 * /api/reservas/tipo-habitacion/{tipoHabitacion}:
 *   get:
 *     summary: Filtrar reservas por tipo de habitación.
 *     tags: [Reservas]
 *     parameters:
 *       - in: path
 *         name: tipoHabitacion
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Reservas filtradas por tipo de habitación.
 */

/**
 * @swagger
 * /api/reservas/estado/{estado}:
 *   get:
 *     summary: Filtrar reservas por estado.
 *     tags: [Reservas]
 *     parameters:
 *       - in: path
 *         name: estado
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Reservas filtradas por estado.
 */

/**
 * @swagger
 * /api/reservas/estadia:
 *   get:
 *     summary: Filtrar reservas por duración de estadía.
 *     tags: [Reservas]
 *     parameters:
 *       - in: query
 *         name: minNoches
 *         schema:
 *           type: integer
 *       - in: query
 *         name: maxNoches
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Reservas filtradas por duración de estadía.
 *       400:
 *         description: Parámetros inválidos.
 */

/**
 * @swagger
 * /api/reservas/num-huespedes:
 *   get:
 *     summary: Filtrar reservas por cantidad de huéspedes.
 *     tags: [Reservas]
 *     parameters:
 *       - in: query
 *         name: minHuespedes
 *         schema:
 *           type: integer
 *       - in: query
 *         name: maxHuespedes
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Reservas filtradas por cantidad de huéspedes.
 *       400:
 *         description: Parámetros inválidos.
 */

app.use('/api/reservas', reservationRoutes);

app.use((req, res) => {
  res.status(404).json({ message: 'Recurso no encontrado.' });
});

app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
