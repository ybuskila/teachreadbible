# Static site (index.html + assets) for Railway.
# Railway injects PORT at runtime; the app must listen on 0.0.0.0:$PORT.
FROM node:22-alpine

WORKDIR /app

RUN npm install -g serve@14.2.4

COPY index.html styles.css theme.js ./
COPY assets ./assets

ENV NODE_ENV=production

# Railway sets PORT; default is only for local `docker run` without PORT.
ENV PORT=3000
EXPOSE 3000

# `--no-clipboard` avoids noisy logs in headless containers.
CMD ["sh", "-c", "exec serve . --no-clipboard -l \"tcp://0.0.0.0:${PORT}\""]
