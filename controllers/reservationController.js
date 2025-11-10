const reservations = [
  {
    id: 1,
    hotel: 'Hotel Miramar',
    guestName: 'Laura Pérez',
    checkIn: '2024-07-01',
    checkOut: '2024-07-05',
    roomType: 'suite',
    status: 'confirmada',
    guests: 2,
    createdAt: '2024-05-15',
  },
  {
    id: 2,
    hotel: 'Hotel Miramar',
    guestName: 'Carlos Gómez',
    checkIn: '2024-07-10',
    checkOut: '2024-07-12',
    roomType: 'doble',
    status: 'pendiente',
    guests: 3,
    createdAt: '2024-05-20',
  },
  {
    id: 3,
    hotel: 'Hotel Andino',
    guestName: 'Juana Rivas',
    checkIn: '2024-08-02',
    checkOut: '2024-08-09',
    roomType: 'familiar',
    status: 'cancelada',
    guests: 5,
    createdAt: '2024-06-01',
  },
];

const calculateNights = (checkIn, checkOut) => {
  const start = new Date(checkIn);
  const end = new Date(checkOut);
  const diff = end - start;
  return Math.round(diff / (1000 * 60 * 60 * 24));
};

const nextId = () =>
  reservations.length ? Math.max(...reservations.map((r) => r.id)) + 1 : 1;

export const createReservation = (req, res) => {
  const {
    hotel,
    guestName,
    checkIn,
    checkOut,
    roomType,
    status = 'pendiente',
    guests = 1,
  } = req.body;

  if (!hotel || !guestName || !checkIn || !checkOut || !roomType) {
    return res.status(400).json({
      message:
        'hotel, guestName, checkIn, checkOut y roomType son campos obligatorios.',
    });
  }

  const newReservation = {
    id: nextId(),
    hotel,
    guestName,
    checkIn,
    checkOut,
    roomType,
    status,
    guests,
    createdAt: new Date().toISOString().slice(0, 10),
  };

  reservations.push(newReservation);
  return res.status(201).json(newReservation);
};

export const getReservations = (req, res) => {
  res.json(reservations);
};

export const getReservationById = (req, res) => {
  const id = Number(req.params.id);
  const reservation = reservations.find((item) => item.id === id);

  if (!reservation) {
    return res.status(404).json({ message: `No se encontró la reserva ${id}.` });
  }

  return res.json(reservation);
};

export const updateReservation = (req, res) => {
  const id = Number(req.params.id);
  const reservationIndex = reservations.findIndex((item) => item.id === id);

  if (reservationIndex === -1) {
    return res.status(404).json({ message: `No se encontró la reserva ${id}.` });
  }

  const updatedReservation = {
    ...reservations[reservationIndex],
    ...req.body,
  };

  reservations[reservationIndex] = updatedReservation;
  return res.json(updatedReservation);
};

export const deleteReservation = (req, res) => {
  const id = Number(req.params.id);
  const reservationIndex = reservations.findIndex((item) => item.id === id);

  if (reservationIndex === -1) {
    return res.status(404).json({ message: `No se encontró la reserva ${id}.` });
  }

  const [removedReservation] = reservations.splice(reservationIndex, 1);
  return res.json({
    message: `La reserva ${id} fue eliminada correctamente.`,
    reservation: removedReservation,
  });
};

export const filterByHotel = (req, res) => {
  const { hotel } = req.params;
  const filtered = reservations.filter(
    (reservation) => reservation.hotel.toLowerCase() === hotel.toLowerCase()
  );
  res.json(filtered);
};

export const filterByDateRange = (req, res) => {
  const { fechaInicio, fechaFin } = req.query;

  if (!fechaInicio || !fechaFin) {
    return res.status(400).json({
      message: 'Debe proporcionar fechaInicio y fechaFin en el formato YYYY-MM-DD.',
    });
  }

  const start = new Date(fechaInicio);
  const end = new Date(fechaFin);

  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    return res.status(400).json({ message: 'Las fechas proporcionadas no son válidas.' });
  }

  const filtered = reservations.filter((reservation) => {
    const checkInDate = new Date(reservation.checkIn);
    return checkInDate >= start && checkInDate <= end;
  });

  res.json(filtered);
};

export const filterByRoomType = (req, res) => {
  const { tipoHabitacion } = req.params;
  const filtered = reservations.filter(
    (reservation) =>
      reservation.roomType.toLowerCase() === tipoHabitacion.toLowerCase()
  );
  res.json(filtered);
};

export const filterByStatus = (req, res) => {
  const { estado } = req.params;
  const filtered = reservations.filter(
    (reservation) => reservation.status.toLowerCase() === estado.toLowerCase()
  );
  res.json(filtered);
};

export const filterByStayLength = (req, res) => {
  const { minNoches, maxNoches } = req.query;

  const min = minNoches ? Number(minNoches) : 0;
  const max = maxNoches ? Number(maxNoches) : Number.POSITIVE_INFINITY;

  if (Number.isNaN(min) || Number.isNaN(max)) {
    return res.status(400).json({
      message: 'minNoches y maxNoches deben ser números válidos.',
    });
  }

  const filtered = reservations.filter((reservation) => {
    const nights = calculateNights(reservation.checkIn, reservation.checkOut);
    return nights >= min && nights <= max;
  });

  res.json(filtered);
};

export const filterByGuests = (req, res) => {
  const { minHuespedes, maxHuespedes } = req.query;

  const min = minHuespedes ? Number(minHuespedes) : 1;
  const max = maxHuespedes ? Number(maxHuespedes) : Number.POSITIVE_INFINITY;

  if (Number.isNaN(min) || Number.isNaN(max)) {
    return res.status(400).json({
      message: 'minHuespedes y maxHuespedes deben ser números válidos.',
    });
  }

  const filtered = reservations.filter(
    (reservation) => reservation.guests >= min && reservation.guests <= max
  );

  res.json(filtered);
};

export default {
  createReservation,
  getReservations,
  getReservationById,
  updateReservation,
  deleteReservation,
  filterByHotel,
  filterByDateRange,
  filterByRoomType,
  filterByStatus,
  filterByStayLength,
  filterByGuests,
};
