# Gerador de Requisitos com IA

Uma aplicacao web moderna que utiliza Inteligencia Artificial para transformar ideias de projetos em documentacao tecnica completa e estruturada.

## Demonstracao

A aplicacao permite que usuarios insiram uma descricao textual de seu projeto e recebam automaticamente:

- **Requisitos Funcionais** - Todas as funcionalidades do sistema
- **Requisitos Nao-Funcionais** - Performance, seguranca, escalabilidade
- **Historias de Usuario** - Formato padrao com critérios de aceite
- **Tecnologias Sugeridas** - Stack tecnologica recomendada
- **Modelo de Dados** - Entidades e relacionamentos
- **Arquitetura** - Diagrama de alto nivel do sistema

## Funcionalidades

- Interface intuitiva em portugues brasileiro
- Exemplos rapidos para inspiracao
- Processamento visual com animacoes
- Dashboard organizado com todas as secoes de documentacao
- Design responsivo para todos os dispositivos
- Tema dark mode moderno

## Tecnologias

- **React 18** - Biblioteca para interfaces de usuario
- **TypeScript** - Tipagem estatica para JavaScript
- **Vite** - Build tool rapido e moderno
- **Tailwind CSS** - Framework CSS utilitario
- **Lucide React** - Icones vetoriais

## Instalacao

### Prerequisitos

- Node.js 18 ou superior
- npm ou yarn

### Passos

1. Clone o repositorio:

```bash
git clone https://github.com/marcuscardoso-tech/gerador-de-requistos-por-ia.git
cd gerador-de-requistos-por-ia
```

2. Instale as dependencias:

```bash
npm install
```

3. Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

4. Acesse `http://localhost:5173` no navegador

## Uso

1. Na pagina inicial, digite uma descricao do seu projeto no campo de texto
2. Alternativamente, clique em um dos exemplos rapidos para preencher automaticamente
3. Clique no botao "Gerar Documentacao"
4. Aguarde o processamento (simulacao de 2 segundos)
5. Visualize toda a documentacao gerada no dashboard

## Exemplos de Projetos

A aplicacao inclui exemplos pre-definidos:

- **Sistema de Barbearia** - Agendamentos, clientes, profissionais
- **E-commerce** - Produtos, carrinho, pagamentos
- **App de Delivery** - Restaurantes, pedidos, rastreamento

## Estrutura do Projeto

```
src/
├── components/
│   ├── HeroSection.tsx      # Secao principal com input
│   └── ResultDashboard.tsx  # Dashboard de resultados
├── App.tsx                  # Componente principal
├── main.tsx                 # Entry point
├── mockData.ts              # Dados de exemplo
└── index.css                # Estilos globais
```

## Scripts Disponiveis

- `npm run dev` - Inicia servidor de desenvolvimento
- `npm run build` - Gera build de producao
- `npm run preview` - Visualiza build de producao
- `npm run lint` - Executa linting do codigo

## Contribuindo

Contribuicoes sao bem-vindas Sinta-se a vontade para:

1. Abrir issues para reportar bugs ou sugerir funcionalidades
2. Criar pull requests com melhorias

## Licenca

Este projeto esta sob a licenca MIT.

## Autor

**Marcus Cardoso**
- GitHub: [@marcuscardoso-tech](https://github.com/marcuscardoso-tech)

---

Desenvolvido com em portugues brasileiro
