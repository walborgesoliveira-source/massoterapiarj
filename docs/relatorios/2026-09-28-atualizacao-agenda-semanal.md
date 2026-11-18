# Atualização da agenda semanal — 28/09/2026

Aplicada a nova escala recorrente solicitada, na API oficial, no site e no painel publicado. Fuso America/Sao_Paulo e antecedência de 70 minutos preservados. Segunda e domingo sem novas disponibilidades. Exceções históricas por data preservadas.

## Escala efetivamente configurada

| Profissional | Dias | Janela contínua |
|---|---|---|
| Ellaine | Terça, quarta e quinta | 11:00–20:30 |
| Selma | Terça, quarta e quinta | 11:00–20:30 |
| Selma | Sexta | 10:00–20:30 |
| Júlio César | Sexta | 09:00–20:30 |
| Júlio César | Sábado | 09:00–17:00 |

Fora desses períodos, os três profissionais permanecem indisponíveis. A grade existente de 30 minutos foi preservada, inclusive encaixes após o término de reservas; não representa sessões de duração fixa. Cada sessão precisa caber integralmente na janela. Últimos inícios regulares para 50/90/120 minutos: 19:30/19:00/18:30 nos dias com encerramento às 20:30; 16:00/15:30/15:00 no sábado.

## Situação anterior e correções

A escala recorrente anterior da API e do painel oferecia Júlio na segunda 09:00–20:00, terça a quinta 09:00–11:00, sexta 09:00–20:00 e sábado 09:00–18:00; Ellaine terça a sexta 11:00–20:00; Selma terça a quinta 11:00–20:00 e sexta 14:00–20:00. O fallback do site divergia dessa configuração, com outros horários para Júlio e Selma. Os três locais foram alinhados à escala solicitada. Turnos padrão e indicação de vigência do painel foram atualizados para remover resíduos da escala antiga. Exceções recentes terminavam em 27/09 e foram mantidas como histórico.

Cadastros de Ellaine encontrados ativos (IDs 3 e 45), sem alteração. Ellaine permanece na lista de profissionais ativas da API. Não foi encontrado bloqueio futuro de afastamento; nenhum bloqueio foi removido.

## Bloqueios e conflitos

Preservados os bloqueios específicos de Ellaine em 29/09: ID 407, 09:00–12:00; ID 406, 12:00–13:00. Portanto, nesse dia, Ellaine só aparece livre a partir de 13:00. Sessões que se sobrepõem a esses intervalos não são oferecidas para ela.

Conflito com a nova escala: reserva aprovada 205, Júlio César, segunda 28/09 às 16:30, duração 50 minutos. Está fora dos novos dias de trabalho e foi integralmente preservada. Nenhum cancelamento ou reagendamento automático.

Reserva aprovada 204, Selma, 29/09 às 18:00, duração 50 minutos, dentro da escala. Sobreposições são bloqueadas e o término às 18:50 é considerado. Reserva 203, já cancelada, também preservada. Não foram encontradas outras reservas futuras nem duplicações de horários nas respostas validadas.

## Preservação dos dados

Comparação integral antes/depois, com igualdade de todos os campos: 187 agendamentos, 298 regras de disponibilidade, 60 entidades, 1 serviço e 0 vínculos em entidade_servicos. Nenhuma escrita de dados de negócio no banco; nenhuma tabela ou estrutura alterada. Serviços, preços, habilitações existentes, profissionais não mencionados, integrações e regras gerais preservados.

## Arquivos e publicação

- `/root/core-ps/backend/src/routes/agendamentos.js`: escala recorrente.
- `/root/massoterapiarj/agendamento.html`: escala de apoio.
- `/root/massoterapiarj-painel/src/pages/Agenda.jsx`: escala de apoio, turnos padrão e vigência.
- Build do painel em `dist`, publicado em `/root/massoterapiarj/painel/` e no container `massoterapiarj_painel`; novo bundle `index-C-uZnmeH.js`.
- API publicada em imagem derivada da versão em execução, alterando somente o arquivo de agenda, evitando alterações preexistentes do CORE PS. Imagem: `sha256:3f2e0ba01730fae0251583f0eaf996e61fe7f0e00d49f216af7be474be9eb4ea`.
- Nenhuma alteração nos workflows n8n. Novo Agendamento e Confirmação Agendamento permanecem ativos; healthz retornou ok.

## Testes e resultado

- 60.480 verificações locais minuto a minuto, duas semanas, durações 50/90/120; limites de início/fim e indisponibilidade fora da escala aprovados.
- Sintaxe da API, build Vite de produção e git diff --check aprovados.
- Chromium no domínio público real: 42 combinações de data/duração de 29/09 a 12/10, 518 horários. Rotas `/coreps-api/agendamentos/horarios-disponiveis` e `/painel/api/agendamentos/horarios-disponiveis` retornaram respostas idênticas e compatíveis com a escala, os bloqueios e a reserva existente.
- Todos os horários selecionáveis e profissionais livres da interface pública foram comparados com o resultado esperado; sem erros de JavaScript. Segunda e domingo indisponíveis; Ellaine somente terça a quinta; Selma somente terça a sexta; Júlio somente sexta e sábado.
- Painel real autenticado: sete dias de 29/09 a 05/10, células da agenda comparadas com disponibilidades esperadas; bloqueios, ocupação e períodos fora da escala respeitados. Nenhuma reserva fictícia criada.
- Validação final independente: HTML público idêntico ao arquivo publicado; relógio controlado somente no navegador para 30/09 às 10:00 de Brasília. 11:09 recusado pelo limite de antecedência e 11:10 aceito pela regra; primeiro horário da grade às 11:30. Último horário de 50 minutos às 19:30, com Ellaine e Selma disponíveis.
- API sem erros nos logs consultados; containers de site, painel, API e n8n em execução.

Resultado: a disponibilidade real apresentada ao cliente corresponde à nova escala, descontados os dois bloqueios específicos de Ellaine e a reserva existente de Selma. O conflito da reserva de segunda-feira foi preservado e informado.

Backups, scripts e evidências: `/root/backups/massoterapiarj/agenda-20260928/`. Nenhum commit foi criado; alterações preexistentes dos repositórios foram preservadas.
