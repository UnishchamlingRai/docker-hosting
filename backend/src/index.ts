
import express from "express";
import cors from "cors";

const app = express();
app.use(express.json());

const allowedOrigins = [
  "http://localhost:5173",
];

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (like mobile apps or curl)
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    // credentials: true, // Enable only if using cookies or Authorization headers across origins
  })
);

// API route
app.get("/api/message", (req, res) => {
  res.json({ message: "Hello from chaicode server" });
});

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});