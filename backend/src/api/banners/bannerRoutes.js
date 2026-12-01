const express = require("express");
const prisma = require("../../lib/prisma");

const router = express.Router();

router.get("/", async (_req, res, next) => {
  try {
    res.set("Cache-Control", "no-store");
    const list = await prisma.banner.findMany({
      where: { activo: true },
      orderBy: [{ orden: "asc" }, { creadoEn: "asc" }],
    });
    res.json(list);
  } catch (e) { next(e); }
});

module.exports = router;
