---- Frontend: React (Create React App) ----,
---- Stage 1: build ----,
FROM node:20-alpine AS build

WORKDIR /client

COPY package*.json ./
RUN npm ci

COPY . .

ARG REACT_APP_API_URL
ENV REACT_APP_API_URL=$REACT_APP_API_URL

RUN npm run build

---- Stage 2: runtime ----,
FROM node:20-alpine AS runtime

WORKDIR /client

RUN npm install -g serve

COPY --from=build /client/build ./build

ENV PORT=3000
EXPOSE 3000

CMD ["sh", "-c", "serve -s build -l tcp://0.0.0.0:${PORT:-3000}"]
