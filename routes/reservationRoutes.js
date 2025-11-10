import { Router } from 'express';
import {
  createReservation,
  deleteReservation,
  filterByDateRange,
  filterByGuests,
  filterByHotel,
  filterByRoomType,
  filterByStayLength,
  filterByStatus,
  getReservationById,
  getReservations,
  updateReservation,
} from '../controllers/reservationController.js';

const router = Router();

router.post('/', createReservation);
router.get('/', getReservations);

router.get('/hotel/:hotel', filterByHotel);
router.get('/rango-fechas', filterByDateRange);
router.get('/tipo-habitacion/:tipoHabitacion', filterByRoomType);
router.get('/estado/:estado', filterByStatus);
router.get('/estadia', filterByStayLength);
router.get('/num-huespedes', filterByGuests);

router.get('/:id', getReservationById);
router.put('/:id', updateReservation);
router.delete('/:id', deleteReservation);

export default router;
