const bcrypt = require("bcrypt");

async function hashPassword(plainPassword) {
  const saltRounds = 10; /* 숫자 1씩 증가할 때마다 시간 2배 10 = 0.1sec, 11=0.2sec */
  const hashedPassword = await bcrypt.hash(plainPassword, saltRounds);
  return hashedPassword;
}

async function verifyPassword(plainPassword, hashedPassword) {
  const isMatch = await bcrypt.compare(plainPassword, hashedPassword);
  return isMatch;
}

async function testBcrypt() {
  const password = "myPassword123";

  console.log("원본 비밀번호: ", password);

  const hashed = await hashPassword(password);

  console.log("비밀번호를 해싱 중입니다.. ", hashed);
  console.log("해싱된 비밀번호: ", hashed);

  console.log("");
  console.log("올바른 비밀번호 검토 중..");
  const isCorrect = await verifyPassword("myPassword123", hashed);
  console.log("검증 결과: ", isCorrect);

  console.log("");
  console.log("틀린 비밀번호 검토 중..");
  const isWrong = await verifyPassword("myPassword124", hashed);
  console.log("검증 결과: ", isWrong);
}

testBcrypt();
