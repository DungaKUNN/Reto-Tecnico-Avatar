import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.usuario.upsert({
  where: { idusuario: 1 },
  update: {
    nombre: "Jeanpier"
  },
  create: {
    idusuario: 1,
    nombre: "Jeanpier"
  }
});

}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
