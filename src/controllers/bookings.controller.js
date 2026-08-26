import BookingsService from "../services/bookings.service.js";

class BookingsController {
  static async getById(req, res) {
    try {
      const booking = await BookingsService.getById(req.params.bid);
      if (!booking) return res.status(404).json({ error: "Booking no encontrado" });
      res.json(booking);
    } catch (error) {
      res.status(500).json({ error: "Error obteniendo booking" });
    }
  }

  static async create(req, res) {
    try {
      const newBooking = await BookingsService.create(req.body);
      res.status(201).json(newBooking);
    } catch (error) {
      res.status(500).json({ error: "Error creando booking" });
    }
  }

  static async addService(req, res) {
    try {
      const updated = await BookingsService.addService(req.params.bid, req.params.sid);
      if (!updated) return res.status(404).json({ error: "Booking no encontrado" });
      res.json(updated);
    } catch (error) {
      res.status(500).json({ error: "Error agregando servicio al booking" });
    }
  }
}

export default BookingsController;