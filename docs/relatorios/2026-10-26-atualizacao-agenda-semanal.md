# Atualização de agenda e equipe — 26/10/2026

Publicada e validada em produção em 26/10/2026. Fuso da agenda: America/Sao_Paulo.

## Escala ativa

| Dia | Ellaine Moreira | Selma |
|---|---|---|
| Segunda | Indisponível | Indisponível |
| Terça | 11:00–18:00 | 11:00–20:30 |
| Quarta | 11:00–18:00 | 11:00–20:30 |
| Quinta | 11:00–18:00 | 11:00–20:30 |
| Sexta | Indisponível | 11:00–20:30 |
| Sábado | 11:00–18:00 | Indisponível |
| Domingo | Indisponível | Indisponível |

A nova escala substitui a anterior a partir de 26/10. A escala anterior continua disponível no código para consultas anteriores à vigência. Horário geral de funcionamento da clínica preservado.

## Escala anterior

Desde 05/10: segunda Selma 14:00–20:30 e Júlio 09:00–20:30; terça a quinta Ellaine 11:00–19:00 e Selma 11:00–20:30; sexta Selma e Júlio 10:00–20:30; sábado Júlio 09:00–16:00; domingo sem atendimento.

## Júlio César e acessos

Removido do conjunto de profissionais ativos da API, das listas de seleção e turnos atuais do painel e do agendamento público, do card/biografia e da apresentação da equipe. Novas regras de disponibilidade para ele são rejeitadas pela validação existente da API. Uma regra antiga de liberação não consegue reinseri-lo na disponibilidade. Novas reservas passam pela validação central da escala.

Não existe conta de usuário identificada como Júlio entre as quatro contas do banco. Nenhuma entidade correspondente foi encontrada. Não havia conta própria, sessão ou credencial exclusiva identificada para revogar. Não foram alteradas credenciais compartilhadas nem contas das outras pessoas. A sessão técnica usada para validar o painel foi limitada a cinco minutos; seu arquivo temporário foi removido após o teste.

A foto coletiva publicada foi substituída pelo arquivo já existente `assets/equipe/ellaine-selma-premium.webp`. A apresentação informa duas profissionais. Fotografias antigas não foram excluídas do armazenamento. Layout, CSS, cores, fontes e efeitos preservados.

## Banco e conflitos

Nenhuma tabela ou registro de negócio foi alterado. A escala recorrente desta arquitetura reside no código da API, com fallback no site e no painel.

Comparação integral antes/depois confirmou igualdade de todos os campos:

- 204 agendamentos;
- 352 regras em colaborador_disponibilidade;
- 66 entidades;
- 1 serviço;
- 0 vínculos em entidade_servicos;
- 4 usuários.

Não havia agendamentos de qualquer status a partir de 26/10/2026; portanto, nenhuma reserva futura de Júlio ou conflitante com a nova escala foi encontrada. Nenhum atendimento foi cancelado, transferido ou excluído.

Bloqueios encontrados e preservados: ID 470, Júlio, 26/10, 09:00–20:30; ID 471, Selma, 26/10, 12:00–20:30. Não havia liberações futuras que ampliassem a escala. O registro histórico de bloqueio de Júlio permanece no banco e não o torna disponível.

Históricos, referências financeiras e comprovantes não foram objeto de escrita ou exclusão. Serviços, preços, durações, pagamentos, integrações e regras de antecedência/cancelamento não foram modificados.

## Arquivos alterados

- `/root/core-ps/backend/src/routes/agendamentos.js`: escala com vigência e conjunto de profissionais ativos.
- `/root/massoterapiarj-painel/src/pages/Agenda.jsx`: fallback, turnos, listas e indicação de vigência.
- `/root/massoterapiarj/agendamento.html`: fallback, seleção e referência de versão do tema.
- `/root/massoterapiarj/theme.js`: equipe e turnos atuais.
- `/root/massoterapiarj/sections-top.jsx`: quantidade, legenda e foto da equipe.
- HTMLs do site `index.html`, `contato/index.html`, `depoimentos/index.html`, `equipe/index.html`, `espaco/index.html`, `faq/index.html`, `servicos/index.html`, `sobre/index.html`: versões dos scripts para atualização de cache; imagem de compartilhamento da página equipe atualizada.
- `/root/massoterapiarj/painel/index.html` e `painel/assets/index-CdwCpJEd.js`: publicação do build.
- Este relatório.

Build também gerado em `/root/massoterapiarj-painel/dist` e copiado ao container `massoterapiarj_painel`. Alterações preexistentes dos repositórios preservadas; nenhum commit criado.

## Publicação e testes

- 60.480 verificações minuto a minuto em duas semanas com durações de 50, 90 e 120 minutos. Escalas anteriores à vigência comparadas com a implementação anterior e preservadas.
- Igualdade das escalas da API e dos dois fallbacks; testes de sobreposição de bloqueios e ocupações; regra de liberação de Júlio incapaz de reativá-lo.
- Sintaxe Node, build Vite e verificação de whitespace aprovados.
- Navegador no domínio real `https://www.massoterapiarj.com.br/agendamento.html`: 42 combinações data/duração de 26/10 a 08/11 e 480 horários. Resultados das rotas `/coreps-api/agendamentos/horarios-disponiveis` e `/painel/api/agendamentos/horarios-disponiveis` idênticos e comparados com expectativa independente.
- Todos os horários selecionáveis e profissionais livres na interface conferidos; nenhuma opção fora da escala ou para Júlio. Segunda/domingo sem horários; sexta apenas Selma; sábado apenas Ellaine; terça a quinta com encerramentos distintos.
- Relógio do navegador controlado para início de 26/10 no teste de duas semanas; relógio do servidor e banco não alterados.
- Equipe validada em desktop de 1440 px e celular de 390 px: somente Ellaine e Selma, quantidade correta, imagens carregadas e sem Júlio na apresentação.
- Painel real validado com requisições de escrita bloqueadas: ausência de Júlio nas opções e grade correta para terça, sexta, sábado e segunda.
- Nenhum erro JavaScript nos testes. Nenhuma reserva real de teste criada.
- Sessões terminam dentro da janela; na grade regular de 30 minutos, últimos inícios de 50/90/120 minutos: Ellaine 17:00/16:30/16:00 e Selma 19:30/19:00/18:30. Intervalos, bloqueios e encaixes existentes preservados.
- Imagem publicada da API: `sha256:0cd948505796c9a35c36781a7d150991cdc02c62bac513434a2a373e90fc3cac`, derivada da imagem em execução e substituindo somente a rota de agendamentos.
- Apenas `coreps_api`, dependência da agenda Massoterapia RJ, foi recriado. IDs dos demais containers permaneceram iguais; nenhum outro projeto, SSL, rede ou Nginx Proxy Manager foi alterado. Logs da API após publicação sem erros observados. Não foi realizado teste funcional de todos os outros projetos.

## Evidências e recuperação

Backups, snapshots privados, scripts, resultados e capturas em `/root/backups/massoterapiarj/agenda-20261026/`, fora do site público e com diretório restrito. Incluem a configuração anterior e snapshot integral das tabelas verificadas.

Recuperação: restaurar `api.before.js`, `site.before.html`, `Agenda.before.jsx`, `theme.before.js`, `sections-top.before.jsx` e HTMLs de `html.before` em seus caminhos originais; restaurar `painel.before` no site e no container do painel. Retaggear `mrj-api-before-20261026:local` como `core-ps-coreps_api` e recriar exclusivamente `coreps_api`, sem build. Não há migração ou alteração de banco a reverter.

Pendências administrativas: nenhuma identificada.
