import ServiceModel from "../models/service.model.js";

class ServicesDAO {
  static async getAll() {
    return await ServiceModel.find();
  }

  static async getById(sid) {
    return await ServiceModel.findById(sid);
  }

  static async create(data) {
    return await ServiceModel.create(data);
  }

  static async update(sid, data) {
    return await ServiceModel.findByIdAndUpdate(sid, data, { new: true });
  }

  static async delete(sid) {
    return await ServiceModel.findByIdAndDelete(sid);
  }
}

export default ServicesDAO;