# API de Gestión de Dispositivos (Fase 3)

Prueba de cambios
Aplicativo para el registro de dispositivos con arquitectura orientada a eventos, utilizando un modelo Productor-Consumidor a través de RabbitMQ.

## Tecnologías utilizadas

* **Backend:** Node.js + Express
* **Base de Datos:** PostgreSQL + Knex.js
* **Mensajería:** RabbitMQ (AMQP)
* **Contenedores:** Docker & Docker Compose
* **Documentación:** OpenAPI 3.0 (Swagger)

## Arquitectura del Sistema

El proyecto implementa un flujo **asíncrono**:
1.  **Productor (API):** Recibe el registro, lo guarda en DB y publica un mensaje en RabbitMQ.
2.  **Cola (RabbitMQ):** Gestiona la persistencia de las tareas pendientes.
3.  **Consumidor (Worker):** Escucha la cola y crea automáticamente tareas de configuración en la base de datos.


## Instalación y Despliegue

Procesos para la instalación de la API

1.  **Clonar el repositorio:**
    ```bash
    git clone [https://github.com/tu-usuario/proyecto-fase2.git](https://github.com/tu-usuario/proyecto-fase2.git)
    cd PROYECTOAPI

2.  **Levantar con Docker Compose:**
    ```bash
    docker compose up --build -d

2.  **Crea la Bd con el comando**
    ```bash
    docker exec -it api_gateway npx knex migrate:latest
    
## Documentación de la API

Una vez levantado el sistema, puedes acceder a la documentación interactiva y probar los endpoints en:

Enlaces Principales:
Frontend (React + Vite): http://localhost:5173
Backend API: http://localhost:8080/devices
Documentación (Swagger): http://localhost:8080/api-docs

Herramientas de Infraestructura:
RabbitMQ Management: http://localhost:15672

Usuario por defecto: guest / guest

### Endpoints principales:
* `POST /devices`: Crea un dispositivo (Dispara el evento).
* `GET /devices`: Lista los dispositivos registrados.
* `GET /devices/{id}`: Detalle de un dispositivo.

## Pruebas de Funcionamiento

### 1. Validación de Datos (Error 400)
Si intentas enviar un dispositivo sin nombre, la API responderá con un error de validación:
```bash
curl -X POST http://localhost:8080/devices -d '{"name": ""}'
# Respuesta: 400 Bad Request
```

###**NOTA:** La actualización y eliminación del dispositivo por ID están definidos en el contrato OpenAPI pero pendientes de implementación en la lógica del controlador

### 2. Hemos dejado un seeder llamdo inventario_test.js para probar el funcionamiento con un dispositivos ficticios. Una vez levantdo el entorno y ejecutado las migraciones, ejecuta en consola:
```bash
docker exec -it api_gateway npx knex seed:run
```
Una vez lo hayas probado, realizamos un ROLLBACK
```bash
docker exec -it api_gateway npx knex migrate:rollback
```


## Calidad y Estándares

El proyecto sigue convenciones de código profesional para asegurar la mantenibilidad:

* **Linter:** Se utiliza **ESLint v10** con soporte para React y Node.js.
* **Commits:** Se sigue el estándar **Conventional Commits** (`feat:`, `fix:`, `chore:`, etc.).

Para ejecutar el análisis estático de código:
```bash
bun run lint