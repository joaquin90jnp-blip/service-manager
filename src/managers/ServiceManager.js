import fs from "fs";
import path from "path";

const DATA_FILE = path.resolve("src/data/services.json");

class ServiceManager {
  constructor() {
    this.services = this.loadServices();
  }

  loadServices() {
    try {
      const data = fs.readFileSync(DATA_FILE, "utf-8");
      return JSON.parse(data);
    } catch (error) {
      console.error("Error cargando servicios:", error.message);
      return [];
    }
  }

  saveServices() {
    try {
      fs.writeFileSync(DATA_FILE, JSON.stringify(this.services, null, 2), "utf-8");
    } catch (error) {
      console.error("Error guardando servicios:", error.message);
    }
  }

  generateId() {
    const maxId = this.services.reduce((max, s) => (s.id > max ? s.id : max), 0);
    return maxId + 1;
  }

  getServices() {
    return [...this.services];
  }

  getServiceById(id) {
    const service = this.services.find((s) => s.id === id);
    return service || null;
  }

  addService(serviceData) {
    const requiredFields = ["name", "description", "duration", "price", "category", "available"];
    const missing = requiredFields.filter((field) => !serviceData[field]);
    if (missing.length > 0) {
      throw new Error(`Campos requeridos faltantes: ${missing.join(", ")}`);
    }

    const newService = {
      id: this.generateId(),
      name: serviceData.name,
      description: serviceData.description,
      duration: serviceData.duration,
      price: serviceData.price,
      category: serviceData.category,
      available: serviceData.available,
    };

    this.services.push(newService);
    this.saveServices();
    return newService;
  }

  updateService(id, updatedData) {
    const index = this.services.findIndex((s) => s.id === id);
    if (index === -1) return null;

    if ("id" in updatedData) {
      delete updatedData.id;
    }

    this.services[index] = { ...this.services[index], ...updatedData };
    this.saveServices();
    return this.services[index];
  }

  deleteService(id) {
    const index = this.services.findIndex((s) => s.id === id);
    if (index === -1) return null;

    const deleted = this.services.splice(index, 1)[0];
    this.saveServices();
    return deleted;
  }
}

export default ServiceManager;