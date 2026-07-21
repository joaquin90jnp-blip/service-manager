# Service Manager - Sistema de Turnos y Reservas

## Descripción
Sistema de gestión de servicios para un sistema de turnos y reservas. Permite administrar servicios (crear, leer, actualizar, eliminar) con persistencia en archivo JSON.

## Instalación
```bash
npm install
```

## Ejecución
```bash
# Desarrollo (con watch)
npm run dev

# Producción
npm start
```

## Variables de entorno
Crear un archivo `.env` basado en `.env.example`:
```env
PORT=8080
NODE_ENV=development
```

Variables requeridas:
- `PORT` - Puerto del servidor (ej. 8080)
- `NODE_ENV` - Entorno (development/production)

## Recurso: services

### Estructura del servicio
```json
{
  "id": 1,
  "name": "Corte de cabello",
  "description": "Corte de cabello profesional con lavado incluido",
  "duration": 45,
  "price": 25.0,
  "category": "Peluquería",
  "available": true
}
```

### Métodos de ServiceManager

#### getServices()
Devuelve todos los servicios.
```js
const servicios = manager.getServices();
```

#### getServiceById(id)
Devuelve el servicio por ID o `null` si no existe.
```js
const servicio = manager.getServiceById(1);
```

#### addService(serviceData)
Agrega un servicio. El `id` se genera automáticamente.
Valida campos requeridos: `name`, `description`, `duration`, `price`, `category`, `available`.
```js
const nuevo = manager.addService({
  name: "Nuevo servicio",
  description: "Descripción",
  duration: 30,
  price: 20.0,
  category: "Categoría",
  available: true
});
```

#### updateService(id, updatedData)
Actualiza un servicio. No permite modificar el `id`. Devuelve `null` si no existe.
```js
const actualizado = manager.updateService(1, { price: 30.0, available: false });
```

#### deleteService(id)
Elimina un servicio. Devuelve `null` si no existe.
```js
const eliminado = manager.deleteService(1);
```

## Ejemplo de uso
```js
import ServiceManager from "./src/managers/ServiceManager.js";

const manager = new ServiceManager();

// Listar
console.log(manager.getServices());

// Buscar por ID
console.log(manager.getServiceById(1));

// Agregar
try {
  const s = manager.addService({
    name: "Nuevo",
    description: "Desc",
    duration: 30,
    price: 25,
    category: "Test",
    available: true
  });
  console.log(s);
} catch (e) {
  console.error(e.message);
}

// Actualizar
console.log(manager.updateService(1, { price: 30 }));

// Eliminar
console.log(manager.deleteService(2));
```

## Estructura del proyecto
```
src/
  config/env.config.js    # Validación de variables de entorno
  managers/ServiceManager.js  # Lógica de negocio
  data/services.json      # Persistencia JSON
  app.js                  # Punto de entrada
```