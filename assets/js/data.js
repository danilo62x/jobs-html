/* ===== Mock data + domain constants — ports React src/data/{mock,stages,options}.ts =====
   Exposes Data.{COMPANIES, JOBS, CANDIDATES, APPLICATIONS, DASHBOARD_SERIES,
   AVG_TIME_TO_HIRE, STAGES, PIPELINE_STAGES, FUNNEL_STAGES, getStage,
   JOB_AREAS, JOB_LEVELS, JOB_REGIMES, JOB_MODES, JOB_STATUSES, COMPANY_SIZES}
   plus locale formatters re-exported from Format. */
(function (global) {
  // Curated Unsplash sets (IDs verificados). office = logotipos/empresa; people = avatares candidatos.
  const IMG = {
    office: ['1497366216548-37526070297c','1497366811353-6870744d04b2','1542744173-8e7e53415bb0','1568992687947-868a62a9f521','1521737711867-e3b97375f902','1504384308090-c894fdcc538d','1560264280-88b68371db39','1486312338219-ce68d2c6f44d','1521791136064-7986c2920216','1560472354-b33ff0c44a43','1516321318423-f06f85e504b3','1600880292203-757bb62b4baf'],
    people: ['1500648767791-00dcc994a43e','1494790108377-be9c29b29330','1507003211169-0a1dd7228f2d','1438761681033-6461ffad8d80','1633332755192-727a05c4013d','1573496359142-b8d87734a5a2'],
  };
  function imgHash(s) { s = String(s); var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; }
  function unsplash(id, w, h) { return `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&q=70&auto=format`; }
  const logo = (id) => unsplash(IMG.office[imgHash('jbco-' + id) % IMG.office.length], 120, 120);
  const face = (id) => unsplash(IMG.people[imgHash('jbcand-' + id) % IMG.people.length], 120, 120);

  // ---- ATS pipeline stages (in flow order; contratado/reprovado terminal) ----
  const STAGES = [
    { id: 'inscrito', nameKey: 'inscrito', color: '#7592ff' },
    { id: 'triagem', nameKey: 'triagem', color: '#465fff' },
    { id: 'entrevista', nameKey: 'entrevista', color: '#0ba5ec' },
    { id: 'teste', nameKey: 'teste', color: '#f79009' },
    { id: 'proposta', nameKey: 'proposta', color: '#9b8afb' },
    { id: 'contratado', nameKey: 'contratado', color: '#12b76a' },
    { id: 'reprovado', nameKey: 'reprovado', color: '#f04438' },
  ];
  const PIPELINE_STAGES = STAGES;
  const FUNNEL_STAGES = STAGES.filter((s) => s.id !== 'reprovado');
  function getStage(id) {
    return STAGES.find((s) => s.id === id) || STAGES[0];
  }

  // ---- Option lists for filters / forms ----
  const JOB_LEVELS = ['junior', 'pleno', 'senior'];
  const JOB_REGIMES = ['clt', 'pj', 'estagio'];
  const JOB_MODES = ['presencial', 'hibrido', 'remoto'];
  const JOB_STATUSES = ['aberta', 'pausada', 'encerrada'];
  const COMPANY_SIZES = ['startup', 'pequena', 'media', 'grande'];
  const JOB_AREAS = [
    'engenharia', 'design', 'dados', 'marketing', 'produto', 'rh',
    'vendas', 'financeiro', 'saude', 'operacoes', 'educacao',
  ];

  // ---- Companies (10) ----
  const COMPANIES = [
    { id: 1, name: 'Nimbus Tech', logo: logo(1), industry: 'Tecnologia', size: 'media', location: 'São Paulo, SP', website: 'nimbus.tech', about: 'Plataforma de infraestrutura em nuvem para empresas em crescimento.' },
    { id: 2, name: 'Aurora Health', logo: logo(2), industry: 'Saúde', size: 'grande', location: 'Rio de Janeiro, RJ', website: 'aurorahealth.com', about: 'Healthtech que conecta pacientes e clínicas em todo o país.' },
    { id: 3, name: 'Finlytics', logo: logo(3), industry: 'Fintech', size: 'startup', location: 'Remoto', website: 'finlytics.io', about: 'Análise financeira inteligente para PMEs.' },
    { id: 4, name: 'GreenLeaf', logo: logo(4), industry: 'Sustentabilidade', size: 'pequena', location: 'Curitiba, PR', website: 'greenleaf.eco', about: 'Soluções de energia limpa e créditos de carbono.' },
    { id: 5, name: 'Pixel Forge', logo: logo(5), industry: 'Design & Mídia', size: 'pequena', location: 'Belo Horizonte, MG', website: 'pixelforge.studio', about: 'Estúdio de produto digital e branding.' },
    { id: 6, name: 'Cargo Móvel', logo: logo(6), industry: 'Logística', size: 'grande', location: 'Campinas, SP', website: 'cargomovel.com.br', about: 'Logística de última milha com frota inteligente.' },
    { id: 7, name: 'EduSpark', logo: logo(7), industry: 'Educação', size: 'media', location: 'Remoto', website: 'eduspark.com', about: 'Edtech de cursos profissionalizantes com IA.' },
    { id: 8, name: 'Vortex Games', logo: logo(8), industry: 'Games', size: 'media', location: 'Porto Alegre, RS', website: 'vortexgames.gg', about: 'Estúdio de jogos mobile com alcance global.' },
    { id: 9, name: 'Mercado Vivo', logo: logo(9), industry: 'E-commerce', size: 'grande', location: 'São Paulo, SP', website: 'mercadovivo.com', about: 'Marketplace de produtos regionais e artesanais.' },
    { id: 10, name: 'BluePeak', logo: logo(10), industry: 'Consultoria', size: 'media', location: 'Brasília, DF', website: 'bluepeak.consulting', about: 'Consultoria de transformação digital para o setor público.' },
  ];

  // ---- Jobs (20) ----
  const reqFrontend = ['3+ anos com React/TypeScript', 'Experiência com testes automatizados', 'Domínio de CSS moderno e acessibilidade'];
  const reqBackend = ['Node.js ou Go em produção', 'Modelagem de bancos relacionais', 'Boas práticas de APIs REST/gRPC'];
  const benefitsCore = ['Plano de saúde e odontológico', 'Vale-refeição e vale-alimentação', 'Auxílio home office', 'Day off no aniversário'];

  const JOBS = [
    { id: 101, title: 'Pessoa Desenvolvedora Frontend Sênior', slug: 'frontend-senior-nimbus', companyId: 1, area: 'engenharia', level: 'senior', location: 'São Paulo, SP', regime: 'clt', mode: 'hibrido', salaryFrom: 12000, salaryTo: 16000, description: 'Construir interfaces ricas e performáticas do nosso console de nuvem, liderando padrões de frontend.', requirements: reqFrontend, benefits: benefitsCore, status: 'aberta', postedAt: '2026-05-18' },
    { id: 102, title: 'Engenheiro(a) Backend Pleno', slug: 'backend-pleno-nimbus', companyId: 1, area: 'engenharia', level: 'pleno', location: 'São Paulo, SP', regime: 'clt', mode: 'remoto', salaryFrom: 9000, salaryTo: 12000, description: 'Desenvolver serviços escaláveis da plataforma de orquestração de containers.', requirements: reqBackend, benefits: benefitsCore, status: 'aberta', postedAt: '2026-05-20' },
    { id: 103, title: 'Designer de Produto (UX/UI)', slug: 'designer-produto-pixelforge', companyId: 5, area: 'design', level: 'pleno', location: 'Belo Horizonte, MG', regime: 'pj', mode: 'remoto', salaryFrom: 8000, salaryTo: 11000, description: 'Conduzir descoberta, protótipos e design de interfaces de ponta a ponta.', requirements: ['Portfólio com cases de produto', 'Domínio de Figma', 'Pesquisa com usuários'], benefits: ['Horário flexível', 'Equipamento Apple', 'Verba para cursos'], status: 'aberta', postedAt: '2026-05-12' },
    { id: 104, title: 'Cientista de Dados', slug: 'cientista-dados-finlytics', companyId: 3, area: 'dados', level: 'senior', location: 'Remoto', regime: 'clt', mode: 'remoto', salaryFrom: 14000, salaryTo: 18000, description: 'Modelar risco de crédito e construir pipelines de features para nossos modelos.', requirements: ['Python e SQL avançados', 'Experiência com ML em produção', 'Estatística aplicada'], benefits: benefitsCore, status: 'aberta', postedAt: '2026-05-09' },
    { id: 105, title: 'Analista de Marketing Digital', slug: 'marketing-digital-eduspark', companyId: 7, area: 'marketing', level: 'pleno', location: 'Remoto', regime: 'clt', mode: 'remoto', salaryFrom: 6000, salaryTo: 8500, description: 'Planejar e executar campanhas de aquisição e nutrição de leads.', requirements: ['Google Ads e Meta Ads', 'Análise de funil', 'SEO e conteúdo'], benefits: benefitsCore, status: 'aberta', postedAt: '2026-05-22' },
    { id: 106, title: 'Pessoa Recrutadora Tech', slug: 'recrutadora-tech-nimbus', companyId: 1, area: 'rh', level: 'pleno', location: 'São Paulo, SP', regime: 'clt', mode: 'hibrido', salaryFrom: 6500, salaryTo: 9000, description: 'Conduzir todo o ciclo de recrutamento técnico, do sourcing à oferta.', requirements: ['Hunting de perfis tech', 'Entrevistas por competência', 'Métricas de funil'], benefits: benefitsCore, status: 'aberta', postedAt: '2026-05-25' },
    { id: 107, title: 'Estágio em Engenharia de Software', slug: 'estagio-engenharia-vortex', companyId: 8, area: 'engenharia', level: 'junior', location: 'Porto Alegre, RS', regime: 'estagio', mode: 'presencial', salaryFrom: 2200, salaryTo: 2800, description: 'Apoiar o time de gameplay em ferramentas internas e prototipagem.', requirements: ['Cursando Computação ou afins', 'Lógica de programação', 'Vontade de aprender'], benefits: ['Bolsa-auxílio', 'Vale-transporte', 'Snacks no escritório'], status: 'aberta', postedAt: '2026-05-15' },
    { id: 108, title: 'Gerente de Produto', slug: 'gerente-produto-mercadovivo', companyId: 9, area: 'produto', level: 'senior', location: 'São Paulo, SP', regime: 'clt', mode: 'hibrido', salaryFrom: 16000, salaryTo: 22000, description: 'Definir a estratégia e o roadmap do marketplace, liderando squads multidisciplinares.', requirements: ['Experiência com produtos B2C', 'Discovery e métricas', 'Liderança de squads'], benefits: benefitsCore, status: 'aberta', postedAt: '2026-05-06' },
    { id: 109, title: 'Enfermeiro(a) Coordenador(a)', slug: 'enfermeiro-coordenador-aurora', companyId: 2, area: 'saude', level: 'senior', location: 'Rio de Janeiro, RJ', regime: 'clt', mode: 'presencial', salaryFrom: 9000, salaryTo: 12000, description: 'Coordenar equipes de enfermagem da nossa rede de clínicas parceiras.', requirements: ['COREN ativo', 'Gestão de equipes', 'Protocolos assistenciais'], benefits: benefitsCore, status: 'aberta', postedAt: '2026-05-11' },
    { id: 110, title: 'Analista Financeiro Júnior', slug: 'financeiro-junior-bluepeak', companyId: 10, area: 'financeiro', level: 'junior', location: 'Brasília, DF', regime: 'clt', mode: 'hibrido', salaryFrom: 4000, salaryTo: 5500, description: 'Apoiar fechamentos, conciliações e relatórios gerenciais.', requirements: ['Excel avançado', 'Conhecimento contábil básico', 'Atenção a detalhes'], benefits: benefitsCore, status: 'aberta', postedAt: '2026-05-19' },
    { id: 111, title: 'Engenheiro(a) de Dados', slug: 'engenheiro-dados-finlytics', companyId: 3, area: 'dados', level: 'pleno', location: 'Remoto', regime: 'pj', mode: 'remoto', salaryFrom: 11000, salaryTo: 15000, description: 'Construir e manter pipelines de dados em larga escala.', requirements: ['Spark/Airflow', 'SQL e modelagem dimensional', 'Cloud (AWS/GCP)'], benefits: ['Horário flexível', 'Stock options', 'Verba de equipamento'], status: 'aberta', postedAt: '2026-05-08' },
    { id: 112, title: 'Motorista Entregador(a)', slug: 'motorista-cargomovel', companyId: 6, area: 'operacoes', level: 'junior', location: 'Campinas, SP', regime: 'clt', mode: 'presencial', salaryFrom: 2600, salaryTo: 3400, description: 'Realizar entregas de última milha com nossa frota de veículos elétricos.', requirements: ['CNH categoria B', 'Boa orientação urbana', 'Atendimento ao cliente'], benefits: ['Vale-refeição', 'Plano de saúde', 'Comissão por entrega'], status: 'aberta', postedAt: '2026-05-23' },
    { id: 113, title: 'Especialista em SRE', slug: 'sre-nimbus', companyId: 1, area: 'engenharia', level: 'senior', location: 'Remoto', regime: 'clt', mode: 'remoto', salaryFrom: 15000, salaryTo: 20000, description: 'Garantir confiabilidade, observabilidade e automação da plataforma.', requirements: ['Kubernetes em produção', 'Observabilidade (Prometheus/Grafana)', 'IaC com Terraform'], benefits: benefitsCore, status: 'pausada', postedAt: '2026-04-28' },
    { id: 114, title: 'Designer Gráfico', slug: 'designer-grafico-pixelforge', companyId: 5, area: 'design', level: 'junior', location: 'Belo Horizonte, MG', regime: 'clt', mode: 'hibrido', salaryFrom: 3500, salaryTo: 5000, description: 'Criar peças de branding e materiais para campanhas dos clientes.', requirements: ['Suite Adobe', 'Senso estético apurado', 'Organização de arquivos'], benefits: ['Horário flexível', 'Vale-refeição', 'Verba para cursos'], status: 'aberta', postedAt: '2026-05-14' },
    { id: 115, title: 'Professor(a) de Programação', slug: 'professor-programacao-eduspark', companyId: 7, area: 'educacao', level: 'pleno', location: 'Remoto', regime: 'pj', mode: 'remoto', salaryFrom: 5000, salaryTo: 7500, description: 'Ministrar aulas e mentorias de desenvolvimento web para turmas online.', requirements: ['Experiência didática', 'Stack web fullstack', 'Boa comunicação'], benefits: ['Horário flexível', 'Aulas gravadas remuneradas'], status: 'aberta', postedAt: '2026-05-21' },
    { id: 116, title: 'Executivo(a) de Vendas B2B', slug: 'vendas-b2b-bluepeak', companyId: 10, area: 'vendas', level: 'pleno', location: 'Brasília, DF', regime: 'clt', mode: 'hibrido', salaryFrom: 6000, salaryTo: 9000, description: 'Prospectar e conduzir negociações com órgãos públicos e grandes contas.', requirements: ['Vendas consultivas', 'Gestão de pipeline', 'Negociação'], benefits: ['Comissionamento agressivo', 'Plano de saúde', 'Carro da empresa'], status: 'aberta', postedAt: '2026-05-17' },
    { id: 117, title: 'Game Designer', slug: 'game-designer-vortex', companyId: 8, area: 'design', level: 'pleno', location: 'Porto Alegre, RS', regime: 'clt', mode: 'presencial', salaryFrom: 7000, salaryTo: 10000, description: 'Projetar mecânicas, economia e progressão dos nossos jogos mobile.', requirements: ['Portfólio de jogos', 'Balanceamento e economia', 'Ferramentas de design'], benefits: benefitsCore, status: 'aberta', postedAt: '2026-05-10' },
    { id: 118, title: 'Analista de Sustentabilidade', slug: 'analista-sustentabilidade-greenleaf', companyId: 4, area: 'operacoes', level: 'pleno', location: 'Curitiba, PR', regime: 'clt', mode: 'hibrido', salaryFrom: 6500, salaryTo: 9000, description: 'Mapear emissões e estruturar projetos de créditos de carbono.', requirements: ['Conhecimento em ESG', 'Análise de dados', 'Inglês avançado'], benefits: benefitsCore, status: 'encerrada', postedAt: '2026-04-15' },
    { id: 119, title: 'Pessoa Desenvolvedora Mobile', slug: 'mobile-mercadovivo', companyId: 9, area: 'engenharia', level: 'pleno', location: 'São Paulo, SP', regime: 'clt', mode: 'remoto', salaryFrom: 9500, salaryTo: 13000, description: 'Evoluir nosso app React Native usado por milhões de compradores.', requirements: ['React Native', 'Publicação nas lojas', 'Performance mobile'], benefits: benefitsCore, status: 'aberta', postedAt: '2026-05-13' },
    { id: 120, title: 'Coordenador(a) de RH', slug: 'coordenador-rh-aurora', companyId: 2, area: 'rh', level: 'senior', location: 'Rio de Janeiro, RJ', regime: 'clt', mode: 'hibrido', salaryFrom: 10000, salaryTo: 14000, description: 'Liderar as iniciativas de cultura, performance e desenvolvimento.', requirements: ['Gestão de RH generalista', 'Cultura e engajamento', 'Indicadores de pessoas'], benefits: benefitsCore, status: 'aberta', postedAt: '2026-05-07' },
  ];

  // ---- Candidates (32) spread across pipeline stages ----
  const SK = {
    fe: ['React', 'TypeScript', 'CSS', 'Testing', 'Accessibility'],
    be: ['Node.js', 'Go', 'PostgreSQL', 'Docker', 'REST'],
    design: ['Figma', 'UX Research', 'Prototyping', 'Design System'],
    data: ['Python', 'SQL', 'Machine Learning', 'Airflow'],
    mkt: ['Google Ads', 'SEO', 'Analytics', 'Conteúdo'],
    ops: ['Logística', 'Excel', 'Atendimento'],
  };

  let cseq = 0;
  function cand(name, headline, jobId, stage, score, skills, location, source, appliedAt, resume) {
    const id = 5000 + ++cseq;
    const slug = name.toLowerCase().replace(/[^a-z]+/g, '.');
    return {
      id,
      name,
      avatar: face(id),
      headline,
      email: `${slug}@email.com`,
      phone: '+55 11 9' + String(10000000 + ((id * 7919) % 89999999)),
      location,
      jobId,
      stage,
      score,
      skills,
      resume,
      appliedAt,
      source,
    };
  }

  const R = (role) =>
    `${role} com sólida experiência prática, histórico de entregas relevantes e boa colaboração em equipes multidisciplinares. Busca novos desafios e crescimento.`;

  const CANDIDATES = [
    // Job 101 — Frontend Sênior (full pipeline)
    cand('Marina Alves', 'Frontend Engineer', 101, 'inscrito', 62, SK.fe, 'São Paulo, SP', 'LinkedIn', '2026-05-26', R('Engenheira frontend')),
    cand('Bruno Carvalho', 'Senior React Dev', 101, 'triagem', 78, SK.fe, 'São Paulo, SP', 'Indeed', '2026-05-24', R('Desenvolvedor React sênior')),
    cand('Carla Nunes', 'Frontend Lead', 101, 'entrevista', 85, SK.fe, 'Remoto', 'Indicação', '2026-05-21', R('Líder de frontend')),
    cand('Diego Ramos', 'UI Engineer', 101, 'teste', 81, SK.fe, 'Campinas, SP', 'Site de carreiras', '2026-05-20', R('Engenheiro de UI')),
    cand('Elaine Souza', 'Senior Frontend', 101, 'proposta', 90, SK.fe, 'São Paulo, SP', 'LinkedIn', '2026-05-18', R('Engenheira frontend sênior')),
    cand('Fábio Lima', 'React Developer', 101, 'reprovado', 48, SK.fe, 'Santos, SP', 'Indeed', '2026-05-23', R('Desenvolvedor React')),
    // Job 102 — Backend Pleno
    cand('Gabriela Pinto', 'Backend Developer', 102, 'inscrito', 70, SK.be, 'Remoto', 'LinkedIn', '2026-05-25', R('Desenvolvedora backend')),
    cand('Henrique Dias', 'Node.js Engineer', 102, 'triagem', 74, SK.be, 'Belo Horizonte, MG', 'Site de carreiras', '2026-05-24', R('Engenheiro Node.js')),
    cand('Isabela Costa', 'Go Developer', 102, 'entrevista', 83, SK.be, 'Remoto', 'Indicação', '2026-05-22', R('Desenvolvedora Go')),
    cand('João Pereira', 'Backend Pleno', 102, 'contratado', 88, SK.be, 'São Paulo, SP', 'LinkedIn', '2026-05-12', R('Desenvolvedor backend pleno')),
    // Job 103 — Designer de Produto
    cand('Karina Melo', 'Product Designer', 103, 'inscrito', 66, SK.design, 'Remoto', 'Behance', '2026-05-26', R('Product designer')),
    cand('Lucas Faria', 'UX Designer', 103, 'triagem', 72, SK.design, 'Belo Horizonte, MG', 'LinkedIn', '2026-05-23', R('UX designer')),
    cand('Mariana Reis', 'Senior Designer', 103, 'entrevista', 86, SK.design, 'Remoto', 'Indicação', '2026-05-19', R('Designer sênior')),
    cand('Nelson Tavares', 'UI/UX Designer', 103, 'teste', 79, SK.design, 'São Paulo, SP', 'Behance', '2026-05-18', R('Designer UI/UX')),
    // Job 104 — Cientista de Dados
    cand('Olívia Martins', 'Data Scientist', 104, 'inscrito', 75, SK.data, 'Remoto', 'LinkedIn', '2026-05-25', R('Cientista de dados')),
    cand('Paulo Henrique', 'ML Engineer', 104, 'entrevista', 89, SK.data, 'Remoto', 'Kaggle', '2026-05-20', R('Engenheiro de machine learning')),
    cand('Queila Barros', 'Data Analyst', 104, 'proposta', 84, SK.data, 'Recife, PE', 'Indicação', '2026-05-16', R('Analista de dados')),
    // Job 105 — Marketing
    cand('Rafael Gomes', 'Growth Marketer', 105, 'inscrito', 64, SK.mkt, 'Remoto', 'LinkedIn', '2026-05-26', R('Profissional de growth')),
    cand('Sabrina Lopes', 'Digital Marketing', 105, 'triagem', 71, SK.mkt, 'Remoto', 'Site de carreiras', '2026-05-24', R('Analista de marketing digital')),
    cand('Tiago Moraes', 'Performance Analyst', 105, 'entrevista', 80, SK.mkt, 'São Paulo, SP', 'Indeed', '2026-05-21', R('Analista de performance')),
    // Job 107 — Estágio Engenharia
    cand('Ursula Freitas', 'Estudante de CC', 107, 'inscrito', 55, ['Python', 'Git', 'Lógica'], 'Porto Alegre, RS', 'Universidade', '2026-05-25', R('Estudante de Ciência da Computação')),
    cand('Vinícius Rocha', 'Estagiário Dev', 107, 'triagem', 60, ['JavaScript', 'Git'], 'Porto Alegre, RS', 'Indicação', '2026-05-23', R('Estagiário de desenvolvimento')),
    // Job 108 — Gerente de Produto
    cand('Wanda Teixeira', 'Product Manager', 108, 'entrevista', 87, ['Discovery', 'Métricas', 'Roadmap'], 'São Paulo, SP', 'LinkedIn', '2026-05-19', R('Gerente de produto')),
    cand('Xavier Brito', 'Senior PM', 108, 'teste', 82, ['Estratégia', 'Liderança', 'B2C'], 'São Paulo, SP', 'Indicação', '2026-05-17', R('PM sênior')),
    // Job 109 — Enfermeiro
    cand('Yara Campos', 'Enfermeira', 109, 'inscrito', 68, ['COREN', 'Gestão', 'Protocolos'], 'Rio de Janeiro, RJ', 'Site de carreiras', '2026-05-24', R('Enfermeira coordenadora')),
    cand('Zeca Andrade', 'Enfermeiro Chefe', 109, 'proposta', 85, ['COREN', 'Liderança', 'UTI'], 'Niterói, RJ', 'Indicação', '2026-05-15', R('Enfermeiro chefe')),
    // Job 111 — Engenheiro de Dados
    cand('Aline Duarte', 'Data Engineer', 111, 'triagem', 76, ['Spark', 'SQL', 'AWS'], 'Remoto', 'LinkedIn', '2026-05-23', R('Engenheira de dados')),
    cand('Caio Vasconcelos', 'Data Platform Eng', 111, 'entrevista', 84, ['Airflow', 'GCP', 'Python'], 'Remoto', 'Indicação', '2026-05-20', R('Engenheiro de plataforma de dados')),
    // Job 116 — Vendas
    cand('Daniela Pires', 'Account Executive', 116, 'inscrito', 63, ['Vendas B2B', 'Negociação'], 'Brasília, DF', 'LinkedIn', '2026-05-25', R('Executiva de contas')),
    cand('Eduardo Maia', 'Sales Rep', 116, 'entrevista', 79, ['Pipeline', 'CRM', 'Prospecção'], 'Brasília, DF', 'Indeed', '2026-05-21', R('Representante de vendas')),
    // Job 119 — Mobile
    cand('Flávia Antunes', 'Mobile Developer', 119, 'triagem', 73, ['React Native', 'iOS', 'Android'], 'São Paulo, SP', 'Site de carreiras', '2026-05-24', R('Desenvolvedora mobile')),
    cand('Gustavo Nóbrega', 'Senior Mobile Dev', 119, 'contratado', 90, ['React Native', 'Performance'], 'São Paulo, SP', 'Indicação', '2026-05-10', R('Desenvolvedor mobile sênior')),
  ];

  // ---- Applications (derived links) ----
  const APPLICATIONS = CANDIDATES.map((c, i) => ({
    id: 9000 + i,
    candidateId: c.id,
    jobId: c.jobId,
    stage: c.stage,
    appliedAt: c.appliedAt,
  }));

  // ---- Dashboard period series ----
  const DASHBOARD_SERIES = {
    categories: ['Dez', 'Jan', 'Fev', 'Mar', 'Abr', 'Mai'],
    applications: [38, 52, 47, 61, 73, 89],
    hires: [3, 4, 3, 5, 4, 6],
  };
  const AVG_TIME_TO_HIRE = 27;

  // Re-export locale formatters via Data for layout helpers.
  global.Data = {
    COMPANIES,
    JOBS,
    CANDIDATES,
    APPLICATIONS,
    DASHBOARD_SERIES,
    AVG_TIME_TO_HIRE,
    STAGES,
    PIPELINE_STAGES,
    FUNNEL_STAGES,
    getStage,
    JOB_AREAS,
    JOB_LEVELS,
    JOB_REGIMES,
    JOB_MODES,
    JOB_STATUSES,
    COMPANY_SIZES,
    formatCurrency: (v, lang) => Format.formatCurrency(v, lang),
    formatSalary: (a, b, lang) => Format.formatSalary(a, b, lang),
    formatCompact: (v, lang) => Format.formatCompact(v, lang),
    formatDate: (v, lang) => Format.formatDate(v, lang),
    formatDayMonth: (v, lang) => Format.formatDayMonth(v, lang),
    timeAgo: (v, lang) => Format.timeAgo(v, lang),
    fromNow: (v, lang) => Format.timeAgo(v, lang),
  };
})(window);
