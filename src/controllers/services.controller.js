import ServicesService from "../services/services.service.js";

class ServicesController {
  static async getAll(req, res) {
    try {
      const services = await ServicesService.getAll();
      res.json(services);
    } catch (error) {
      res.status(500).json({ error: "Error obteniendo servicios" });
    }
  }

  static async getById(req, res) {
    try {
      const service = await ServicesService.getById(req.params.sid);
      if (!service) return res.status(404).json({ error: "Servicio no encontrado" });
      res.json(service);
    } catch (error) {
      res.status(500).json({ error: "Error obteniendo servicio" });
    }
  }

  static async create(req, res) {
    try {
      const newService = await ServicesService.create(req.body);
      res.status(201).json(newService);
    } catch (error) {
      res.status(500).json({ error: "Error creando servicio" });
    }
  }

  static async update(req, res) {
    try {
      const updated = await ServicesService.update(req.params.sid, req.body);
      if (!updated) return res.status(404).json({ error: "Servicio no encontrado" });
      res.json(updated);
    } catch (error) {
      res.status(500).json({ error: "Error actualizando servicio" });
    }
  }

  static async delete(req, res) {
    try {
      const deleted = await ServicesService.delete(req.params.sid);
      if (!deleted) return res.status(404).json({ error: "Servicio no encontrado" });
      res.json({ message: "Servicio eliminado" });
    } catch (error) {
      res.status(500).json({ error: "Error eliminando servicio" });
    }
  }
}

export default ServicesController;