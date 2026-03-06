const express = require("express");
const logger = require("pino")();
const healthRoute = require("./routes/health");
const config = require("./services/config");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Node Buildpacks + Chainguard demo",
    environment: config.environment,
    node: process.version
  });
});

app.use("/health", healthRoute);

const port = process.env.PORT || 8080;

app.listen(port, () => {
  logger.info(`Server started on port ${port}`);
});
