import BookingsDAO from "../dao/bookings.dao.js";

class BookingsRepository {
  static async getById(bid) {
    return await BookingsDAO.getById(bid);
  }

  static async create(data) {
    return await BookingsDAO.create(data);
  }

  static async addService(bid, sid) {
    return await BookingsDAO.addService(bid, sid);
  }
}

export default BookingsRepository;