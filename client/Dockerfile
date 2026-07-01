# ---- Frontend: React (Create React App) ----

# ---- Stage 1: build ----
FROM node:20-alpine AS build

WORKDIR /client

# Copiamos primero los archivos de dependencias para aprovechar la cache de Docker
# Después (le indicás la subcarpeta):
COPY 2026-1c-frontend-mn-grupo-12/package*.json ./
COPY 2026-1c-frontend-mn-grupo-12/ .
RUN npm install

# Copiamos el resto del código fuente
COPY . .

# CRA incrusta las variables REACT_APP_* en el bundle en tiempo de build,
# por eso se pasa como build arg (en Render: Build Argument del servicio)
ARG REACT_APP_API_URL
ENV REACT_APP_API_URL=$REACT_APP_API_URL

RUN npm run build

# ---- Stage 2: runtime ----
FROM node:20-alpine AS runtime

WORKDIR /client

RUN npm install -g serve

COPY --from=build /app/build ./build

# Render asigna el puerto dinámicamente vía la variable de entorno PORT
ENV PORT=3000
EXPOSE 3000

CMD serve -s build -l ${PORT:-3000}
