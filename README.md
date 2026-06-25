# 🚀 InovaTech - Ecossistema Digital Profissional

Bem-vindo ao repositório oficial da **InovaTech**, uma plataforma web de alta performance desenvolvida com foco em **Experiência do Usuário (UX)**, **Arquitetura Modular** e **Funcionalidade Real**.

Este projeto evoluiu de uma simples página inicial para um site multi-páginas completo, utilizando padrões de Engenharia de Software Sênior.

---

## 💎 Destaques do Projeto

### 📩 Formulário de Contato Inteligente
A funcionalidade de contato foi implementada utilizando a **Fetch API (AJAX)** conectada ao **Formspree**. 
- **Envio sem Recarregamento**: O usuário envia a mensagem e recebe feedback instantâneo na própria tela.
- **Validação e Limpeza**: O formulário valida os campos obrigatórios e limpa os dados automaticamente após o sucesso.
- **Segurança**: Integração robusta via endpoint seguro.

### 🧭 Navegação em Camadas
Implementamos uma hierarquia de navegação lógica e intuitiva:
- **Home**: Foco em diferenciais estratégicos e valores da marca.
- **Vitrine de Serviços**: Uma página dedicada a apresentar todas as soluções de forma elegante.
- **Páginas de Detalhe**: Conteúdo profundo para cada serviço (Design, Dev, Segurança) com botões de retorno contextuais.

### 🎨 Design System Modular
- **CSS Variables**: Gerenciamento centralizado de cores, fontes e espaçamentos.
- **Componentização**: Estilos separados por módulos (header, hero, cards, footer) para facilitar a manutenção.
- **Responsividade**: Layout adaptável para dispositivos móveis e desktops.

---

## 📂 Estrutura do Projeto

```text
/
├── index.html              # Página Inicial (Landing Page)
├── README.md               # Documentação Técnica
├── src/
│   ├── scripts/
│   │   ├── main.js         # Animações e Scroll Suave
│   │   └── contato.js      # Lógica de envio via Fetch API/Formspree
│   └── styles/             # Módulos CSS (Variables, Header, Hero, etc.)
└── pages/
    ├── contato.html        # Página de Contato Funcional
    ├── portfolio.html      # Galeria de Projetos
    ├── servicos.html       # Vitrine de Especialidades
    └── [serviços].html     # Páginas de detalhamento técnico
```

---

## 🛠️ Tecnologias Utilizadas

- **HTML5 Semântico**: Estrutura otimizada para SEO e Acessibilidade.
- **CSS3 Avançado**: Flexbox, Grid e Variáveis nativas.
- **JavaScript Moderno**: Manipulação de DOM e Fetch API para requisições assíncronas.
- **Lucide Icons**: Biblioteca de ícones vetoriais leves e elegantes.
- **Google Fonts**: Tipografia 'Inter' para máxima legibilidade.

---

## 🚀 Como Executar

1. Clone ou baixe este repositório.
2. Certifique-se de manter a estrutura de pastas (`src/` e `pages/`).
3. Abra o arquivo `index.html` utilizando a extensão **Live Server** no VS Code ou GitHub Codespaces.
4. Para testar o formulário, preencha os campos na aba de Contato e verifique o feedback em tempo real.

---

**Desenvolvido com foco em excelência técnica e design centrado no usuário.**
