# Agenda substituída — retorno de Selma

Aplicada em produção em 08/09/2026, por autorização expressa da gestão neste pedido. Este relatório substitui a escala descrita no relatório anterior de 08/09.

| Data | Júlio César | Selma | Ellaine |
|---|---|---|---|
| 07/09 | 09:00–20:30 | Indisponível | Indisponível |
| 08/09 | Indisponível | 10:00–20:30 | 11:00–19:00 |
| 09/09 | Indisponível | 10:00–20:30 | 11:00–19:00 |
| 10/09 | Indisponível | 10:00–20:30 | 11:00–19:00 |
| 11/09 | 09:00–20:30 | 10:00–20:30 | Indisponível |
| 12/09 | Indisponível | Indisponível | Indisponível |

Substituídas exclusivamente as seis exceções por data na API, no apoio do site e no apoio do painel. Removido em transação o bloqueio 377 de Selma em 08/09, referente à cirurgia cancelada, após backup. Não restam regras adicionais de disponibilidade nessa semana. Cadastro de Selma preservado.

Nenhum conflito encontrado. A reserva aprovada 187 de Ellaine, 08/09 às 16:30, com duração de 50 minutos, permanece dentro da escala. Comparação integral dos 171 registros de agendamento antes/depois, inclusive após publicação: todos idênticos. Nenhum atendimento ou histórico excluído ou cancelado.

## Validação

- 7.799 verificações locais aprovadas para escala, limites de duração e sobreposição.
- 18 combinações de data e duração (50, 90 e 120 minutos), em cada uma das duas rotas públicas de disponibilidade: site e painel retornam respostas iguais e corretas.
- Conferidos todos os profissionais e profissionais livres de cada horário retornado, inclusive a ocupação da reserva 187.
- Sábado sem horários; domingo e semana seguinte preservados.
- HTML e bundle públicos consultados por HTTPS; nova versão confirmada.
- Sintaxe da API, build do painel e git diff --check aprovados.
- Comparação com cópias anteriores confirma alterações nos fontes limitadas às seis datas.

Últimos inícios na grade atual de 30 minutos: Júlio e Selma, 19:30 / 19:00 / 18:30 para 50 / 90 / 120 minutos; Ellaine, 18:00 / 17:30 / 17:00. Nenhuma sessão ultrapassa o término da disponibilidade. Ocupações e filtros existentes de horários passados continuam sendo considerados.

API publicada com alteração isolada do arquivo de agendamento na imagem e no container. Painel recompilado e publicado. Nenhuma outra funcionalidade, regra geral, duração, preço, cadastro, identidade visual, integração ou estrutura do banco foi modificada. Validação de site/painel por rotas e arquivos publicados; não foi realizada inspeção visual em navegador autenticado nem criada reserva fictícia.

Backup e scripts: `/root/backups/massoterapiarj/agenda-20260908-retorno-selma/`.
Imagem: `sha256:8ce3569c53f4ca3129a9a36f4f683c03d9757ed971dcc1905de3e352fa9f1801`.

## Retificação autorizada — Júlio no sábado 12/09

Após confirmação do usuário, sábado 12/09 passa a ter exclusivamente Júlio César das 09:00 às 17:00. Esta retificação substitui a indicação anterior de sábado indisponível. Demais datas e profissionais permanecem iguais.

Alteração publicada na API, site e painel. Nenhum bloqueio cadastrado para sábado; nenhuma escrita no banco realizada. Todos os 171 registros de agendamento conferidos e preservados integralmente após publicação. Testes: 7.799 verificações locais e 18 combinações públicas de data/duração comparadas entre site e painel, todas aprovadas; build e sintaxe aprovados. Últimos inícios de sábado na grade: 16:00 (50 min), 15:30 (90 min) e 15:00 (120 min). Nenhuma sessão ultrapassa 17:00.

Backup e evidências: `/root/backups/massoterapiarj/agenda-20260912-julio/`. Nenhuma outra funcionalidade modificada.
