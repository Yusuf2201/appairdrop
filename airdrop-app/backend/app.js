const express = require("express");
const cors = require("cors");
const sequelize = require("./models/index");
const User = require("./models/User");
const Project = require("./models/Project");
const UserProject = require("./models/UserProject");

const authRoutes = require("./routes/auth");
const projectRoutes = require("./routes/projects");

require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/projects", projectRoutes);

const PORT = process.env.PORT || 4000;

sequelize.sync().then(() => {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});
