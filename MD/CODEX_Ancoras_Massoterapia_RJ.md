# Solicitação para o Codex --- Âncoras no site Massoterapia RJ

## Objetivo

Implementar URLs com **âncoras internas** no site **Massoterapia RJ**,
mantendo a arquitetura atual de página única (One Page), sem criar novas
páginas.

Criar acesso direto às seções: 1. **Massagens / Técnicas** 2. **Equipe**
3. **Espaço**

## URLs desejadas

-   `https://massoterapiarj.com.br/#tecnicas`
-   `https://massoterapiarj.com.br/#equipe`
-   `https://massoterapiarj.com.br/#espaco`

Essas URLs devem funcionar quando abertas diretamente pelo navegador ou
a partir de WhatsApp, Instagram, Google e outros sites.

## Antes de alterar

1.  Localize o projeto do site Massoterapia RJ na VPS.
2.  Identifique a tecnologia/framework utilizado.
3.  Identifique os arquivos/componentes da página principal e do menu.
4.  Localize as seções de Técnicas, Equipe e Espaço.
5.  Verifique como a navegação atual funciona.
6.  Verifique se já existem IDs/âncoras.
7.  Antes de editar, informe quais arquivos serão modificados.
8.  Preserve layout, conteúdo e funcionalidades existentes.

## Implementação

Adicionar ou ajustar IDs estáveis e sem acentos:

``` html
id="tecnicas"
id="equipe"
id="espaco"
```

Exemplo conceitual:

``` html
<section id="tecnicas">...</section>
<section id="equipe">...</section>
<section id="espaco">...</section>
```

Adapte à tecnologia real do projeto. Não force HTML puro se o site
utilizar React, Next.js, componentes ou outra estrutura.

## Menu

Preserve o funcionamento atual. Quando adequado, padronize os destinos
para:

``` text
#tecnicas
#equipe
#espaco
```

O menu interno e o acesso direto pelas URLs devem funcionar.

## Cabeçalho fixo

Se o cabeçalho esconder o título da seção após a navegação, utilize
`scroll-margin-top` com valor compatível com a altura real do cabeçalho.

Exemplo:

``` css
section {
    scroll-margin-top: 90px;
}
```

## Rolagem suave

Se for compatível com a implementação existente:

``` css
html {
    scroll-behavior: smooth;
}
```

Respeite preferências de acessibilidade para movimento reduzido quando
aplicável.

## Teste de carregamento direto

Não testar somente clicando no menu.

Exemplo obrigatório:

``` text
https://massoterapiarj.com.br/#equipe
→ site carrega
→ página é posicionada na seção Equipe
```

Se renderização dinâmica impedir o posicionamento inicial, faça a
correção mais simples e segura, sem dependências desnecessárias.

## Não alterar sem necessidade

-   identidade visual;
-   textos e imagens;
-   responsividade;
-   SEO existente;
-   sistema de agendamento;
-   integrações e formulários;
-   domínio;
-   Nginx Proxy Manager;
-   Docker/containers;
-   banco de dados;
-   outros serviços da VPS.

## Testes obrigatórios

1.  `https://massoterapiarj.com.br/#tecnicas` → seção Técnicas.
2.  `https://massoterapiarj.com.br/#equipe` → seção Equipe.
3.  `https://massoterapiarj.com.br/#espaco` → seção Espaço.
4.  `https://massoterapiarj.com.br/` → continua abrindo normalmente no
    topo.
5.  Menu interno → continua funcionando.
6.  Desktop e mobile → comportamento correto.
7.  Sistema/botão de agendamento → continua funcionando.

## Deploy

Caso exista build, Docker ou outro processo: 1. Identifique o
procedimento atual antes de executar comandos. 2. Não recrie
infraestrutura. 3. Garanta possibilidade de rollback/backup. 4. Execute
somente o necessário. 5. Confirme o funcionamento do site após o deploy.

## Resultado esperado

Um único site One Page, com três URLs externas específicas:

``` text
Massagens/Técnicas
https://massoterapiarj.com.br/#tecnicas

Equipe
https://massoterapiarj.com.br/#equipe

Espaço
https://massoterapiarj.com.br/#espaco
```

Os links serão utilizados posteriormente em divulgação, Instagram e
Perfil da Empresa no Google.

## Relatório final do Codex

Ao concluir, informe: - tecnologia/framework identificado; - caminho do
projeto na VPS; - arquivos alterados; - IDs/âncoras implementados; -
ajustes realizados no menu; - ajustes de CSS/JavaScript, se houver; -
procedimento de build/deploy; - resultado dos testes das três URLs; -
confirmação de que a home e o agendamento continuam funcionando; -
procedimento de rollback, se necessário.
