const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const produtos = [
  {
    nome: "Espresso",
    descricao: "Café espresso curto e intenso.",
    preco: "6.00",
    categoria: "Cafés",
    ativo: true,
  },
  {
    nome: "Cappuccino",
    descricao: "Espresso com leite vaporizado e espuma.",
    preco: "12.00",
    categoria: "Cafés",
    ativo: true,
  },
  {
    nome: "Pão de Queijo",
    descricao: "Porção individual, quentinho.",
    preco: "8.00",
    categoria: "Salgados",
    ativo: true,
  },
  {
    nome: "Bolo de Cenoura",
    descricao: "Fatia com cobertura de chocolate.",
    preco: "10.00",
    categoria: "Doces",
    ativo: true,
  },
];

async function main() {
  const count = await prisma.produto.count();
  if (count > 0) return;

  for (const produto of produtos) {
    await prisma.produto.create({ data: produto });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
