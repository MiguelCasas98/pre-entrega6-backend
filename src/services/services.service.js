import ServicesRepository from "../repositories/services.repository.js";

class ServicesService {
  static async getAll() {
    return await ServicesRepository.getAll();
  }

  static async getById(sid) {
    return await ServicesRepository.getById(sid);
  }

  static async create(data) {
    return await ServicesRepository.create(data);
  }

  static async update(sid, data) {
    return await ServicesRepository.update(sid, data);
  }

  static async delete(sid) {
    return await ServicesRepository.delete(sid);
  }
}

export default ServicesService;