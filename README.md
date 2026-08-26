# Administrador de Servicios y Reservas

Proyecto backend desarrollado en Node.js + Express utilizando ESM (import/export) y arquitectura por capas.
Permite administrar servicios y reservas, incluyendo la asignación de servicios a cada reserva y el manejo de cantidades.

En esta etapa, la persistencia fue migrada desde archivos JSON hacia MongoDB Atlas utilizando Mongoose, manteniendo el funcionamiento original de la API.

---

# Arquitectura del Proyecto
### Estructura de carpetas

```
src/
├── config/
│   ├── env.config.js
│   └── db.config.js
├── controllers/
│   ├── bookings.controller.js
│   └── services.controller.js
├── dao/
│   ├── bookings.dao.js
│   └── services.dao.js
├── models/
│   ├── booking.model.js
│   ├── message.model.js
│   └── service.model.js
├── repositories/
│   ├── bookings.repository.js
│   └── services.repository.js
├── routes/
│   ├── bookings.router.js
│   └── services.router.js
├── services/
│   ├── bookings.service.js
│   └── services.service.js
├── app.js
└── server.js
```

### Routers
Definen las rutas y delegan la lógica a los controllers.
No contienen validaciones ni acceso a la base de datos.

### Controllers
Reciben req y res, llaman al service y devuelven la respuesta.
No contienen validaciones ni lógica de negocio.

### Services
Actúan como capa de negocio, pero en esta pre‑entrega solo delegan en los repositories.
No acceden a la base de datos.

### Repositories
Capa intermedia que conecta los services con los DAOs.
No contienen lógica de negocio.

### DAOs
Acceden directamente a MongoDB mediante Mongoose.
Aquí está la lógica real de persistencia: buscar reservas, agregar servicios, incrementar quantity,
guardar y hacer populate.
### Models
Definen los esquemas de Mongoose para las colecciones:

* Service

* Booking

* Message

---

# Instalación

### Instalar dependencias

```
npm install
```

### Crear archivo .env

```
PORT=3000
NODE_ENV=development
MONGO_URI=tu_uri_de_mongo_atlas
```

El archivo .env no se sube al repositorio.
Existe .env.example con las variables necesarias.

---

# Ejecutar el proyecto

```
npm start
```

El servidor se inicia en el puerto definido en .env.

---

# Variables de entorno

* PORT → puerto del servidor

* NODE_ENV → entorno de ejecución

* MONGO_URI → cadena de conexión a MongoDB Atlas


---

# Servicios
### Clase ServicesService (DAO + Repository + Service)
Capa de negocio que delega las operaciones en ServicesRepository.

### Funcionalidades

* Crear servicios

* Listar servicios

* Buscar por ID

* Actualizar

* Eliminar


### Estructura de un servicio

* _id

* name

* description

* duration

* price

* category

* available

---

# Métodos principales

* ServicesService.getAll()

* ServicesService.getById()

* ServicesService.create()

* ServicesService.update()

* ServicesService.delete()
---

# Validaciones

Campos obligatorios para POST y PUT:

* name (string)

* description (string)

* duration (number)

* price (number)

* category (string)

* available (boolean)

Errores:

En esta etapa, las validaciones de campos no están implementadas.
El backend acepta los datos tal como llegan y los guarda en MongoDB.
Los errores 400 no se generan automáticamente.

---

# Filtros en GET /api/services
Query params disponibles:

* ?category=salud

* ?available=true

Se pueden combinar.

---

# Endpoints REST — Servicios
### GET /api/services
Devuelve todos los servicios (con filtros opcionales).

### GET /api/services/:sid
Devuelve un servicio por ID.

* 200 si existe

* 404 si no existe

### POST /api/services
Crea un servicio nuevo.

* 201 si se crea

* 400 no se utiliza en esta etapa (no hay validaciones implementadas)

### PUT /api/services/:sid
Actualiza un servicio.

* 200 si existe

* 404 si no existe

### DELETE /api/services/:sid
Elimina un servicio.

* 200 si existe

* 404 si no existe

---

# Ejemplo de creación (POST)

```
POST /api/services
{
  "name": "Masaje descontracturante",
  "description": "Sesión de 60 minutos",
  "duration": 60,
  "price": 7000,
  "category": "salud",
  "available": true
}
```

Respuesta:

```
201 Created
{
  "_id": "66f2c9e8a3b7c1d9f4e8a123",
  "name": "Masaje descontracturante",
  "description": "Sesión de 60 minutos",
  "duration": 60,
  "price": 7000,
  "category": "salud",
  "available": true
}
```
---

# Reservas
### Clase BookingsService (DAO + Repository + Service)
Capa de negocio que delega las operaciones en BookingsRepository.
La reserva almacena solo el ObjectId del servicio, cumpliendo la consigna de la pre‑entrega.

### Funcionalidades

* Crear reservas

* Buscar reservas por ID

* Agregar servicios a una reserva

* Incrementar cantidad si el servicio ya existe

### Estructura de una reserva

* clientName

* clientEmail

* date

* time

* status

* services:

```
[{ service: ObjectId, quantity: Number }]
```

---

# Endpoints REST — Reservas

### GET /api/bookings/:bid

El endpoint GET /api/bookings/:bid utiliza populate para devolver los datos completos del servicio asociado.

Devuelve una reserva por ID.
* 200 → reserva encontrada

* 404 → reserva no existe

### POST /api/bookings

Crea una reserva nueva.
* 201 → reserva creada

* 400 → no se utiliza en esta etapa (no hay validaciones implementadas)

### POST /api/bookings/:bid/services/:sid

Agrega un servicio a una reserva.
Si ya existe, incrementa quantity.
* 200 → servicio agregado o cantidad incrementada

* 404 → reserva o servicio no existe

---

# message.model.js
El modelo Message está migrado a MongoDB y listo para futuras funcionalidades.

# app.js
Configura Express, middlewares y rutas base.

# server.js
Conecta a MongoDB Atlas y levanta el servidor en el puerto definido en .env.

---

# Rutas base

```
/api/services
/api/bookings
```
---

# Notas importantes
* No se sube node_modules ni .env al repositorio.

* IDs de servicios y reservas se generan automáticamente.

* Persistencia migrada desde JSON hacia MongoDB Atlas.

* Arquitectura por capas implementada correctamente:
router → controller → service → repository → DAO → MongoDB

---