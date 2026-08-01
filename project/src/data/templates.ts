export interface Template {
  id: string;
  name: string;
  description: string;
  price: string;
  cover: string;
  screenshots: string[];
  tag: string;
  testimonial: {
    quote: string;
    author: string;
    role: string;
  };
}

export const WHATSAPP_MAIN = "951737232";

export function whatsappLink(number: string, message: string): string {
  const clean = number.replace(/\D/g, "");
  const international = clean.startsWith("244") ? clean : `244${clean}`;
  return `https://wa.me/${international}?text=${encodeURIComponent(message)}`;
}

export const templates: Template[] = [
  {
    id: "landing",
    name: "Landing Page Premium",
    description:
      "Páginas de conversão de alta performance com design moderno, animações suaves e SEO otimizado para captar leads.",
    price: "Sob Consulta / Negociável",
    cover:
      "https://images.pexels.com/photos/11813187/pexels-photo-11813187.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    screenshots: [
      "https://images.pexels.com/photos/11813187/pexels-photo-11813187.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
      "https://images.pexels.com/photos/196645/pexels-photo-196645.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
      "https://images.pexels.com/photos/326514/pexels-photo-326514.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    ],
    tag: "Conversão",
    testimonial: {
      quote:
        "A landing page triplicou as nossas inscrições em duas semanas. Profissionalismo de outro nível.",
      author: "Ana Mucavele",
      role: "CEO — Mucavele SaaS",
    },
  },
  {
    id: "dashboard",
    name: "Dashboard Admin Pro",
    description:
      "Painéis administrativos completos com gráficos em tempo real, gestão de utilizadores e controlo de permissões.",
    price: "Sob Consulta / Negociável",
    cover:
      "https://images.pexels.com/photos/12969403/pexels-photo-12969403.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    screenshots: [
      "https://images.pexels.com/photos/12969403/pexels-photo-12969403.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
      "https://images.pexels.com/photos/577195/pexels-photo-577195.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
      "https://images.pexels.com/photos/27141316/pexels-photo-27141316.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    ],
    tag: "Gestão",
    testimonial: {
      quote:
        "O dashboard transformou a forma como acompanhamos métricas. Tudo num só lugar, claro e rápido.",
      author: "Carlos Tchimuku",
      role: "Diretor de Operações — LogiTech AO",
    },
  },
  {
    id: "ecommerce",
    name: "E-commerce Completo",
    description:
      "Loja online com carrinho, pagamentos integrados, gestão de stock e painel de administração pronto a usar.",
    price: "Sob Consulta / Negociável",
    cover:
      "https://images.pexels.com/photos/4249027/pexels-photo-4249027.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    screenshots: [
      "https://images.pexels.com/photos/4249027/pexels-photo-4249027.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
      "https://images.pexels.com/photos/34577/pexels-photo.jpg?auto=compress&cs=tinysrgb&h=650&w=940",
      "https://images.pexels.com/photos/6214474/pexels-photo-6214474.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    ],
    tag: "Vendas",
    testimonial: {
      quote:
        "Colocámos a loja online em 3 dias e as vendas começaram no primeiro fim de semana. Impressionante.",
      author: "Marta Ferreira",
      role: "Fundadora — Boutique Luanda",
    },
  },
  {
    id: "crud",
    name: "Sistema CRUD Flexível",
    description:
      "Sistemas de gestão de dados criados, lidos, atualizados e apagados com rotas seguras e arquitetura escalável.",
    price: "Sob Consulta / Negociável",
    cover:
      "https://images.pexels.com/photos/14553720/pexels-photo-14553720.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    screenshots: [
      "https://images.pexels.com/photos/14553720/pexels-photo-14553720.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
      "https://images.pexels.com/photos/16023919/pexels-photo-16023919.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
      "https://images.pexels.com/photos/34804005/pexels-photo-34804005.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    ],
    tag: "Dados",
    testimonial: {
      quote:
        "O sistema CRUD organizou todo o nosso arquivo digital. Poupança de tempo que não tem preço.",
      author: "João Quessongo",
      role: "Gerente — Clínica Vital",
    },
  },
  {
    id: "portfolio",
    name: "Portfólio Criativo",
    description:
      "Apresentação de projetos com galerias dinâmicas, transições elegantes e identidade visual marcante.",
    price: "Sob Consulta / Negociável",
    cover:
      "https://images.pexels.com/photos/326514/pexels-photo-326514.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    screenshots: [
      "https://images.pexels.com/photos/326514/pexels-photo-326514.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
      "https://images.pexels.com/photos/285814/pexels-photo-285814.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
      "https://images.pexels.com/photos/196645/pexels-photo-196645.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    ],
    tag: "Identidade",
    testimonial: {
      quote:
        "O meu portfólio finalmente reflete a qualidade do meu trabalho. Clientes chegam sozinhos agora.",
      author: "Rafael Domingos",
      role: "Fotógrafo Profissional",
    },
  },
  {
    id: "whatsapp-bot",
    name: "Bot WhatsApp que Responde e Agenda",
    description:
      "Automação inteligente que responde clientes e agenda atendimentos automaticamente no WhatsApp, 24 horas por dia, com menus interativos e integrações.",
    price: "Sob Consulta / Negociável",
    cover:
      "https://images.pexels.com/photos/30479283/pexels-photo-30479283.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    screenshots: [
      "https://images.pexels.com/photos/30479283/pexels-photo-30479283.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
      "https://images.pexels.com/photos/30479287/pexels-photo-30479287.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
      "https://images.pexels.com/photos/30530423/pexels-photo-30530423.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    ],
    tag: "Automação",
    testimonial: {
      quote:
        "O bot responde e agenda os clientes sozinho. Nunca mais perdemos uma marcação por falta de resposta.",
      author: "Sofia Cabral",
      role: "Head de Atendimento — ServiçoPro",
    },
  },
];
