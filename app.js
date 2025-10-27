const express = require("express");
const authRouter = require("./routes/auth");

const app = express();

app.use(express.json());

app.use("/api/auth", authRouter);

const PORT = 3000;

app.listen(PORT, () => {
  console.log("서버가 https://localhost:${PORT} 에서 실행중입니다");
});
