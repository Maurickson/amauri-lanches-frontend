# Amauri Lanches - Frontend 🍔

Este é o repositório **Frontend** do sistema de pedidos e gestão de cardápio do Amauri Lanches, desenvolvido como parte da "Fase 3" do projeto.

A interface foi projetada com foco em experiência de usuário (UX), fornecendo uma operação rápida, imersiva e síncrona. Ela se comunica diretamente com o backend (Spring Boot) via API REST.

## 🚀 Tecnologias Utilizadas

*   **React 18** (Inicializado com Vite para extrema velocidade)
*   **Tailwind CSS v4** (Estilização moderna e utilitária)
*   **React Router Dom** (Navegação dinâmica entre as páginas)
*   **Lucide React** (Ícones SVG)
*   **Context API** (Gerenciamento de estado global da aplicação)

## 📁 Estrutura de Telas

O sistema possui 5 interfaces primárias:
1.  `/` ou `/menu`: **Digital Menu** - Vitrine inteligente para os clientes adicionarem e removerem produtos da sua quentinha.
2.  `/checkout`: **Checkout** - Captura os detalhes do cliente, entrega e finaliza o pedido.
3.  `/sucesso`: **Success** - Exibe a confirmação do pedido com o número da comanda.
4.  `/admin`: **Admin Menu** - Ferramenta restrita de gestão para alterar preços e ativar/desativar a disponibilidade dos produtos no dia.
5.  `/cozinha`: **Kitchen Panel** - Sistema de contingência para a equipe da cozinha acompanhar novos pedidos. Trabalha de forma autônoma realizando consultas (polling) no banco de dados a cada 5 segundos.

## ⚙️ Como Executar o Projeto

### Pré-requisitos
*   Node.js (v18+)
*   NPM ou Yarn

### Passos
1. Clone este repositório.
2. Acesse a pasta raiz do projeto via terminal.
3. Instale as dependências:
   ```bash
   npm install
   ```
4. Execute o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
5. Acesse `http://localhost:5173` no seu navegador.

*Nota: Para o funcionamento completo dos dados (pedidos e produtos), é necessário que o Servidor Backend (Spring Boot) esteja em execução localmente.*
