# Relatório técnico — Atualização da escala semanal

**Projeto:** Massoterapia RJ  
**Período:** 10/08/2026 a 16/08/2026  
**Publicação:** 10/08/2026

## Escala anterior encontrada

A configuração em produção já continha parte da nova programação como escala semanal recorrente. Isso fazia a sexta-feira ainda incluir Ellaine e também alterava indevidamente as semanas futuras.

| Data | Escala anterior em produção |
|---|---|
| 10/08 | Sem profissionais |
| 11/08 | Ellaine e Selma — 11:00 às 20:00 |
| 12/08 | Ellaine e Selma — 11:00 às 20:00 |
| 13/08 | Ellaine e Selma — 11:00 às 20:00 |
| 14/08 | Ellaine — 11:00 às 20:00; Selma — 14:00 às 20:00 |
| 15/08 | Sem profissionais |
| 16/08 | Sem atendimento |

O problema de recorrência foi confirmado porque 17/08 aparecia sem atendimento, embora devesse voltar à escala-base semanal.

## Escala efetivamente cadastrada

A programação foi cadastrada como exceção explícita por data, restrita a 10/08/2026–16/08/2026:

| Data | Profissionais e blocos |
|---|---|
| 10/08 | Sem profissionais e sem horários |
| 11/08 | Ellaine e Selma — 11:00 às 20:00 |
| 12/08 | Ellaine e Selma — 11:00 às 20:00 |
| 13/08 | Ellaine e Selma — 11:00 às 20:00 |
| 14/08 | Somente Selma — 14:00 às 20:00 |
| 15/08 | Sem profissionais e sem horários |
| 16/08 | Sem atendimento e sem horários |

Amanda, Fabíola e Diana não aparecem na escala desta semana. Seus cadastros, históricos e participação na escala-base de outras datas foram preservados.

## Horários gerados

O sistema manteve as regras existentes: sessões de 50 minutos, início a cada 30 minutos, antecedência mínima de 70 minutos e fuso `America/Sao_Paulo`.

- 11, 12 e 13/08: 11:00, 11:30, 12:00, 12:30, 13:00, 13:30, 14:00, 14:30, 15:00, 15:30, 16:00, 16:30, 17:00, 17:30, 18:00, 18:30 e 19:00.
- 14/08: 14:00, 14:30, 15:00, 15:30, 16:00, 16:30, 17:00, 17:30, 18:00, 18:30 e 19:00.
- 10, 15 e 16/08: nenhum horário.

Há duas regras pontuais já existentes no banco:

- 11/08, Ellaine indisponível das 12:30 às 13:30; Selma continua disponível nos horários afetados.
- 12/08, Ellaine indisponível das 16:00 às 17:00; Selma continua disponível nos horários afetados.

## Agendamentos e conflitos

A consulta ao banco encontrou zero agendamentos entre 10/08/2026 e 16/08/2026. Nenhum agendamento, cliente, histórico ou atendimento foi excluído ou alterado. Não há conflitos.

## Arquivos alterados para a agenda

- `/root/core-ps/backend/src/routes/agendamentos.js`
- `/root/massoterapiarj/agendamento.html`
- `/root/massoterapiarj-painel/src/pages/Agenda.jsx`
- `/root/massoterapiarj/painel/index.html`
- `/root/massoterapiarj/painel/assets/index-DB9rtQiV.js`

O banco foi apenas consultado; nenhuma tabela ou registro foi alterado.

## Testes

- Backend: validação sintática concluída com `node --check`.
- Painel: compilação de produção concluída com Vite; 76 módulos transformados.
- Painel publicado: `index.html` aponta para `index-DB9rtQiV.js`.
- Site público: JavaScript validado e as sete datas confirmadas no HTML servido.
- API pública: todas as datas de 10 a 16/08 retornaram a escala e os slots esperados.
- Ausência de resíduos: 14/08 retorna somente Selma; dias fechados retornam listas vazias.
- Limite temporal: 17/08 voltou à escala-base semanal, confirmando que a exceção termina em 16/08.

Foram reiniciados somente os containers `coreps_api` e `massoterapiarj_painel`. O site público usa montagem direta dos arquivos e não exigiu reinício.

## Isolamento

Nenhum arquivo, banco, container ou configuração do Diário de Bordo, Imobiliária ou de outros projetos da VPS foi alterado por esta atualização.
