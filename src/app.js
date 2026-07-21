import "./config/env.config.js";
import ServiceManager from "./managers/ServiceManager.js";

const manager = new ServiceManager();

console.log("=== Service Manager Demo ===\n");

console.log("--- Todos los servicios ---");
console.log(manager.getServices());

console.log("\n--- Servicio por ID (1) ---");
console.log(manager.getServiceById(1));

console.log("\n--- Agregar servicio ---");
try {
  const nuevo = manager.addService({
    name: "Tratamiento keratina",
    description: "Tratamiento de keratina para cabello liso y brillante",
    duration: 120,
    price: 80.0,
    category: "Peluquería",
    available: true,
  });
  console.log("Servicio agregado:", nuevo);
} catch (err) {
  console.error("Error:", err.message);
}

console.log("\n--- Actualizar servicio (ID 4) ---");
const actualizado = manager.updateService(4, { available: true, price: 40.0 });
console.log(actualizado ? "Actualizado:" : "No encontrado", actualizado);

console.log("\n--- Eliminar servicio (ID 5) ---");
const eliminado = manager.deleteService(5);
console.log(eliminado ? "Eliminado:" : "No encontrado", eliminado);

console.log("\n--- Servicios finales ---");
console.log(manager.getServices());

console.log("\n=== Servidor escuchando en puerto 8080 ===");