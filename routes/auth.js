const express = require("express");
const bcrypt = require("bcrypt");
const prisma = require("../lib/prisma");

const router = express.Router();

router.post("/signup", async (req, res) => {
  try {
    const { email, password, name } = req.body;

    if (!email || !password || !name) {
      return res.status(400).json({
        error: "이메일, 비밀번호, 이름을 모두 입력해주세요.",
      });
    }

    if (password.legnth < 6) {
      return res.status(400).json({
        error: "비밀번호는 최소 6자 이상이어야 합니다",
      });
    }

    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return res.status(400).json({
        error: "이미 사용 중인 이메일입니다.",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        name,
      },
      select: {
        id: true,
        email: true,
        name: true,
        createdAt: true,
      },
    });

    return res.status(201).json({
      message: "회원가입이 완료되었습니다.",
      user,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "서버 오류가 발생했습니다.",
    });
  }
});

module.exports = router;
