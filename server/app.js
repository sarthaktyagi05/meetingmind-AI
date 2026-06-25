import cors from "cors";
import express from "express";
import helmet from "helmet";
import meetingRoutes from "./routes/meetingRoutes.js";

const app = express();

app.use(helmet());
app.use(
  cors({
    origin(origin, callback) {
      const configuredOrigin = process.env.CLIENT_ORIGIN || "http://localhost:5173";
      const isLocalPreview = /^http:\/\/localhost:\d+$/.test(origin || "");

      if (!origin || origin === configuredOrigin || isLocalPreview) {
        return callback(null, true);
      }

      return callback(new Error("Not allowed by CORS"));
    },
  }),
);
app.use(express.json({ limit: "80kb" }));

app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "meetingmind-ai" });
});

app.use("/api", meetingRoutes);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(err.statusCode || 500).json({
    message: err.message || "Something went wrong. Please try again.",
  });
});

export default app;
