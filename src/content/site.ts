/**
 * Conteúdo do site — fonte única de verdade para textos e dados.
 * Componentes só leem daqui; trocar copy não exige tocar em layout.
 * Títulos: `title` + `em` (trecho em itálico serifado, sempre no fim).
 */

export const site = {
  name: "Odemi",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://odemi.com.br",
  title: "Odemi — Marca, site e automação",
  description:
    "A Odemi constrói a presença digital e os sistemas por trás dela: identidade, site e atendimento automatizado, pensados como um só produto.",
  legal: {
    company: "Odemi · CNPJ: a confirmar",
    privacy: "Política de privacidade (LGPD): a confirmar",
  },
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? null,
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? null, // somente dígitos, ex.: 5541999999999
  },
} as const;

export const nav = [
  { label: "Serviços", href: "#servicos" },
  { label: "Processo", href: "#processo" },
  { label: "Exemplos", href: "#exemplos" },
  { label: "Contato", href: "#contato" },
] as const;

export const hero = {
  title: "Marca, site e automação para negócios de",
  em: "alto padrão.",
  lead: site.description,
  cta: { label: "Solicitar diagnóstico", href: "#contato" },
  secondary: { label: "Ver serviços", href: "#servicos" },
};

export const audience = {
  label: "Para quem",
  title: "Negócios em que a confiança vem",
  em: "antes do contrato.",
  items: [
    { segment: "Clínicas de estética", problem: "O consultório transmite cuidado; o perfil e o site, nem sempre." },
    { segment: "Escritórios de advocacia", problem: "Autoridade sem jargão, entendida em segundos." },
    { segment: "Consultorias", problem: "Proposta, apresentação e site falando a mesma língua." },
    { segment: "Arquitetura", problem: "Marca e site que dão espaço ao projeto, sem competir." },
    { segment: "Infoprodutores de ticket alto", problem: "Sobriedade que separa do visual de lançamento." },
  ],
};

export const services = {
  label: "Serviços",
  title: "Quatro entregas que funcionam",
  em: "como um sistema.",
  note: "Valores sob consulta, conforme o escopo do projeto.",
  items: [
    {
      title: "Identidade visual",
      desc: "Marca construída a partir do posicionamento do negócio, pensada para durar além das tendências.",
      list: ["Diagnóstico e posicionamento", "Logotipo e monograma", "Paleta, tipografia e grid", "Manual de uso"],
    },
    {
      title: "Site institucional",
      desc: "Sob medida, rápido e simples de manter. Apresenta o negócio com precisão.",
      list: ["Arquitetura de conteúdo", "Design responsivo", "Desenvolvimento e publicação", "SEO técnico"],
    },
    {
      title: "Página de conversão",
      desc: "Uma página, um objetivo: levar o visitante certo até a próxima conversa.",
      list: ["Roteiro de texto", "Design orientado à ação", "WhatsApp e formulário", "Medição de acessos"],
    },
    {
      title: "Automação e IA",
      desc: "Atendimento que responde, qualifica e encaminha contatos sem perder o tom da marca.",
      list: ["Atendimento com IA no WhatsApp", "Qualificação de leads", "Integração com site e formulários", "Avisos para a equipe"],
    },
  ],
};

export const processSteps = {
  label: "Processo",
  title: "Quatro etapas, com aprovação",
  em: "em cada uma.",
  steps: [
    { title: "Entendimento", text: "Conversa sobre o negócio, o público e as referências. Termina com um briefing aprovado." },
    { title: "Direção", text: "Conceito visual e estrutura. Uma direção bem defendida, não dez opções." },
    { title: "Produção", text: "Identidade, site e automações, com revisões dentro do escopo combinado." },
    { title: "Entrega", text: "Arquivos finais, site publicado, automações ativas e orientação de uso." },
  ],
};

export type ExampleTheme = "estetica" | "advocacia" | "consultoria";

export const examples = {
  label: "Exemplos",
  title: "Como o trabalho",
  em: "se apresenta.",
  note: "Exemplos ilustrativos de abordagem. Não representam clientes, marcas ou resultados reais.",
  items: [
    {
      theme: "estetica" as ExampleTheme,
      title: "Clínica de estética",
      text: "Identidade serena e agendamento direto pelo site.",
      mock: { word: "Estética", headline: "Cuidado que se percebe nos detalhes." },
    },
    {
      theme: "advocacia" as ExampleTheme,
      title: "Escritório de advocacia",
      text: "Tipografia de autoridade e áreas de atuação sem jargão.",
      mock: { word: "Advocacia", headline: "Direito empresarial com clareza." },
    },
    {
      theme: "consultoria" as ExampleTheme,
      title: "Consultoria",
      text: "A mesma linguagem em propostas, apresentações e site.",
      mock: { word: "Consultoria", headline: "Método antes de opinião." },
    },
  ],
};

export const contact = {
  label: "Contato",
  title: "Vamos conversar sobre o",
  em: "seu projeto.",
  lead: "Conte um pouco sobre o negócio e o que precisa ser construído. A resposta vem com uma proposta de próximos passos, sem compromisso.",
  projectTypes: ["Identidade visual", "Site institucional", "Página de conversão", "Automação e IA", "Projeto completo"],
};
