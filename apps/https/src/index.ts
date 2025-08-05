import express from "express";
import { prismaClient } from "@repo/prisma/client";
const app = express();
app.use(express.json());
app.get("/", (req, res) => {
  res.json({
    message: "Hi there",
  });
});
app.post("/signup", async (req, res) => {
  const { username, password } = req.body;
  try {
    await prismaClient.user.create({
      data: {
        username,
        password,
      },
    });
  } catch (error) {
    console.log(error);
  }
});
app.listen(3000);
