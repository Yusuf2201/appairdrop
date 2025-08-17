const express = require("express");
const Project = require("../models/Project");

const router = express.Router();

// Ambil semua project
router.get("/", async (req, res) => {
  const projects = await Project.findAll();
  res.json(projects);
});

// Tambah project baru
router.post("/", async (req, res) => {
  const { name, description, tasks } = req.body;
  const project = await Project.create({ name, description, tasks });
  res.json(project);
});

module.exports = router;
