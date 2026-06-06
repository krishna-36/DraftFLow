import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash(
    "password123",
    10
  );

  await prisma.user.upsert({
    where: {
      email: "alice@test.com",
    },
    update: {},
    create: {
      email: "alice@test.com",
      password: hashedPassword,
    },
  });

  await prisma.user.upsert({
    where: {
      email: "bob@test.com",
    },
    update: {},
    create: {
      email: "bob@test.com",
      password: hashedPassword,
    },
  });

  console.log("Seed completed");
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });