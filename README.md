# AtendeAluno — Protótipo acadêmico

Projeto Integrador – Programação Web.

## Sobre
O AtendeAluno é um protótipo de sistema web de atendimento acadêmico por chatbot. O projeto demonstra:
- Identificação do estudante por matrícula fictícia;
- Consulta simulada de segunda via de boleto;
- Consulta simulada de link de aula;
- Orientações para recuperação de acesso ao portal;
- Consulta simulada de horários;
- Registro de solicitações para atendimento humano;
- Painel demonstrativo para acompanhar e atualizar o status das solicitações.

## Tecnologias
- HTML5: estrutura das páginas;
- CSS3: identidade visual e responsividade;
- JavaScript: regras de interação e manipulação dos dados;
- localStorage do navegador: armazenamento local demonstrativo das solicitações.

## Como executar
1. Extraia os arquivos da pasta `AtendeAluno`.
2. Abra o arquivo `index.html` em um navegador atualizado.
3. Use uma das matrículas fictícias:
   - `2026001` — Ana Oliveira
   - `2026002` — Pedro Santos
   - `2026003` — Julia Martins
4. Para acessar o painel, entre no atendimento e use o botão “Painel do atendente” no topo.
5. Para visualizar uma solicitação no painel, registre primeiro uma solicitação em “Falar com atendente”.

Não é necessário instalar dependências ou configurar servidor para esta demonstração básica.

## Limitações e segurança
- Todos os alunos, cursos, horários, links e valores são fictícios.
- O endereço de sala usa o domínio `.invalid`, reservado para exemplos, e não abre uma aula real.
- Os boletos não são documentos válidos para pagamento.
- A recuperação de senha é apenas orientativa e não altera credenciais.
- As solicitações são guardadas no `localStorage` do navegador utilizado. Não são enviadas para atendentes nem para sistemas institucionais.
- O painel não possui autenticação real; é apenas uma tela de demonstração.
- Não inserir dados pessoais, senhas ou informações institucionais reais.
- A integração com Zenvia, portal acadêmico, financeiro ou banco de dados institucional não faz parte desta versão.

## Estrutura
- `index.html` — estrutura e telas;
- `style.css` — estilos visuais;
- `script.js` — dados fictícios e lógica de funcionamento.

## Próximas evoluções possíveis
- Implementar autenticação segura para atendentes;
- Substituir dados simulados por uma API e banco de dados autorizados;
- Criar controle de acesso e trilha de auditoria;
- Integrar oficialmente com sistemas institucionais, mediante autorização;
- Realizar testes de usabilidade e segurança.

## Observação acadêmica
Este artefato é um protótipo funcional de demonstração, não um sistema institucional de produção. A adequação final às exigências da disciplina deve ser conferida com o professor orientador.
