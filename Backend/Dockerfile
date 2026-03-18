# 1. Imagen base
FROM node:24-alpine

# 2. Carpeta de trabajo dentro del contenedor
WORKDIR /app

# 3. Copiar archivos de dependencias e instalar
COPY package*.json ./
RUN npm install

# 4. Copiar el resto del código
COPY . .

# 5. Comando para arrancar
CMD ["node", "src/app.js"]