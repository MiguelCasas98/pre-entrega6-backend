import BookingsRepository from "../repositories/bookings.repository.js";

class BookingsService {
  static async getById(bid) {
    return await BookingsRepository.getById(bid);
  }

  static async create(data) {
    return await BookingsRepository.create(data);
  }

  static async addService(bid, sid) {
    return await BookingsRepository.addService(bid, sid);
  }
}

export default BookingsService;