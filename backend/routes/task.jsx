const express = require("express");
const { PrismaClient } = require("@prisma/client");

const router = express.Router();
const prisma = new PrismaClient();

// UPDATE task
router.put("/tasks/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description } = req.body;

    const task = await prisma.task.update({
      where: { id: Number(id) },
      data: {
        title,
        description,
      },
    });

    res.json(task);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Update gagal",
    });
  }
});

module.exports = router;
