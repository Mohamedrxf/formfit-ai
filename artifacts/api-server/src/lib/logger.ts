import pino from "pino";

const isProduction = process.env.NODE_ENV === "production";

export const logger = pino({
  level: process.env.LOG_LEVEL ?? "info",
  redact: [
    "req.headers.authorization",
    "req.headers.cookie",
    "res.headers['set-cookie']",
    "req.headers['x-api-key']",
    "req.query.password",
    "req.body.password",
    "req.body.token",
    "req.body.apiKey",
  ],
  formatters: {
    level: (label) => {
      return { level: label };
    },
  },
  timestamp: pino.stdTimeFunctions.isoTime,
  ...(isProduction
    ? {}
    : {
        transport: {
          target: "pino-pretty",
          options: { colorize: true },
        },
      }),
});

export function logApiRequest(method: string, path: string, statusCode: number, duration: number) {
  logger.info({
    type: 'api_request',
    method,
    path,
    statusCode,
    duration,
  });
}

export function logApiError(method: string, path: string, error: Error, statusCode: number) {
  logger.error({
    type: 'api_error',
    method,
    path,
    error: error.message,
    stack: error.stack,
    statusCode,
  });
}

export function logApplicationEvent(event: string, data: Record<string, unknown>) {
  logger.info({
    type: 'application_event',
    event,
    ...data,
  });
}
