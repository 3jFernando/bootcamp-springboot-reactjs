FROM node:20-alpine

# Definir directorio de trabajo
WORKDIR /app

# Copiar archivos de dependencias para aprovechar la caché de Docker
COPY package*.json ./

# Instalar dependencias (esto se ejecutará si cambian los package*.json)
RUN npm install

# Copiar el resto del código
COPY . .

# Cambiar permisos al usuario node para evitar conflictos de root
RUN chown -R node:node /app
USER node

# Exponer el puerto de Next.js
EXPOSE 3000

# Comando para desarrollo con hot-reload
CMD ["npm", "run", "dev", "--", "-H", "0.0.0.0"]
