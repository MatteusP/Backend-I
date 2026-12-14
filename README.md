# Centro de Atividades — Reserva de Equipamentos

Aplicação web desenvolvida para a disciplina **Desenvolvimento Backend I** (Pós-graduação em Desenvolvimento Fullstack), com o objetivo de gerenciar equipamentos e reservas de um Centro de Atividades utilizando persistência em bancos de dados relacional (MySQL com Sequelize) e não relacional (MongoDB com Mongoose).

## Tecnologias utilizadas

- Node.js
- Express / Express Generator
- Handlebars (`hbs`)
- Bootstrap (arquivos locais offline) e Bootstrap Icons
- MySQL com Sequelize (`sequelize` e `mysql2`)
- MongoDB com Mongoose (`mongoose`)

## Configuração dos bancos de dados

Antes de iniciar a aplicação, certifique-se de que os serviços de banco de dados estejam ativos localmente:

- **MySQL (`localhost:3306`)**
  - Schema: `reservas_equipamentos`
  - Usuário: `fullstack`
  - Senha: `senha_fullstack`
  - As tabelas (`Participante`, `Espaco` e `Reserva`) são sincronizadas automaticamente na inicialização da aplicação.

- **MongoDB (`localhost:27017`)**
  - Banco: `reservas_equipamentos`
  - Collection utilizada: `equipamento`

## Como executar

1. Instale as dependências:

```bash
npm install
```

2. Inicie o servidor:

```bash
npm start
```

3. Acesse no navegador:

```text
http://localhost:3000
```

> Caso a porta `3000` esteja em uso, defina outra porta pela variável de ambiente `PORT` antes de iniciar (por exemplo, `$env:PORT=3099; npm start` no PowerShell).

4. Com os bancos inicialmente vazios, clique em **Povoamento inicial** no menu superior (ou acesse `/povoamento`) uma única vez para popular os dados iniciais de participantes, espaços, equipamentos e reservas.

## Funcionalidades

- Listagem e pesquisa textual de equipamentos na tela inicial
- Povoamento inicial do MySQL e do MongoDB
- Consulta de detalhes e alteração da quantidade disponível de cada equipamento
- Dashboard com indicadores de equipamentos e estoque
- Criação de reservas e gerenciamento de status (`PENDENTE`, `CONFIRMADA`, `CANCELADA`) com totalização por espaço
