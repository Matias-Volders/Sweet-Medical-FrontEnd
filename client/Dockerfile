
# ---- Etapa 1: Build ----
FROM node:20-alpine AS build

WORKDIR /client

ENV CYPRESS_INSTALL_BINARY=0

COPY package*.json ./

# Sin --omit=dev: react-scripts es devDependency y la necesitamos para el build
RUN npm ci

# Copiamos TODO el código fuente (src/, public/, etc.)
COPY . .

ARG REACT_APP_API_URL
ENV REACT_APP_API_URL=$REACT_APP_API_URL
ENV CI=false

RUN npm run build

# ---- Etapa 2: Runtime ----
FROM node:20-alpine AS runtime

WORKDIR /client

RUN npm install -g serve

COPY --from=build /client/build ./build

ENV PORT=3000
EXPOSE 3000

CMD ["sh", "-c", "serve -s build -l tcp://0.0.0.0:${PORT:-3000}"]
