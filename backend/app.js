import express from "express";
import cors from "cors";

import blogRoutes from "./routes/Blog.routes.js";
import AuthRoutes from "./routes/Auth.routes.js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

//Blog Routes
app.use("/api/blog", blogRoutes);

//Auth Routes
app.use("/api/auth", AuthRoutes);

//Test API
app.get("/", (req, res) => {
  res.send("BlogSpace API is running...");
});

export default app;