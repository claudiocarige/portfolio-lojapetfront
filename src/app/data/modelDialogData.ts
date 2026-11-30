export interface Experiencia {
  readonly id: string;
  readonly title: string;
  readonly dataInicio: string;
  readonly dataFim: string;
  readonly cargo: string;
  readonly atividades: string[];
  readonly status?: string;
  readonly descricao?: string;
}

export const modelDialogData: Experiencia[] = [
    {
    "id": "1",
    "title": "Banco Bradesco SA",
    "dataInicio": "08/2025",
    "dataFim": "08/2026",
    "cargo": "Software Engineer",
    "atividades": [
      "Atuação na evolução de um Gateway de Pagamentos em ambiente financeiro de alta criticidade, utilizando Java 21, Spring Boot e Spring Cloud, com integração a sistemas e plataformas legadas.",
      "Conduzir e apoiar refinamentos técnicos em conjunto com o Tech Lead, decomposição de demandas e definição de abordagens de implementação, além de apoiar desenvolvedores na resolução de impedimentos técnicos e contribuir para o avanço do backlog junto à Product Owner.",
      "Implementação de mensageria assíncrona com Apache Kafka no orquestrador do Gateway de Pagamentos, desenvolvendo Producers e Consumers, utilizando Java e Spring Boot.",
      "Desenvolvimento e manutenção de funcionalidades frontend com Angular, incluindo novas features, componentes e participação na migração do Angular 17 para o Angular 21.",
      "Aplicação de práticas de AI-Assisted Software Engineering e Spec-Driven Development (SDD), com GitHub Copilot CLI e Spec-Kit, apoiando implementação, refatoração, geração de testes, documentação e validação técnica das soluções.",
      "Aplicação de práticas de engenharia de software, incluindo Clean Code, Design Patterns e recomendações de segurança baseadas em OWASP.",
      "Implementação de rastreabilidade ponta a ponta, incluindo mapeamento de campos de negócio, definição de estruturas JSON e instrumentação da aplicação com logs estruturados integrados ao LogCloud e Databricks.",
      "Execução e acompanhamento de pipelines de CI/CD para BFFs, APIs REST e serviços orquestradores, utilizando GitHub Actions e ArgoCD em ambientes hospedados no Azure Kubernetes Service (AKS).",
      "Desenvolvimento e manutenção de testes unitários e de integração com JUnit 5 e Mockito, com cobertura de código superior a 90%.",
      "Atuação em troubleshooting, análise de métricas e suporte à resolução de incidentes em ambientes de homologação.",
      "Criação e manutenção de documentação técnica e contratos de APIs utilizando Swagger/OpenAPI e Confluence.",
      "Participação em ambiente ágil com Scrum/Kanban, utilizando Jira para gestão de demandas e colaboração com equipes multidisciplinares."
    ]
    },
    {
    "id": "2",
    "title": "Banco Santander (Solutis Tecnologias)",
    "dataInicio": "09/2024",
    "dataFim": "08/2025",
    "cargo": "Software Developer",
    "atividades": [
      "Desenvolvimento e evolução de APIs e microsserviços utilizando Java e Spring, com aplicação de Arquitetura Hexagonal para promover desacoplamento, manutenibilidade e organização das responsabilidades da aplicação.",
      "Implementação e refatoração de serviços responsáveis pela integração entre aplicações distribuídas e sistemas legados, incluindo chamadas de transações ao Mainframe.",
      "Participação na análise e otimização de fluxos de integração com Mainframe, incluindo paralelização de chamadas reduzindo o tempo de resposta em até 40%.",
      "Execução e acompanhamento de pipelines CI/CD com Jenkins em ambiente AWS, realizando build, deploy e monitoramento de aplicações Java/Spring conteinerizadas e executadas em Amazon EKS, com suporte aos ambientes de homologação e produção.",
      "Desenvolvimento de testes unitários com JUnit 5 e Mockito, contribuindo para qualidade, manutenção e segurança das alterações realizadas, com cobertura de código superior a 80%.",
      "Atuação em troubleshooting, análise de erros, correção de bugs e melhoria de performance das aplicações.",
      "Criação e manutenção de documentação técnica e contratos de APIs utilizando Swagger/OpenAPI e Confluence.",
      "Versionamento de código e colaboração em repositórios GitHub utilizando Git.",
      "Participação em cerimônias ágeis com Scrum e gestão de demandas utilizando Jira."
    ]
    },
    {
    "id": "3",
    "title": "Copy Imagem",
    "dataInicio": "05/2023",
    "dataFim": "09/2024",
    "cargo": "Full Stack Developer",
    "atividades": [
      "Atuação no desenvolvimento e evolução de aplicação utilizando Java, Spring Cloud, PostgreSQL e Angular, com backend estruturado em microsserviços.",
      "Participação na definição e implementação da arquitetura da aplicação, buscando maior desacoplamento, escalabilidade e manutenibilidade.",
      "Utilização de Docker, Docker Compose, Swagger/OpenAPI e OpenFeign no desenvolvimento e integração entre serviços.",
      "Desenvolvimento de testes unitários com JUnit 5 e Mockito, aplicação de práticas de Clean Code e recomendações de segurança baseadas em OWASP.",
      "Versionamento de código utilizando Git e GitHub."
    ]
    },
    {
    "id": "5",
    "title": "Pipoca Ágil",
    "dataInicio": "10/2023",
    "dataFim": "07/2024",
    "cargo": "Backend Developer ( Voluntariado )",
    "atividades": [
      "Desenvolvimento de APIs REST utilizando Java e Spring Boot, incluindo integração com PagBank para Checkout de pagamento com cartão de crédito Implementação de serviço automatizado de envio de e-mails via Google Mail API, criando um novo canal de comunicação com clientes e automatizando 100% das comunicações transacionais previstas no fluxo.",
      "Implementação de autenticação e segurança utilizando Spring Security e JWT, seguindo boas práticas relacionadas à segurança de APIs.",
      "Desenvolvimento orientado a testes com JUnit e Mockito, além da utilização de Postman, Git e Docker no ciclo de desenvolvimento.",
      "Participação em cerimônias ágeis utilizando Scrum e Jira."
    ]
    },
    {
    "id": "6",
    "title": "Projeto Pet Star",
    "dataInicio": "05/2022",
    "dataFim": "04/2023",
    "cargo": "Full Stack Developer",
    "atividades": [
      "Desenvolvimento de aplicação web com backend em Java e Spring Boot, utilizando Spring Security, JWT, Spring Data JPA, Hibernate e banco H2.",
      "Desenvolvimento do frontend utilizando Angular, Angular Material, HTML, CSS e JavaScript.",
      "Utilização de Git/GitHub para versionamento e Postman para testes de APIs.",
      "Publicação da aplicação com backend no Heroku e frontend na Vercel."
    ]
    },
    {
    "id": "7",
    "title": "Projetos Culturais",
    "dataInicio": "03/2021",
    "dataFim": "03/2022",
    "cargo": "Coordenador Geral",
    "atividades": [
      "Gestão e coordenação de projetos de ponta a ponta, incluindo planejamento, execução, processos operacionais, captação de recursos, relacionamento com patrocinadores e gestão financeira."
    ]
    },
    {
    "id": "8",
    "title": "Cervejaria Artesanal As Divas do Tio Chico",
    "dataInicio": "07/2017",
    "dataFim": "01/2021",
    "cargo": "Sócio Gerente",
    "atividades": [
      "Gestão do negócio, liderança de equipe, estratégia comercial, operações, suprimentos e logística, contribuindo para crescimento de 30% na base de clientes e redução de 20% em desperdícios operacionais."
    ]
    },
    {
    "id": "9",
    "title": "Mondial Eletrodomésticos",
    "dataInicio": "12/2009",
    "dataFim": "03/2017",
    "cargo": "Analista de Importação",
    "atividades": [
      "Ingresso na empresa como Motorista, com posterior promoção para Assistente de Importação e evolução para atividades de análise e gestão de processos de importação, logística, classificação fiscal e relacionamento com órgãos regulatórios."
    ]
    }
];
