# Atualização da agenda — 07 a 12/09/2026

Projeto: Massoterapia RJ. Publicação: 08/09/2026.
Autorização: agenda enviada pelo usuário e confirmação posterior “aplica a escala enviada” para substituir os bloqueios conflitantes.

## Escala aplicada

| Data | Júlio César | Ellaine | Selma |
|---|---|---|---|
| 07/09 | 09:00–20:30 | Indisponível | Indisponível |
| 08/09 | 09:00–20:30 | 11:00–19:00 | Indisponível |
| 09/09 | 09:00–20:30 | 11:00–19:00 | Indisponível |
| 10/09 | 09:00–20:30 | 11:00–19:00 | Indisponível |
| 11/09 | 09:00–20:30 | Indisponível | Indisponível |
| 12/09 | 09:00–17:00 | Indisponível | Indisponível |

Exceções por data; escala recorrente preservada. Domingo 13/09 permanece sem atendimento. Selma segue na lista ativa e na escala-base das semanas seguintes. Nenhum cadastro foi excluído ou desativado.

## Conflitos resolvidos e atendimento preservado

Removidos em transação, após cópia de segurança e conferência dos registros, somente os bloqueios 376, 378, 379 e 380:

- Júlio em 07/09, 09:00–20:30.
- Ellaine em 08/09, 09:00–12:00.
- Júlio em 08/09, 11:00–12:00.
- Ellaine em 08/09, 16:00–17:00.

Mantido o bloqueio 377 de Selma em 08/09, compatível com a escala solicitada.
O atendimento aprovado 187 de Ellaine em 08/09, 16:30–17:20, foi preservado e continua impedindo novas reservas sobrepostas. A consulta antes/depois confirmou igualdade dos dados consultados de todos os agendamentos da semana (um registro).

## Arquivos e configurações alterados

- `/root/core-ps/backend/src/routes/agendamentos.js`: somente seis entradas na configuração de escala por data.
- `/root/massoterapiarj/agendamento.html`: mesmas seis entradas na configuração de apoio do site.
- `/root/massoterapiarj-painel/src/pages/Agenda.jsx`: mesmas seis entradas na configuração de apoio do painel.
- `/root/massoterapiarj/painel/index.html`: referência ao novo bundle.
- `/root/massoterapiarj/painel/assets/index-DcmzT9Hv.js`: bundle compilado do painel; CSS existente preservado.
- `/root/massoterapiarj-painel/dist/`: artefatos da compilação.
- Banco: somente exclusão das quatro regras de disponibilidade acima.

Não houve mudanças em serviços, valores, durações, cadastro de profissionais, regras gerais, integrações, identidade visual ou funcionalidades do painel. Alterações locais preexistentes de outros módulos não foram incluídas na publicação.

## Publicação

Imagem `core-ps-coreps_api` preparada a partir da imagem em execução, copiando somente `agendamentos.js`. O mesmo arquivo foi aplicado ao container existente e somente `coreps_api` foi reiniciado; a imagem atualizada permite manter o arquivo em uma futura recriação. Site e painel público foram publicados no diretório servido pelo bind mount de `massoterapiarj_web`. Arquivos antigos de assets foram preservados.

Imagem anterior: `sha256:3e732cd269d70067552d5f2b716493ef782176257f8ce3ae7c2884423bb50a33`.
Imagem preparada: `sha256:aee868554e61ca5c86c07d6bdd2be2bb3fc4ee95e5f43ee15b8f7a7f9ba28e82`.

## Testes e resultados

- Sintaxe da API validada com `node --check`.
- Build do painel aprovado (76 módulos).
- 7.799 verificações locais: janelas dos profissionais, durações, sobreposição de reserva existente, intervalos adjacentes, ausência de Selma e preservação da semana seguinte.
- 18 combinações de data/duração consultadas em cada uma das rotas públicas `/coreps-api/agendamentos/horarios-disponiveis` e `/painel/api/agendamentos/horarios-disponiveis`: respostas equivalentes e corretas.
- Todos os profissionais livres de cada slot foram conferidos contra a escala e a reserva existente.
- Domingo sem horários e Selma novamente presente na escala-base de 15/09.
- HTML do agendamento, página pública do painel e bundle consultados por HTTPS; datas e referência ao novo bundle confirmadas.
- API reiniciada sem erros nos logs consultados.
- `git diff --check` aprovado.

Últimos inícios regulares, antes de descontar ocupações:

| Profissional/período | 50 min | 90 min | 120 min |
|---|---|---|---|
| Júlio, segunda a sexta | 19:30 | 19:00 | 18:30 |
| Júlio, sábado | 16:00 | 15:30 | 15:00 |
| Ellaine, terça a quinta | 18:00 | 17:30 | 17:00 |

O site mantém os filtros existentes para datas/horários passados e antecedência mínima; cadastrar a escala de 07/09 não reabre reservas no passado.

Validação de site e painel realizada pelas respostas das rotas e pelos arquivos servidos; não houve inspeção visual em navegador autenticado. Nenhuma reserva fictícia foi gravada. A prevenção de sobreposição foi testada com reserva existente e funções locais; não foi realizado teste de requisições concorrentes de criação.

## Cópia de segurança

`/root/backups/massoterapiarj/agenda-20260907/` contém os arquivos anteriores, `database-before.json` com as regras anteriores e a consulta do atendimento, e `verification.json` com o resultado das 18 combinações. Os scripts de validação e remoção utilizados também foram arquivados nessa pasta.
