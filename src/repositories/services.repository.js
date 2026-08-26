import ServicesDAO from "../dao/services.dao.js";

class ServicesRepository {
  static async getAll() {
    return await ServicesDAO.getAll();
  }

  static async getById(sid) {
    return await ServicesDAO.getById(sid);
  }

  static async create(data) {
    return await ServicesDAO.create(data);
  }

  static async update(sid, data) {
    return await ServicesDAO.update(sid, data);
  }

  static async delete(sid) {
    return await ServicesDAO.delete(sid);
  }
}

export default ServicesRepository;