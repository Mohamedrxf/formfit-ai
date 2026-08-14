import express, { type Express } from "express";
import cors from "cors";
import pinoHttp from "pino-http";
import router from "./routes";
import { logger, logApiRequest, logApiError } from "./lib/logger";

const app: Express = express();

app.use(
  pinoHttp({
    logger,
    serializers: {
      req(req) {
        return {
          id: req.id,
          method: req.method,
          url: req.url?.split("?")[0],
        };
      },
      res(res) {
        return {
          statusCode: res.statusCode,
        };
      },
    },
  }),
);
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request timing middleware
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    logApiRequest(req.method, req.path, res.statusCode, duration);
  });
  next();
});

// Error handling middleware
app.use((err, req, res, next) => {
  logApiError(req.method, req.path, err, res.statusCode);
  res.status(500).json({ error: 'Internal server error' });
});

app.use("/api", router);

export default app;
