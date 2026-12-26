import type { ComponentType } from "react";
import { JogoCarteira } from "@/componentes/cenas/JogoCarteira";
import { Lojinhas } from "@/componentes/cenas/Lojinhas";
import { Mensalidade } from "@/componentes/cenas/Mensalidade";
import { NotasFiscais } from "@/componentes/cenas/NotasFiscais";

export type Trabalho = {
  nome: string;
  Cena: ComponentType;
  sistema: string;
  minhaParte: string;
  tecnologias: string;
};

/** Código privado: cada um tem uma cena desenhada no lugar da tela. */
export const emDestaque: Trabalho[] = [
  {
    nome: "Captura de notas fiscais",
    Cena: NotasFiscais,
    sistema:
      "Na NumbersTech, busca as notas de cada empresa nos serviços do governo. Já guarda mais de 200 mil documentos de cerca de 250 empresas.",
    minhaParte: "Fiz a captura de NF-e, CT-e e NFS-e e a emissão de notas de serviço em lote.",
    tecnologias: "NestJS, RabbitMQ, PostgreSQL, Python",
  },
  {
    nome: "Fenda",
    Cena: Lojinhas,
    sistema: "Um SaaS de gestão para pequenos comércios, em fase de MVP. A primeira loja piloto é de Natal.",
    minhaParte:
      "Crio com sócios, na Fenda Software, e cuido do backend. Cada loja entra na sua conta e só vê os próprios dados.",
    tecnologias: "NestJS, PostgreSQL",
  },
];

export const outros: Trabalho[] = [
  {
    nome: "Cobrança por assinatura",
    Cena: Mensalidade,
    sistema:
      "Também na NumbersTech, em piloto. Vai permitir vender planos mensais, com cupom, troca de plano e renovação.",
    minhaParte:
      "Fiz o backend e parte das telas. Se o aviso de pagamento chega repetido, a assinatura renova uma vez só.",
    tecnologias: "NestJS, PostgreSQL, Next.js",
  },
  {
    nome: "Carteira digital para alunos",
    Cena: JogoCarteira,
    sistema:
      "Na residência do iRede, é a carteira de um projeto de jogos educativos. O progresso do aluno vira um token em blockchain, sem ele lidar com senha nem chave.",
    minhaParte: "Faço o backend da carteira.",
    tecnologias: "NestJS, viem, Polygon em rede de testes",
  },
];

export const codigoAberto = [
  {
    nome: "AgroChain",
    sistema:
      "Registra lotes de produção agrícola em blockchain. Cada lote ganha uma página pública, com QR code e o caminho da colheita à venda.",
    minhaParte:
      "É um projeto acadêmico, feito por mim: quatro contratos em Solidity, as telas em Next.js e 159 testes que rodam a cada mudança.",
    tecnologias: "Solidity, Hardhat, Foundry, Next.js",
    links: [
      { texto: "Ver o código", href: "https://github.com/EvilisGlenio/agrochain" },
      {
        texto: "Contrato na rede de testes",
        href: "https://sepolia.etherscan.io/address/0x44F48Bc1B924DD43e0c61D4C04472cb8eA5409a6#code",
      },
    ],
    capa: "/agrochain.webp",
    descricaoDaCapa: "Capa do AgroChain, com o nome do projeto e as telas de governança e de staking",
    legenda: "Telas em rede local, com dados de teste.",
  },
  {
    nome: "Apollo",
    sistema:
      "Um app Android que mostra as finanças da casa no celular: saldo, orçamento, metas e aposentadoria. Só lê os dados e, depois da primeira atualização, abre sem internet.",
    minhaParte:
      "É um projeto pessoal, com testes que rodam a cada mudança. O repositório também mostra como eu trabalho com agentes de IA.",
    tecnologias: "Kotlin, Jetpack Compose",
    links: [{ texto: "Ver o código", href: "https://github.com/EvilisGlenio/apollo-android" }],
    capa: "/apollo.webp",
    descricaoDaCapa: "Capa do Apollo, com o nome do app e as telas Orçamento, Visão geral e Futuro",
    legenda: "Telas com dados fictícios.",
  },
];
