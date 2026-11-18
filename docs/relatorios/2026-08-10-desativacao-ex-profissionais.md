# Relatório técnico — Desativação de ex-profissionais

**Projeto:** Massoterapia RJ  
**Data:** 10/08/2026

## Objetivo

Remover Amanda, Fabíola e Diana das áreas ativas e de toda disponibilidade futura, preservando cadastros e registros históricos.

## Alterações realizadas

- Escala semanal recorrente limitada a Ellaine e Selma.
- Amanda, Fabíola e Diana removidas das opções ativas de profissional no painel e no agendamento público.
- As três ex-profissionais removidas da equipe exibida no site.
- A API passou a aceitar novas regras de disponibilidade somente para Ellaine e Selma.
- Regras antigas das ex-profissionais deixam de interferir na disponibilidade atual.
- Escalas passadas específicas por data foram mantidas como histórico.

## Escala recorrente ativa

| Dia | Escala |
|---|---|
| Segunda | Sem atendimento |
| Terça | Ellaine e Selma — 11:00 às 20:00 |
| Quarta | Ellaine e Selma — 11:00 às 20:00 |
| Quinta | Ellaine e Selma — 11:00 às 20:00 |
| Sexta | Ellaine — 11:00 às 20:00; Selma — 14:00 às 20:00 |
| Sábado | Sem atendimento |
| Domingo | Sem atendimento |

A exceção já publicada para 10/08/2026–16/08/2026 continua prevalecendo sobre essa escala-base. Em particular, 14/08 permanece com somente Selma das 14:00 às 20:00.

## Preservação histórica

Nenhum registro do banco foi excluído ou alterado. A auditoria confirmou a preservação de:

| Profissional | Agendamentos históricos | Regras históricas de disponibilidade |
|---|---:|---:|
| Amanda | 27 | 34 |
| Diana | 16 | 27 |
| Fabíola | 39 | 18 |

## Arquivos da agenda alterados

- `/root/core-ps/backend/src/routes/agendamentos.js`
- `/root/massoterapiarj/agendamento.html`
- `/root/massoterapiarj/theme.js`
- `/root/massoterapiarj-painel/src/pages/Agenda.jsx`
- `/root/massoterapiarj/painel/index.html`
- `/root/massoterapiarj/painel/assets/index-DY3h3Eqg.js`

## Testes e publicação

- Backend validado com `node --check`.
- JavaScript do site público validado sintaticamente.
- Painel compilado com sucesso: 76 módulos processados.
- API e painel reiniciados sem erros.
- Produção validada de 14/08 a 23/08: nenhuma escala efetiva contém Amanda, Fabíola ou Diana.
- `theme.js` público lista somente Ellaine e Selma na equipe e nos turnos.
- Painel público carrega o bundle `index-DY3h3Eqg.js`.
- Nenhum banco, container ou arquivo de outros projetos foi alterado.
