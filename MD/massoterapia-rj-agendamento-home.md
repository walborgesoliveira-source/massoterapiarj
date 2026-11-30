# OS — Massoterapia RJ: agendamento como página inicial

## 1. Objetivo

Reorganizar o site https://www.massoterapiarj.com.br/ para priorizar a conversão em agendamentos, tanto no desktop quanto nos navegadores de celulares e tablets. O visitante deve encontrar o agendamento imediatamente ao acessar o domínio, sem precisar clicar em outro botão.

## 2. Nova página inicial

- Fazer com que a URL raiz `/` apresente a página existente `/agendamento.html`.
- Preferir redirecionamento temporário HTTP 302 da raiz durante a validação; avaliar a adoção definitiva de 301 após aprovação.
- Manter a URL https://www.massoterapiarj.com.br/agendamento.html disponível diretamente e preservar parâmetros de URL utilizados pelo sistema.
- Não criar uma segunda implementação do formulário de agendamento, iframe ou fluxo paralelo.
- Incluir na página de agendamento o cabeçalho e o menu de navegação existentes no site, adaptando apenas o necessário para integração e responsividade.
- Não inserir banners, textos institucionais extensos ou outros elementos que empurrem o agendamento para baixo desnecessariamente.

## 3. Migração do conteúdo institucional

Unificar o conteúdo da atual página inicial com o conteúdo existente em https://www.massoterapiarj.com.br/sobre/.

- Inventariar os conteúdos da Home antes de qualquer alteração.
- Preservar textos, imagens, informações institucionais e chamadas relevantes.
- Eliminar somente duplicações, sem perda de informações.
- Reaproveitar os componentes e a organização visual existentes.
- Manter links para serviços, equipe, espaço, depoimentos, FAQ, contato e agendamento.
- Não alterar preços, profissionais, horários ou informações comerciais nesta tarefa.

## 4. Menu de navegação

| Item | Destino previsto |
|---|---|
| Início | `/` (agendamento) |
| Sobre | `/sobre/` |
| Serviços | `/servicos/` |
| Equipe | `/equipe/` |
| Espaço | `/espaco/` |
| Depoimentos | `/depoimentos/` |
| FAQ | `/faq/` |
| Contato | `/contato/` |
| Agendar (botão destacado, se já existente) | `/agendamento.html` |

Confirmar as rotas reais no projeto antes de implementar. Preservar URLs existentes e evitar mudanças desnecessárias de caminhos. Atualizar os menus de todas as páginas para que Início e o logotipo conduzam ao agendamento. Garantir retorno fácil ao agendamento a partir de qualquer página.

## 5. Desktop e navegador de celular

### Desktop

- Reutilizar o cabeçalho e menu atuais.
- Exibir o início do fluxo de agendamento logo abaixo do cabeçalho.
- Preservar o layout interno do formulário e sua largura adequada.

### Celular e tablet

- Reutilizar o menu responsivo existente (hambúrguer, se for o padrão atual).
- Manter cabeçalho compacto e o agendamento acessível imediatamente, sem telas intermediárias.
- Garantir abertura e fechamento do menu, navegação por toque e retorno ao agendamento.
- Evitar sobreposição do menu com campos, calendário, horários, botões e mensagens.
- Evitar rolagem horizontal, cortes, zoom involuntário e elementos fora da tela.
- Verificar teclado virtual, seleção de datas, horários, preenchimento e rolagem do formulário.
- Testar larguras de 320, 360, 390, 430, 768 e 1280 pixels, além de aparelhos reais quando disponíveis.
- Validar Chrome Android, Safari iOS e navegadores desktop disponíveis.

## 6. Identidade visual — restrição obrigatória

Esta tarefa não autoriza redesign. Preservar integralmente os padrões atuais de cores, fontes, tipografia, tamanhos e estilos de letras, botões, cards, imagens, espaçamentos e identidade visual. Alterações de posicionamento são permitidas apenas para a nova arquitetura, inclusão do menu e adequação responsiva indispensável. Não substituir bibliotecas, temas ou componentes sem necessidade.

## 7. Proteção do agendamento — escopo excepcional

A restrição anterior de não modificar `agendamento.html` continua válida para toda a lógica operacional. A autorização desta OS limita-se à integração visual do menu/cabeçalho e à apresentação da página como entrada do site.

Não modificar:

- lógica de disponibilidade, calendário, horários, duração das sessões e conflitos;
- cadastro de clientes, profissionais, serviços, preços e escalas;
- validações, envio de formulários, APIs, webhooks e integrações;
- banco de dados, registros existentes, notificações e painel administrativo;
- comportamento funcional ou identidade visual interna do agendamento.

Isolar CSS e JavaScript do menu para evitar interferência no formulário. Não renomear IDs, classes ou campos utilizados pela lógica existente. Caso seja necessária qualquer alteração funcional, interromper essa parte e solicitar autorização expressa.

## 8. Compatibilidade, SEO e compartilhamento

- Preservar links diretos das páginas internas e do agendamento.
- Inventariar âncoras antigas, como `/#tecnicas`, `/#equipe` e `/#espaco`.
- Tratar links antigos com fragmentos no navegador, pois fragmentos não são enviados ao servidor. Verificar se o redirecionamento da raiz preserva os fragmentos e encaminhá-los às páginas correspondentes sem afetar o fluxo de agendamento.
- Revisar títulos, descrições, canonical, Open Graph e sitemap para refletir a nova arquitetura, sem criar duplicação indexável entre a raiz e o agendamento.
- Preservar o conteúdo institucional indexável em `/sobre/` e os metadados relevantes.
- Não alterar configurações de serviços externos, Google Business Profile ou campanhas nesta OS.

## 9. Segurança e implantação

1. Inspecionar o código, a configuração de hospedagem, as rotas e dependências atuais.
2. Registrar o estado anterior com screenshots desktop/mobile e testes funcionais de referência.
3. Criar backup dos arquivos e configurações afetados e preparar rollback.
4. Implementar primeiro em ambiente de testes, se disponível.
5. Comparar alterações no código e comprovar que a lógica de agendamento não foi modificada.
6. Validar navegação, responsividade, SEO e funcionamento antes de publicar.
7. Não criar reservas reais durante testes; utilizar ambiente ou dados de teste autorizados.
8. Publicar somente após validação e reverter em caso de regressão crítica.

## 10. Critérios de aceite

- [ ] Acessar o domínio raiz abre diretamente o agendamento.
- [ ] A URL original `/agendamento.html` continua funcionando.
- [ ] O menu funciona em desktop, tablet e celular.
- [ ] Todas as páginas internas continuam acessíveis e compartilháveis.
- [ ] O conteúdo da antiga Home está preservado em Sobre.
- [ ] Cores, fontes, letras e padrão visual permanecem inalterados.
- [ ] O formulário não apresenta sobreposições nem rolagem horizontal.
- [ ] Disponibilidade, seleção de serviço, profissional, data, horário e confirmação funcionam como antes, conforme recursos existentes.
- [ ] Links antigos e parâmetros relevantes foram testados.
- [ ] Não há novos erros de console ou HTTP nas rotas afetadas.
- [ ] Nenhuma alteração no banco, painel administrativo ou lógica operacional.

## 11. Relatório final para o responsável

Informar arquivos alterados, estratégia de roteamento adotada, backup e rollback, resultados dos testes desktop/mobile, comparação visual antes/depois, evidências de preservação do agendamento e eventuais pendências. Não declarar testes executados quando não tiverem sido realizados.

## Resultado esperado

O agendamento torna-se a primeira experiência do cliente, com acesso imediato ao formulário e menu para todos os conteúdos institucionais. A Massoterapia RJ mantém sua identidade visual e seu sistema operacional de agendamento.
