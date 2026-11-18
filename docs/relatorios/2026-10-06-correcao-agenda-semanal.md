# Correção da agenda — vigência em 05/10/2026

Correção publicada e validada na interface pública em 06/10/2026 UTC. Escala anterior a 05/10 preservada. Horários no fuso America/Sao_Paulo.

| Dia | Selma | Júlio César | Ellaine |
|---|---|---|---|
| Segunda | 14:00–20:30 | 09:00–20:30 | Indisponível |
| Terça | 11:00–20:30 | Indisponível | 11:00–19:00 |
| Quarta | 11:00–20:30 | Indisponível | 11:00–19:00 |
| Quinta | 11:00–20:30 | Indisponível | 11:00–19:00 |
| Sexta | 10:00–20:30 | 10:00–20:30 | Indisponível |
| Sábado | Indisponível | 09:00–16:00 | Indisponível |
| Domingo | Indisponível | Indisponível | Indisponível |

## Configuração anterior e correção

A configuração vigente desde 05/10 oferecia Júlio das 11:00 às 18:00 de segunda a sexta. Corrigida segunda para 09:00–20:30 e sexta para 10:00–20:30; removida disponibilidade de terça, quarta e quinta, inclusive turnos padrão do painel. Sábado de Júlio, horários de Selma e de Ellaine já correspondiam ao pedido e foram mantidos. Não havia regras pontuais futuras de liberação conflitantes nem exceções hardcoded posteriores a 05/10.

## Bloqueios e agendamentos preservados

- Bloqueio 421: Selma, 06/10, 13:00–14:00.
- Bloqueio 422: Ellaine, 06/10, 13:00–14:00.
- Bloqueio 419: Selma, 07/10, 16:00–17:00.
- Reserva 215: Selma, 05/10 às 18:30, 50 minutos, Aprovado.
- Reserva 214: Ellaine, 06/10 às 14:00, 50 minutos, Aprovado.
- Registro 213: Selma, 06/10 às 19:00, já estava Excluído e permaneceu assim.

Nenhuma reserva confirmada conflitava com a escala solicitada. Nenhum cancelamento, exclusão, reagendamento ou alteração de cliente foi realizado. Os bloqueios continuam impedindo qualquer sessão que se sobreponha ao intervalo, mesmo que comece antes dele.

Comparação integral dos registros antes/depois: igualdade de todos os campos em 197 agendamentos, 312 regras em colaborador_disponibilidade, 64 entidades, 1 serviço e 0 vínculos em entidade_servicos. Nenhuma escrita de dados de negócio ou alteração de estrutura de tabelas. Serviços, preços e durações preservados.

## Arquivos e publicação

- `/root/core-ps/backend/src/routes/agendamentos.js`: escala oficial da API.
- `/root/massoterapiarj/agendamento.html`: fallback do site.
- `/root/massoterapiarj-painel/src/pages/Agenda.jsx`: fallback e turnos padrão do painel.
- Build do painel: `/root/massoterapiarj-painel/dist`, copiado para `/root/massoterapiarj/painel/` e `/usr/share/nginx/html/` do container massoterapiarj_painel. Bundle `index--Jsd2hrj.js`, referência atualizada em painel/index.html.
- Imagem da API derivada da imagem em execução, substituindo exclusivamente agendamentos.js: `sha256:fe064cce21a8671c1f08388fb7afd26eb42b63671ac77e312d0aed2967e77db8`. Recriado somente coreps_api, sem build do restante do projeto.
- Alterações preexistentes dos repositórios preservadas. Nenhum commit criado.

## Validação

- 60.480 verificações minuto a minuto em duas semanas, durações 50/90/120, três profissionais, limites de início e fim. Datas históricas anteriores a 05/10 comparadas com a implementação anterior: idênticas.
- Igualdade da escala entre API, fallback do site e fallback do painel; sintaxe Node, build Vite e git diff --check aprovados.
- Chromium na página real `https://www.massoterapiarj.com.br/agendamento.html`: 42 combinações de data/duração, de 05/10 a 18/10, e 622 horários de resposta. Rotas `/coreps-api/agendamentos/horarios-disponiveis` e `/painel/api/agendamentos/horarios-disponiveis` idênticas.
- Todos os horários selecionáveis e todos os profissionais livres mostrados pela interface comparados com expectativa independente, descontando bloqueios e reservas. Nenhum horário fora da escala oferecido. Nenhum erro JavaScript. Nenhuma reserva de teste criada.
- Relógio do navegador controlado para 05/10 às 00:00 de Brasília no teste das duas semanas, permitindo validar também datas/horários passados sem alterar o relógio do servidor ou registros.
- Verificação adicional com relógio real em `https://massoterapiarj.com.br/agendamento.html`: HTML publicado idêntico ao arquivo local; segunda 12/10 às 09:00 mostra somente Júlio César. Bundle corrigido do painel confirmado pelo domínio público.
- Selma: segunda a sexta nos períodos pedidos; sábado e domingo indisponíveis. Ellaine: exclusivamente terça a quinta 11:00–19:00. Júlio: exclusivamente segunda, sexta e sábado, nos períodos pedidos. Domingo sem horários para todos.
- Sessões precisam terminar dentro da janela. Na grade regular de 30 minutos, últimos inícios para 50/90/120 minutos: término 20:30 → 19:30/19:00/18:30; término 19:00 → 18:00/17:30/17:00; término 16:00 → 15:00/14:30/14:00. Encaixes existentes após reservas e antecedência mínima de 70 minutos preservados.
- Containers de API, site e painel em execução; logs recentes da API sem erros.

Resultado: agenda apresentada ao cliente corresponde à escala solicitada a partir de 05/10, respeitando bloqueios pontuais, ocupações existentes e antecedência mínima.

## Evidências e rollback

Backups, snapshots privados do banco, scripts, JSON de resultados e capturas de tela em `/root/backups/massoterapiarj/agenda-20261006-correcao/`. Dados privados não foram copiados ao site público.

Rollback: restaurar api.before.js, site.before.html e Agenda.before.jsx em seus caminhos originais; restaurar painel.before no site e no container do painel. Retaggear `mrj-api-before-20261006:local` como `core-ps-coreps_api` e recriar somente coreps_api sem build. Não há migração de banco a reverter.
