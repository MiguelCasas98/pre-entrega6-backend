import BookingModel from "../models/booking.model.js";

class BookingsDAO {
  static async getById(bid) {
    return await BookingModel.findById(bid).populate("services.service");
  }

  static async create(data) {
    return await BookingModel.create(data);
  }

  static async addService(bid, sid) {
    const booking = await BookingModel.findById(bid);
    if (!booking) return null;
    
    const existing = booking.services.find(
      s => s.service.toString() === sid
    );

    if (existing) {
      existing.quantity += 1;
    } else {
      booking.services.push({
        service: sid,   // <-- SOLO ObjectId
        quantity: 1
      });
    }

    await booking.save();
    
    return await BookingModel.findById(bid).populate("services.service");
  }
}

export default BookingsDAO;