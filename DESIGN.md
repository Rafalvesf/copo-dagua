# À Nossa! — Base de design

**Regra:** isto é a fonte de verdade do aspeto da app (organizador, parceiro e
convidado). Nada daqui muda sem o Rafael pedir explicitamente. Ecrãs novos
seguem isto tal e qual; o mesmo elemento tem sempre o mesmo tamanho em todo o
lado. Se um pedido parecer contrariar esta base, perguntar antes.

Referência visual: mockups "Perfil" e "Mensagens" (canvas de design,
2026-11-12). Em caso de dúvida, o mockup manda.

Código: `mobile-app/app/lib/core/theme/app_theme.dart` (tokens),
`shared/widgets/` (componentes). Usar os tokens/componentes — não escrever
cores, sombras ou tamanhos à mão quando já existe um.

---

## 0. Estilo novo (pedido do Rafael, 2026-11-30 — mockups à maneira do Shotgun)

**Manda sobre o resto deste documento** onde houver conflito (os parágrafos
antigos ainda falam de pílulas e círculos pretos).

- **Uma só linha de design — app, web e mockups** (regra do Rafael, 2026-12-26: «manter sempre as linhas do design da app e não ficar diferente nas outras»): a app (organizador, parceiro e convidado), a webapp (o QR da mesa, as reservas sem conta), o site, o admin e **os mockups do canvas** usam **as mesmas cores, letra, tamanhos, cantos, margens, espaços, ícones, botões, popups e mascote** deste documento. Nada se desenha «à parte» num sítio só: o mesmo elemento tem o mesmo aspeto em todo o lado. **Os mockups puxam as peças reais** (`design/mockups/`): a mascote verdadeira (`mascote-<reação>.svg`, gerada de `estrela_svgs.dart`; nunca um bloco verde ou uma caixa «Mascote»), os ícones Heroicons e os logótipos oficiais. Uma mudança pedida num mockup passa a regra aqui e vale para todas as páginas iguais ou parecidas, na app, na web e nos outros mockups. **Mascote onde faz sentido** (pedido 2026-12-26): nas páginas de uma só mensagem e nos fins de fluxo (boas-vindas à mesa, «Olá outra vez», «Pedido feito», «Reserva feita», avisos em caixa verde) e nas caixas de destaque — com a reação do §6 (feliz a dar as boas-vindas, contente ao juntar-se, piscar o olho em pedidos e pagamentos, triste ao cancelar, ideia em dicas); **nunca** em formulários, listas ou contas. **Logótipos oficiais** (pedido 2026-12-26): onde aparece uma marca de fora (WhatsApp, Apple, Google, Instagram), usa-se o logótipo oficial dela, nunca um ícone genérico — o WhatsApp a verde `#25D366` (`design/mockups/whatsapp.svg`).
- **Nunca margem 0 nos textos** (regra do Rafael, 2026-12-26: «tem sempre atenção às margens dos textos e alinhamentos, mesmo nos mockups! nunca deixes 0 de margem»): nenhum texto fica colado a uma linha, a uma caixa ou à borda do ecrã — na app, na web e nos mockups. Os textos alinham com a margem 20 dos lados; dentro das caixas ficam com o interior da caixa (12 a 18); um título de secção fica 24 abaixo do que vem antes (das abas, de uma linha, de uma caixa) e 12 acima do conteúdo; um nome por baixo de uma foto fica a 6 dela (e de qualquer visto por cima). Antes de entregar mockups, correr `python3 design/mockups/verificar_margens.py` na pasta dos mockups: aponta os textos colados.
- **Descer e barra presa no topo — regra** (pedidos do Rafael, 2026-12-26: «faz lock no topo das abas como no 17b; se fizeres scroll só desce a lista»; «aplica a regra da descida e da barra bloqueada ao topo»; mockups 16d e 17; **manda sobre a «Barra do topo bloqueada» do §6 e o topo reduzido com a foto escurecida do §6.2 e §6.5**): em **todas** as páginas que fazem scroll (app e web), ao descer passa-se o título ou a capa e o topo fica **preso e branco**, reto, sem foto por trás nem véu — a seta preta 24 à esquerda e, **na mesma linha, à direita da seta, o resumo da página**: a foto ou o logótipo quadrado reto 52 (pessoas redondas) com o nome 16 negrito e a meta 13 ao lado. **Animação suave** (skill `animacoes`): ao descer, a foto e o nome da cabeça **sobem e encolhem** até ao lado da seta (logótipo 76 → 52, nome 20 → 16), a acompanhar o dedo, sem saltos; ao subir, voltam ao sítio; com «reduzir movimento» trocam sem animação (restaurante «Tasca do Bairro / Restaurante, Lisboa»; menu «Menu Tasca / o que inclui» e o preço à direita; evento «Jantar na Tasca / Sex 9 jan 20:30»), sem foto quando a página não a tem (só o título 16); à direita os mesmos ícones do topo aberto (partilhar, coração, ⋯), pretos 24 sem círculo; e, **se a página tiver abas, as abas presas logo por baixo** (`LineTabs`) — só a lista de baixo corre. A linha fina `#E3E3E3` por baixo do que fica preso. Nas páginas que já abrem com este topo (o menu aberto, 17), fica sempre parado. Ao subir até ao topo, volta a capa e o título grande.
- **Barras do topo retas e com esbatido — regra** (pedidos do Rafael, 2026-12-27: «muda a top navbar de cantos redondos para retos» e «aplica o gradient depois de todas as top navbars, para não ficar com um hardcut»): **todas** as barras do topo (a barra presa das páginas `LockedTopBar`, o topo reduzido `ReducedTopBar`, o topo preso dos painéis `DashLockedTop`, o perfil do parceiro preso e o cabeçalho das conversas `ChatHeader`) são **retas**, sem cantos nem sombra, com a linha fina `#E3E3E3` por baixo; e por baixo de todas, **menos nas conversas** (pedido 2026-12-27: «nas mensagens não coloques o gradient»), **o esbatido branco 40** (`TopFade`, `shared/widgets/top_fade.dart`: 8 brancos e depois a desvanecer) por cima das listas e do conteúdo que passa por baixo. Manda sobre os «cantos 35 em baixo» do §6 e da conversa.
- **Pedir os avisos no momento certo** (pedido do Rafael, 2026-12-26; mockup 48b; `askPushIfNeeded`, `shared/widgets/push_ask_sheet.dart`): pede-se a autorização das notificações **só quando faz falta e a dizer porquê** — na web ao «Pedir para a mesa» («Avisamos quando puderes pagar»), na app e na web ao reservar («Avisamos-te da reserva», «Lembramos os pagamentos e avisamos no dia»). O popup de sempre: a mascote ideia 120, o título 22, a frase 14, «Desligas quando quiseres.» 13 e «Agora não» (contorno) + «Ativar avisos» (verde). **Se já estão ligados, nunca aparece** (lê-se a autorização do navegador ou do telemóvel cada vez, e guarda-se a subscrição outra vez); **se os desligaram** (na app ou no navegador), volta a perguntar na próxima vez; bloqueados no navegador, diz onde se ligam. Sem suporte (iPhone sem a app no ecrã principal), não aparece e avisa-se por email.
- **Regras de espaçamento** (pedido do Rafael, 2026-12-26: «aplica como regra leis de espaçamento, abas iguais ou parecidas regem-se por elas»): **as mesmas margens e espaços na app e na web** — 20 dos lados, a seta de voltar no canto de cima, o título 28 a 8 da seta e o subtítulo 13 por baixo, títulos de secção com 24 por cima e 12 por baixo, a barra fixa de baixo a 20 dos lados. **Onde fica o conteúdo:** as páginas com listas que crescem ou fazem scroll começam em cima (título à esquerda); as páginas de **uma só pergunta ou mensagem** (o código do email, «Olá outra vez», «Pedido feito», os dados) ficam **um pouco acima do meio** (cerca de um terço da altura), com a seta em cima e a barra fixa em baixo. Páginas e abas iguais ou parecidas seguem sempre estas regras. **Na web**, a barra fixa de baixo, a navbar, os popups e as pesquisas ficam **sempre por cima da barra do navegador** e do teclado — nada fica escondido atrás delas (`tchinSafeBottom` no `index.html`, aplicado pelo `SafeTop` ao `padding.bottom`).
- **A seta de voltar é sempre a mesma** (regra do Rafael, 2027-01-02, mockup 17h): em **todas** as páginas, popups e topos presos, a seta ‹ preta 24 sozinha (área de toque 44), no canto de cima à esquerda — **também sobre fotos** (nunca o quadrado verde, nunca um círculo, nunca a seta ←). Por cima do mapa, a mesma seta a apontar para baixo (⌄). Os fluxos com passos levam também o «×» preto 24 à direita, que sai do fluxo (17g, 17h, 17i).
- **Partilhar e perfil do parceiro** (pedido do Rafael, 2027-01-02: «os icons, o fundo branco no perfil dos parceiros, a animação»): o ícone de partilhar é o **«share» da Heroicons** (os três nós), como nos mockups, em toda a app e na web; a página do parceiro tem o **fundo branco**; o logótipo da cabeça é o quadrado 76 com **cantos 6** e a sombra das fotos; ao descer, **o logótipo e o nome sobem e encolhem** (76 → 52, 20 → 16) até ao lado da seta, a acompanhar o dedo nos últimos 60 px antes de o topo prender, e voltam ao subir. **Nos restaurantes, tal e qual o mockup «Animação a descer e a subir»** (pedido 2027-01-02): a subida vai do topo da página até as abas prenderem — a capa e as conquistas (na capa, em baixo à esquerda) somem, o branco entra aos poucos, a nota, o horário, as fotos e os botões desvanecem logo no início, a caixa entra a seguir, a meta do topo no fim, as abas prendem-se com o esbatido por baixo e a lista desce 28; o coração vai na barra de baixo.
- **Topo preso em «lock-in» — regra** (pedido do Rafael, 2027-01-02: «não achas melhor fazer a animação lock in? sem tantos frames, ela apenas mexe sozinha de um ponto para o outro»; manda sobre o «acompanha o dedo» das regras acima): nos perfis de parceiro e nos painéis, a animação do topo **já não segue o dedo**: **desce-se à vontade até meio do caminho** até às abas (nos outros parceiros, até ao fim da capa); aí a capa, o logótipo, o nome, a caixa e o resto **vão sozinhos** para o topo preso em **320 ms** (ease-in-out) e **a página desliza ao mesmo tempo até as abas ficarem presas** — puxa as abas com ela, sem espaço em branco (pedido 2027-01-02). **Preso, ao puxar para cima no topo da lista**, volta logo à versão detalhada e a página sobe sozinha até ao topo. Nunca fica a meio. Com «reduzir movimento», troca logo.
- **Reservar mesa: Entradas no «Dividir», o «×» e o ⓘ** (pedido do Rafael, 2027-01-02, mockups 17g, 17h, 17i e 17j): com vários menus, no passo «Menus» cada menu só tem **Bebidas e Sobremesas** (as Entradas vêm para a mesa e escolhem-se no passo «Dividir»); com um só menu ficam as três com «Para ti» / «Para dividir». Na linha do restaurante em cima, o **«×» preto 24** à direita sai do fluxo e abre **«Não queres continuar?»** (17i: a mascote triste, «A mesa ainda não está reservada. Se saíres, o que escolheste não fica guardado.», o resumo numa caixa `#F2F2F2` com o restaurante e o dia, pessoas, menus escolhidos e extras, «Sair» com contorno vermelho escuro + «Continuar» verde e «Puxar para baixo ou tocar fora também continua.»); «Sair» volta à página do restaurante sem a reserva. As explicações saíram da página para o **ⓘ** ao lado de «Menu 2 de 7» («Os extras de cada menu», 17j), de «Para dividir» e de «ALERGIAS OU INTOLERÂNCIAS».
- **Escolher os menus: o topo preso** (pedido do Rafael, 2027-01-02, mockups 17k e 17l): na reserva de mesa, por baixo da linha do restaurante ficam **sempre presos** os 3 passos, «Menu 2 de 7» com o ⓘ e os pontinhos, o menu escolhido e as abas (Bebidas / Sobremesas; com um só menu também «Para ti» / «Para dividir»); só a lista dos extras e as alergias correm por baixo. Em **lock-in**: ao descer 40, o menu reduz-se sozinho (320 ms) à linha 56 com a foto 40, o nome 16 e «22 € por pessoa», e aparece o esbatido por baixo das abas; ao voltar para cima, volta ao normal. No «Dividir» ficam presos os passos, «Para dividir» com o ⓘ e as abas; a frase por baixo do título sai quando prende.
- **Abas dos painéis a preto** (pedido do Rafael, 2027-01-02: «coloca a aba com a cor preta em vez do verde na dashboard»): nos painéis do organizador e do convidado (abertas e presas), a aba escolhida fica **preta com o traço preto** (`LineTabs` sem `accent`); manda sobre as «`LineTabs(accent)` verdes» dos painéis.
- **«Está tudo?» com o ⓘ «Condições da reserva»** (pedido do Rafael, 2027-01-02): o texto das condições saiu da página; ao lado de «Está tudo?» vai o ⓘ, que abre «Condições da reserva» (até quando se mudam os menus, as 48 h para cancelar com tudo devolvido, os 20 % do restaurante, sem reembolso a menos de 24 h e o que acontece ao «Para dividir» por pagar).
- **ⓘ em vez de texto a mais** (regra do Rafael, 2027-01-02, mockups 17g, 17h e 17j): as explicações compridas não ficam na página; ao lado do título a que dizem respeito vai o **ⓘ** (Heroicons information-circle de traço, `#57534E` 20, área de toque 44) e tocar abre o popup de sempre com o título 22, a meta 13, **as frases 14 numa caixa cinzenta `#F2F2F2`** (cantos 6, interior 16, uma frase por linha com a linha fina entre elas; pedido 2027-01-02) e «OK» verde 52. Na página ficam só frases curtas (uma linha).
- **Ícones de navegação sem círculo:** voltar, sino, carrinho, QR, partilhar,
  coração, ⋯, ☰ e «+» são **o ícone preto 24 sozinho** (área de toque 44).
  **Sobre uma foto** (regra do Rafael, 2026-12-26; 2027-01-02: «o verde dos mockups»): o ícone
  branco 24 num **quadrado 36 verde `#4C7758` a 75 %**, cantos 6, sem sombra
  (`V2RoundButton(onPhoto: true)`, `PhotoIconBox`), em toda a app, na web e nos mockups —
  partilhar, coração, ⋯, grupo, como chegar (também no perfil do parceiro). A seta de voltar não leva o quadrado (fica a ‹ preta sozinha).
- **Cantos:** fotos com **cantos 6** e a sombra suave (regra do Rafael,
  2026-12-27: cartões, quadrados das listas, fila de fotos dos perfis, logótipos
  quadrados e capas pequenas; as capas a toda a largura e a grelha de fotos do
  perfil ficam retas); etiquetas **retas** (0); botões, pesquisa, filtros e
  pílulas com **cantos 6** (ligeira curva). Os cartões com foto já não têm
  moldura nem caixa: foto reta, o texto alinhado com ela por baixo.
- **Pesquisa:** cinzenta `#F2F2F2`, **sem linha**, cantos 6, altura 48.
- **Botões:** os mesmos de antes com **cantos contínuos 14** (pedido 2026-12-14: «os botões principais sempre radius contínuos»; `RoundedSuperellipseBorder`, `AppRadius.button` — principais, com contorno e os pequenos das linhas; pesquisa, filtros e pílulas ficam com cantos 6); no perfil, «Seguir» /
  «Mensagem» / «Editar perfil» / «Partilhar perfil» com altura **40**. **Dentro da barra fixa de baixo** (cantos 35, interior 12) o botão leva **cantos 23**, a mesma curva da barra (pedido 2026-12-26).
- **Títulos de secção grossos** (`BigTitle`, `line_tabs.dart`): em
  maiúsculas, Louis George Café negrito engrossado com o traço da mesma cor e
  as letras juntas — **22** em todo o lado, também no Explorar («PARA TI», «HOJE»; pedido 2026-12-27, antes 30) e nas outras
  abas («ORGANIZAS», «CONVIDADO», «POR LER», «ANTES»; notificações «HOJE»,
  «ESTA SEMANA»). **Sem número** nos títulos de secção («Vai a», «Galeria»).
- **Abas com traço** (`LineTabs`): escolher entre vistas de uma página
  (Reservas, Mensagens, Notificações) — nome 14 negrito, a escolhida preta
  com o traço 2,5 por baixo, as outras cinzentas, linha fina por baixo de
  todas. **Ao centro, no máximo 3 à vista** (pedido 2026-12-13): com mais de
  3, a fila desliza na horizontal e a escolhida entra sempre à vista. **O
  mesmo espaço entre cada nome** (pedido 2026-12-19): cada aba tem a largura
  do nome e o espaço que sobra das 3 primeiras reparte-se por igual (metade
  de cada lado), também na fila que desliza. O traço da aba que sai some
  logo (sem o traço cinzento a meio da animação). **Ponta da seguinte —
  regra** (pedido do Rafael, 2026-12-27): nas abas das categorias, em toda a
  app (Explorar, Parceiros, mapas e o resto), quando há mais de 3, **vê-se
  parte da 4.ª cortada no canto direito** (a fila vai até à borda do ecrã,
  sem a margem 20 da direita), para se saber que há mais opções; a 1.ª
  começa na margem 20 da esquerda e há **sempre o mesmo espaço, 32, entre
  cada nome** (manda sobre o «reparte-se por igual» acima). O
  mesmo nas **categorias dos Parceiros**: «Todos» fixo à esquerda e mais
  duas à vista, as três da mesma largura com o texto ao centro; as outras
  chegam-se a deslizar.
- **Contadores:** número num círculo 20 (12 negrito), **nunca entre
  parênteses**. Nas abas e filtros (`TabCount`): preto com o número branco
  na escolhida, cinzento `#DCDCDC` com o número preto nas outras. Por cima de
  ícones (`CountBadge`: sino, navbar, conversas por ler): preto com o número
  branco e aro branco 2.
- **Datas sem vírgula** entre o dia da semana e o dia: «Sex 24 nov», «Hoje
  21:00».
- **Botões principais verde-oliva** `#4F6B4A` (`AppTheme.action`, pedido
  2026-12-07: «muda os botões pretos para olive green») — substitui o preto
  de 2026-11-28. Ícones e etiquetas continuam pretos.
- **Etiquetas verde-oliva** (pedido 2026-12-07: «muda as barras pretas para o olive green»): o dia e o preço nas fotos, «Grátis», «Novo na À Nossa!», a nota e os estados — fundo `#4F6B4A` (`AppTheme.action`) com o texto branco, retas (`PhotoPill`, `KitTag`, `InfoTag`, `StatusPill`). Onde o resto do documento diz «etiquetas pretas», lê-se verde-oliva.
- **Paleta verde da mascote** (pedido 2026-12-13, mockup «Paleta»; manda
  sobre os `#4F6B4A` e `#A9C79A` do resto do documento): o verde da app é o
  **da mascote `#4C7758`** (`AppTheme.action`, verde 700) — botões
  principais, etiquetas sólidas, filtro escolhido, visto, pino do local no
  mapa. Escala: **900 `#263B2D`** (texto sobre verde claro), **800
  `#3A5E46`** (botão a carregar), **700 `#4C7758`**, **300 `#A7C6B0`**
  (barras de progresso), **100 `#E2EDE5`** (pílulas suaves, círculos,
  pílula do separador ativo), **50 `#F1F6F2`** (caixas de destaque, p.ex.
  «Está tudo tratado» com a mascote a piscar o olho). Estados com a versão
  suave (`SoftPill`): pendente `#F2A01B` / `#FDF1DC` / texto `#8A5A00`,
  urgente `#C8553D` / `#F8E4DF` / `#9A3B27`, informação `#3E5A7A` /
  `#E4EAF1` / `#2C4258`. **Contadores verdes** (proposta A): as bolas
  (`CountBadge`) verde 700 com o número branco e o aro branco; nas abas, a
  escolhida verde 700 e as outras verde 100 com o número verde 900.
  **Navbar:** o separador ativo verde 700 dentro de uma pílula verde 100
  (48×30, cantos 6); os outros cinzentos. Os ícones do topo continuam
  pretos. **O mesmo espaço entre cada palavra** (pedido 2026-12-19): cada
  separador fica com a sua largura e o espaço que sobra reparte-se por igual
  (organizador e parceiro).
- **Aviso de pagamento** (pedido 2026-12-13, proposta C «valor e seta»;
  `PayAlertCard`, `shared/widgets/pay_alert_card.dart`): cartão branco com
  a linha fina, cantos 6, a **faixa 4 da cor do prazo** à esquerda (amarela;
  vermelha a 3 dias ou menos), a foto 48 do parceiro, o nome 16, a meta 13 e
  o prazo numa pílula suave («Faltam 7 dias», «Acaba amanhã»); à direita
  **«PAGAR» 11 + o valor 20** e a **seta num quadrado verde 36** (cantos 6).
  Toca-se no cartão todo; 10 entre cartões. No «Para fazer» do organizador e
  do convidado, no Orçamento e na página da reserva.
- **Abertura e ícone à maneira da Apple** (pedido 2026-12-13): o ícone da app é o bilhete feliz verde em fundo branco; a abertura da webapp (`#tt-splash`, `web/index.html`) é **branca com o bilhete verde 168 ao centro**, que entra de 0,97 e pisca uma vez, e «A preparar o brinde…» 13 `#57534E` em baixo (sem o «À Nossa!» nem os brilhos no verde).
- **Painel do organizador com abas** (pedido 2026-12-13, proposta B; manda sobre o §6.5): a capa **reta** e o resumo com os convidados e «Lembrar» — **topo, proposta A** (pedido 2026-12-14, `DashTopCard`): capa **200** (pedido 2026-12-27; antes 280) com o tipo e o nome 28 a branco 64 acima do fundo; o **cartão branco** (cantos 6, sombra da navbar, interior 16) **entra 48 na capa**, com o dia num **quadrado verde 56** (mês 11 + dia 22), «Sábado, 16:00» 16 e o local 13, à direita «FALTAM» 11 + «180 dias» 24, a linha fina e os convidados (fotos 32, «48 vão» 16, «60 por responder» 13, «Lembrar»); no «Agora» do dia, o destaque fica por baixo da capa. **O painel do convidado usa o mesmo topo** (pedido 2026-12-14; `DashCover(overlap: true)` + `DashTopCard`, com «Vais com…» + «Alterar» ou «Não vais» + «Mudar»); depois as abas `LineTabs` **«Resumo» / «Convidados» / «Reservas» / «Programa»** (com o contador; sem «Programa» depois do evento). **Resumo:** PARA FAZER, NÚMEROS, SUGESTÕES, (fotos), **COMO CHEGAR** (o mesmo do convidado, pedido 2026-12-27) e os parceiros em destaque (sem «Convite», pedido 2026-12-13; convida-se na aba Convidados). **Convidados:** «VÃO», «POR RESPONDER», «NÃO VÃO» (5 de cada, «Ver todos (N)»), «Ver lista» + «Convidar». **Reservas:** os parceiros do evento e «Ver todas as reservas» (vazio: a mascote e «Ver parceiros»). **Programa:** o programa. Tudo **sem molduras** (`FlatFrames` faz as `SectionFrame` ficarem com o `BigTitle` 22 e o número no círculo), linhas finas entre linhas; no «Para fazer», cada linha com a foto quadrada 52 do parceiro (pessoas redondas), nome 16, o ponto do prazo (amarelo / vermelho) e o botão verde 32 com cantos 6; os números sem caixas, à esquerda, com a linha fina entre filas. Os botões 36 (`DashButton36`) têm cantos 6. **Abas vazias** (pedido 2026-12-14, `TabEmptyState`): margens 32 em cima e em baixo e 24 dos lados, a mascote a dormir 96 ao centro, o título 16 e a frase 13 ao centro e o botão verde 32 ao centro (não a toda a largura) — «Convidar», «Ver parceiros», «Adicionar momento». **Abas cheias** (pedido 2026-12-14, mockup «abas em tamanho real»; «aplica um máximo de conteúdo»): títulos das secções nas abas **16** negrito em maiúsculas com o número no círculo verde claro (já não o `BigTitle` 22). **Convidados** (`_OrgGuests`): filtros «Todos / Vão / Faltam» (pílulas 38 a dividir a largura, com o número), a pesquisa, «PEDIDOS PARA ENTRAR» (foto 44, «Pediu ontem, traz 1», «Ver» verde 32), «POR RESPONDER» (5, pílula suave «Sem resposta» / «Por enviar», «Lembrar os N» + «Ver os N»), «VÃO» (5, «Com Ana, vegetariana», seta) e «NÃO VÃO»; filtrar ou pesquisar mostra a lista toda; o **«+ Convidar» verde 52 fixo por cima da navbar** (`orgPanelTab`). **Reservas** (`_OrgReservationsTab`): «PARA PAGAR» com os `PayAlertCard`, «RESERVAS» (foto quadrada 52, nome 16 com o estado numa pílula suave, «categoria, valor, estado» 13 e os **4 passos** — traço 4, verde feito), «AINDA FALTA» (as categorias do tipo de evento sem reserva nem proposta, ícone num círculo cinzento 44 e «Ver» com contorno) e «Ver parceiros» + «Ver todas». **Programa:** pílulas suaves do dia, «N momentos» e «N à espera», os momentos e «Adicionar momento» verde 44 a toda a largura. **Sem o título repetido** (pedido 2026-12-14): nas abas Reservas e Programa a secção não leva «RESERVAS» / «PROGRAMA» (o nome já está na aba); em Convidados ficam os grupos «VÃO», «POR RESPONDER», «NÃO VÃO».
- **Painéis, mockups de 2026-12-27** (pedido do Rafael, 2026-12-28, secção «Painéis do evento · organizador e convidado»): as abas do organizador são as `LineTabs(accent)` verdes, **«Resumo» sem número**, «Convidados» com o total de convidados e «Reservas» com as reservas; no «Para fazer», a **foto quadrada 52 do parceiro** (cantos 6, sombra das fotos); o quadrado do dia e «Lembrar» / «Alterar» com **cantos 6**; **sem foto de capa**, a capa fica cinzenta (`#B4B4B2` → `#7E7E7B`) com o tipo e o nome a branco e a seta no quadrado verde («Pôr foto de capa» está nas Sugestões); o painel do convidado em **fundo branco** como o do organizador, com «Vais com…» + «Organizado por <nome>» e «Alterar»; nas Reservas, a seta › em cada reserva; nos Convidados, **deslizar** cada convidado dá o lápis (a ficha) e o caixote («Tirar do evento?» com «Manter» + «Tirar»).
- **Conquistas nos perfis** (pedido do Rafael, 2026-12-27: «os ícones que tínhamos feito para cada parceiro, modo pro etc., falta nos perfis»): em **todos os perfis de parceiro** (página, mapa, mesa, link), as conquistas (Fundador com a coroa de louros, Modo Pro com a estrela, Mais ativo com a chama) vão **na capa, em baixo à esquerda** (20 da esquerda, 12 de baixo), nas mesmas pílulas e discos brancos 28 dos cartões; somem com a capa ao descer. Sem conquistas, nada.
- **Topo preso, animação e esbatido — regra** (pedido do Rafael, 2026-12-27: «aplica como regra de design (animação e gradiente)»; painéis do organizador e do convidado, perfis de parceiro e o perfil e o evento abertos no mapa; mockups 16d, 16e, «Animação a descer e a subir» e os do mapa): em **todas** as páginas com capa e cabeça, ao descer **a capa sobe e some, a foto ou o logótipo (76 → 52) e o nome (20 → 16) sobem até ao lado da seta**, o que estava por baixo do nome junta-se **na caixa** (branca, cantos 6, linha fina, **sem sombra**, 56) e **as abas prendem-se** logo por baixo; acompanha o dedo, volta ao subir e, com «reduzir movimento», troca sem animação. Por baixo do que fica preso, **o esbatido branco 40** por cima da lista que passa. **Margem antes do esbatido:** o esbatido começa com **8 brancos** por baixo da linha das abas e acaba aos 40; **só com o topo preso**, o primeiro texto da lista desce até **40 abaixo das abas** (animado com o resto), para nunca ficar debaixo do esbatido; com a página no topo, fica no sítio normal (24 até ao primeiro título).
- **Topo preso dos painéis** (pedido do Rafael, 2026-12-27, mockups «Animação a descer e a subir», «Organizador, topo preso» e «Convidado, topo preso»; `DashLockedTop`, `shared/widgets/dash_locked_top.dart`; organizador e convidado): ao descer, a capa passa e o topo fica **branco e preso** — a seta, a **capa quadrada 52** (cantos 6), o **título 16 com reticências** antes dos ícones e o local 13, e os mesmos ícones da capa (pretos 24); por baixo, **a caixa do dia montada a partir do cartão do topo** (branca, cantos 6, linha fina `#E3E3E3`, **sem sombra** — o cartão aberto mantém a sombra e perde-a ao prender-se —, 56): o dia num quadrado verde 40, «Sexta, 20:30» 16 e «Faltam 14 dias, 6 vão» 13 (o convidado: «…, vais com o Tomás»), e «Lembrar» / «Alterar» com contorno 32; depois **as abas presas** (organizador) e, por cima da lista que passa por baixo, **o esbatido branco 40**. Acompanha o dedo (sobe e encolhe até ao sítio) e volta ao subir; com «reduzir movimento» troca sem animação.
- **«Para fazer» do Resumo e o fim do «Gerir»** (pedido 2026-12-14, mockups «leve» B e «gerir»; manda sobre o resto do painel): no Resumo, o «Para fazer» tem **uma linha por categoria** (`_TodoGroupRow`) — «Pagar 1 730 €» (o primeiro prazo), «Responder a N propostas» e «N pedidos para entrar» — com as fotos 36 sobrepostas (aro branco 2), o título 16, o ponto da cor do prazo (vermelho a 3 dias ou menos, amarelo, azul `#3E5A7A` nos pedidos) com a frase 13 e a seta num quadrado verde 32 (cantos 6); tocar abre a aba Reservas (pagar, propostas) ou Convidados (pedidos), onde está o detalhe. **Sem a secção «Gerir»:** **Presentes passa a aba** (Resumo, Convidados, Reservas, Presentes, Programa; só com os presentes ligados; `OrganizerGiftsTab`) — os números «OFERECIDO» (em euros, «de X € na lista») e «PRESENTES» («8 de 20», «5 da lista, 3 envelopes»), «RECEBER» (Envelope com a pílula «Ligado» ou «Falta o IBAN», IBAN, morada), «ENVELOPES» (5, «Chegou, 3 dez»), «LISTA» (5; foto quadrada 52, nome 16, meta 13 e a pílula suave «Oferecido» / «Por oferecer» / «2 de 6»; tocar dá «Editar» / «Tirar da lista»), «Ver a lista toda» + «Adicionar presente» e «QUEM OFERECEU»; o **⋯ da capa** abre «Ver como convidado», «Para os convidados», «Mudar a capa» e «Definições do evento», e por baixo «Arquivar» e «Apagar» — linhas com o ícone num círculo `#F2F2F2` 44, nome 16, frase 13 e a seta, com a linha fina entre elas.
- **«Lembrar» do topo** (pedido 2026-12-14): o botão do cartão do topo do painel abre a **aba Convidados** (onde está «Lembrar os N»); não abre popup.
- **Ficha do convidado em popup** (pedido 2026-12-14, mockup «Ficha do convidado, em popup»; `showGuestSheet`, `features/guests/widgets/guest_sheet.dart`): tocar num convidado (aba Convidados e página dos convidados) abre o popup — foto 76, nome 22, o grupo 13 e o estado numa pílula suave; quatro ações em círculos `#F2F2F2` 52 com o nome 13 («Mensagem», «Reenviar» — copia o link do convite —, «Mudar mesa», «Editar»); «A RESPOSTA» em três partes numa caixa `#F2F2F2` cantos 6 (a escolhida verde) e a nota 13 «Respondeu a 4 dez. Convite enviado a 2 dez.»; «QUEM VEM (N)» (foto 44, nome 16, «Acompanhante, adulto» / «Criança, 4 anos, cadeirinha» 13 e as alergias numa pílula suave, «Sem alergias» verde); «NOTA» numa caixa cinzenta cantos 6; «Tirar do evento» (contorno vermelho) + «Guardar» verde 52.
- **Orçamento na aba Reservas** (pedido 2026-12-14, mockups «resorc» e «teto»; a página `/budget` saiu e leva à aba): em cima da aba Reservas, a **caixa do orçamento** (verde 50, linha verde 100, faixa verde 4, cantos 6) com «ORÇAMENTO» 11, o gasto 40, «gastos de X € de teto» 13 e, à direita, «POR PAGAR» + o valor 20 e «Mudar o teto ›» verde, com a barra 10; tocar abre o popup **«Mudar o teto»** (`showBudgetCeilingSheet`): o teto 48 ao centro com «−» / «+» em círculos `#F2F2F2` 44 (de 500 em 500; tocar no valor escreve-o), «Já gastaram X €, ficam Y €», três sugestões em pílulas 38, a barra, «TETO POR CATEGORIA» (nome 16, «X € gastos» 13 e o teto numa caixa `#F2F2F2` 36 que se toca para mudar, ou «Sem teto») e «Tirar o teto» + «Guardar». Depois PARA PAGAR, RESERVAS, AINDA FALTA (sem o que já trataram ou dispensam; cada linha com «Já tratámos» e «Ver») e «Juntar despesa» (contorno) + «Ver parceiros» (verde). O «Orçamento» dos Números abre esta aba.
- **Caixas de destaque das páginas da navbar** (pedido 2026-12-14, mockups «boxes» e «boxes2»; `shared/widgets/page_hero_card.dart`; só aparecem quando há alguma coisa para dizer, toca-se na caixa toda): **Explorar e Parceiros — F** (`HeroGreenCard`): verde 700, rótulo 12 em maiúsculas verde 100, título 20 branco, botão branco 40 com a seta e a mascote 86 numa meia-lua branca à direita (Explorar feliz, «Vais sair este fim de semana?» para quem não organiza nada que venha aí; Parceiros ideia, «Ainda falta bolo e flores» do evento aberto, que filtra a categoria). **Perfil — D** (`HeroInfoCard`; Meus eventos já não tem caixa, pedido 2026-12-19): verde 50 com a linha verde 100, o dado num quadrado verde 72 («19 DEZ», «75 %»), título 19, botão verde 40 e a mascote 72 (o que falta no perfil — foto, @, bio — com «Completar»). **Mensagens — A** (`HeroLineCard`): branca com a linha fina, mascote 48, título 16 + frase 13 e a seta num quadrado verde 32 (a proposta por responder). **«A seguir» de Meus eventos** (pedido 2026-12-19, manda sobre a agenda de 2026-12-14): **sempre os 2 eventos mais próximos** em cartões completos (organizo e convidado juntos, o mais perto primeiro), **sem a caixa verde**. **Organizo** com os cartões completos; **Convidado e Passados em linhas**: capa quadrada reta 56, nome 16, «dia, local» 13 e, por baixo, o que falta fazer em 13 negrito amarelo-escuro `#8A5A00` («Diz se vais», «Escolher o menu e pagar», «Oferece um presente») ou o papel 13 («Convidado», «Bilhete», «Organizaste», «Foste convidado»), a seta e a linha fina entre linhas.
- **Quantos de cada vez — «Ver mais»** (regra do Rafael, 2026-12-19; `shared/widgets/see_more.dart`): **listas verticais** de eventos e parceiros (Explorar «Hoje», a lista toda dos Parceiros, as abas de Meus eventos e a página de uma secção) mostram **no máximo 15**, com **«Ver mais»** (contorno 44 a toda a largura) que mostra mais 15; **carrosséis** («Para ti», «Em destaque», «Mais bem avaliados», «Novos na À Nossa!») mostram **no máximo 5** (a publicidade conta) e, no fim, o cartão **«Ver mais»** (caixa `#F2F2F2` reta com a seta num quadrado verde 36 e «Ver mais» 14 negrito ao centro), que abre a **página da secção** (voltar, o título 28 e os cartões a toda a largura, 15 de cada vez). **Só quando há mais do que se mostra** (pedido 2026-12-27): com 5 ou menos num carrossel, não aparecem nem o cartão «Ver mais» nem o «Ver todos» do título; numa lista com 15 ou menos, não aparece o «Ver mais».
- **Publicidade no Explorar e nos Parceiros** (pedido 2026-12-19, mockup «banners»; migração 260, `core/creator/app_cards.dart`, `shared/widgets/sponsored_ads.dart`): as sugestões da app continuam na caixa verde **A** (`HeroGreenCard`); a publicidade tem dois formatos, sempre com **«Patrocinado»** (etiqueta reta branca, texto preto 12 negrito — branca para não se confundir com as etiquetas verdes). **C, cartão no carrossel** (o normal): igual aos outros cartões — no Explorar do tamanho de «Para ti» (foto quadrada 150, nome 16, frase 13), nos Parceiros o `PartnerBigCard` com «Patrocinado» no canto em vez das conquistas — **sempre no 3.º lugar** (nunca o 1.º; num carrossel curto, no fim), vários anunciantes a rodar; os destaques pagos de «Em destaque» também levam «Patrocinado». **B, foto a toda a largura** (o premium): foto reta 180, véu escuro em baixo, «Patrocinado» em cima à esquerda, nome 20 e frase 13 a branco e o botão branco 36 à direita; **um por página, zona e datas**, **entre a 1.ª e a 2.ª secção** (Explorar: entre «Para ti» e «Hoje»; sem «Para ti», depois de «Hoje»; Parceiros: por baixo de «Em destaque»), nunca no topo e nunca colado à caixa A; **no máximo 3 vezes por dia** a mesma pessoa neste aparelho, depois o lugar desaparece. Sem publicidade vendida não aparece nada (nem caixa vazia nem «Anuncie aqui»); a procurar ou a filtrar também não. As vistas (uma por sessão) e os toques contam em `app_card_events`. **`?anuncios=demo`** no link mostra publicidade de exemplo (nada é guardado). Criam-se no admin, no **Modo criador** (pedido 2026-12-19): **a app verdadeira, ao vivo**, num telemóvel ao centro (iframe com `?criador=1`; `core/creator/creator_bridge.dart`: a app abre o Explorar e os Parceiros mesmo sem sessão, mostra os lugares vazios a tracejado verde, diz ao admin onde ficam e mostra os cartões que o admin manda, rascunhos incluídos); **sem arrastar** (pedido 2026-12-19): toca-se num lugar da app (ou na lista dos lugares ao lado) e escolhe-se um dos **estilos que a app já tem** para esse lugar — topo do Explorar e dos Parceiros: a caixa verde (`HeroGreenCard`) ou a caixa branca com seta (`HeroLineCard`); 3.º cartão do carrossel: o cartão C; entre secções: a foto grande B (migração 261, `app_anchors.designs`) — e edita-se ao lado (título, frase, parceiro, foto cortada ao tamanho, zonas e datas), com o telemóvel a mostrar logo como fica; «Ver como quem está em» e «No dia» mostram o que aparece em cada zona e dia; «Guardar rascunho», «Publicar», «Pausar» e «Apagar»; as vistas e os toques de cada um. Uma caixa publicada no topo fica **no lugar da caixa automática** desse topo. **Ordem do «Em destaque»** (Parceiros): escolhe-se no editor com ↑ / ↓ (`app_featured_order`); esses vêm primeiro, os outros a seguir pela regra de sempre, o 3.º lugar continua a ser da publicidade e os pagos mantêm «Patrocinado». **«Publicidade e números»** (`/ads/numeros`): todos os anúncios pagos, ativos e desativados (ativar / desativar na própria linha), com o valor pago, vistas, pessoas, toques, CTR, CPC, CPM, reservas (tocou e reservou com o parceiro até 30 dias depois), conversão, CPA, valor das reservas, ROAS e os toques por dia; 7, 30 ou 90 dias.
- **Explorar ligado ou desligado** (pedido do Rafael, 2027-01-02, migração 278): no admin, «Categorias e piloto», a linha «Explorar» com o interruptor (e o «Só restaurantes» desliga-o); desligado, a navbar da app e da web fica com **Parceiros, Meus eventos, Mensagens e Perfil** (o mesmo espaço entre cada separador) e quem abria a app no Explorar entra nos Parceiros.
- **Piloto só com restaurantes** (pedido 2026-12-14, migração 256): no admin, página Categorias, cada categoria liga e desliga (`is_active`) e as **Lojas** têm o seu interruptor (`platform_settings.shops_enabled`); a escolha «Só restaurantes / Tudo ligado» (página «Categorias e piloto») deixa ligada só `restaurants` e desliga as Lojas, ou volta a ligar tudo. Na app, a página Parceiros só mostra parceiros com uma categoria ligada, as pílulas só as categorias ligadas e, sem Lojas, não aparece «Empresas / Lojas».
- **Explorar, Parceiros e Meus eventos «tal e qual»** (pedido 2026-12-14, mockup «tri»): nos cartões do Explorar, por baixo, **«Tenho interesse»** com o coração de traço (ou «Interessado» com o coração vermelho), que se toca para marcar; nos Parceiros, **Empresas / Lojas** com a escolhida a verde e cantos 6, e os títulos das secções («EM DESTAQUE», «MAIS BEM AVALIADOS», «NOVOS NA À NOSSA!») grossos 22 em maiúsculas (`BigTitle`) com «Ver todos» verde 14 à direita.
- **Categorias e Empresas / Lojas dos Parceiros como as abas do painel** (pedido 2026-12-14): `LineTabs(accent: true)` — nome 14 negrito cinzento, a linha fina por baixo de todas, 3 à vista e as outras a deslizar; **a escolhida um pouco maior (16) e verde 700, com o traço verde 2,5**. «Todos» é a primeira aba das categorias (já não fica fixo). Substitui as pílulas das categorias e as pílulas Empresas / Lojas.
- **Partilhar o evento** (pedido 2026-12-13, proposta C «lista de opções»; `showEventShareSheet`, `features/guests/widgets/event_share_sheet.dart`): o botão partilhar abre o popup «Partilhar» 22 + «Convida para o evento.» 13, o evento em pequeno (capa quadrada reta 64, nome 16, «Sáb 10 jan 16:00, local» 13) e uma linha por opção (ícone num círculo `#F2F2F2` 44, nome 16, frase 13 e a seta), com a linha fina entre elas: «Enviar por WhatsApp», «Partilhar no Instagram», «Convidar pessoas da app», «Mostrar o QR», «Copiar link», «Mais opções». O popup tem cerca de 3/4 do ecrã e **as linhas repartem a altura toda**, sem branco vazio em baixo.
- **Convidar em popup** (pedido 2026-12-14, mockup «Convidar, em popup»; `showInviteSheet` / `openInvite`, `features/guests/widgets/invite_sheet.dart`): todos os «Convidar» do painel abrem o popup — «Convidar» 22 + «Para <evento>» 13, a pesquisa cinzenta 48, «PESSOAS DA À NOSSA!» com **só 4 fotos à vista** (pedido 2026-12-14: os mais próximos primeiro — quem se segue um ao outro e ainda não foi convidado) e **deslizar para o lado** para ver mais, de 4 em 4, com os pontinhos da página por baixo (foto 56, o primeiro nome 13; tocar escolhe, o visto verde num círculo 22; já convidados apagados com o visto); o popup tem a altura do conteúdo, sem branco por baixo; a linha fina; «OU ENVIA O CONVITE» com quatro ícones em círculos `#F2F2F2` 56 lado a lado (WhatsApp, Copiar link, QR, Mais) e «Convidar N pessoas» verde 52. A página `/guests/convidar` fica só para quem chega de fora do painel.
- **Entrada / QR** (`/entrada`, `entry_screen.dart`, pedido 2026-12-07):
  voltar, «Entrada» 28 e as abas «O meu QR» / «Scannear» (parceiro:
  «Scannear» / «Cobrar»); sem caixas — a pessoa em cima (foto 52, nome 20),
  o QR grande ao centro (até 300), a barra verde do tempo a toda a largura
  com «Novo código em N s» e a etiqueta «Só funciona na tua conta»; depois
  «DÁ ENTRADA EM» grosso 22, cada evento com o dia num quadrado reto 52
  (dia 20 + mês) e a etiqueta reta (verde quando já entrou).
- **«Interessado»** (pedido 2026-12-07, migração 249; `InterestRow`,
  `InterestedTag`, `features/events/widgets/interest_row.dart`): na página
  do evento (da À Nossa! e real), uma linha com o coração na coluna dos
  ícones — «Tenho interesse» (traço) / «Interessado» (coração vermelho
  `#C8553D`) 15 negrito — e, à direita, as fotos 24 dos amigos e «Ana e
  mais 2 têm interesse» 13; tocar marca logo. Nos cartões do Explorar, o
  «♥ Interessado» (20 + 15 negrito) por baixo quando marquei. No perfil (o
  meu e o dos outros), «INTERESSADO EM» com os cartões quadrados
  (`ProfileInterestsSection`); só se vê com perfil público ou quando nos
  seguimos um ao outro.
- **Reservas como um carrinho** (`/bookings`, pedido 2026-12-07, mockups
  «Por pagar» e «Carrinho» — **tal e qual**): voltar à esquerda e
  **«Todos os eventos ▾»** à direita (pílula `#F2F2F2` 40, cantos 6, abre o
  popup dos eventos), «Reservas» 28 e as abas
  `LineTabs` «Por pagar» / «A caminho» / «Confirmadas» / «Canceladas»
  (sem «Convidados» por agora, pedido 2026-12-07). **Por pagar:** cada pagamento (sinal, total ou resto) com a
  foto quadrada reta 76, nome e valor 16 (com a taxa), o que é, o evento e
  o prazo com o ponto (vermelho a 3 dias ou menos) e «Pagar» verde 36; o
  prazo mais perto primeiro; **linha fina `#E3E3E3` entre parceiros** (pedido 2026-12-07, à tarde; também em A caminho / Confirmadas / Canceladas). Tocar em «Pagar»
  desce essa reserva para **«A PAGAR»** (`BigTitle`) com o resumo `#F2F2F2`
  cantos 6 (o valor, «Taxa de serviço», «Total» 20) e a nota, e as outras
  ficam em cima, mais afastadas; «Tirar» volta atrás. Barra fixa branca em
  baixo: «POR PAGAR» + «Pagar a mais urgente» ou «TOTAL» + «Pagar X €»
  (verde 52) e «Pagamento seguro: cartão, Apple Pay ou Google Pay» com o
  cadeado. O rótulo é sempre «TOTAL» («1 846 € por pagar» sem escolha);
  a barra tem a linha fina por cima. Com uma escolhida, as outras ficam em
  caixas com a linha fina e a linha de secção 2 px por cima de «A PAGAR».
  Botões das linhas 32 com cantos 6 (verde ou com a linha preta 1,5), texto
  13 negrito. Nas encomendas: «categoria, valor» e o evento por baixo (nas
  Confirmadas «valor pago» e o dia e a hora); notas «Proposta recebida, responde
  até 5 dez» (`proposals.expires_at`; «Ver proposta» verde), «À espera do
  parceiro» («Mensagem»), «Confirmada a 2 dez» (`bookings.confirmed_at`;
  «Ver reserva»). «Cancelar reserva» está na página da reserva. Cada reserva paga-se à parte (sem «Pagar tudo»). **A caminho /
  Confirmadas / Canceladas:** como uma encomenda — foto 56, os passos
  Pedido, Aceite, Pago, Confirmado (traço 4, verde feito), a nota e o botão
  («Ver proposta» verde, «Ver reserva» / «Nova proposta» com contorno). Os
  **bilhetes comprados** no Explorar vão em «BILHETES» nas Confirmadas (os
  devolvidos nas Canceladas), com «Ver evento».
- **Meus eventos com abas** (pedido 2026-12-07, proposta B «Abas e
  cartões largos»; manda sobre o §6 «Meus eventos»): em cima o QR e o sino
  à esquerda, o **carrinho** (`Hi.shoppingCart`, abre as Reservas; pedido 2026-12-27, antes o saco) e o **«+»** (criar evento) à direita; os convites
  por responder; as abas `LineTabs` **«A seguir» / «Organizo» / «Convidado»
  / «Passados»** com o contador. Cada evento é o cartão com foto a toda a
  largura (`_MyEventCard` / `_InvitedEventCard`, foto 170), com o dia e o
  papel em etiquetas retas na foto («Organizas», «Convidado» ou
  **«Bilhete»** quando o bilhete foi comprado), quem confirmou e a tarefa;
  24 entre cartões. «A seguir» junta os papéis pela data; «Passados» do mais
  recente para trás. **Os bilhetes não têm aba:** já pagos, são o QR da
  Entrada; o recibo fica nas Reservas. Vazios com a estrela a dormir; «A
  seguir» vazio mostra «CRIAR UM EVENTO» e «Recebeste um convite?».
- **Início do parceiro só com o do dia** (pedido 2026-12-26, mockup 37; manda sobre o Início do «Lado do parceiro novo»): «ESTA SEMANA» com os dias (o escolhido num círculo verde, hoje ao abrir, e um ponto nos dias com reservas) e, por baixo, as reservas desse dia com a hora, o nome e as pessoas e o total de pessoas («Ver a semana ›»); «PARA FAZER»; e 3 atalhos em quadrados `#F2F2F2` (rótulo 11, valor 20, frase 13, seta; 2 por linha) que abrem o detalhe: Ganhos, O teu plano e A tua página (pedido 2026-12-26: sem «Convidar»). Saíram do Início a caixa do Premium, as abas Pedidos / Confirmados / Concluídos, os NÚMEROS, a lista «A tua página» e o cartão do convite.
- **«O teu plano» do parceiro** (mockup 36b; pedido do Rafael, 2026-12-27: «junta informação dos CPC das publicidades caso tenham o modo pro» e «falta secção para conseguir pôr em destaque (39)»): voltar, «O teu plano» 28, a caixa verde 50 do plano (o que poupou no mês e a barra), «AS TUAS VANTAGENS» (taxa de serviço e publicidade) e, **para quem tem um plano pago e já fez publicidade**, «A TUA PUBLICIDADE» (últimos 30 dias): «CUSTO POR TOQUE» (o CPC com o plano), «SEM O PLANO» (o mesmo anúncio), «TOQUES» e «POUPASTE» (a verde), 2 por linha sem caixas, e «Ver os anúncios» com a seta; depois a caixa verde 50 **«Pôr em destaque»** com «Escolher dias» verde 32, que abre o popup do destaque (39). Nas apps das lojas, sem preços nem botão de pagar: «Os planos geres em anossa.online.».
- **Lado do parceiro novo** (pedido 2026-12-20, canvas «Parceiro · Início, Ganhos, Mensagens e Perfil», **tal e qual**; manda sobre o §6.8): navbar **Início, Ganhos, Mensagens, Perfil** (os pedidos saem da navbar). **Início** (`partner_home_screen.dart`): topo com o logótipo quadrado 32 e o nome 16, à direita QR, sino e ⋯; «Olá, Nome!» 28 e «Sexta 19 dez, N coisas à tua espera» 13; «PARA FAZER» com o número no círculo (foto 44, nome 16, «tipo, N pessoas, data» 13, a pílula suave do prazo e «Responder» verde 32; avaliações com contorno); as abas **Pedidos / Confirmados / Concluídos** (`LineTabs` com o número; foto 44, nome 16, meta 13, a pílula do estado e os **4 passos** Pedido, Proposta, Sinal, Confirmado; no máximo 4 e «Ver os pedidos todos» com contorno 44); «ESTA SEMANA» (S T Q Q S S D, hoje num círculo verde 36 e o ponto verde nos dias com eventos; por baixo os eventos dos 7 dias com o dia 20 + o dia da semana, e «Ver o calendário»); «NÚMEROS» 2 por linha sem caixas (pedidos em 30 dias, respondes em, nota e **visitas ao perfil, só nos planos pagos** — no Starter o cadeado e «Só nos planos pagos», que abre «O teu plano»); «A TUA PÁGINA» (nome 16, o valor 13 por baixo e a seta: ver como os clientes, menus e preços, fotos, horário, localização, dados do negócio, cancelamento, loja); a caixa verde 50 «Convida os teus clientes» com a regra 13, **«Faltam N clientes para o próximo sem taxa»** 13 negrito verde 900 (pedido 2026-12-20) e «Convidar» verde 32. **Por completar** (`PartnerProfileProgress`): o cartão branco «O TEU PERFIL» (linha fina, cantos 6, sombra suave; 40 % e «N de M passos feitos», a barra e os passos com o visto ou o círculo vazio e o botão verde 32: fotos, descrição, horário, localização, **como cobras** e dados bancários), «COMO COBRAS?» (por menu ou produto, ou por orçamento com o **valor mediano por pessoa ou por peça**, migração 262), «VERIFICAÇÃO» com «Pedir verificação» (apagado antes dos 100 %) e a caixa verde 50 com a mascote a dormir «Os pedidos e os números aparecem aqui». **Ganhos** (`/partner-ganhos`, `partner_earnings_screen.dart`): «Ganhos» 28, «O que recebes, já sem a taxa de serviço da À Nossa!» 13 e as abas **Resumo / Pagamentos / Contratos**. Resumo: a caixa verde 50 com a faixa verde 4 («RECEBIDO EM DEZEMBRO» 40, a comparação com o mês anterior, «A CAMINHO» 20 e **«Meta X € ›»**, a meta do mês que o parceiro escolhe num popup, migração 262, com a barra e a percentagem), as barras dos últimos 7 meses (tocar numa barra mostra o valor desse mês por cima dela, a barra a verde 700 e o mês a negrito; abre no mês atual; «Toca numa barra para ver quanto recebeste nesse mês» 11), «NÚMEROS», «A SEGUIR» e «O QUE VENDES MAIS». **Todos os valores do parceiro vêm sempre sem a taxa de serviço da À Nossa!** (pedido 2026-12-20: «descontas SEMPRE a comissão»; Ganhos, a página de pagamentos e os extratos PDF, CSV e Excel): o transferido, a taxa gravada ao pagar ou, sem ela, a estimada com as taxas do parceiro. «RECEBIDO» conta só o que já chegou à conta, pelo dia em que chegou; «A CAMINHO» e o filtro «A caminho» só o que está cativo (incluindo os sinais pagos em pedidos ainda não aceites, «Cativo, pedido»); os «NÚMEROS» do Resumo são «RESERVAS PAGAS», «VALOR MÉDIO», «ACEITAS» e «CLIENTES NOVOS» (quem pagou pela primeira vez no mês), 2 por linha e alinhados à esquerda; já não mostram a taxa de serviço (pedido 2026-12-20). Pagamentos: «DISPONÍVEL» (o **saldo real da conta Stripe**, pedido 2026-12-20) e «CATIVO» em caixas `#F2F2F2`, por baixo **«Levantar X €» verde 44** a toda a largura (apagado sem saldo; abre o «Levantar saldo» para o IBAN), «Recebes na tua conta» com «IBAN terminado em …» e «Mudar» (abre a página da Stripe), os filtros Todos / Recebidos / A caminho a dividir a largura, os pagamentos por semana e por mês (15 de cada vez) e **«Descarregar o extrato» em PDF ou CSV**. Contratos: «CONTRATADO» com a barra, «AGUARDAM O SINAL», «EM VIGOR», «CONCLUÍDOS» (com os 4 passos) e «Cancelados». **Mensagens** (`partner_messages_screen.dart`): a pesquisa em cima (sem título), a caixa branca com seta (`HeroLineCard`) quando há uma proposta por enviar, as abas **Clientes / Por ler** (`LineTabs` com o número; sem «Equipa») e as conversas (foto 52, nome 16, a última mensagem 13, a hora e o número por ler). **Perfil** (`partner_profile_screen.dart`): publicado, a página do parceiro que os clientes veem com o sino e as Definições no topo e **«Editar perfil» verde + «Partilhar perfil» com contorno, 40**; **sem «O teu link e QR» nem «Modo Pro»** (pedido 2026-12-20). Por completar: a capa, o logótipo quadrado 76 com o nome 20 e «@, categoria, zona» 13, a caixa verde 50 com a **percentagem num quadrado verde 72**, «Ainda não apareces aos clientes» 19, o que falta 13, a barra e «Completar» verde 40 (abre o Início); «Editar perfil» + «Partilhar perfil» apagado com «Partilhas o perfil depois de a equipa o verificar.»; sem preços, o vazio «Ainda sem menus nem preços» com «Juntar o que ofereces»; e os passos (o visto verde ou o círculo vazio e o botão verde 32). **Planos** (decisão 2 de 26 dez, mockups 36, 36b, 12 e o aviso do teto; manda sobre o Premium de 20 dez): **4 planos** — Starter 0 €, Base 29 €, Plus 49 €, Pro 99 € por mês, 3 meses grátis nos pagos (também quem vem pela AHRESP). Comissão do restaurante: Starter 1 € + 4 %; pagos 2 % + 0,50 € (+ 1 € abaixo de 15 €), com o **teto de poupança** de 2× a mensalidade por mês (depois volta a 1 € + 4 % até ao fim do mês); publicidade +6 % no Starter, +4 % nos pagos, com os dias por mês de cada plano. **Só se vendem no site** (anossa.online, 36: os 4 planos, a poupança e «Começar os 3 meses grátis»); nas apps das lojas, **«O teu plano»** (36b) mostra o plano, o que poupou, as vantagens, a publicidade e «Pôr em destaque», **sem preços, botão nem link**. **Cancelar** (12) só no site: o que poupou no ano, «O QUE MUDA» (agora a verde, depois a vermelho escuro), «PORQUÊ?» e «Manter a Base» + «Cancelar a Base». Perto do teto, o popup «Estás quase no teto do plano» (a mascote ideia 120, a barra amarela, «Os planos geres em anossa.online.» e «OK»). **Menus e preços** (`/partner-pricing`, `partner_pricing_screen.dart`, mockup «08»): voltar, «Menus e preços» 28 e «O que os clientes veem e escolhem depois de reservar» 13; «COMO COBRAS» com «Menus e produtos» / «Por orçamento» (pílulas 38 a dividir a largura, cantos 6, a escolhida verde, a outra `#F2F2F2`); «MENUS» (foto quadrada reta 52 ou «Foto» cinzenta, nome 16, o que inclui 13, o preço 16 com «por pessoa» / «por peça» 13 e a seta; tocar abre «Editar menu»), «+ Adicionar menu» com contorno 44 e a nota; «EXTRAS» com a frase e uma secção por **Entradas, Bebidas, Sobremesas e as secções que o restaurante cria** (sem «Outros»; no fim «+ Nova secção» com contorno 44; «ENTRADAS (2)» 12 com «+ Juntar» com contorno 32 à direita; foto 40, nome 16, preço e a seta; vazio «Ainda sem …»); barra fixa «Ver como os clientes» com contorno e «As mudanças aparecem logo na tua página». **O teu primeiro menu** (`/partner-pricing/primeiro`, mockup «08b», pedido 2026-12-20; `PartnerFirstMenuScreen`): para quem ainda não tem nenhum menu, «Como cobras» e «Por menu ou produto» abrem esta **página** (não um popup): voltar, «O teu primeiro menu» 28 e «É o que os clientes veem e escolhem depois de reservar.» 13, a foto (opcional), «NOME», «PREÇO» + «POR» pessoa / peça, «O que inclui ›» e «Não inclui ›» em linhas (regra «Inclui e não inclui»), a caixa verde 50 «A seguir: os extras» e a barra fixa **«Guardar menu e avançar»** verde com «Os clientes veem logo na tua página». **Queres juntar extras?** (`/partner-pricing/extras`, mockup «08c»; `PartnerFirstExtrasScreen`): o menu guardado num cartão com a linha fina e «O teu primeiro menu, já guardado.» 13, as secções Entradas, Bebidas e Sobremesas (e «+ Nova secção») com «+ Juntar» (abre o «Novo extra») e «Ainda sem …», e a barra fixa «Continuar» verde + «Saltar, junto depois» 14 cinzento; os dois levam a «Menus e preços». Em **Menus e preços**, enquanto o perfil não está completo e já há menus, por cima de «COMO COBRAS» a caixa verde 50 com o visto num círculo verde 36, «Primeiro menu guardado» 16, «Falta pouco para apareceres aos clientes.» 13 e «Ver o que falta» verde 32 (abre o Início; mockup «08d»). **Editar menu** (página, mockup «42», pedido 2026-12-26: a página de «O teu primeiro menu» com os campos preenchidos e a barra fixa «Apagar menu» + «Guardar»; «+ Adicionar menu» abre a mesma página vazia, «Novo menu», mockup «43»; antes popup, mockup «09»): o nome 22, «Toca para mudar. Os clientes veem logo.», a foto 76 («Mudar foto», «Quadrada, aparece com 52 na lista»), «NOME», «PREÇO» + «POR» pessoa / peça, as linhas «O que inclui ›» e «Não inclui ›», GRUPOS, a linha «Custo (só tu vês) ›» e «Apagar menu» com contorno + «Guardar» verde. **Novo extra** (página, mockup «44», pedido 2026-12-26; antes popup, mockup «10»): «Aparece aos clientes depois de escolherem os menus.», a foto (opcional), «NOME», «PREÇO» (meia largura, 20 negrito, como no novo menu) e, por baixo, **as escolhas em linhas** (regra «Escolhas em linhas»): «Secção ›» (popup 44a: as secções com «N extras», «+ Nova secção» e «Editar secções»), «Vem incluído em ›» (44b: os menus, um ou mais; nesses menus não se paga à parte), «Só nos menus de grupo ›» (44c: os menus de grupo onde vem incluído) e «Custo (só tu vês) ›» (a página do custo); em cada menu escolhido no 44b e 44c diz-se **quanto vem incluído**: «1 por pessoa» (os seguintes pagam-se à parte) ou «À discrição», com «Durante − 2 h +» («Depois paga-se à parte»); e «Juntar extra»; a editar, «Apagar extra» + «Guardar». **Definições** (`/settings` do parceiro, `settings_screen.dart`, mockup «11»): voltar, «Definições» 28 e «Nome do negócio, @» 13; a caixa verde 50 do **plano** (quadrado verde 52 com a estrela, «Plano Base» 16 + «Os planos geres em anossa.online.» 13 e a seta, sem preços nas apps das lojas; pedido 2026-12-27); **CONTA** (Dados pessoais, Email e palavra-passe, Notificações — cada um abre um popup com as suas linhas), **O NEGÓCIO** (Dados do negócio, Menus e preços, Horário e disponibilidade, Localização, Cancelamento), **PAGAMENTOS** (NIF e IBAN, O teu plano), **AJUDA** (Falar com a equipa, Reportar um erro, Classificar a app, Termos e privacidade e «Apagar a conta» a vermelho escuro `#9A3B27`); linhas só com o nome 16 e a seta; «Terminar sessão» 14 cinzento fixo em baixo.
- **Explorar e Parceiros novos** (pedidos do Rafael, 2026-12-27; mockups «Explorar com as mudanças», «Parceiros», «Restaurantes», mapas e Favoritos): **o mesmo topo nos dois** — a foto de perfil 36 redonda (com sombra), a zona e, à direita, **o coração dos favoritos** preto 24; a pesquisa cinzenta 48 com o **botão dos filtros** 48 ao lado; as **abas das categorias** (`LineTabs(accent)`: Explorar «Todos / Jantares / Festas / Concertos…»; Parceiros «Todos / Restaurantes / Bolos…», com «Empresas / Lojas» por cima quando as Lojas estão ligadas). **Cartões iguais nos dois** (como o `PartnerBigCard`): foto com cantos 6 e a sombra, a etiqueta do dia (ou as conquistas) no canto, título 19 com o **coração 24 à direita (área de toque 44)**, duas linhas 13 (dia e hora; local, zona e distância), a linha fina e o rodapé com **3 fotos de pessoas** sobrepostas («Ana e mais 12 vão», «Ana e mais 2 seguem») e o preço à direita («ENTRADA» / «DESDE»). **«Para ti»** com fotos **quadradas 220**, com «Ver todos» verde 14 à direita do título, por cima dos cartões (pedido 2026-12-27, o do mockup «Explorar sem eventos hoje»; títulos e linhas com reticências); «Hoje» e a lista toda a toda a largura (foto 170). Carrosséis com o cartão «Ver mais» no fim e a **página da secção** (seta, título 28, cartões a toda a largura, 15 de cada vez); ao voltar, tudo fica onde estava. «HOJE» com o **calendário** à direita do título; **sem linha** entre «Para ti» e «Hoje». Nos Parceiros, no fim, «N parceiros» + «Filtrar» com a lista toda e «Ver mais».
- **Restaurantes: tipos de comida e cozinha** (pedido 2026-12-27): com «Restaurantes» escolhido, por baixo das abas, os **tipos de comida** em círculos `#F2F2F2` 60 com uma **ilustração a cores** à maneira da Uber Eats (Petiscos, Peixe, Carne, Pizza, Sushi, Hambúrguer, Vegetariano, Sobremesas) e o nome 12; o escolhido com o fundo `#D6D6D6`, a linha verde 2 e o nome verde negrito; e **a cozinha** em pílulas 38 cinzentas (Todas, Portuguesa, Indiana, Brasileira, Italiana, Japonesa…), a escolhida verde. As duas filas deslizam com a ponta da seguinte. As ilustrações são uma **exceção à regra dos ícones Heroicons**. Os cartões dizem a cozinha («Restaurante, cozinha portuguesa, petiscos»).
- **«Ver mapa»** (pedido 2026-12-27): botão verde 44 a flutuar por cima da navbar (Explorar, Parceiros, Favoritos). O mapa tem em cima a seta, a pesquisa, os filtros e as mesmas categorias da lista; os **pinos** levam a foto (eventos) ou o logótipo (parceiros) e uma etiqueta com o **nome e o preço** (parceiros: «Portuguesa, 18 €»); o escolhido maior e verde. Em baixo, o **cartão pequeno** do escolhido (foto 76, nome, linhas 13, o preço, o coração 44 e «Ver evento» / «Reservar mesa» verde a ocupar o resto) e **«Ver lista» logo acima dele**, que desaparece a desvanecer quando o cartão sobe. Puxar o cartão para cima ou tocar em «Ver evento» abre **a página do evento ou o perfil do parceiro tal e qual, por cima do mapa** (não muda de página; a seta de cima volta à lista; o coração vai para a barra de baixo); **ao fim de 4 s aberta, a página sobe até cima** e mostra-se toda, com a seta ⌄ para voltar ao mapa. **Os 4 s** (mockup «Parceiros, mapa: animação dos 4 s»): enquanto o perfil está aberto por cima do mapa, uma **barra verde 3** no topo do popup conta o tempo; aos 4 s o popup sobe (cantos 35 → 0) e a barrinha cinzenta dá lugar à seta ⌄; tocar nela volta a descer. **Ao descer nessa página, o topo prende-se sempre** (pedido 2026-12-27, mockups «Parceiros, mapa: o perfil aberto ao descer» e a animação, como o `DashLockedTop` dos painéis): branco, a seta ⌄, o logótipo quadrado 52 (cantos 6), o nome 16 com reticências e a meta 13, e o partilhar preto 24; por baixo **a caixa montada a partir da cabeça** (branca, cantos 6, linha fina `#E3E3E3`, **sem sombra**, 56; pedido 2026-12-27): a nota num quadrado verde 40 (estrela + «4,8»), «Aberto, fecha às 23:00» 16, «32 avaliações, Alfama, 450 m» 13 e «Seguir» com contorno 32; depois **as abas presas** e o esbatido branco 40; só a lista corre e a barra de baixo fica. Acompanha o dedo (a capa sobe e some, o logótipo 76 → 52 e o nome 20 → 16 sobem até ao lado da seta, a nota e o horário formam a caixa) e volta ao subir; com «reduzir movimento» troca sem animação. O evento aberto do mapa faz o mesmo.
- **Filtros em popup** (pedido 2026-12-27): o popup de sempre, com a altura do que tem, cada grupo numa fila que desliza (pílulas 38 cinzentas, a escolhida verde) e «Limpar» + «Ver N…» verde. **Explorar:** Ordenar, Quando, Preço, Distância, «Vão amigos meus», «Para crianças». **Restaurantes:** Ordenar, Preço por pessoa, Nota, Distância, O espaço, «Aberto agora».
- **Favoritos** (pedido 2026-12-27): o coração do topo abre **uma página** «Favoritos» com as abas **Eventos / Parceiros** (abre na de onde se veio): os mais próximos primeiro, foto 76 com sombra, o aviso numa pílula suave («Baixou para 10 €», «Faltam 2 dias», «Últimos bilhetes», «Aberto agora», «Novo menu»), o coração vermelho, o preço e o botão verde 32 («Comprar», «Reservar», «Pedir»); **«JÁ PASSOU»** e **«FECHADO AGORA»** («Abre amanhã às 12:00», «Avisamos quando abrir») à parte, a cinzento; vazio com a mascote a dormir; «Ver mapa». Os mesmos avisos chegam **nas notificações**.
- **Meus eventos** (pedido 2026-12-27): o **carrinho** (`Hi.shoppingCart`) em vez do saco; nas abas, um traço fino «|» antes de **«Passados»**, que fica num cinzento mais claro até se escolher.
- **O restaurante no topo de todas as páginas da reserva e da mesa** (pedido 2026-12-27): a linha presa com a seta, a foto quadrada 52 do restaurante, o nome 16 e a informação 13 da página («Mesa 12, a tua conta», «Sex 9 jan 20:30, 6 pessoas»), com a linha fina por baixo — nos menus abertos (17, 19b, 45f), no resumo (20), no pedido (48), na conta (41, 41b), nas páginas de uma só mensagem (49, 50, 41g, 45c, 45d, 41d) e no menu (19, 25). O 45 (o QR da mesa) e o 16b abrem com **o perfil do restaurante** (capa, logótipo, nota, horário, fotos) e a caixa da mesa ou da reserva; o 16b e o 17 têm **a mesma barra** com o total. Os popups não levam a linha. Quem **tem reserva e lê o QR** vê a reserva e os menus já pagos e vai direto aos extras (45g). **«Conta paga»** (41g): a mascote, quanto pagou (com a taxa), quem já pagou na mesa, «Ver o recibo» + «Avaliar». **MB WAY só na conta da mesa.** No «Hoje» do restaurante, **«MESAS SEM RESERVA»** (quem leu o QR).
- **Reservar mesa — o fluxo** (pedido do Rafael, 2026-12-28, mockups 18, 21, 16b, 16b′, 17–17f, 20, 20′, 18c, 18d–18f; migração 274; `table_reserve_sheet.dart`, `table_choose_screen.dart`, `core/table/table_draft.dart`): **18** popup «Reservar mesa» 22 + «Restaurante, cidade» 13, as linhas «Dia ›» e «Hora ›» (abrem no mesmo popup o calendário e a roda só com as horas em que está aberto), «QUANTAS PESSOAS?» com «−» / «+» 44 e «Contigo. Mais ou menos.», «QUEM PAGA?» «Pago eu» / «Cada um o seu» (pílulas 38), a caixa verde 50 «Criamos o evento «Jantar na …»» e «Juntar a um evento que já tenho ›» (**21**, no mesmo popup: os eventos que organizo e vêm aí, o visto no escolhido, «Juntar ao …» e «Criar um evento novo» cinzento), «Continuar». **16b**: na página do restaurante, a caixa verde 50 «Sex 9 jan 20:30, 6 pessoas / Pagas tu: escolhe os 6 menus» com «Mudar» 32 e, na aba Menus, cada menu com o «−» / «+» 36; a barra «6 DE 6 MENUS» + o valor e «Continuar» (com «Pago eu», «Faltam N menus» até serem todos). **16b′** nos grupos: a caixa «Para N pessoas, menus de grupo» e «MENUS DE GRUPO». **17**: a página com o restaurante no topo, os 3 passos, um menu de cada vez com os extras só dele (o que vem incluído numa pílula suave «Incluído, N» ou «À discrição») e «ALERGIAS OU INTOLERÂNCIAS» (o teu à parte, os outros juntos, «Nenhuma» na pílula verde 100); **17e** «Para dividir»; **20** «Está tudo?» com «O TEU», «PARA DIVIDIR», os totais, «TOTAL» 28 com a taxa incluída e «Pagar» + «Pagar mais tarde»; **20′** antes dos 60 dias, «Guardar e reservar». **A mesa só se reserva no fim**, de uma vez (`reserve_table`): com lugar e abaixo dos grupos fica **«Confirmada»**; nos grupos e nos restaurantes que ainda não puseram os **Lugares** (Disponibilidade: lugares, pessoas por hora, tempo de mesa, «Grupos só com menu de grupo»), **«Pedido enviado»** e o restaurante aceita. O fim: **18d** paga (mascote a piscar o olho, «Convidar» + «Ver reserva»), **18d′** por pagar (página com o «×», «Pagar agora», «Convidar», «Ver reserva»), **18d″** cada um o seu («OS OUTROS» com a barra), **18e** / **18e′** sem pagar ou à espera («E AGORA» com os passos numerados); depois, **18f** os avisos. **Em cima da hora** (pedido 2026-12-28, mockups 18‴, 20‴ e 18d‴): reserva-se até **30 min antes** (a roda de hoje só mostra as horas a partir daí, com «Reserva-se até 30 min antes: hoje, a partir das 19:45.»); com **menos de 2 dias** para o jantar, quem reserva **paga já** — no 20 a caixa amarela suave «O jantar é hoje: pagas já» / «A mesa fica guardada 15 min, até às 19:27. Sem pagamento, fica livre.», sem «Pagar mais tarde» e «Guardada até às 19:27» por baixo de «Pagar»; se fechar o pagamento, o **18d‴** «Mesa guardada» (estado «Guardada» na pílula amarela e só «Pagar agora»); sem pagamento em 15 min, a mesa liberta-se («Mesa libertada»). Os outros pagam **até 2 h antes**. Cancelar: pago a menos de 48 h do jantar, 20 % ficam logo para o restaurante; **a menos de 24 h do jantar já não há reembolso**. «Hoje» e «Amanhã» no lugar do dia.
- **«Ver reserva» e cancelar** (pedido 2026-12-27, mockups 28a e 28b): cancela-se **só na página da reserva**, que abre de «Ver reserva» (Reservas, aba Reservas do painel e o cartão da conversa). Em cima a linha do restaurante (seta, logótipo 52, nome 16 e «dia hora, pessoas» 13); «A reserva» 28 (convidado: «A tua reserva») e o evento 13; o estado numa pílula suave com a data e os **4 passos**; **organizador:** «A RESERVA» (dia, pessoas, quem paga, pagar até), «PAGAMENTOS» (pago, por pagar) e «MAIS» (quem já escolheu e pagou, mensagem, como chegar); **convidado:** «A TUA PARTE» (cada menu e extra, «Pagaste» e «Inclui X € de taxa de serviço»), «MAIS» (o teu menu, mensagem, como chegar). Por baixo dos pagamentos (organizador) e da tua parte (convidado), **«Ver o recibo»** com contorno 44 a toda a largura (pedido 2026-12-27). No fim, **«Cancelar reserva»** / **«Cancelar a minha parte»** com contorno vermelho escuro `#9A3B27` 44 a toda a largura e, por baixo, a nota 13 ao centro com o prazo das 48 h e os 20 % do restaurante; abre o popup de cancelar (28). O convidado só cancela a sua parte: os outros vão na mesma.
- **Reserva cancelada ou saída por falta de pagamento** (pedido 2026-12-27, mockups 24 e 35): quando ninguém pagou até 2 dias antes e a reserva cancela (24, o organizador), ou um convidado não pagou a sua parte e sai do jantar (35), **recebe-se uma notificação no telemóvel e na app** e o popup («Reserva cancelada» / «Saíste do jantar»: a mascote triste, o resumo com «Cobrado 0 €» e os botões) **aparece logo ao abrir a app**, por cima da primeira página, uma só vez.
- **Restaurante: papéis, mesas e cozinha** (pedidos do Rafael, 2026-12-27, secção «Parceiro · Mesas e cozinha» do canvas; telemóvel e tablet): **três papéis** — **Dono** (tudo), **Sala** (Hoje, Mesas, Pedidos e as contas; os Ganhos só se o dono der a permissão) e **Cozinha** (Pedidos, Reservas de hoje com o «Para a cozinha», Esgotado). Navbar da Sala: Hoje, Mesas, Pedidos; da Cozinha: Pedidos, Reservas, Esgotado. **Equipa** (dono): quem está com o papel numa pílula suave, convites por aceitar e «Convidar para a equipa» (popup: email, papel e o que pode fazer — fechar contas, «Ficou por pagar», ver os Ganhos, mudar menus e esgotados); o empregado recebe o email e entra na página «Entrar na Tasca do Bairro»; nunca vê planos, dados bancários nem a equipa. **Pedidos à mesa (cozinha):** um cartão por pedido (o mais antigo primeiro, 4 lado a lado no tablet) com a mesa e quem é, há quanto tempo («Novo»; amarelo depois de 10 min), os pratos com o que incluem, as alergias a vermelho suave e «Feito»; «Pedir mais» é outro cartão. **Pedidos da Sala:** na cozinha, prontos para levar («Servido») e servidos. **Mesas:** quadrados com o número, os lugares e o estado (Livre, A comer verde 50, Reservada azul suave, A pagar amarelo suave) e os filtros Todas / Ocupadas / Livres; tocar abre **a mesa** — quem está e se pagou, os pedidos com o estado, «Juntar à conta» (popup do menu com quantidades e «Para a pessoa» / «Para dividir»), a conta da mesa com o que falta, **«Pago em dinheiro»** e **«Pago no multibanco»** (o terminal do restaurante; popup «Pago no restaurante» com a forma, quanto e quem) e **«Ficou por pagar»** (contorno vermelho escuro; popup com quanto, o que aconteceu e «Avisar»), e «Fechar a conta», apagado até estar tudo pago ou marcado. **Pago no restaurante — regra** (pedido do Rafael, 2026-12-27): quando o cliente paga em dinheiro ou no multibanco, **o cliente não paga a taxa de serviço** (4 % + 1 € só se cobra a quem paga na app); **o restaurante paga a taxa do plano** (Starter 1 € + 4 %; pagos 2 % + 0,50 €) **se a venda veio da À Nossa!** (reserva, QR da mesa ou pedido pela app), na **fatura do mês** (Ganhos › Faturas), que sai do pagamento seguinte — **mesmo com um vale por usar** (os vales só valem nos pagamentos feitos na app); **sem passar pela app** (entrou sem reserva, pediu ao empregado), não fica na À Nossa! e não há taxa. **QR das mesas** (só o dono): o QR de cada mesa para descarregar, «Juntar mesa» (número, lugares, onde fica) e «Descarregar todos (PDF)»; **os QR das mesas contam como convites**. **Convite do restaurante:** o QR e o link; cada conta nova (pelo link, pelo QR do restaurante ou pelo QR de uma mesa) que faz o primeiro pagamento dá **1 vale de 30 dias que tira a comissão toda de uma venda paga na app** (nunca nas pagas em dinheiro ou no multibanco) (a percentagem e o valor fixo; a publicidade paga-se); os vales em linhas com «Por usar» / «Usado». **Lugares e horário:** mesas e lugares, pessoas por hora, quanto tempo fica uma mesa (pílulas), o horário por dias (popup com os turnos) e os dias fechados (popup com o calendário e as reservas que já há nesse dia). **Esgotado hoje:** a cozinha desliga menus e extras, que voltam sozinhos no dia seguinte; o cliente vê-os apagados com «Esgotado hoje». **Na reserva (29):** «Chegaram às 20:32, mesa 12» quando leem o QR; «Cancelou a sua parte» com os 20 % menos a taxa; o «Para dividir» que saiu por ninguém o pagar. **Outro dia:** popup com o dia de agora e o pedido, porquê, se há lugar e «Recusar» + «Aceitar». **Avaliações:** a nota e as barras, «Por responder» / «Respondidas» e responder ali. **A tua publicidade:** os dias usados no mês, os números e cada dia. **Notificações do restaurante:** pedidos à mesa, conta paga, «cancelou a sua parte», avaliações, vales, teto, «Para dividir» que saiu e «Ficou por pagar». **Tablet** (1194 × 834; restaurante e cliente): as mesmas peças e tamanhos, margens 48 dos lados, a navbar ao centro (480 a 560 de largura) e as páginas em duas colunas (mesa, conta, Início, semana, Ganhos, perfil do restaurante) ou em grelha (pedidos 4 por linha, mesas 6, cartões do Explorar 3); os popups grandes ficam ao centro com 720 de largura.
- **Comprovativo e faturas — regra** (pedido do Rafael, 2026-12-27, mockups 41f, 41f′, 41g, 41h, 41h′, 18c, 28a, 28b, 29c, 40 e P2): **quem passa a fatura da refeição é o restaurante**, no programa de faturação dele; **a À Nossa! passa a da taxa de serviço** ao cliente (e a do plano ao restaurante, na fatura do mês). Nos popups de pagar (41f, 18c), por baixo dos métodos, a linha **«NIF na fatura ›»** («Sem NIF» ou o número), que abre no mesmo popup o passo **«NIF na fatura»** (41f′: o NIF, «Guardar para a próxima», a nota «A Tasca do Bairro põe-no na fatura da refeição e a À Nossa! na da taxa de serviço.», «Usar este NIF» verde e, por baixo, «Sem NIF» 14 cinzento ao centro; sem «Voltar»). Os botões «Ver o recibo» passam a **«Ver comprovativo»** e abrem o **«Comprovativo»** (41h): a linha do restaurante, «O QUE PAGASTE» com «Total da refeição», «PAGASTE» + o total 20 e «Inclui X € de taxa de serviço», «PAGAMENTO» (como, quando, referência, NIF), **«FATURAS»** («Fatura da refeição», «A Tasca do Bairro passa-a com o teu NIF.»; «Fatura da taxa de serviço», «Da À Nossa!, FT …» com o ícone de descarregar), a caixa azul suave «Não é uma fatura» e «Descarregar PDF» na barra fixa; o **PDF** (41h′, A4) tem o mesmo e «Este documento não é uma fatura.». **A fatura da taxa de serviço** (41h″, PDF A4, da À Nossa!) é uma **fatura-recibo** (FR, com ATCUD e o QR) para o NIF do cliente: «Taxa de serviço» com o pagamento e o restaurante por baixo, sem IVA, IVA a 23 % e o total (já pago, com quando e como), a nota «Esta fatura é só da taxa de serviço da À Nossa!. A fatura da refeição (X €) é passada pelo restaurante.» e, em baixo, «Processado por programa certificado n.º …/AT»; sai do programa de faturação certificado da À Nossa!, sozinha a cada pagamento. Nunca se chama «recibo» (em Portugal é um documento fiscal). **No restaurante** (29c, 40, P2), quem pagou leva «Pago na app» e, numa linha própria, **«NIF 245 123 456» 13 negrito com o ícone de copiar verde 18** (toca-se para copiar o número; sem NIF, «sem NIF» na meta), e a nota «Passa a fatura de cada um no teu programa, com o NIF dele e sem a taxa de serviço» (na mesa, por baixo de «QUEM ESTÁ»); o extrato do parceiro é «Descarregar o extrato».
- **Conta, ajuda e avaliações do cliente** (pedido do Rafael, 2026-12-27, secção «Cliente · conta, ajuda e avaliações» do canvas): **Avaliar** (do «Avaliar» da conta paga e da reserva concluída): a linha do restaurante em cima, «Como correu?» 28, **4 critérios** — Comida, Atendimento, Ambiente, Qualidade e preço — com 5 estrelas verdes cada, a **nota geral** (a média) numa caixa `#F2F2F2`, o comentário (opcional, até 1000) e as fotos (quadrados 76); «Publicar avaliação» na barra fixa. **Ativar a conta** (web, depois de pagar sem conta): a mascote contente, o mesmo email (não se muda), a palavra-passe, os 18 anos e «Criar conta» (ou Apple / Google). **Explorar perto de um restaurante com mesas:** a caixa branca com seta (`HeroLineCard`) «Estás na Tasca do Bairro?» com o QR num quadrado verde 32. **Sessões e dispositivos** (Definições): este aparelho, as outras com «Terminar», «Terminar todas as outras» com contorno vermelho e o aviso de sessão nova (popup com a mascote surpresa, «Não fui eu» + «Fui eu»). **Entrada:** «Não sou um robô» depois de 3 tentativas falhadas; parada 15 min depois de 5, com «Mudar a palavra-passe». **Os teus dados:** pedir uma cópia (link no email em até 48 h, dura 7 dias) e «Apagar a conta» (popup: 30 dias para voltar atrás, as reservas por vir, escrever APAGAR). **Falar com a equipa:** «Novo pedido» (popup: sobre o quê, qual reserva, o texto e os anexos), os abertos e os resolvidos com o estado numa pílula suave, a conversa e «Ficou resolvido?» (fecha em 7 dias, reabre até 30). **Livro de Reclamações** (app e site) e o **aviso de cookies** na web (necessários sempre; os outros só com o sim).
- **Vários restaurantes numa conta** (pedido do Rafael, 2026-12-27): o logótipo e o nome do topo do Início abrem o popup **«Os teus negócios»** («Todos os negócios», cada um com o visto no escolhido, «Juntar restaurante» com contorno 44). **«Todos os negócios»:** «RECEBIDO EM <MÊS>, O GRUPO» na caixa verde 50, «HOJE» com uma linha por restaurante (foto quadrada 52, reservas, pessoas e mesas a comer), «PARA FAZER» de todos e «ESTE MÊS, POR RESTAURANTE» (recebido e nota). **«Juntar restaurante»** (popup): nome, morada, «COPIAR DE (OPCIONAL)» com uma pílula por negócio e «Nenhum», e o que se copia desse (menus e extras, horário e lugares, dados do negócio e IBAN). Cada restaurante tem a sua página, equipa, plano, vales e verificação; a equipa só vê os restaurantes para onde foi convidada.
- **Menus por dar** (pedido 2026-12-27): só na **aba Convidados** do organizador («Menus da mesa» das reservas saiu); **uma linha por menu igual** («Menu Tasca, 3 por dar») com o «−» / «+» para escolher quantos se dão e «Dar a…» (abre o «Para quem é?»), e «Dar os N de uma vez»; cada convidado em «VÃO» diz o menu que tem ou «Sem menu». Na app (migração 276, `features/guests/widgets/menu_gifts.dart`): «MENUS POR DAR» logo a seguir aos filtros, antes de «VÃO» e «POR RESPONDER»; «Com menu» / «Sem menu» em quem vai (também ao filtrar e pesquisar); «Dar N menus» no «Para fazer» do Resumo e «MENUS, N por dar» nos Números, que abrem a aba Convidados; o popup «Para quem é?» com o logótipo oficial do WhatsApp e «Dar a <nome>»; no convidado, «O teu menu» no «Para fazer» (abre as alergias e as bebidas e sobremesas); o link `/menu/<código>` e o menu dado em ecrã inteiro ao abrir a app, uma vez («<Nome> pagou-te o Menu Criança», sem artigo).
- **Escolhas em linhas — regra** (pedido do Rafael, 2026-12-27, mockups 44, 44a–c, P3, P15b, «Reservar mesa» e «Juntar restaurante»): **nas páginas**, uma escolha que pode crescer (secções, menus, zonas, papéis, negócios) ou que abre um seletor (dia, hora) é uma **linha como as das Definições** — nome 16 negrito à esquerda, o valor 14 `#57534E` e a seta à direita, altura 56, a linha fina por cima e por baixo, sem caixa — que abre o **popup com a lista**: uma linha por opção (nome 16, meta 13, o círculo à direita com o visto verde na escolhida; **quando se pode escolher mais do que uma, o visto vai num quadrado 24 com cantos 6** e o botão diz quantas, «Guardar, 2 menus»; a linha da página mostra os nomes ou «2 menus»). **Escolhem-se várias** (pedido 2026-12-27): as secções de um extra (44a), os menus onde vem incluído (44b, 44c), os extras do menu de grupo (42″), os papéis de uma pessoa da equipa (P15b, fica com o que todos os papéis podem fazer) e de que restaurantes se copia ao juntar outro (cada coisa copiada diz «Do <restaurante> ›»; sem nenhum, começa-se do zero). **Uma só:** zona da mesa (P3), dia e hora, «+ Novo …» no fim e «Editar …» verde 14 à direita do título; a explicação vai no popup, não por baixo da linha. **Primeiro o que se escreve** (foto, nome, preço) **e depois as escolhas juntas.** **Dentro de um popup** não se abre outro: a lista fica no próprio popup, com o mesmo desenho (P3 «Onde fica», P15b «Papel», «Copiar de»). **Pílulas a dividir a largura só para 2 ou 3 opções fixas** («pessoa / peça», «Pago eu / Cada um o seu»).
- **Secções dos extras** (pedido 2026-12-27, mockups 44′ e 44″): **Entradas, Bebidas e Sobremesas** ficam sempre (todos os restaurantes começam com elas; não se apagam, ao deslizar só o lápis; **vazias não aparecem aos clientes**); «Outros» saiu — o restaurante cria as suas («+ Nova secção», popup «Nova secção» com o nome, p.ex. «Petiscos para partilhar») e muda o nome ou apaga-as em «Editar secções» (ao apagar uma com extras, escolhe para que secção passam). Aparecem em «Menus e preços», nos extras do cliente (abas do 17b) e nos popups de escolher extras.
- **Menus de grupo** (pedido do Rafael, 2026-12-27, mockups 42, 42″, 43, 44 e 16b′): em «Editar menu» e «Novo menu», a secção **GRUPOS** com «Menu de grupo» (interruptor) e a frase «Para grupos a partir de 9 pessoas, como nos **Lugares ›**» — **o grupo define-se uma só vez, nos Lugares** («Aceitas tu a partir de», 9 por omissão; na app, até haver a página «Lugares e horário», é a primeira linha da página Disponibilidade, «LUGARES», com o «−» / «+»), e vale para todos os menus; o link leva lá para o mudar; ligado, mais para dentro com o traço verde 100 à esquerda: **«Só para grupos»** (ligado, só os grupos veem este menu; desligado, aparece a todos e os grupos veem o preço de grupo), **«PREÇO PARA GRUPOS (OPCIONAL)»** por pessoa (vazio, o preço de sempre) e a linha **«Inclui também ›»** (o resumo, p.ex. «Pão e azeitonas, jarro de sangria»), que abre o popup «Juntar ao menu de grupo» (42″: os extras por secção com a foto, o preço 16 negrito e o quadrado, «+ Novo extra» e «Juntar N extras»). **Reduzir** (42‴): a linha «Menu de grupo» leva a seta ⌃ ao lado do interruptor; ao ligar abre sozinha, e reduzida mostra o resumo («A partir de 9, 20 € por pessoa, 2 extras incluídos») com ⌄. No extra (44), «Só nos menus de grupo ›» diz em que menus de grupo vem incluído. Na reserva de um grupo (16b′), «Para N pessoas, menus de grupo», os menus com o preço de grupo e «+ <extras>, só nos grupos» verde 900 13.
- **Partes das secções** (pedido 2026-12-27, mockup 44a): cada secção pode ter **partes** (Bebidas: Vinhos, Cervejas, Sumos e águas; Entradas: Couvert, Frias, Quentes; Sobremesas: Da casa, Fruta, Gelados; e as das secções criadas), com «+ Nova parte». No popup da secção, cada secção com partes tem a seta › (fechada, a meta diz as partes) / ⌄ (aberta, as partes mais para dentro, 28); escolhe-se **a secção toda** (o quadrado dela) **ou só uma parte** — então o quadrado da secção fica a meio (verde 100 com o traço verde 900) e a meta diz «Só Vinhos, 1 de 3»; a linha do 44 mostra «Bebidas › Vinhos». Em «Menus e preços» as partes aparecem como subtítulos 13 negrito `#57534E` dentro da secção (os extras sem parte em cima).
- **Inclui e não inclui** (pedido 2026-12-27, mockups 42, 42a, 42b, 43, 08b, 08b′): no menu são **duas linhas** («O que inclui ›», «Não inclui ›») com o resumo («Prato do dia, vinho e café»; vazio «Nada ainda» / «Opcional») que abrem o popup: as linhas escritas («Prato do dia», «Escrito por ti», sem foto) e os extras ou secções inteiras («Dos teus extras, bebidas, vinhos», «A secção toda»), cada um com «×», e por baixo **«+ Juntar extra»** (abre o popup dos extras, como o 42″) e **«+ Escrever linha»** (só então aparece a caixa de escrever) e «Guardar». Os extras do «Não inclui» o cliente junta à parte, com o preço. Sem extras ainda (08b′), «+ Juntar extra» abre o popup com «Ainda sem extras» e só «+ Novo extra» (fica no menu e nos extras). No primeiro menu (08b) não há GRUPOS nem Custo.
- **Custo e margem** (pedido 2026-12-27, mockup 42c): no menu e no extra, a linha **«Custo (só tu vês) ›»** («4,54 € por dose, 71 %»; vazio «Opcional») abre a **página «Custo do menu»** / «Custo do extra»: o custo por dose 28 e a margem numa pílula suave, «Vendes a 18 € (15,93 € sem IVA), ganhas 11,39 € por dose»; **«MARGEM QUE QUERES»** com «− 75 % +» e a caixa verde 50 «Para 75 %, vende a 20,50 €» («Com IVA. Ganhas 13,60 € por dose.») e «Usar 20,50 €» verde 32 (muda o preço do menu); «INGREDIENTES» (nome 16, «14,00 € por kg, 180 g» 13, o custo 16 negrito e a seta; toca-se para editar) e «+ Juntar ingrediente» com contorno 36. **A margem é sem IVA** — a taxa intermédia na comida, no café, na água e nos sumos, e a normal nas bebidas com álcool e nos refrigerantes: nas Bebidas, o extra tem a linha **«Que bebida é? ›»** (obrigatória; mockup 44), que abre o popup **«Que bebida é?»** (44d): «Com álcool» (vinho, cerveja, sangria, cocktails, licores, café com álcool, 23 %), «Refrigerante» (Coca-Cola, Sumol, Ice Tea, 7Up, Fanta, energéticas, 23 %) e «Outra bebida» (água com ou sem gás, sumo natural, néctar, café, chá, leite, 13 %), a nota «Na dúvida, vê como está no teu programa de faturação: tem de ser igual.» e «Guardar»; a escolha vem já sugerida pelo nome e o restaurante confirma; em «Menus e preços», a bebida sem tipo leva a pílula suave amarela «Escolher o tipo de bebida» (mockup 08); a região sai do código postal (Continente 13 / 23 %, Madeira 12 / 22 %, Açores 9 / 16 %); o restaurante nunca escreve uma percentagem: (preço sem IVA − custo) ÷ preço sem IVA; o preço sugerido arredonda aos 0,50 € e já leva o IVA. A taxa da À Nossa! não entra (sai em cada pagamento, vê-se nos Ganhos). Mudar o preço de um ingrediente muda-o em todos os menus e extras que o usam.
- **Reduzir — só com mais de um** (pedido 2026-12-27, mockups 08, 42‴): listas que crescem (as secções e os menus em «Menus e preços», o «Menu de grupo» ligado) levam a seta ⌃ / ⌄ à direita do título para reduzir; **com um só elemento, mostra-se esse e não há seta.**
- **Deslizar para editar ou apagar — regra** (pedido do Rafael, 2026-12-27, mockups 08, 42c, 44″, 44‴, P3 «Editar zonas» e a aba Convidados): nas listas do que a pessoa criou — menus, pratos, extras, secções, partes, ingredientes, zonas, papéis e, no organizador, convidados, momentos do programa e presentes — **desliza-se a linha para a esquerda** e aparecem **dois quadrados** (60 de largura, a altura da linha menos 6 em cima e em baixo, cantos 6, 6 entre eles): o **lápis** preto 22 em `#F2F2F2` (editar, abre a página ou o popup de sempre) e o **caixote** branco 22 em vermelho escuro `#9A3B27` (apagar). O que **fica sempre** (Entradas, Bebidas, Sobremesas, tu próprio na lista) só tem o lápis. **Tocar na linha abre sempre a página ou o popup de editar, com o apagar lá dentro** (para quem não desliza): a barra fixa com «Apagar …» com contorno vermelho + «Guardar» verde (o mesmo do «Editar menu» e do extra); os popups de criar (nova secção, nova parte, nova zona, novo papel) abrem já preenchidos, com «Apagar …» + «Guardar» em vez de «Criar»; o que fica sempre só tem «Guardar». **Apagar pergunta sempre outra vez** (pedido 2026-12-27, mockup 42e; manda sobre o «Desfazer em vez de Tens a certeza» para estas listas): o popup «Apagar o Menu Tasca?» 22, «Deixa de aparecer na tua página e às mesas. Não dá para voltar atrás.» 13, numa caixa `#F2F2F2` o que acontece (reservas com ele ficam como estão, os extras que inclui ficam nos extras…) e «Manter» com contorno + «Apagar» vermelho escuro `#9A3B27`; **sem escrever nada** (o «escrever APAGAR» fica só para apagar a conta). **Onde é tirar de uma lista** (o «O que inclui», «Inclui também» dos grupos, os extras escolhidos) **fica o «×»**, que é mais rápido. **Tudo o que se cria edita-se e apaga-se**, e a edição usa sempre a página ou o popup que já existe (p.ex. a linha da ementa lida abre o «Editar menu» ou o extra já preenchidos).
- **Fotos dos menus e extras ao topo da primeira linha** (pedido do Rafael, 2027-01-02): nas linhas de menus, pratos, entradas, bebidas e sobremesas (página do restaurante, reservar mesa, menu aberto, mesa, «Mudar o menu», «Menus e preços»), a foto fica ao nível do nome (o topo da foto 2 abaixo do topo da linha) e não ao centro; o que está à direita (preço, «−» / «+», pílula, seta) continua ao centro da linha (`TopPhotoRow`, `shared/widgets/top_photo_row.dart`).
- **Fotos de pessoas com sombra** (pedido 2026-12-27): as fotos de pessoas (também as pequenas sobrepostas) levam uma sombra suave curta; os ícones dos tipos de comida e as fotos dos menus e extras levam a sombra das fotos.
- **Notificações** (popup, mockup 2026-11-30): «Notificações» 22 e
  «Marcar como lidas» 14 à direita; abas «Todas» / «Por ler»; «Avisos no
  telemóvel» numa caixa `#F2F2F2` cantos 6 com o sino e «Ativar»; grupos
  «HOJE» / «ESTA SEMANA» / «ANTES» grossos 22; cada uma com a foto redonda
  44 (ou o ícone num círculo cinzento), o ponto preto à esquerda por ler, o
  texto 14 com o nome a negrito, a hora 12 e o botão 32 com cantos 6 à
  direita («Pagar» e «Ver» do amigo que está lá a verde; o resto com
  contorno).

---

## 1. Cores

| Uso | Cor | Token |
|---|---|---|
| Fundo de **todas** as páginas | **`#FFFFFF` branco** (regra do Rafael, 2026-11-30; antes `#F2F2F2`) | `AppTheme.background`, `AppBackground.*`, `FlowTint` |
| Caixas cinzentas dentro de páginas e popups (grupos, rodas, quadrado do QR, resumos dos popups) | `#F2F2F2` | `AppTheme.inset` |
| Cartões, barras, popups | `#FFFFFF` **com a linha fina `#E3E3E3`** (no fundo branco, sem ela não se veem — 2026-11-30); destaques com a linha preta 1,5 | `softCard`, `AppTheme.line` |
| Linha entre **secções diferentes** | `#CFCFCF`, **2 px** | `AppTheme.sectionLine` |
| Linha entre elementos **da mesma secção** (linhas de uma lista) | `#E3E3E3`, 1 px | `AppTheme.line` |
| Texto principal | `#171713` | `AppTheme.ink` |
| Texto secundário / ícones inativos | `#57534E` | `AppTheme.inkMuted` |
| Verde da marca | `#4F6B4A` | `AppTheme.accentOliveDark` |
| Etiquetas (todas, também «sucesso» e por cima das fotos) | **fundo verde-oliva `#4F6B4A`, texto branco** (pedido 2026-12-07; antes preto `#171713`) | `KitTag`, `InfoTag`, `PhotoPill`, `StatusPill` |
| Alerta pendente (linha) | `#F2A01B` | `AlertTone.pending` |
| Alerta urgente (linha) | `#C8553D` | `AlertTone.urgent` |
| Alerta de convite (linha) | `#4F6B4A` | `AlertTone.invite` |
| Quadrado de ícone | fundo `#E6E6E6`, ícone `#3A3733` | — |
| Pílula ativa da navbar | `#EBEBEB` | — |
| Erro / recusado | `#C8553D` | `AppStatusColors.declined` |
| Barra de progresso | `#A9C79A` (verde clarinho, pedido 2026-11-21) | `AppTheme.progress` |

**Botões principais verde-oliva desde 2026-12-07 (§0)**; antes pretos `#171713` (`AppTheme.action`; pedido
2026-11-28 à noite: «muda para preto os botões principais novamente» —
desfaz o verde da tarde). **Fundo branco, pílulas pretas com o texto
branco** (regra 2026-11-30): etiquetas pretas; filtros brancos com a linha
preta 1,5 e o escolhido **verde** `#4F6B4A`. O verde fica para o visto de verificado, a
escolha nos popups e as barras de progresso (verde clarinho, §6).

## 2. Botões

- **Principal:** fundo preto `#171713` (`AppTheme.action`), texto branco
  (pedido 2026-11-28: voltou ao preto).
- **Secundário:** fundo branco, contorno preto 1,5 px, texto preto.
- Sempre em **pílula** (`StadiumBorder`).
- **Ao carregar, encolhem para 0,97** e voltam em 150 ms (ease-out), sem
  ressalto; parados com «reduzir movimento» (skill `animacoes`, pedido
  2026-11-25). Os botões da app já o fazem (`SnappyTap`); os do Material vão
  sempre dentro de `PressScale` (`shared/widgets/press_scale.dart`).
- Altura: **52** a toda a largura; **44** dentro de cartões; **36** nas linhas
  de lista ("A seguir", "Ver evento"); **34** nas respostas rápidas.
- Texto: 15 negrito (52), 14 negrito (44), 13 negrito (36/34).
- **Botão redondo** (voltar, sino, conversa, partilhar, favorito,
  definições, ⋯, fechar «×»): **círculo preto `#171713` 44 com o ícone
  branco e sólido 20** (Heroicons Solid), sem sombra. **Em toda a app**
  (organizador, parceiro e convidado): nas páginas, sobre fotos e nos popups
  — nunca branco, cinzento ou translúcido (pedido do Rafael, 2026-11-21).
  Contador por cima (p. ex. mensagens por ler, notificações): pílula branca
  20 com o número 12 negrito preto e aro preto 2 (`CountBadge` / `WithCount`,
  `shared/widgets/count_badge.dart`) — o **sino** de notificações é sempre
  este botão preto, com o número por ler (nunca um ponto); o mesmo contador
  vai na navbar («Mensagens»); os contadores voltam a ler-se sozinhos
  (pedido 2026-11-23).
- "+" de criar: círculo preto 44, "+" branco.

## 3. Letra

**Regra do mesmo tamanho:** cada tipo de texto tem **um só tamanho e um só
peso em toda a app** (organizador, parceiro e convidado), os da tabela
abaixo. O título de um cartão de evento é 19 no Descobrir, em "Os meus
eventos", no perfil de um amigo e em qualquer outro sítio; uma linha de lista
é 16 em todas as listas; a meta é 13 em todo o lado; e assim por diante. Não
há tamanhos intermédios (12,5, 13,5, 17…). Antes de escrever um tamanho,
ver nesta tabela qual é o do elemento.

**Maiúscula:** o título dos cartões e linhas de eventos começa sempre com
letra maiúscula, mesmo que o organizador o tenha escrito em minúscula
(`capFirst` em `shared/text_case.dart`).

- Família: **Louis George Café** (só fina 300, normal 400, negrito 700).
  - `w500`/`w600` = normal (mapeado no `pubspec.yaml`); `w700`+ = negrito.
  - Nunca usar a fina (300).
- **Títulos sempre a negrito (w700); o resto normal (w600)** (pedido
  2026-11-24: «os titulos a bold»; desfaz a Regular do #640).

| Elemento | Tamanho | Peso |
|---|---|---|
| Título de página ("Eventos", "Perfil", "Mensagens") — à esquerda | 28 | negrito |
| Título de secção ("Os meus eventos", "Descobrir", "Pacotes") | 22 | negrito |
| Ação da secção ("Ver todos (3)") | 14 | negrito, verde |
| Nome no cartão de perfil | 20 | negrito |
| Título de cartão de evento/parceiro | 19 | negrito |
| Título de linha de lista (nome, conversa, pacote) | 16 | negrito |
| Corpo / descrição | 14 | normal (justificado nas descrições) |
| Mensagem (bolha) | 15 | normal |
| Subtítulo / meta (data, local, "Vai a 2 eventos") | 13 | normal, `#57534E` |
| Etiqueta / chip | 12 | negrito |
| Título de grupo em maiúsculas ("HOJE", "CONTA") | 12, espaçamento 2 | negrito, `#57534E` |
| Texto da navbar | 11 | negrito |

**Caixas de escrever** (pedido 2026-11-28): **brancas com a linha preta
1,5** `#171713` — nunca o fundo cinzento `#F2F2F2` (tema
`inputDecorationTheme`, `FlowField`, pesquisa, caixas dos popups); a linha
fica com 2 ao escrever e vermelha no erro.

**Páginas de primeiro contacto** (onboarding e páginas/estados públicos —
`shared/widgets/onb_kit.dart` e `shared/widgets/public_state.dart`:
boas-vindas, convites, `/juntar`, RSVP, verificar email, erros): letra maior,
mais acolhedora. Só nestes ecrãs — e em mais lado nenhum — vale esta escala
(pedido do Rafael, 2026-11-16): título **32**, texto/subtítulo **17**, título
de grupo/eyebrow **13**, botões **17** (altura **56**). O 32 e o 17 são
exceções conscientes à regra «sem tamanhos intermédios», limitadas a estes
ecrãs. O resto da app mantém a tabela acima. Os **fluxos novos** (boas-vindas,
conta, criar evento e parceiro, §6.9) usam o título **54** por baixo do
conteúdo, a frase **19** e o botão **64** com a seta (texto 19, círculo 46).

## 4. Espaços e formas

- Margem lateral das páginas: **20** (`AppTheme.screenMargin`). A navbar e as
  barras flutuantes usam a mesma: **têm sempre a largura das caixas de
  conteúdo**. Os popups não: encostam aos lados e ao fundo (§6.1).
- **Sem caixas brancas nas listas** (pedido do Rafael, 2026-11-21): o
  conteúdo fica direto no fundo `#F2F2F2`. **Linha mais grossa (2 px
  `#CFCFCF`) entre secções diferentes** — os títulos de secção e de grupo já
  a trazem (`KitSection`, `KitCaps`, `V2Caps`, `SectionTitle`) — e **linha
  fina (1 px `#E3E3E3`) entre elementos da mesma secção**. Sem espaço a mais
  por baixo de um grupo: 12 até à linha, 16 da linha ao título.
- **Logo a seguir a uma caixa branca de destaque não há linha**
  (`KitCaps(line: false)`).
- **Grupos de linhas** (listas, definições, «Mais»): sem caixa e sem
  interior lateral — as linhas alinham com a margem 20 (`KitGroup`,
  `V2Group`, `SettingsGroup`).
- **Cartões com foto — eventos e parceiros** (pedido do Rafael,
  2026-11-22; `PhotoCard`, `shared/widgets/photo_card.dart`, em toda a
  app: «Os meus eventos», Descobrir, perfil de amigos, Parceiros,
  parceiros em destaque): **sem caixa e sem sombra** — o texto fica direto
  no fundo `#F2F2F2`; foto **150** com os **quatro cantos redondos (22)**,
  **até à linha da moldura** em cima e dos lados (proposta B do mockup «Foto
  até à linha», 2026-11-22) — o texto, o rodapé e a tarefa ficam 12 da
  linha e 8 em baixo;
  por cima da foto a etiqueta à esquerda («Novo», «Organizas»,
  «Convidado» — **nunca «Em destaque»**, que já é o título da secção) e uma pílula branca à direita (nota, dia);
  círculo **44** com aro branco 3 a sobrepor o canto de baixo da foto
  (logótipo do parceiro; nos eventos, a **foto de quem criou o evento**,
  ou as iniciais se não houver — pedido 2026-11-22); título **19** com os selos
  (§6) e a ação **sempre encostada à direita** (coração, partilhar), seja o
  nome curto ou comprido; meta **13**; divisória
  `#D9D9D9` e o rodapé — uma etiqueta à esquerda e, à direita, rótulo 9 +
  valor 16 **sem caixa nem linha** (`DESDE €900`, `ENTRADA Grátis`,
  `FALTAM 203 dias`, pedido 2026-11-22). **Empilhados na vertical**
  (Descobrir, lista de parceiros): uma **linha grossa 2 px `#CFCFCF`** entre
  cartões, 16 acima e abaixo (`CardsDivider`); nos carrosséis não há linha
  entre cartões. **Todos os cartões com foto** (eventos e parceiros, em
  todo o lado) vão numa **moldura** (forma A do mockup «Alerta com ação nos
  cartões», 2026-11-22; `PhotoCard.frameTone`): linha à volta do cartão,
  cantos 22, sem fundo — **cinzenta subtil 1 px `#E3E3E3`** sem nada por
  fazer; **1,5 da cor do tom** (amarelo / vermelho, §7) com coisas por
  fazer, com o brilho só na linha (para dentro). Nos carrosséis de eventos («Os meus eventos», perfil) **vê-se
  a ponta do cartão seguinte** (`SnapCarousel(peek: true)`, 86 % da
  largura); 16 a mais até «Descobrir».
  Os eventos já não levam as caixas de números
  (`MiniStats`) nem a barra de planeamento no cartão. **Exceção — «Os meus
  eventos»** (pedido do Rafael, 2026-11-22, mockup «Os meus eventos ·
  cartões brancos»): estes cartões têm **fundo branco** dentro da moldura
  (`PhotoCard(filled: true)`), em **duas linhas separadas** — «ORGANIZAS ·
  N» e «CONVIDADO · N», cada uma no seu carrossel. Os outros cartões
  (Descobrir, parceiros) ficam sem caixa; **nunca** sombra.
  - **Rodapé do parceiro** (no lugar de «Responde em ~1 h», por esta
    ordem): amigos que seguem («Ana e mais 2 seguem», com as fotos 20) ·
    «N eventos na À Nossa!» · «Responde em ~1 h» · «Desloca-se até X km» /
    «Todo o país» · e, sem nenhum destes, a etiqueta «Novo na À Nossa!»
    (pedido 2026-11-30: o rodapé nunca fica vazio).
  - **Quem confirmou** (pedido 2026-11-22, mockup «Quem vai nos eventos»,
    forma D; `AttendeesLine`): fotos 24 sobrepostas (como o «Seguido por»),
    **amigos primeiro e com o nome a negrito** — «**Ana e João** + 10
    confirmados»; sem amigos, «12 confirmados» com as fotos que se podem
    ver (só de quem segues ou tem perfil público, migração 214); ninguém
    ainda: três círculos cinzentos `#E0E0E0` com a forma das fotos (20 + aro
    2 da cor do fundo, sobrepostos) + «Sê o primeiro a ir!».
  - **Rodapé do evento:** **sempre as 3 fotos** (pedido 2026-11-22) —
    organizador: quem confirmou ou os 3 círculos cinzentos com «Ninguém
    respondeu ainda» / «Ainda sem convidados»; convidado: quem confirmou
    («**Ana** + 30 confirmados», migração 220) ou os círculos com «Ninguém
    confirmou ainda» — o que falta fazer vai na tarefa por baixo do rodapé
    (§7); Descobrir — quem confirmou (acima). Nos cartões brancos o aro das
    fotos é branco. **São sempre 3 círculos** (pedido 2026-11-23): as
    fotos de quem confirmou (amigos primeiro) e, se forem menos de 3, os
    que faltam ficam cinzentos `#E0E0E0`.
- **Outros cartões** (perfil, resumos): brancos, cantos 22,
  interior 18, com a sombra suave do §5 e **sem linha à volta**. A **linha
  preta 1,5 só no destaque dos painéis do evento** — convidado (o resumo
  «Faltam…», o «Agora» e «A tua resposta», §6.4) e organizador (o resumo e o
  «Agora», §6.5) — em mais lado nenhum (pedidos do Rafael, 2026-11-21).
- **«Para fazer» — sempre com um de três estados** (regra do Rafael,
  2026-11-21, para toda a app — organizador, parceiro e convidado): a
  **lista** das tarefas (com o número no título, «PARA FAZER · 2»); **feito**
  — estrela a piscar o olho + «Está tudo tratado» e o que ficou feito («Menus
  escolhidos e a tua parte paga.»); **ainda sem tarefas** — estrela a dormir
  + «Aparecem aqui as tuas tarefas» e o que vai aparecer («Menus para
  escolher e a tua parte para pagar.»). A secção nunca some sem explicação.
  (Se logo abaixo já houver outra estrela a dormir, esta vai sem estrela.)
- **Resumo do topo com o estado da pessoa** (toda a app): por baixo do
  número («Faltam N dias»), uma linha com o estado e a ação — «Vais com…» /
  «Vais só tu» + «Alterar» (contorno); «Não vais» + «Mudar» (preto). Quem
  disse que não vai vê o mesmo resumo, não uma caixa à parte.
- **Página para mudar uma resposta** (molde, mockup «A tua resposta»): voltar
  preto 44 · título 28 + subtítulo 13 · «VAIS?» com as opções num grupo
  (círculo verde com o visto na escolhida) · «QUEM VAI CONTIGO · N» com uma
  linha por pessoa (avatar 44, nome 16, meta 13 com alergias/idade/
  cadeirinha, «Editar» com contorno 36) · «+ Juntar alguém» com contorno 44 ·
  a nota 13 do prazo.
- **Listas com mais de 4 pessoas ou parceiros** (regra geral, pedido do
  Rafael, 2026-11-23): mostram 4 linhas e, no fim, as **fotos dos
  seguintes sobrepostas** (até 3, 28 com aro), «+X pessoas» (ou «+X
  pedidos», «+X parceiros») 14 negrito e «Ver todos» preto 36
  (`MoreFacesRow` + `kListPreview`, `shared/widgets/section_frame.dart`).
- Tudo o que se toca tem de parecer tocável: seta à direita ou botão (36,
  preto ou com contorno). Nunca texto verde como botão.
- Linha de definições: altura mínima 56, nome 16 negrito à esquerda, valor 14
  `#57534E` + seta à direita. **Sem ícones** nas linhas.
- Espaço entre título de secção e conteúdo: 12.
- **Cantos contínuos** (pedido do Rafael, 2026-11-26, prancheta «Cantos
  contínuos», B): os cantos redondos são contínuos, como no iPhone — a curva
  nasce aos poucos, sem «degrau». Os tamanhos não mudam (12, 16, 22, 35); só a
  forma. Na app: `ShapeDecoration(shape: RoundedSuperellipseBorder(...))` e
  `ClipRSuperellipse` em vez de `BoxDecoration(borderRadius)` / `ClipRRect` —
  cartões com foto, molduras e caixas de números, resumos, avisos, popups,
  navbar e barras. As pílulas (botões, filtros, etiquetas) e os círculos
  ficam iguais. Peças novas usam já a forma contínua.

## 5. Sombras

- **Sombra das fotos — regra** (pedido do Rafael, 2026-12-27: «a shadow fica
  como regra! na app toda», à maneira da Apple; `AppTheme.photoShadow`):
  `0 1 3 rgba(23,23,19,.06)` + `0 8 24 rgba(23,23,19,.10)` **só na foto** dos
  cartões de eventos e parceiros (`PhotoCard`, «Para ti», cartão C
  patrocinado), na **foto grande patrocinada** (B) e nas **caixas verdes de
  destaque** (`HeroGreenCard`) — **nunca no texto** por baixo, que continua
  sem caixa. Manda sobre o «sem sombra» dos cartões com foto do §4 e §6.2.
  **A sombra nunca fica cortada** (pedido 2026-12-27, mockup 16b): as filas que
  deslizam (fotos do perfil, carrosséis, «Para ti») vão de borda a borda do ecrã,
  com a margem 20 por dentro e espaço em cima (16) e em baixo para a sombra se
  desvanecer; nunca um corte reto ao lado, em cima ou em baixo da foto.
- **Uma só sombra** para cartões em destaque (cartões de evento/parceiro,
  cartão do parceiro, resumos): `0 6 18 rgba(23,23,19,0.06)` —
  `BoxShadow(color: Color(0x0F171713), blurRadius: 18, offset: Offset(0, 6))`
  (`softShadow` / `softCard`).
- O destaque dos painéis do evento (convidado e organizador) não tem sombra (tem a linha preta, §4).
- Cabeçalho de conversa: `0 4 14 rgba(23,23,19,0.06)`.
- Navbar, barras fixas e popups: `0 8 24 rgba(23,23,19,0.12)`.
- Nunca sombras duplas nem mais escuras.

## 6. Componentes

- **Pesquisa:** pílula branca 48, sem sombra, lupa de traço `#57534E` 18,
  texto 15.
- **Filtros/categorias:** pílula 38, cantos 19, texto 14 negrito. Ativo:
  **verde `#4F6B4A` + texto branco**; inativo: **branco com a linha preta
  1,5** (pedido 2026-11-30). As categorias dos Parceiros continuam pretas
  quando escolhidas (abaixo). Contador dentro: círculo
  20 (preto no inativo, branco no ativo).
  **Exceção — Descobrir** (pedido 2026-11-25): «Todos / Hoje / Este mês»
  e, por baixo, «Pago / Grátis» têm a **altura da pesquisa (48, cantos
  24)** e **dividem a largura da pesquisa** pelas pílulas da mesma linha.
- **Categorias — um só desenho** (pedido 2026-11-25, prancheta «Categorias
  · desenho fixo»; `CategoryPill`, `CategoryTile`,
  `shared/widgets/category_chips.dart`): **pílula** 38 / cantos 19 / 14
  negrito com o texto ao centro (filtrar nos Parceiros, «Todos» fixo à
  esquerda e a fila a deslizar); **mosaico** 3 colunas / 82 / cantos 22 /
  ícone 24 + nome 12 negrito ao centro (onboarding do parceiro); **no
  popup** **2 por linha a dividir o espaço por igual**. **Preto e branco
  com a linha preta 1,5** (pedido 2026-11-25, **só nas categorias**): não
  escolhida branca com texto (e ícone) preto; escolhida preta com texto
  (e ícone) branco. Nunca `FilterChip`.
- **Números na roda** (pedido 2026-11-25; `WheelNumberField`): idade das
  crianças (0–17 anos), distância de deslocação (5–500 km) e anos de
  experiência (0–60) — pílula 52 com o rótulo, o valor e a seta; abre a
  roda.
- **Etiquetas:** pílula, interior 10×5, 12 negrito, **sem contorno**,
  **sempre pretas `#171713` com o texto branco** (regra 2026-11-30) — em
  cima das fotos, nos cartões, nas listas e nos perfis.
- **Fotos de perfil:** redondas, **planas** (sem aro nem sombra) — `V2Avatar`
  (`flat` é o padrão). **Sem foto:** iniciais **brancas** numa **cor forte**
  fixa por nome (`#4F6B4A`, `#8A4B3C`, `#3E5A7A`, `#6B5A2E`, `#6A4A6E`,
  `#3A3733`; contraste ≥ 5,9 — pedido 2026-11-23, mockup «Perfis com
  contraste», B); o `InitialsAvatar` usa as mesmas. Lista de mensagens 52, perfil
  76, listas 44, avaliações 40, "seguido por" 24 sobrepostas.
- **Caixas de números** (`MiniStats`: nota, seguidores, eventos no perfil
  do parceiro): fundo branco, linha preta 1,5 px à volta, cantos 12,
  conteúdo ao centro (número 16 negrito, rótulo 11). Exceção pedida à regra
  "sem linha". Já não vão nos cartões de evento (§4, 2026-11-22).
- **Selos do parceiro** (pedido do Rafael, 2026-11-22; `PartnerBadges`,
  `shared/widgets/partner_badges.dart`): ao lado do nome, em todo o lado
  onde aparece um parceiro (cartões, linhas de lista, topo do perfil), **só
  o visto verde de verificado** — `#4F6B4A` 18 (`checkBadge`): todo o
  parceiro aprovado pela equipa (perfil publicado). Sobre a foto escura do
  topo do perfil vai numa pílula branca.
- **Conquistas do parceiro** (pedido do Rafael, 2026-11-22, mockup
  «Conquistas dos parceiros», forma C; `AchievementsCorner`,
  `shared/widgets/partner_achievements.dart`): no **canto superior
  esquerdo da foto** do cartão de parceiro, por esta ordem:
  - **Fundador** — coroa de louros verde `#4F6B4A` com a estrela: os
    primeiros 100 parceiros.
  - **Modo Pro** — estrela preta: subscrição Pro ativa.
  - **Mais ativo** — chama amarela `#F2A01B`: os 10 % com mais reservas
    confirmadas nos últimos 30 dias (migração 213).
  A primeira vai numa **pílula branca 28 com o ícone 15 e o nome** (12
  negrito); as outras só em ícone, em **discos brancos 28**. Sem
  conquistas, o canto mostra «Novo» (se entrou há menos de 30 dias) ou
  nada. Tocar abre o popup **«Conquistas»** (molde do §6.3: título 22, nome
  do parceiro 13, «×»; uma linha por conquista com o ícone branco num
  círculo 44 da sua cor, nome 16 e o que quer dizer 13, e a linha
  «Verificado»; «OK» preto 52).
  Nos **perfis** (o meu Perfil de parceiro e a página do parceiro, mockup
  «Perfil do parceiro · conquistas», 2026-11-22) as mesmas conquistas vão
  **por cima do perfil**, 14 acima da foto 76, nas **mesmas pílulas e discos
  brancos** (o perfil já não tem caixa branca); sem conquistas, nada. Ao lado do nome, o visto verde
  de verificado (perfil publicado).
- **Preço:** **duas linhas, sem caixa nem linha** (pedido do Rafael,
  2026-11-22) — rótulo 9 `#57534E` em cima + valor 16 negrito por baixo,
  alinhados à direita: `DESDE` + `€X`, ou, para quem trabalha por
  orçamento, `POR` + `Orçamento`; também `ENTRADA` + `Grátis` e `FALTAM` +
  `203 dias`. O mesmo no topo do parceiro, na barra de reserva e nos
  cartões (`PriceBox`). Só por cima de uma foto leva a caixa branca (para
  se ler). Nunca "Por orçamento" numa só linha.
- **Cabeça do perfil:** `ProfileCard_Users` (amigos, organizadores, o meu
  perfil: avatar e os três números em colunas no topo) — **sem caixa
  branca**, direto no fundo `#F2F2F2` (pedido 2026-11-22, mockup «Perfil do
  parceiro · a página toda», B). No **parceiro**
  (página que os organizadores abrem) é o cartão do §6.2 — o mesmo
  desenho, com as conquistas por cima e sem preço ao lado do nome. O estado («Reservado», «Orçamento pedido») diz-se uma só vez, **na barra fixa de baixo** (§6.2,
  pedido 2026-12-19; já não há aviso por baixo da cabeça).
- **Navbar:** branca, flutuante, cantos 35; **ilha mais larga** (pedido
  2026-12-07, proposta B: «parece muito apertada»): margens **12 laterais** /
  **16 em baixo**, interior 12 em cima e em baixo; ícone 24 + texto 11
  negrito, **sem pílula**: inativo `#57534E` (ícone cheio), ativo `#171713`
  (ícone de traço).
  **Cinco separadores** (pedido 2026-11-27, pranchetas «Navbar · A» e
  «Explorar · A»): **Explorar** (o globo; os eventos para descobrir) ·
  Parceiros · **Meus eventos** (bilhete; o painel de cada evento também
  acende este) · Mensagens · Perfil. O parceiro mantém os seus quatro.
- **Meus eventos** (`/meus-eventos`, `EventosScreen(mine: true)`): **sem
  título** (pedido 2026-11-30); em cima, à esquerda, o **QR** (abre
  «Entrada») e o **sino** — o sino só existe aqui —, e à direita o
  **carrinho** (abre as Reservas), todos pretos 44; depois os convites por
  responder, **os eventos primeiro** (carrosséis «ORGANIZAS (N)» e
  «CONVIDADO (N)»), a linha de secção, **«CRIAR UM EVENTO»** (três mosaicos
  82 brancos com a linha preta 1,5: Casamento, Aniversário, Outro) e
  **«Recebeste um convite?»** (caixa branca com a linha preta 1,5, QR num
  círculo preto 44, título 16, frase 13 e a seta). O cartão do QR e o «+»
  saíram (mockup «Meus eventos», 2026-11-30).
- **Topos das páginas da navbar — sem título** (pedido 2026-11-30): o
  sino só existe em «Meus eventos». **Parceiros:** a localidade à esquerda
  e os favoritos (coração, preto 44) à direita. **Mensagens:** a pesquisa
  com o «+» preto 44 ao lado. **Perfil:** em vez de «Os meus eventos», as **minhas «Fotos dos
  eventos»** em grelha de **3 por linha de ponta a ponta** (sem margens nem
  cantos, 2 entre fotos, como no Instagram; **sem linha nem título por
  cima**, logo a seguir aos botões; `ProfileEventPhotos(own: true)`). **Sem a secção «A seguir»** no meu perfil (organizador e parceiro; pedido 2026-12-19) e **«Sugestões para ti» desligadas por omissão** — o botão quadrado ao lado de «Partilhar perfil» mostra-as. O `@` 20 negrito à esquerda (como
  no Instagram) e, à direita, o **menu ☰** (três traços, preto 44) que abre
  a página **Definições** a toda a largura: entra da direita e **empurra o
  Perfil para fora** (para a esquerda, a escurecer), de forma gradual
  (520 ms a abrir, 420 a fechar, ease-in-out); voltar preto 44 + título 28,
  as linhas só com o nome e a seta (o valor fica na página que abrem) e
  «Terminar sessão» em texto cinzento 14 fixo no fundo; fecha com a seta ou
  a puxar para a direita (`showSettingsPanel` / `SettingsPushOut`,
  `account_settings_screen.dart`). «Partilhar
  perfil» com contorno.
- **Explorar** (`/eventos`): sem título nem sino (pedido 2026-11-30, à
  maneira do Shotgun). Em cima a **localização** (pílula 44 branca com a
  linha preta 1,5, pino, «Todas as zonas» ou a zona e a seta; verde quando
  há zona; abre o popup das zonas) e a **saudação** 22 negrito («Bom dia /
  Boa tarde / Boa noite, Nome», sem emoji); depois a **pesquisa** e, por
  baixo, a fila de **filtros** em pílulas 38 a deslizar: «Por tipo ▾», «Por
  data ▾» (seta minimalista; cada um
  abre um popup com «Todas…» e as opções, a escolhida com o visto verde) e
  «Grátis» (liga e desliga); o escolhido **verde** com o nome da escolha.
  Depois o **destaque**: foto **240** com cantos 22, o dia e a entrada em
  pílulas, e em baixo um **painel fosco** (desfocado, véu escuro) com
  «DESTAQUE DA SEMANA» 12, o nome 22 a branco, «local, cidade» 13 e **«Ver
  evento» branco 36 à direita** (um evento da À Nossa!, ou o primeiro
  evento real em Portugal); depois «EM PORTUGAL» / «NA À NOSSA!». Cresce até
  à página como os cartões.
- **Ícones — uma só fonte** (regra do Rafael, 2026-11-30): **todos** os
  ícones da app vêm da fonte Heroicons (`Hi`, `shared/hero_icons.dart`) —
  nunca `Icons.*` do Material, `CupertinoIcons` nem desenhos à mão (o
  `LineIcon` saiu). Exceções: os logótipos oficiais das marcas de fora (Apple no «Entrar com a Apple»,
  Google, WhatsApp verde `#25D366`, Instagram), a coroa de louros do Fundador e a mascote. Sólidos por omissão; os de
  traço (`…Outline`) têm a linha **2,25** (o peso do negrito da Louis
  George Café) e são só para o separador ativo da navbar e estados vazios.
  **Navbar:** o separador ativo fica **leve** (traço) e os outros
  **pesados** (sólidos) — também o bilhete de «Meus eventos». Sem emojis
  (exceção: o "Parabéns! 🎉" do criar evento).
- **Conversa** (prancheta «Conversa», 2026-11-24: cabeçalho branco com
  cantos 35 em baixo, foto 40, nome 16 com o visto e a pílula verde
  «Responde em ~1 h»; ilha do evento 52 numa linha com o calendário e «Ver
  evento» preto 36; a hora 12 por baixo de **cada** mensagem; caixa de
  escrever numa barra branca reta, sem cantos, com a linha fina `#E3E3E3` por cima (pedido 2026-12-27), as respostas rápidas
  34 lá dentro, «+», caixa 48 e enviar):** bolha minha preta / dele branca, cantos 18 com o canto do lado
  a 6; dia numa pílula `#E6E6E6`; por baixo das minhas mensagens «hh:mm» e
  o ícone do estado (pedido 2026-11-24): **um visto cinzento** = enviada,
  **dois vistos verdes** `#4F6B4A` = vista (nos grupos, «Visto por N» em
  texto); ilha do evento flutuante com cantos da navbar, esconde-se no
  scroll. **Descida rápida** (pedido 2026-11-24, `JumpToLatest`,
  `shared/widgets/chat_ui.dart`): ao subir na conversa, aparece no canto
  inferior direito o botão redondo preto 44 com a seta para baixo, com o
  contador (§2) das mensagens que chegaram entretanto; leva à mais recente
  e desaparece lá em baixo. Em todas as conversas (parceiros, convidados e
  grupos).
- **Cartões nas mensagens** (prancheta «Todos os cartões», 2026-11-25;
  `ChatProposalCard`, `RequestCard`, `ChangeRequestCard`): branco, cantos 22,
  ícone do tipo num círculo 28, título de grupo, pílula do estado, título 16,
  meta 13, linhas rótulo/valor, nota 12 e botões 36. Cada lado vê o seu:
  pedido (organizador «Editar pedido»; parceiro «Recusar» + «Enviar
  proposta»), proposta (parceiro «Editar proposta»; organizador «Recusar» +
  «Aceitar», depois «Pagar sinal · X»), reserva confirmada («Ver reserva»,
  linha verde), alteração e outro dia (quem pede «Cancelar» + «Editar»; quem
  recebe «Recusar» + «Aceitar»). Os popups «Editar pedido», «Enviar /
  Editar proposta» e «Pedir alteração» (no «⋯» da conversa) estão em
  `shared/widgets/deal_sheets.dart`.
- **Uma conversa por pessoa** (pedido 2026-11-25, pranchetas «Conversa única
  com o parceiro», «Grupo sem «Ver evento»» e «Conversa entre pessoas»): as
  conversas com o mesmo parceiro (ou cliente) de vários eventos mostram-se
  juntas, e cada cartão leva a etiqueta do evento («Casamento · Sáb, 12 jun
  2027»). **Sem a ilha «Ver evento»**: tocar no topo abre o resumo — do
  parceiro (nota, trabalhos convosco, «Ver perfil do parceiro»), do cliente
  (eventos contigo, «Ver perfil»), do grupo (capa, dias / no grupo / vão,
  quem está, «Silenciar» + «Abrir o evento») ou da pessoa (eventos,
  seguidores, eventos e amigos em comum, «Seguir» + «Ver perfil»)
  (`chat_summary_sheets.dart`).
- **Cartões automáticos** (migração 239, `AutoBookingCard`): lembrete na
  véspera, «Como correu?» no dia a seguir, pagamento do resto (amarelo,
  vermelho nos últimos 3 dias), menus e alergias prontos e reserva
  cancelada.
- **Hora do pedido:** «O que procuras?» pergunta «COMEÇA ÀS» e «ACABA ÀS»
  e mostra a «HORA DO PEDIDO» com a duração; fica no pedido e muda-se em
  «Editar pedido».
- **Horas — sempre a roda** (pedido 2026-11-25; `TimeWheels` /
  `pickTimeWheel`, `shared/widgets/time_wheels.dart`): toda a escolha de
  hora é a roda como no iPhone — caixa `#F2F2F2`, cantos 22, faixa branca
  da escolha ao meio, títulos 12 em maiúsculas («COMEÇA ÀS» / «ACABA ÀS»,
  «Sem fim» no topo de «Acaba às»). Pedir orçamento, «Editar pedido»,
  «Pedir alteração · Hora», programa, ofertas e momentos. **Nunca** caixas
  «Início» / «Fim» para escrever nem o `showTimePicker`.
- **Datas — também na roda** (pedido 2026-11-25; `pickDateWheel`,
  `time_wheels.dart`): DIA · MÊS · ANO no mesmo popup das horas (data de um
  pagamento, dia de um momento do programa, ofertas, prazos das tarefas,
  campos de data). **Nunca** o `showDatePicker` do Material. O dia do
  evento no onboarding continua no calendário do mês (vê-se o dia da
  semana).
- **Esqueleto «fantasma»** (pedido 2026-11-25; `SkeletonBox`): os blocos a
  carregar têm uma faixa clara que passa da esquerda para a direita, com um
  pequeno atraso entre blocos; com «reduzir movimento» ficam parados. Os
  painéis dos eventos (organizador, convidado, eventos reais) carregam com
  `SkeletonEventPanel` (capa, resumo e molduras).
- **Animações da skill `animacoes`** (pedido 2026-11-25), todas paradas com
  «reduzir movimento»:
  - **Cartão que cresce até à página** (`ExpandOrigin` / `ExpandTransition`,
    `core/page_transitions.dart`): tocar num cartão com foto (`PhotoCard`)
    abre a página a crescer do sítio do cartão (caixa branca, cantos 22 → 0,
    a página aparece dentro); ao voltar, encolhe para o mesmo sítio. Mais
    lenta do que as outras páginas, para se ver: **500 ms a abrir, 380 ms a
    fechar** (pedido 2026-11-27). As
    outras páginas continuam a descer de cima.
  - **Passos a deslizar** (`StepSlide`, `shared/widgets/step_slide.dart`):
    onboarding (`OnbStep`), onboarding do parceiro, assistente do convidado
    e popups de reservar — o passo novo entra do lado para onde se vai.
  - **Palavra-passe errada abana** (`Shake`, `shared/widgets/shake.dart`) e
    fica com a linha vermelha até se voltar a escrever.
  - **Entradas a partir de 0,97** (`EnterScale`, `shared/widgets/enter_scale.dart`):
    avisos (`AlertOutline`) e o «vazio» das molduras (`FrameEmpty`) aparecem
    de 0,97 e transparentes até ao normal em 220 ms — nunca a crescer do zero.
  - **Acordeões suaves** (`SmoothSize`, o mesmo ficheiro): «Ler mais» da
    descrição do parceiro, «Ver todas / Ver todos» (avaliações, listas do
    perfil, resumo da conversa) e «O que pode fazer» dos organizadores — a
    altura acompanha em 280 ms em vez de saltar.
  - **Voltar ao mesmo sítio** (pedido 2026-11-26; `RememberScroll`,
    `shared/widgets/remember_scroll.dart`, em todas as páginas via `tabRoute`
    e `lazyPage`): ao voltar a uma página (voltar atrás, trocar de separador,
    swipe do Safari), a lista principal volta à posição onde estava — nunca
    ao topo. O swipe de voltar do Safari também mostra a animação.
    **A seta de voltar e os «Fechar» levam sempre ao sítio de onde se veio**
    (pedido 2026-11-27; `leave`, `shared/leave.dart`): sem página por baixo
    (aberta pela navbar, por um link ou depois de recarregar), volta à
    página visitada antes; só sem nenhuma vai para Eventos / Início do
    parceiro. Os cartões de «Os meus eventos» abrem o evento por cima da
    lista: ao voltar, o cartão encolhe para o seu sítio.
  - **«Os meus eventos» — o mais recente primeiro** (pedido 2026-11-26,
    `core/event/recent_events.dart`): os carrosséis «ORGANIZAS» e «CONVIDADO»
    mostram primeiro o evento aberto (ou criado) há menos tempo; sem registo,
    pela data.
  - **Popups seguem o dedo** ao puxar para baixo e, se não fecharem, voltam
    com uma mola que mantém a velocidade do dedo; **carrosséis e filas
    horizontais** resistem nas pontas e voltam com mola
    (`BouncingScrollPhysics`).
  - **Tempos** (skill `ux-motion`, 2026-11-25): as páginas abrem em
    **300 ms** e **fecham mais depressa, em 180 ms**; mudar de separador
    da navbar **260 ms** (usa-se a toda a hora). Os popups ficam como no
    §6.1 (0,56 s / 0,32 s).
  - **Coração ao guardar** (`HeartPop`): salta de 1 a 1,2 e volta em
    220 ms só quando passa a favorito; ao tirar, muda sem salto.
  - **«Reduzir movimento» em todas as entradas** (`startMotion`,
    `shared/motion.dart`): saltam logo para o fim (pagamento feito, mudar
    de modo, mascote, confetes, cascatas). Exceções: a abertura
    (boas-vindas e brinde), que corre sempre (pedido 2026-10-17), e a
    contagem decrescente do bilhete, que é um relógio.
- **Imagens** (regra do Rafael, 2026-11-26; `uploadImageBinary`,
  `core/media/image_upload.dart`): toda a imagem que sobe é convertida no
  browser para a **versão leve** — WebP (JPEG sobre branco onde não há WebP,
  p.ex. iPhone), lado maior até **1600 px** (**512** em avatares, logótipos e
  fotos de perfil) — e o **original** fica ao lado em `<caminho>.original`.
  A app mostra sempre a versão leve; **«Descarregar» entrega o original**
  (tamanho real). Fotos com MB deixavam o iPhone sem memória (página fechada,
  «cartão verde»).
- **Fotos da galeria — só para quem está no evento** (regra do Rafael,
  2026-11-26): veem-nas os organizadores, quem as publicou e os convidados
  do evento (estes só depois de aprovadas) — na base de dados, no Storage e
  nas funções do feed (`can_see_gallery_photo`). **No perfil de quem as
  publicou**, a secção «Fotos dos eventos» (grelha 3 colunas, cantos 16,
  `ProfileEventPhotos`) mostra só as fotos aprovadas dos eventos onde quem
  está a ver também esteve (`profile_event_photos`, migração 244), com a nota
  «Só vês as fotos dos eventos onde também estiveste.»; sem nenhuma em comum,
  não aparece.
- **Galeria do evento — Lista ou Mosaico** (pedido 2026-11-26, pranchetas
  «Galeria do evento · Lista / Mosaico»; `GalleryViewToggle`, `GalleryFeed`,
  `gallery_social_ui.dart`): por cima dos filtros, o seletor «Lista /
  Mosaico» (duas pílulas 38 a dividir a largura, a ativa preta, linha 1,5).
  **Lista:** as publicações (autor, foto, gostos, comentários, «Descarregar»
  o original, legenda) umas por baixo das outras, com a linha de secção entre
  elas. **Mosaico:** blocos alternados — uma foto grande (2×2) ao lado de duas
  pequenas (o lado alterna) e uma fila de três —, cantos 16, 6 entre fotos;
  tocar abre as publicações. A escolha fica enquanto a app está aberta.
- **Algarismos tabulares** (pedido 2026-11-25): os números que mudam ou
  se alinham — contadores (`CountBadge`), números 40 e 28 dos resumos e
  caixas, rodas, «−/+» e a percentagem do onboarding — usam
  `FontFeature.tabularFigures()` (todos os algarismos com a mesma largura,
  para não saltarem). A Louis George Café ganhou a funcionalidade `tnum`
  (Regular e Negrito); no resto do texto os algarismos ficam normais.
- **Desfazer em vez de «Tens a certeza?»** (pedido 2026-11-25;
  `showUndoToast` / `deleteWithUndo`, `shared/widgets/undo_toast.dart`):
  tirar dos favoritos e apagar um comentário fazem-se logo, com o aviso
  «… · Desfazer» durante 5 s; só se apaga de vez quando o aviso fecha.
- **Resposta imediata** (pedido 2026-11-25): o coração e «Seguir» mudam
  logo ao tocar e voltam atrás se o servidor falhar; listas e perfis
  guardados 5 min (`ref.staleWhileRevalidate()`, `core/riverpod_cache.dart`)
  — ao voltar, mostra-se o que havia e atualiza por trás.
- **Número de pessoas — também se escreve** (pedido 2026-11-25;
  `TypeCount`, `shared/widgets/type_count.dart`): nos contadores «−» / «+»
  de pessoas o número é uma caixa que se toca e se escreve (teclado de
  números), além dos botões.
- **Sinal na proposta** (pedido 2026-11-25): quem trabalha com sinal só
  escolhe 20 / 30 / 50 % — **sem «Sem sinal»**; sinal a 100 %
  (restaurantes) não escolhe: «Sem sinal: paga-se tudo de uma vez.».
- **Cancelar reserva · parceiro** (mockup, 2026-11-25): antes das contas,
  «O QUE PODES FAZER» — «Propor outro dia» («O sinal fica para o dia
  novo») e «Pedir alteração» («Pessoas, hora ou o que está incluído»).
- **Notificações:** um só popup em toda a app (`PartnerNotificationBell`,
  prancheta «Popup das notificações»): «Todas» / «Por ler», «Avisos no
  telemóvel» com «Ativar», grupos HOJE / ESTA SEMANA / ANTES e o botão
  «Pagar», «Ver proposta» ou «Ver».
- **Teclado — regra** (pedido 2026-11-24): tudo o que tem uma caixa de
  escrever em baixo — a caixa da conversa, as barras fixas com campos e os
  popups (§6.1) — **sobe por cima do teclado**, para se ver sempre o que se
  escreve. Nunca `resizeToAvoidBottomInset: false` num ecrã com campos em
  baixo; na web, o `#app-host` ocupa só a área visível acima do teclado
  — topo e altura (`visualViewport`), porque no iPhone a área visível
  também se desloca (`web/index.html`, 2026-11-24).
- **Onboarding:** os fluxos novos de boas-vindas, conta, criar evento e
  parceiro estão no §6.9 (`shared/widgets/flow_kit.dart`). O `onb_kit.dart`
  fica só para o que ainda o usa (convidado, folhas de data e local).
- **Mascote — o bilhete** (pedido do Rafael, 2026-12-09: «usa este design
  exatamente, não mudes o formato»; `shared/widgets/estrela.dart`, o nome
  `Estrela` ficou no código): o **bilhete verde `#4C7758`** inclinado, com o
  picotado à esquerda e a **cara a branco**, vetorizado tal e qual da folha
  do Rafael — feliz e ideia (olhos ovais), parabéns (ovais e o chapéu às
  riscas), surpresa (ovais), contente (⌒⌒), triste (◡◡), a dormir (◡◡),
  apaixonada (corações), fixe (óculos), piscar (> e um oval), a pensar (luas)
  e zangada (espirais). Os olhos ovais piscam; os outros só seguem o olhar.
  Sem extras à volta. A **sombra no chão é cinzenta clara `#E0E0E0`**; 12 reações (feliz, parabéns, apaixonada, fixe,
  piscar o olho, surpresa, a dormir, a pensar, contente, triste, zangada,
  ideia). Anima 3 vezes ao aparecer; só «a pensar» pode continuar enquanto
  carrega. **Sempre viva, suave e minimalista** (pedido 2026-12-08, vídeo de
  referência): os olhos seguem o rato ou o dedo (sem eles, olha à volta de
  2 em 2 a 5 s), a cara estreita-se quando olha de lado, pisca a cada 3 a 5 s
  (160 ms, às vezes duas vezes), inclina-se um pouco para onde olha e respira
  devagar (3,6 s). A dormir não olha nem pisca; de óculos não pisca. Parada
  com «reduzir movimento». Onde:
  listas vazias → a dormir; erros → triste; evento criado → parabéns;
  pagamento feito e «Reserva feita!» → piscar o olho (pedido 2026-11-22;
  exceção: o pagar no balcão com QR mostra o visto verde 72 da prancheta
  «Pagar no balcão», pedido 2026-11-24); convites e «vou» → apaixonada; aceitar/juntar →
  contente; sugestões → ideia; conversas vazias e «Está tudo tratado» → piscar o olho; Premium → fixe
  (de óculos, pedido 2026-11-21). Substitui
  as duas taças.
- **Páginas** (`shared/widgets/page_kit.dart`, canvases «Páginas do
  evento / parceiro / convidado», 2026-11-14): voltar redondo preto 44 numa
  linha com as ações à direita («+» preto 44, ⋯ preto 44); título de página
  28 à esquerda por baixo e subtítulo 13; filtros em pílula 38 **em cima**
  (com contador); **resumo do topo** branco (cantos 22, interior 18, sem
  sombra): rótulo 12 em maiúsculas, número 40, unidade 13, barra de progresso 10 (§6) e
  etiquetas ou uma linha 13 por baixo — nunca cartão verde; listas em grupos
  de linhas (avatar 44, nome 16, meta 13, etiqueta à direita).
- **Barra de progresso** (`AppProgressBar`, `shared/widgets/app_progress.dart`,
  pedido do Rafael 2026-11-21): **em toda a app**, a barra é **verde clarinho `#A9C79A`** (`AppTheme.progress`, pedido 2026-11-21) sobre o trilho `#E0E0E0`, **sem a mascote** (a estrela saiu de todas as barras, pedido 2026-11-22), e é **animada quando o progresso
  muda** — a barra cresce até ao sítio novo (e enche desde o início ao
  aparecer). Com «reduzir movimento» muda sem
  animação. Espessura 10 nos resumos e no onboarding, 6–8 nas linhas.
  `KitBar`, `OnbProgress`, `ProgressLine` e `ThinProgress` já a usam;
  **nunca** `LinearProgressIndicator` com valor (só o de carregar, sem valor).
- **Emojis:** só no "Parabéns! 🎉" do fim do criar evento (pedido do
  Rafael, 2026-11-12). Em mais lado nenhum.
- **Botões redondos sobre imagens e «voltar ao topo»**: sobre fotos (capa,
  herói) os botões redondos são os **pretos cheios 44** do §2, como em todo
  o lado — já não há botões translúcidos (pedido do Rafael, 2026-11-21;
  substitui a regra da transparência de 2026-11-16).
  **A seta de voltar já não roda** (pedido do Rafael, 2026-11-23, em toda a
  app): fica sempre fixa no canto superior esquerdo e é sempre «voltar» —
  em **todas** as páginas: `KitPage` tem a seta fixa por omissão e o
  `GradientScaffold` fixa a seta de qualquer `PageHeader` (`PinnedBackFrame`,
  `scrolling_header.dart`; 2026-11-23).
  **Barra do topo bloqueada** (pedido 2026-11-23): em todas as páginas com
  a seta fixa (`KitPage(pinnedBack)`, `ScrollBackView`), depois de passar o
  título aparece uma **barra branca fixa** no topo (cantos 35 em baixo,
  sombra da navbar) com o título 16 e, à direita, **os mesmos botões
  redondos do topo da página** («+», ⋯, sino… — pedido 2026-11-23; o
  `KitHeader` passa-os sozinho), e a seta por cima dela
  (`LockedTopBar`, `page_kit.dart`). **Sem o nevoeiro/desvanecer branco** no
  topo das páginas (saiu do `GradientScaffold`). No painel do evento e nos
  perfis, o topo reduzido (§6.5) **já não tem a lista de secções** por
  baixo — só a barra.
  - **Componente:** a seta fixa é o `ScrollAwareBackButton`
    (`shared/widgets/scroll_aware_back_button.dart`): recebe o
    `ScrollController` da lista do ecrã, a ação de voltar e `imageExtent` (os px
    de scroll em que ainda há imagem por trás — já não muda o aspeto, o
    botão é sempre preto). Fica num overlay fixo por cima da lista (não desce com ela).
    Todo o ecrã com scroll usa-o — o painel do evento já o usa
    (`wedding_details_screen.dart`, no `Stack` do `_normal`). **Nunca** refazer
    esta seta à mão: ligar o componente.

## 6.0 Eventos reais (pedido do Rafael, 2026-11-23; migração 222)

- No **Explorar** (antes «Descobrir» da aba Eventos), por cima dos eventos da À Nossa!, a linha
  **«EM PORTUGAL · N»** com eventos reais de Portugal continental
  (`external_events`, só publicados e que ainda não acabaram), num carrossel
  com o mesmo `PhotoCard` (categoria e dia na foto, «data · hora», «local ·
  cidade», etiqueta **«Grátis»** verde ou **«Bilhetes no site»** e o preço
  `ENTRADA Grátis` / `DESDE 8 €` / `ENTRADA Paga`). De preferência
  gratuitos; os pagos dizem-no. Seguem a pesquisa e os filtros do Descobrir.
- **São só informativos:** a À Nossa! não vende estes bilhetes (sem
  parceria). Tocar abre a **página do evento** (`/evento-real/:id`,
  `ExternalEventScreen`) com o desenho da página do parceiro: foto 200 (sem
  foto, `#3A3733` com o símbolo branco), voltar e partilhar pretos 44 com aro
  branco, etiquetas, nome 20, «local · cidade» e a data 13, descrição
  justificada, «QUANDO E QUANTO» (linhas de 48), «ONDE FICA» (`VenueMap`,
  «Copiar morada» + «Abrir mapa»), a nota do que é informativo e «Ver a
  fonte»; barra fixa com o preço e **«Comprar bilhetes»** (site do
  organizador), «Ver no site» (pago sem link de bilhetes) ou **«Como
  chegar»** (grátis).
- **Foto** (mockup «Eventos reais com foto», 2026-11-23): foto livre do
  local (Unsplash, Pexels, Wikimedia Commons) guardada no nosso
  armazenamento, com o **crédito** do autor (`image_credit`): no cartão, 11
  branco dentro da foto em baixo à esquerda (sobre a sombra); na página, 11
  `#57534E` por baixo da foto.
- **Para ganharmos** (mockup «Página do evento real», B): por baixo da
  descrição, o cartão branco **«Vais com amigos?»** (sombra suave, título 16,
  frase 13, «Criar o plano» com contorno 36 — abre `/novo-evento` com o
  nome, o dia e o local já postos) e **«PERTO DESTE EVENTO · EM DESTAQUE»**:
  o carrossel de parceiros (`PartnerCarousel`) até 10 km — restaurantes,
  alojamento, transporte, bares e experiências —, o destaque pago primeiro
  (o clique conta: as reservas daí pagam +6 %); sem parceiros perto, não
  aparece (`partners_near_point`, migração 223).

## 6.1 Popups (folhas e diálogos)

Pedido do Rafael, 2026-11-20. Vale para **todos** os popups da app
(organizador, parceiro e convidado), sem exceções.

- **Colados aos lados e ao fundo** (pedido do Rafael, 2026-11-22, mockup
  «Escolher o menu · popup»; substitui a ilha com margem de 2026-11-20):
  sem margem dos lados nem em baixo, **cantos 35 só em cima**, fundo
  branco e sombra; a margem segura do telemóvel fica dentro do popup. Com
  o teclado aberto, o popup sobe por cima dele.
- **Uma só forma de abrir:** `showIslandSheet` / `showIslandDialog`
  (`shared/widgets/island_sheet.dart`); diálogos com `IslandAlert`; menus
  «⋯» com `IslandMenuButton` (mesma forma de usar que o `PopupMenuButton`,
  as opções abrem numa ilha com «Cancelar» em baixo). **Nunca**
  `showModalBottomSheet`, `showDialog`, `AlertDialog` nem `PopupMenuButton`
  diretamente.
- **Inclui tudo o que abre por cima da página** e não é uma página nova:
  filtros, favoritos, escolher localidade, notificações, menus «⋯»,
  confirmações, pedir orçamento/reservar, pagar, editar campos. Os avisos
  rápidos (snackbars) têm a mesma largura (20 dos lados).
- **O conteúdo não desenha fundo próprio:** sem `Container` com cor, cantos
  ou margem à volta do popup — a ilha já trata disso. Cartões e caixas
  dentro do popup ficam a `#F2F2F2`, sem sombra (o popup é branco).
- **Animação — a onda da navbar:** ao abrir, uma onda no verde da marca
  `#4F6B4A` nasce no centro da navbar (o popup vem da navbar) e cresce em
  círculo até encher o popup; depois a cor desfaz-se no branco enquanto o conteúdo entra (cerca
  de 0,56 s). Ao fechar, a onda volta a encolher para a navbar (0,32 s).
  Com «reduzir movimento» o popup só aparece e desaparece. Esta é a única
  exceção à regra «verde nunca em botões/fundos»: o verde só existe durante
  a animação.
- **Regra: as opções enchem o popup** (regra do Rafael, 2026-12-13, a
  partir do popup «Partilhar»): num popup com uma lista de opções ou
  botões, **a secção das opções reparte a altura toda que o popup tem** —
  nunca fica branco vazio por baixo. O popup **não cresce** para isso: tem a
  altura do mockup e as linhas esticam (`Expanded`, linha fina entre elas,
  mínimo 60), como em `EventShareSheet`.
- **Sem «×»** (pedido 2026-11-28): nenhum popup tem o botão de fechar;
  em cima de todos há a **barrinha cinzenta** 40×5 `#CFCFCF` (cantos 3, 10
  do topo) — puxar para baixo ou tocar fora fecha.
- **Fechar:** tocar fora ou puxar para baixo (se o popup o permitir).
- **Sair pergunta só na reserva e no pagamento** (pedido do Rafael,
  2026-11-20; só nestes fluxos desde 2026-11-22): nos popups de **reservar
  / pedir orçamento** (escolher o evento, o fluxo de reserva, os extras) e
  de **pagar** (pagamento em falta; nos bilhetes não pergunta, pedido 2026-11-25), tocar no «×», tocar fora ou
  puxar para baixo abre «Tens a certeza que queres sair?» («O que
  preencheste neste popup não fica guardado.») com «Sair» (contorno) e
  «Continuar» (preto, volta ao popup como estava). Esta pergunta não tem
  «×». **Nos outros popups fecha logo** (`showIslandSheet` tem
  `confirmExit: false` por omissão; estes fluxos passam `confirmExit:
  true`).
- **Voltar — sempre no mesmo sítio** (pedido do Rafael, 2026-11-20, regra
  da consistência): nos popups com passos, a partir do 2.º passo, o voltar é
  um **círculo preto 44 com a seta ← branca 20 (§2), no canto superior esquerdo**, ao
  lado do título (o «×» de fechar fica à direita). **Nunca** um botão
  «Voltar» em baixo: os botões de baixo são só ações (um preto a toda a
  largura, ou contorno + preto, p. ex. «Pagar mais tarde» + «Pagar»). Vale
  para todas as secções da app (organizador, parceiro e convidado).
  **Exceção, os popups de reservar e pagar** (pedido 2026-11-27, §6.2): sem
  barra de progresso, sem «×» e sem certinhos; o «Voltar» é texto cinzento
  `#57534E` por baixo do botão principal (no «Está certo?», «Voltar» à
  esquerda e «Pedir sem pagar agora» à direita, na mesma linha).

## 6.2 Parceiros e perfis (mockups «Parceiros e perfis», 2026-11-20)

- **Página Parceiros** (pedido do Rafael, 2026-11-20, mockup «Parceiros ·
  cartões novos»; topo de 2026-11-30): a localidade à esquerda (**o mesmo
  desenho do Explorar**, pedido 2026-12-14: sem caixa, o pino 18 e a zona 16
  negrito, «Todas as zonas» sem zona, **à mesma altura do Explorar**) e os
  favoritos (preto 44) à direita, alinhados ao centro; **Empresas / Lojas em duas pílulas 38** a dividir a
  largura, **com o ícone** (pasta / presente) para se distinguirem, a
  escolhida preta; a pesquisa (**a mesma do Explorar**, `SearchPill`: cinzenta, sem linha, cantos 6, 48, com o botão dos filtros 48 no mesmo cinzento ao lado; pedido 2026-12-19); as categorias em pílulas; sem parceiros na
  zona, a **pílula suave amarela** «Sem parceiros, a ver todo o país» (`SoftPill`) **ao lado da zona** (passa para baixo dela num ecrã estreito; tocar abre as zonas) — pedido 2026-12-19, proposta B; substitui a caixa amarela por baixo. Os cartões e as secções:
  - **Cartão de parceiro** (`PartnerBigCard`, `partner_cards.dart`): o
    cartão com foto do §4 (**sem caixa nem sombra**, foto toda redonda) —
    etiqueta «Novo» (branca) e nota na foto (sem «Em destaque»: a secção já o diz); logótipo
    44 a sobrepor o canto; nome 19 com os selos (§6) e o coração; categoria
    13; «zona · N anos de experiência» 13; divisória `#D9D9D9`; rodapé do
    §4 e o preço (sem caixa).
  - **Secções em carrossel:** «Em destaque (perto de ti)», «Mais bem
    avaliados» e «Novos na À Nossa!». **Sem carrosséis por categoria em
    «Todos»** (pedido 2026-11-22): as categorias estão nas pílulas de cima. **Os cartões e o carrossel são
    iguais aos do Explorar** (pedido 2026-11-30; `PartnerCarousel` usa o
    `SnapCarousel(peek: true)`): 86 % da largura com a ponta do seguinte (**também com um só cartão**: fica com os mesmos 86 %, nunca o ecrã todo, pedido 2026-12-19), a
    margem 20, a altura do conteúdo e os mesmos espaços entre linhas; 12
    entre o título e os cartões, 24 entre secções.
  - Por baixo, «N parceiros» + «Filtrar» com o **mesmo cartão a toda a
    largura**.
- **Avaliações no perfil do parceiro** (sem caixa, B; mockup «Avaliações ·
  resposta do parceiro», 2026-11-22): «Experiência geral» com a nota 40
  numa caixa com contorno e as barras (§6) por estrelas; por baixo, cada
  comentário (avatar 40, nome 16 **com «›»** — tocar abre o **perfil do
  organizador** que avaliou —, «zona · mês ano» 13, nota 12 com estrela
  preta, texto 14 justificado) e, se o parceiro respondeu, a **resposta em
  balão** (forma B): branco, cantos 18, logótipo 24, nome 13 negrito com o
  visto verde de verificado, etiqueta verde «Parceiro», texto 14 e «Respondeu em mês ano» 12. «Ver
  todas (N)» mostra o resto.
- **@ nos perfis:** o `@` aparece na meta do perfil de organizadores **e de
  parceiros** («@luzdeagosto · Fotografia · Porto»; edita-se em «Editar
  perfil» → nome de utilizador). **No registo**, logo a seguir ao «Nome»,
  vem «Nome de utilizador» (`@ana.silva`): obrigatório, verificado enquanto
  se escreve («@ana.silva está livre» a verde ou «Esse @ já está ocupado»);
  fica na conta e aplica-se assim que houver sessão (pedido 2026-11-22).
- **Perfil do organizador · «Avaliações que deixou · N»** (2026-11-22): uma
  linha por parceiro que avaliou (logótipo 44, nome 16 com o visto, «★ 5 · categoria ·
  mês ano» 13, seta), que abre a página do parceiro; sem avaliações, não
  aparece.
- **Topo do perfil do parceiro** (pedido do Rafael; foto 200 desde
  2026-11-22): a foto tem **200**, sem texto por cima, e **encolhe com o
  scroll** até à faixa dos botões, que fica **sempre visível**. **Reduzida**
  (mockup «Topo reduzido», **D**, 2026-11-22; **foto escurecida** desde
  2026-11-23): a foto fica por trás da barra (cantos 35 em baixo, sombra
  da navbar) com um véu escuro `#171713` a 60 %, e por cima o logótipo 32
  com aro branco, o nome 16 **branco** com o visto (numa pílula branca) e a
  meta 13 branca («Fotografia · Porto») e **os mesmos
  botões do topo** (partilhar e favorito); **sem atalhos para as secções**
  por baixo (pedido 2026-11-23). Voltar, partilhar e favorito ficam sempre no
  mesmo sítio e são os pretos 44 do §2. **Exceção ao «voltar ao topo» do
  §6:** aqui a seta é sempre «voltar» (não roda para ↑). O mesmo nos
  **eventos** (painel do organizador e as páginas do evento — Orçamento,
  Convidados, Reservas/Parceiros, Mesas, Convidar, Para os convidados,
  Presentes, Definições do evento; pedido 2026-11-22:
  `ScrollAwareBackButton(rotate: false)` / `KitPage(rotateBack: false)`),
  que também não têm o desvanecer branco em cima e em baixo nem o degradê
  para branco no fundo (fundo liso `#F2F2F2`).
- **Perfil do parceiro** por baixo da foto (pedido 2026-11-30, à maneira
  da página do organizador do Shotgun; antes mockup «a página toda», B):
  **sem caixa branca** — as **conquistas** por cima (sem nenhuma, nada); o
  **logótipo quadrado 76** (cantos 22, linha fina) ao lado do **nome 20**
  com o visto verde e «@, categoria, zona» 13; a linha da **nota** («★ 4,9
  (32 avaliações), 120 seguidores, 8 eventos» 14); anos de experiência 13 e,
  à direita, o `PartnerHighlight`; a descrição justificada com «Ler mais»;
  as etiquetas pretas; os **links** — o site e o **Instagram** em pílulas
  36 com contorno e a seta ↗, que **abrem sempre fora da app** (nunca uma
  página web dentro da app, só a sessão da Google); **«Seguir» preto +
  «Mensagem» com contorno** 52. **Por baixo da nota** (pedido 2026-12-19, mockup «perfil com fotos»):
  o horário «Aberto agora, fecha às 23:00» (o ponto, 13, e a seta; abre o
  popup «Horário») e, antes dos botões, a **fila de fotos** do portefólio —
  quadrados retos 112, 4 entre eles, a deslizar até à borda do ecrã; tocar
  abre as fotos a toda a largura (já não há a secção «Portfólio» mais
  abaixo). Mais abaixo, **«EVENTOS QUE VÊM AÍ (N)»** e
  **«JÁ ESTEVE EM (N)»** (eventos públicos com reserva confirmada ou
  concluída: capa 64 com cantos 16, nome 16, data 13 e a seta;
  `PartnerPublicEvents`, migração 247; sem eventos, não aparecem) e «Na À
  Nossa! desde 2026» 13.
- **Restaurantes com menus por pessoa — abas** (pedido 2026-12-19, mockup «perfil restaurante», A e opção 1): por baixo da cabeça, `LineTabs` **«Menus» / «Sobre» / «Avaliações»**. **Menus:** um menu por linha (a **foto quadrada reta 52** se o parceiro a pôs — migração 259, «Juntar foto» em «Preços e pacotes» —, nome 16, o que inclui 13, preço por pessoa à direita), sem escolher aqui; tocar abre o **popup do menu** (nome 22, preço, «INCLUI» com o visto verde, «Não inclui» e **«Reservar com este menu»** verde 52, que reserva a mesa e deixa esse menu já escolhido para mim); por baixo, as **Entradas, Bebidas e Sobremesas** do restaurante (os extras por secção, migração 258, cada um com a foto quadrada 40 se a tiver) e a nota «Cada pessoa escolhe o seu menu depois de reservar.». **Sobre:** eventos, horário e «Onde fica» (as fotos já estão por baixo da cabeça). **Avaliações:** as avaliações. Os outros parceiros ficam com a página de sempre. **O link público partilhado mostra sempre o mesmo** (pedido 2026-12-19: «aplica ao link público sempre as mudanças»): as abas e o popup do menu; «Reservar mesa» e «Reservar com este menu» pedem para entrar ou criar conta (o menu fica guardado e vem escolhido depois).
- **A página do parceiro toda sem caixas brancas** (B): pacotes, «Quanto
  pode custar», «Onde fica» e avaliações direto no fundo, com linhas finas
  `#E3E3E3` entre as linhas dos pacotes. Só a barra fixa de reserva fica
  branca.
- **«Onde fica»:** a **imagem do Google Maps** com o pino (`VenueMap`, ação
  `staticmap` da função `places`, cantos 16); sem ela, os mosaicos do
  OpenStreetMap.
- **Pacotes:** linhas num grupo com um círculo que fica verde com o visto
  quando escolhido, nome 16, meta 13 e o preço à direita.
- **Barra fixa de reserva:** branca, cantos 35, a largura das caixas de
  conteúdo, sombra da navbar; o preço (sem caixa) à esquerda e o botão preto
  52. Sem pacote escolhido: «DESDE €X» + «Escolher pacote» (vai aos
  pacotes); com pacote: o nome e o valor + «Reservar» (abre o popup); só
  orçamento: «REFERÊNCIA ≈ €X» (ou «POR Orçamento») + «Pedir orçamento»;
  sem evento livre: «Mensagem». **Com pedido ou reserva para o evento
  aberto** (pedido 2026-12-19, todos os parceiros): à esquerda o estado em
  maiúsculas e o evento por baixo — **«RESERVADO»** (também nas mesas de
  restaurante, mesmo à espera) com «Ver reserva» (abre as Reservas) ou
  **«ORÇAMENTO PEDIDO»** com «Ver conversa». Se ainda houver outro evento
  livre, o estado fica à esquerda e o botão continua a ser o de reservar.
- **Só orçamento:** secção «Quanto pode custar» — rótulo 12 em maiúsculas,
  valor 40, para que é (13) e a explicação. O valor é o que o parceiro
  indica em «Preços e pacotes» (`average_quote_price`) e a nota é
  `reference_note` (migração 203).
- **Popups de reserva e pagar** (pedido do Rafael, 2026-11-27, pranchetas
  «Fluxo novo: Pagar»; `ReserveFlowSheet`, `reserve_flow.dart` e
  `reserve_pieces.dart`): menos passos e menos preto.
  1. **«Para que evento?»**: os eventos em cartões `#F2F2F2` (capa 44, nome
     16, «Sex, 12 dez, 18 pessoas» 13) e «Criar um novo evento» («+» preto 44).
  2. **«Evento novo»** (só ao criar): a linha do parceiro (foto 52, nome do
     parceiro e pacote, «Evento novo»), «QUE EVENTO É?» (mosaicos),
     «COMO VAI SER?» (Comer fora, Num espaço, Em casa), «NOME», «QUANDO?»
     (pílulas «Dia» e «Hora» com ícone e seta, texto preto negrito) e
     «QUANTAS PESSOAS?» (− e + pretos, «Mais ou menos»). O evento é criado aqui.
  3. **«Que dia?»**: calendário do mês; o dia escolhido num círculo verde;
     os dias em que o parceiro não pode (fecha, já reservado, menos de 7
     dias) riscados a `#CFCFCF`. Salta se o evento já tem dia.
  4. **«Para que horas queres reservar?»**: a roda do iPhone, **sempre só
     com as horas em que o parceiro está aberto**, de 15 em 15 minutos
     (pedido 2026-11-28). Salta se a hora do evento cabe no horário; se não,
     abre com o aviso amarelo e pede outra. Na nota: com sinal, «Tem 48 h
     para aceitar a hora.»; nos restaurantes, «Fica marcada para a hora que
     escolheres.».
  5. As perguntas da categoria e os extras, só quando existem.
  6. **«Está certo?»**: a linha do parceiro, o valor 40 («sinal de 30 %,
     total …»), o dia com o calendário pequeno (faixa do mês `#8A8580`), a
     hora e as pessoas com «Mudar» / «Editar» (pílulas brancas sem linha),
     «QUEM PAGA» («Pagamos nós» / «Cada um paga o seu», verde a escolhida)
     e o botão preto **«Pedir reserva»** / «Pedir orçamento» com «Voltar»
     cinzento por baixo.
  7. **Pagar** (pedido 2026-11-28): o fluxo já acabou, por isso **sem
     «Voltar»** — estrela contente 120, «Reserva feita» (sem sinal) ou
     «Pedido enviado» (com sinal), a frase 14, o resumo (o pedido e «A pagar
     agora» / «Sinal de 30 %»), o método de pagamento, **«Pagar · X €»**
     (preto) e por baixo **«Pagar mais tarde»** em cinza claro `#A19D98`.
     Fica cativo até o parceiro aceitar; se recusar, devolve-se. Sem nada a
     pagar já («Cada um paga o seu», orçamento, mesas com menus por pessoa)
     salta para o fim.
  8. **«Pedido enviado e sinal pago»** / «Reserva feita e paga»: estrela a
     piscar o olho 120 e o resumo; **sem nada a pagar**, «Reserva feita» com
     a estrela contente. Em todos (pedido 2026-11-28) só **«Ver reserva»**
     (contorno, abre as Reservas) + **«OK!»** (preto); no pedido de
     orçamento, «Ver conversa» + «OK».
  **«Voltar» só nos passos antes do fim** (pedido 2026-11-28): no passo de
  pagar e no fim já não aparece.
  **Escolher sem certinhos:** o escolhido fica branco com a linha de dentro
  2 `#8A8580` (cartões e mosaicos) ou verde (pílulas); tocar encolhe para
  0,97 em 150 ms. Botões principais pretos; o resto cinzento.
- **Informação do evento para o parceiro** (pedido do Rafael, 2026-11-23;
  migração 226, `partner_event_brief`, `event_brief.dart`): na reserva
  confirmada, em molduras — **todos**: «Quando e onde» (hora, local, morada,
  convidados previstos, `VenueMap` + «Como chegar») e «Programa · N» (os
  momentos dele com a etiqueta verde «Contigo»); **comida** (catering,
  restaurantes, bolo, espaço): «Pessoas» (confirmados, crianças e idades,
  e quantas **cadeirinhas** — migração 227; nas mesas, «Cadeirinha» ao lado
  da criança),
  «Menus» (das escolhas por pessoa), «Alergias» e «Mesas»; **foto, música,
  banda, animação**: «Estilo» com o dress code; **flores e decoração, bolo,
  convites**: «Estilo» com as cores; **transporte, aluguer, animação
  infantil, bares**: «Pessoas». As alergias **só** vão para a comida.
  **Nunca contactos** (telefone, email): fala-se pela conversa da app.
- **Pedir orçamento:** o mesmo fluxo — evento, pessoas, «O que procuras?»
  (hora e mensagem), Tudo certo? → «Pedir orçamento» → «Orçamento pedido».
  Na proposta: «Recusar» (pergunta o motivo, que segue para o parceiro na
  conversa) ou «Aceitar» → extras → pagar o sinal.
- **Marcação no mesmo dia/hora** (pedido do Rafael, 2026-11-24, mockup
  «Já tens uma marcação nesse dia/hora»; `day_clash_sheet.dart`): antes de
  o parceiro aceitar um pedido ou enviar a proposta, se já tem uma reserva
  aceite ou confirmada nesse dia, abre o popup — vermelho «… a essa hora»
  (as duas horas a menos de 3 h) ou amarelo «… nesse dia», «ESTE PEDIDO»,
  «JÁ MARCADO NESSE DIA · N» e **«Propor outro dia»** (contorno, abre o
  popup «Propor outro dia» com os dias livres, que envia o cartão «Proposta de outro dia» na conversa — quem recebe tem «Recusar» + «Aceitar» e, aceite, o dia do pedido muda; migração 235) + **«É possível,
  aceitar»** (preto).
- **Cancelar uma reserva** (pedido do Rafael, 2026-11-24, mockups
  «Cancelar reserva · organizador / parceiro»; `cancel_booking_sheet.dart`,
  migração 234): popup com o aviso do §7, «AS CONTAS», «PORQUÊ» e
  contorno + preto («Manter reserva» é o preto). Nas **primeiras 48 h**
  depois de pagar, o sinal está cativo e **volta todo** (aviso amarelo).
  Depois, o **organizador** pode cancelar mas **perde o sinal** (aviso
  vermelho «Perdes o sinal de X €», botão «Cancelar e perder o sinal»). O
  **parceiro não cancela depois de aceitar** (pedido 2026-12-07, migração
  250): o popup diz «Já não podes cancelar» («Depois de aceitares, a reserva
  só pode ser cancelada pelo organizador.»), com «Propor outro dia» /
  «Pedir alteração» e «Falar com a equipa» + «OK». O cliente pode reservar
  sem pagar logo (com o prazo de pagamento) e tem 48 h depois de pagar para
  cancelar com tudo devolvido.
- **Pagar mais tarde:** enquanto houver tempo, o ecrã de pagar tem
  «Pagar mais tarde» ao lado de «Pagar». Abre «Pagar mais tarde?» com o
  aviso do que acontece sem pagamento (amarelo; vermelho nos últimos 3
  dias): sem o sinal, o parceiro pode aceitar outro pedido; sem o valor
  todo, a reserva é cancelada; o convidado que não paga sai da reserva (os
  outros vão na mesma). A taxa de serviço só entra no passo de pagar e
  diz-se antes: «+ taxa de serviço no passo seguinte».
- **Sem foto** (pedido 2026-11-23, mockup «Perfis com contraste»): o topo do
  parceiro e o cartão de parceiro ficam **pretos** `#171713` com as
  **iniciais a branco**; o cartão de evento fica `#3A3733` com o símbolo do
  tipo a branco. Os botões redondos pretos 44 **não levam aro** (pedido 2026-11-25: «remove dos ícones de navegação»), nem sobre fotos ou o topo preto.
- **Perfil do organizador:** faixa **preta** 200 no topo (botões
  pretos 44 do §2, sem aro — voltar, partilhar, ⋯), a `ProfileCard_Users` por baixo
  dela (sem caixa branca, já não a sobrepõe), «Próximos eventos» em carrossel, «A seguir», e a barra fixa com
  «Mensagem» (contorno) e «Seguir» (preto) a 52.
- **Moradas:** todos os campos de local (criar evento, local do evento,
  morada para convidados, cidade no registo, localização do parceiro,
  morada de pagamentos, pedir orçamento, procurar parceiros, morada dos
  presentes) usam o **seletor de moradas** (`AddressField` /
  `showAddressPicker`, `shared/widgets/address_picker.dart`): pesquisa com
  sugestões do Google, «Usar a minha localização» e «Confirmar local» com o
  mapa e a localidade, código postal e distrito preenchidos. **Nunca** uma
  caixa de texto livre para moradas.

## 6.3 Moldes fixos — popups e páginas (pedido do Rafael, 2026-11-21)

Para não inventar a cada ecrã: **qualquer popup ou página nova monta-se com
estes moldes**, tal e qual (mockups «Reservar por categoria», «Pagar ·
extras e loja» e «Definições · Pagamentos e Premium»). Se nenhum servir,
perguntar antes.

**Popup (ilha, §6.1) — de cima para baixo, interior 20, espaço 16:**
1. *(Só em fluxos com passos)* barra de progresso **10** (§6) + «2 DE 5» (12 negrito) à
   direita.
2. Cabeçalho: a barrinha cinzenta em cima (§6.1) · voltar **44** preto à
   esquerda (a partir do 2.º passo) · título **22** negrito + subtítulo
   **13** `#57534E` · **sem «×»** (pedido 2026-11-28).
3. Corpo, só com estas peças:
   - **Grupo** `#F2F2F2`, cantos 22, interior 4×16, linhas separadas por
     `#D9D9D9` (opções, pessoas, métodos de pagamento, extras). Opção
     escolhida: círculo verde com o visto; métodos: círculo com ponto.
   - **Título de grupo** em maiúsculas 12, espaçamento 2 («COMO QUERES
     PAGAR», «PARA QUEM»).
   - **Resumo**: grupo com linhas de 48 (rótulo 13 `#57534E`, valor 14
     negrito) e, por baixo, «A pagar agora» 13 + valor **20** negrito.
   - **Alerta** do §7 (linha 1,5, ponto, título 16 + frase 13).
   - **Nota**: uma linha 13 `#57534E` (prazos, o que acontece a seguir).
   - **Etiqueta** verde («Oferta», «3 meses grátis») antes de uma frase 13.
   - Pílulas **38** (filtros/escolhas, verdes quando escolhidas); caixas
     de texto em pílula **52** `#F2F2F2`.
4. Botões em baixo, **52**: um preto a toda a largura, ou contorno + preto
   («Pagar mais tarde» + «Pagar · 511,00 €»). Nunca «Voltar» aqui.

**Popup de fim** («Reserva pedida», «Pagamento feito», «És Premium»):
estrela **120** ao centro (contente para pedidos; a piscar o olho para
pagamentos; parabéns no Premium), título **22** ao centro, frase **14** `#57534E` ao centro,
resumo se houver, e «OK» preto (ou «Ver conversa» + «OK»). Sem «×».

**Página (fundo `#F2F2F2`, margem 20):** voltar preto **44** · título
**28** à esquerda + subtítulo **13** · blocos separados por títulos de
grupo em maiúsculas (24 acima, 12 abaixo). Blocos permitidos
(`shared/widgets/premium_kit.dart`, `page_kit.dart`):
- **Topo chamativo** (`HeroSummary`): cartão branco, cantos 22, interior
  18, **sem sombra**, tudo ao centro — estrela **150**, rótulo 12 em
  maiúsculas, número **40** + unidade 13, etiqueta verde, linha 13.
- **Cartão de número** (`NumberCard`): rótulo 12 em maiúsculas, número
  **40** + unidade 13, linha 13 («As contas», «Grátis ainda», «Disponível
  para receber»).
- **Sem / Com** (`CompareTable`): grupo branco, cabeçalho SEM/COM em
  maiúsculas 12, linhas de 56 com o nome 16, o «sem» a 14 `#57534E` e o
  «com» numa etiqueta verde.
- **Grupo de linhas** (§4): definições (nome 16, valor 14 + seta, sem
  ícones, sem texto por baixo) ou dinheiro (nome 16 + meta 13 à esquerda,
  valor 16 negrito à direita, sem seta).
- **Cartão em destaque** (`FeaturedCard`, só para o que queremos vender,
  como o Premium nas Definições, que fica **sempre no topo**): branco,
  cantos 22, interior 18, sombra suave do §5; estrela **76** à esquerda com
  etiqueta verde, título **19** e meta 13; por baixo `MiniStats` e/ou um
  cartão de número `#F2F2F2`; botão **44** (preto para comprar, contorno
  para gerir).
- **Barra fixa** (`StickyActionBar`): branca, cantos 35, 20 dos lados e em
  baixo, sombra da navbar, interior 12; um botão **52** e uma linha 13 ao
  centro por baixo. Preto para a ação principal; contorno quando a ação
  não é para incentivar («Cancelar subscrição»).

**Taxa de serviço a quem paga — só o valor** (regra do Rafael, 2026-12-26, mockup 41f: «nas outras app nunca aparece»): nos resumos, contas e popups de pagar (reservas e mesa, na app e na web) mostra-se só **«Inclui X € de taxa de serviço»** 13 por baixo do total — **nunca a conta** («4 % + 1 €») nem uma linha com a percentagem. A percentagem fica nos Termos.

**Taxas nos textos de venda** (Premium, convites, parceiro): dizer a taxa como fica («2 % + 1 €»), nunca só o desconto («−2 %»), quando se sabe o valor.

**Totais por secção** (regra do Rafael, 2026-12-26, mockup 20): nas páginas de resumo antes de pagar, cada secção com valores (menus, extras…) acaba com o seu total por baixo — «Total dos menus» 13 à esquerda e o valor 16 negrito à direita —, sem a caixa cinzenta de contas. Na barra fixa, «TOTAL» + o valor 20 e, logo por baixo, à direita, **«Inclui X € de taxa de serviço»** 13. Vale para todos os resumos e contas (reservas e mesa), na app e na web.

## 6.4 Painel do convidado (mockups «Painel do convidado», 2026-11-21)

- **Topo:** foto do evento com, à esquerda, só a **seta para sair** (não há
  «Os meus eventos» aqui); à direita o **grupo do evento** (conversa dos
  convidados, com o contador; só para quem vai e com grupos ligados) e
  **«Como chegar»** (pin; leva ao mapa; só com local). Sem sino aqui.
- **Resumo** (o destaque da página, caixa branca com a linha preta 1,5 — o único sítio da app com essa linha, §4): «FALTAM N
  dias · data · hora» (véspera: «AMANHÃ 16:00»; no dia antes de começar:
  «COMEÇA DAQUI A 3 h») e, para quem vai, sempre a linha **«Vais com…»** (ou
  «Vais só tu») com «Alterar» (botão com contorno). No dia, durante o
  evento, o destaque é o **«Agora»** (o momento, a barra de progresso e «A
  seguir»). Quem disse que não vai: **«A tua resposta»** em caixa branca
  com «Mudar».
- **Ordem:** PARA FAZER (sempre: as tarefas, «Está tudo tratado» ou
  «Aparecem aqui as tuas tarefas», §4; uma tarefa por reserva — escolher o
  menu e pagar a parte vão juntos, «Escolher e pagar») → no dia FOTOS → **A tua mesa** (o número no
  centro do círculo com as pessoas à volta; tu a preto) → PROGRAMA (o mesmo
  desenho do organizador; cada momento com o seu ícone 34 — foto/iniciais do
  parceiro escolhido ou, sem parceiro, as iniciais do local) → DRESS CODE
  (cabide; as bolinhas das cores 22 + os nomes, se o organizador as escolheu)
  → MAIS («Oferece um presente» · lista ou
  envelope; «Alojamento e transporte» · onde ficar e como lá chegar) → ANFITRIÕES (Mensagem) → **COMO CHEGAR, sempre em último**
  (vista de mapa com o pino — `VenueMap`, em todo o «Como chegar» da app —,
  «Copiar morada» + «Abrir mapa», que pergunta com que app).
- **Só aparece o que existe:** mesa por revelar, programa sem nenhum
  momento, dress code vazio, nada para fazer, sem local → essas secções não
  aparecem; o que o organizador desliga também não. O programa já não se
  pode desligar. As **fotos só aparecem no dia** (e depois).
- **Sem nada ainda:** «Para fazer» vazio, uma linha de secção e a estrela a
  dormir com «Ainda à espera dos anfitriões», presentes (se ligados) e anfitriões.
- **Não vou:** o resumo «Faltam…» com «Não vais · Mudar» (§4), presentes e
  anfitriões. «Mudar» e «Alterar» abrem a página «A tua resposta» (§4).
- **Depois do evento:** as fotos em primeiro, agradecer, presentes e
  anfitriões; o programa e o mapa saem.
- «Vou / Não vou» só na página principal dos eventos (no aviso «Convite por
  responder», com «Não vou» de contorno e «Vou» preto) — e no RSVP pelo link.
  O painel do evento não tem «O teu convite» e o assistente do convidado não
  pergunta se vais: abre depois de «Vou» (quem vai contigo, idades, alergias).

## 6.5 Painel do organizador (mockups «Painel do organizador», 2026-11-21)

Muito semelhante ao painel do convidado (§6.4), com as mesmas peças.

- **Painel novo** (pedido do Rafael, 2026-11-22, mockup «Painel do
  organizador · secções com moldura»): **cada secção numa moldura cinzenta**
  (`SectionFrame`, `shared/widgets/section_frame.dart`: linha 1,5
  `#CFCFCF`, cantos 22, interior 16, sem fundo; o título em maiúsculas lá
  dentro) — Para fazer, Sugestões, Fotos, Programa, Números, Reservas,
  Convite e Gerir; as linhas grossas entre secções saem.
  - **Para fazer:** a moldura cinzenta e **cada aviso com a sua linha**
    amarela ou vermelha pelo prazo (como no cartão da página Eventos), o
    brilho só na linha e sem fundo; **sem bolinha** — à esquerda a imagem
    do parceiro (logótipo 44) ou do que se trata (pedidos para entrar: o
    ícone num círculo cinzento); título 16 e meta 13 **numa linha só**
    («Sinal 1 386 € · até 30 nov», «Menus e pagar · até 9 jun»); botões
    «Pagar», «Escolher», «Ver», «Aceitar».
  - **Sugestões: no máximo 4**, cada uma com o ícone num círculo cinzento
    44 e «Ver» (de venda) ou «Fazer» com contorno 36. As de venda (ver
    parceiros, uma por categoria em falta) **vão mudando de 4 em 4 horas**;
    primeiro até 2 de venda, depois as outras.
  - **Programa:** o programa todo e «+ Adicionar momento» (contorno 44);
    vazio, a estrela a dormir, «Ainda sem programa» e o mesmo botão.
  - **Reservas:** por pagar, o botão preto «Pagar» (abre os popups de
    pagar) em vez da etiqueta; «falta o sinal» / «por pagar» vai na meta;
    as etiquetas numa linha só (neutra a `#E6E6E6`).
  - **«Convidar»** (sem convidados) abre a página «Convidar»
    (`/guests/convidar`).
- **Topo reduzido** (pedido 2026-11-22): o mesmo dos parceiros (§6.2) nos
  eventos (organizador e convidado) e nos perfis — `ReducedTopBar`
  (`shared/widgets/reduced_top_bar.dart`): depois da capa, a barra com a
  **capa escurecida por trás** (`background`, véu `#171713` a 60 %; sem
  capa, `#3A3733`; pedido 2026-11-23 — também na página dos eventos reais)
  com a foto 32 (aro branco), o nome 16 e a meta 13 a branco, os botões 44
  sem aro («Casamento · Sáb, 12 jun») e **os
  mesmos botões do topo aberto** (pedido 2026-11-23) — organizador:
  partilhar e ⋯; convidado: o grupo do evento (com o contador) e «Como
  chegar»; perfil: partilhar e ⋯. Sem atalhos para as secções.

- **Capa:** a foto com o véu, o tipo, o nome 28 e a data/local a branco em
  baixo; a seta fixa de voltar (§6) à esquerda; **partilhar** e **⋯** pretos
  44 à direita. Tocar na foto muda a capa.
- **Resumo** (destaque, linha preta 1,5): «FALTAM N dias · data · hora» e,
  por baixo, os convidados — «48 vão» + «60 por responder · 12 não vão» com
  «Lembrar» (contorno); todos responderam → «Ver»; sem convidados → «Ainda
  sem convidados» + «Convidar» (preto); depois do evento → «FOI HÁ N dias»,
  «108 foram» + as fotos. No dia, a decorrer, o destaque é o **«Agora»**.
- **Para fazer** (os três estados do §4): **sem tarefas pré-feitas** — só o
  que existe mesmo: pagamentos com prazo **das reservas** (as despesas
  escritas à mão no Orçamento não entram: não se pagam na app, pedido
  2026-11-22) («Pagar»; numa reserva com menus
  que o organizador escolhe — restaurante ou catering — os menus escolhem-se
  ao pagar: o nome do parceiro, «Menus e o sinal (300 €)» e «Escolher e
  pagar», como no convidado), propostas dos parceiros («Ver») e **cada
  pedido para entrar** (a pessoa, «Pediu para entrar · ontem · traz 1» e
  «Ver», que abre o pedido para aceitar ou recusar; mais de 4 → «+X
  pedidos», pedido 2026-11-23), com o ponto da cor do prazo
  (§7). **«Pagar» e «Escolher e pagar» abrem popups** por cima do painel
  (pedido 2026-11-22), nunca a página das reservas: o mesmo fluxo de
  depois de aceitar uma proposta — «Queres juntar alguma coisa?» (1 DE 2,
  só se o parceiro tiver extras por juntar) → pagar (2 DE 2, com o voltar
  aos extras). Nas mesas com menus, «Escolher e pagar» é o popup dos
  menus (§6.6). Feito: «Pagamentos em dia e propostas respondidas.»; vazio:
  «Pagamentos, pedidos para entrar e propostas dos parceiros.»
- **Sugestões:** **nunca repetem o «Para fazer»** nem o resto do painel; cada
  uma só aparece quando se aplica; sem nenhuma, a secção não aparece:
  - **Ver parceiros** — as categorias que o tipo de evento costuma precisar
    e ainda sem reserva nem proposta (no máximo duas no texto; abre os
    parceiros nessa categoria). Casamento/renovação: espaço, catering,
    fotografia, música, bolo, flores; batizado/comunhão: espaço ou
    restaurante, bolo, fotografia, decoração; aniversário/festa: espaço ou
    restaurante, bolo, música/animação; noivado/chá de bebé: restaurante ou
    espaço, bolo, decoração; festa de curso: espaço, música, transporte;
    empresa: espaço ou restaurante, catering, transporte; os outros tipos:
    «Ver parceiros» só sem nenhuma reserva.
  - **Partilhar o convite** (há convidados e ninguém respondeu) · **Juntar o
    local** (sem local) · **Revelar as mesas** (todos sentados, mesas ainda
    escondidas; pergunta «Revelar as mesas?» e os convidados passam a ver já
    a mesa deles) · **Dress code** (sem estilo nem cores) · **Lista de
    presentes** (ligada e vazia) · **Pôr foto de capa** (sem foto) ·
    **Convidar quem organiza contigo** (só um organizador) · **Convidar
    quem segues** (quem sigo e ainda não está no evento) · **Juntar a hora**
    (sem hora de início) · **Escrever as boas-vindas** (sem mensagem) ·
    **Definir o orçamento** (sem orçamento) · **Sentar os convidados** (só
    num espaço com mesas separadas, ainda sem mesas e já com confirmados — os
    restaurantes juntam mesas para o grupo) · **Onde ficar e como lá chegar**
    («Estadia» ligada e sem opções) · **Pôr bilhetes à venda** (festas,
    concertos, festivais e noites com entrada livre) · depois do evento,
    **Agradecer aos convidados** (abre o grupo do evento) e **Avaliar os
    parceiros** (reservas feitas ainda sem avaliação). O programa vazio é
    pedido pela própria secção Programa.
- **Grupo do evento** (pedido do Rafael, 2026-11-21, migração 212): nasce
  com o evento, com toda a gente (anfitriões, quem organiza e convidados com
  conta); tem a **foto** (a capa), o **nome** e a **descrição** do evento
  («Casamento · 12 jun 2027 · Quinta do Freixo»), que acompanham o evento;
  os **anfitriões aparecem em primeiro** na lista de membros, com a etiqueta
  «Anfitrião»; não se apaga.
- **Restaurantes não têm sinal** (191): paga-se tudo de uma vez — «Menus e o
  pagamento (300 €)», etiqueta «Por pagar» (nunca «Falta o sinal»).
- **Restaurantes — pagar logo** (pedido do Rafael, 2026-11-28, migração
  246): quem reserva escolhe o menu dele e de quem traz e **paga logo** a
  sua parte (cada convite paga o seu; o organizador, por quem paga), até **2
  dias antes** do jantar (pedido 2026-12-26, migração 266; antes 3). A tarefa de escolher e pagar aparece logo (não espera pelos
  6 dias). **Avisos: 7 dias antes, 3 dias antes e no último dia.** Quem não paga até lá **sai da reserva** e os outros vão na mesma; se ninguém pagar, a reserva cancela. Trocar o menu continua até 12 h antes (igual ou mais caro, paga-se a diferença). **Os extras ficam abertos depois disso** (pedido 2026-12-27, mockup 25): passadas as 12 h, o menu fecha mas as entradas, bebidas e sobremesas ainda se juntam até à hora da reserva, com os mesmos 3 passos (Menus, Dividir, Pagar; o menu já fechado e pago, só os extras desse menu); depois, à mesa, pede-se pelo QR. A página «O teu menu» do convidado tem o desenho do 45f (o restaurante em cima, os 3 passos, o menu, os extras do menu e as alergias): **antes das 12 h** (25′), a caixa verde 50 «Podes mudar o menu até …» e «Mudar» no menu; **depois** (25), a caixa amarela «Os menus fecharam às 8:30» e «Pago». «Mudar» abre o popup **«Mudar o menu»** (25″; sobe até 1/3 do ecrã, como o cartão do mapa, e os menus repartem a altura): os menus do restaurante (foto 52, nome 16, o que inclui 13), o que tens com o círculo vazio, os mais caros com «+ X €» e o visto verde no escolhido, os mais baratos apagados («Mais barato: não dá para trocar»), a nota do prazo (os extras passam para o menu novo) e «Ficar com o …» (contorno) + «Trocar, + X €» (verde); **com mais de 3 menus, o popup sobe até 1/3 do ecrã** (como no mapa) e **só a lista dos menus corre** por dentro, com o esbatido em baixo; o título, a nota e os botões ficam parados; ao trocar, volta ao 25′ com o menu novo e a diferença na tua parte, que se paga no passo «Pagar».
- **O que o restaurante recebe** (pedido 2026-12-27, mockups 29c, 34, 40): nas contas do parceiro, «Taxa da À Nossa! (plano Base)» com o valor já calculado pela regra do plano em cada pagamento (Starter 1 € + 4 %; Base, Plus e Pro 2 % + 0,50 €, ou + 1 € abaixo de 15 €); cancelado depois das 48 h, «A tua parte (20 %)» menos essa taxa.
- **Quando se paga e quando chega ao parceiro — regra** (pedido do Rafael, 2026-12-27; a Stripe só guarda o dinheiro até 90 dias em Portugal): o **sinal** passa para o parceiro 48 h depois de pago (como antes). O **valor final** (o resto, ou o valor todo nas categorias sem sinal) **só abre 60 dias antes do evento** (fora dos restaurantes já abre só 6 dias antes do prazo), paga-se até ao prazo do parceiro (1 a 14 dias antes) e fica cativo na À Nossa! **até 2 dias depois do evento** (antes 3), se ninguém reportar um problema; um problema reporta-se até 2 dias depois do evento. No máximo, o dinheiro fica 62 dias na Stripe. **Restaurantes** (mockups 20′ e 20″; migração 268): a parte de cada um e o que o organizador paga **só se pagam a partir de 60 dias antes do jantar**; antes disso escolhem-se os menus («Guardar e reservar») e a reserva mostra «Pagas a partir de <dia>» (caixa verde 50 com o calendário), sem botão de pagar nem cartão guardado; **nesse dia chega «Já podes pagar a tua parte» / «Já podes pagar a reserva»** no telemóvel e nas notificações (com «Pagar»), só nas reservas feitas antes de abrir; os avisos de 7 dias, 3 dias e do último dia continuam. **Mesa confirmada logo quando há lugar** (pedido do Rafael, 2026-12-27; mockups 18e, 18e′ e P4): com lugar à hora escolhida (mesas, lugares e pessoas por hora do P4), a reserva de mesa fica **«Confirmada»** sem esperar pelo restaurante; sem lugar, essa hora não aparece na roda; **grupos a partir do número que o restaurante escolhe** («Aceitas tu a partir de», 9 por omissão) ficam «Pedido enviado» / «À espera da Tasca» e o restaurante aceita ou recusa. O fim da reserva (18d, 18d′, 18e) é uma página com a linha do restaurante e o «×» à direita (18e) ou o popup (18d): o resumo com o estado, quem paga e o valor com «Inclui X € de taxa de serviço»; com «Cada um paga o seu», **«O teu menu está pago» / «Os teus menus estão pagos»**, «OS OUTROS» com «N de M menus pagos», a barra e o prazo (18d′); sem pagar ainda, «E AGORA» com os passos (convidar, pagas a partir de…, até…). Os avisos pedem-se antes, no 18f.
- **Cancelar depois de pagar** (pedidos 2026-11-28 e 2026-12-07,
  migração 252): **com sinal**, nas primeiras 48 h o sinal volta todo;
  depois perde-o, mas pode cancelar para não pagar o resto. **Pago por
  inteiro** (restaurantes, bares, flores, bolos…): nas primeiras 48 h volta
  tudo (está cativo); depois pode cancelar na mesma e recebe o valor **menos
  a taxa de serviço** e **menos a parte do parceiro** — 2,5 % com mais de 30
  dias, 10 % entre 7 e 30, 25 % a menos de 7 dias do evento. **Nos restaurantes** (pedido 2026-12-26, mockups 22 e 28): passadas as 48 h, fica sempre **20 % para o restaurante** (menos a taxa de serviço da À Nossa!, como em qualquer pagamento) e a taxa de serviço não volta; o mesmo quando alguém de um «Pago eu» não vai (22). Se a regra do
  parceiro devolver mais, vale essa. Antes de pagar, a nota «Depois de
  pagares, tens 48 h para cancelar e receber tudo de volta. Depois disso,
  ainda podes cancelar, mas a taxa de serviço não é devolvida e parte do
  valor fica para o parceiro.»; o popup de cancelar mostra «Recebes X € de
  volta» com «Pago», «Para <parceiro> (N %)» e «Recebes de volta».
- **Ordem:** resumo → PARA FAZER → SUGESTÕES → (no dia e depois) FOTOS →
  PROGRAMA → NÚMEROS → RESERVAS (estado em etiqueta; «Falta o sinal» ou, nos
  restaurantes, «Por pagar») → CONVITE (código, «Partilhar», «Ver como
  convidado») → GERIR → **PARCEIROS EM DESTAQUE** (carrossel, no fim, com o
  mesmo cartão da página Parceiros — `PartnerBigCard` / `PartnerCarousel`,
  pedido 2026-11-22: os parceiros em destaque usam sempre esse cartão, em
  todo o lado).
  Depois do evento, o programa, os números, o convite e os parceiros em
  destaque saem.
- **Números em caixas** (pedido 2026-11-22, mockup «Números do painel»,
  B): 2 por linha, 10 entre elas, **cada número na sua caixa com a linha da
  moldura** (1,5 `#CFCFCF`, cantos 16, interior 14×12, sem fundo), **sem
  ícones**; rótulo 12 em maiúsculas, valor **28** negrito e uma linha 13,
  tudo **ao centro na horizontal e na vertical**; as duas caixas de cada
  fila com a mesma altura: **Orçamento, Convidados e Reservas aparecem
  sempre, mesmo a 0** («0 €  ainda sem teto», «0  ainda sem convidados»,
  «0  ainda sem parceiros»); **Mesas só com mais de uma mesa** (pedido
  2026-11-23).
- **Gerir:** Presentes e Página dos convidados (os convidados e as mesas
  estão nos números); por baixo de uma linha grossa (2 px), **Definições
  do evento** à parte, com o botão redondo preto 44 (roda dentada).

## 6.6 Menus por pessoa (pedido do Rafael, 2026-11-22, migração 216; mockup «Escolher o menu · popup»)

- **Já não há menu igual para todos:** cada pessoa tem o seu menu.
- **Quem escolhe o menu: quem paga a comida** (pedido do Rafael,
  2026-11-22, migração 217). Quando cada convite paga o seu, escolhes o teu
  e o de quem vem no teu convite (acompanhantes e filhos); os organizadores
  escolhem por quem pagam — toda a gente com «Pagamos nós», ou as pessoas
  de «Nós pagamos por». **Quem tem a comida paga por outros só diz as
  alergias** (dele e de quem traz) e pode juntar **extras, que paga ele**.
  As alergias de quem vem contigo são obrigatórias; as dos outros, se as
  souberes.
- **Popup** (`chooseMenuAndPay`, `choose_menu_sheet.dart`): 1 «Escolhe os
  menus» — «PARA QUEM» com uma pílula 38 por pessoa («Tu · Carne», a aberta
  a verde), «MENU DO TOMÁS · 4» com os menus num grupo, «ALERGIAS DO TOMÁS»
  (caixa 52 + pílula «Nenhuma»; **pedem-se sempre**); para quem não
  escolhes o menu, em vez dos menus, o menu já escolhido (ou «Ainda por
  escolher») e «Escolhem os anfitriões: são eles que pagam.» — o título
  passa a «As tuas alergias»; «3 de 4 menus» + o
  valor 20 e o botão que diz o que falta («Falta o menu da Rita») → 2
  «Queres juntar alguma coisa?» (os extras do convite, **depois dos
  menus**; «Sem extras» + «Continuar · 98 €») → 3 pagar.
- **Na página do restaurante** (pedido 2026-12-19; manda sobre o «Popup» acima): «Escolher menu e pagar» abre a **página do restaurante** — a foto 150 com o voltar branco, o nome 20 e «categoria, zona» 13 — e a escolha aparece por baixo, no mesmo sítio dos menus: «PARA QUEM», o menu de cada pessoa (e dos acompanhantes), as alergias e o botão que diz o que falta. Depois, no mesmo sítio, **«Entradas, bebidas e sobremesas»**: os extras do restaurante por secção (`_Caps` ENTRADAS / BEBIDAS / SOBREMESAS / OUTROS), cada um com **«Ana e mais 2 pediram»** (o que o grupo já pediu, `booking_group_picks`, migração 258); depois pagar. O menu escolhido em «Reservar com este menu» (§6.2) vem já escolhido para mim.
- **Extras «Para a pessoa» / «Para dividir»** (pedido 2026-12-26, mockup 17b; manda sobre o de 16c e 45): as entradas, bebidas e sobremesas **não aparecem na página dos menus** — vêm na página seguinte, a do menu aberto (17b), com as abas Entradas / Bebidas / Sobremesas presas no topo e, por baixo, duas pílulas 38 a dividir a largura: **«Para a Ana»** (só dessa pessoa; «Para ti» quando é o teu) e **«Para dividir»** (vem para a mesa e divide-se por quem está: pão, vinho em garrafa, tábuas). As pílulas estão nas três abas; **nas Entradas abre em «Para dividir»** (o normal é partilhar), nas Bebidas e Sobremesas em «Para a Ana» / «Para ti». O mesmo nas reservas e na mesa (dine in). No pedido (48) os partilhados levam «, para dividir»; na conta (41), «Pagar o meu» tem duas secções: **«O TEU»** — o que pediste «Para ti» (e o teu menu), já lá, sem nada para escolher — e **«PARA DIVIDIR»**, só com o que foi pedido «Para dividir», cada um com um círculo: **divide-se só por quem o escolher** (pode ser só um a pagar) — «2,50 €: tu e a Ana» com a tua parte 1,25 €; por escolher, «9,00 €: só o Rui» com «+ 4,50 €» a cinzento (o que passas a pagar se te juntares). O que outros pediram «Para ti» não aparece. **Na mesa, quem pede um «Para dividir» fica com ele** (vem já em «O meu», «Pediste tu») e, se outros o escolherem, divide-se só por eles (pedido 2026-12-26); **nas reservas, o «Para dividir» que ninguém pagar até ao prazo (2 dias antes) sai da reserva**, sem dívida de ninguém, e no dia pode pedir-se à mesa (mockup 41e). Na mesa, se no fim ainda faltar, o restaurante marca na conta da mesa (40) **«Pago em dinheiro»** (o cliente não paga a taxa de serviço; a taxa do plano do restaurante vai na fatura do mês) ou **«Ficou por pagar»** (contorno vermelho escuro `#9A3B27`) e avisa-nos — a equipa da À Nossa! fala com ele. Tudo isto vale **na app e na web** (o mesmo código).
- **Pagar: «O meu» / «Escolher» e o que se paga sem nome** (pedido 2026-12-26, mockups 41, 41b, 41c e 41d; na mesa e nas reservas, na app e na web): a conta tem **duas pílulas 38** a dividir a largura (pedido 2026-12-26: «junta o escolher e tudo»). **«O meu»** como acima; **«Escolher»** mostra tudo o que está por pagar — «MENUS» (com **«Escolher tudo»** verde 14 à direita do título), «POR PESSOA» e «PARA DIVIDIR» —, cada linha com o círculo para escolher (o que outro já pagou apagado com «Pago»): pagas o teu, o de quem vem contigo **sem dizer nomes**, ou tudo. **Na mesa (dine in) só se paga:** o que escolhes fica pago e pronto. **Nas reservas**, o que pagas sem nome **fica teu** — no restaurante conta como teu — **até o dares a alguém**: na tua conta, «Sem nome» com «Dar a…», que abre o popup **«Para quem é?»** (22 + «Menu Criança, já pago por ti.» 13): a pesquisa, «QUEM SEGUES» (4 fotos 56, o visto verde) — para quem tem conta — e «NÃO TEM CONTA? ENVIA O LINK» (WhatsApp, Copiar link, QR, Mais em círculos `#F2F2F2` 56), com a nota «O link é só deste menu e serve uma vez: quem o abrir fica com ele. Se não deres a ninguém, fica teu.» e «Dar ao Tomás» verde 52; por baixo, **«Dar os N de uma vez»** (um só link para o grupo: cada um que o abre fica com um dos menus livres, até acabarem; para menus diferentes, como o da criança, usa-se o link de cada menu). Cada menu sem nome é uma linha própria na conta, com o seu «Dar a…» e o seu link. **O link** (assinado, só desse menu, uma vez) abre a página de uma só mensagem: a mascote apaixonada 120, «O Rafael pagou-te o Menu Criança» 28, o sítio 13, «AS TUAS ALERGIAS» (caixa 52 + «Nenhuma») e «É meu, continuar» (depois bebidas e sobremesas, se quiser). **Ninguém reclama sozinho** o que outro pagou: só quem pagou o dá. **Partilhados já pagos não mudam** (pedido 2026-12-26): a parte que alguém já pagou fica; quem se junta depois divide só o que falta (pão de 2,50 € pago metade pela Ana: quem se junta divide o 1,25 € que falta).
- **Topo preso do perfil do parceiro ao descer** (pedido 2026-12-26, mockup 16d; **com a caixa desde 2026-12-27**, mockups 16d e 16e: «aplica para o perfil dos parceiros para além daqueles que veem no mapa»): em **todos os perfis de parceiro** (abertos da lista, do mapa, de um link ou de uma conversa), ao descer o topo fica **branco** — a seta preta 24 e, à direita dela na mesma linha, o **logótipo quadrado 52** (cantos 6) com o nome 16 e a meta 13, que sobem suavemente da cabeça (76 → 52, 20 → 16), e o partilhar 24 —; por baixo **a caixa** (branca, cantos 6, linha fina `#E3E3E3`, sem sombra, 56: a nota num quadrado verde 40, o horário 16, «N avaliações, zona, distância» 13 e «Seguir» com contorno 32), as abas presas e o esbatido branco 40; só a lista corre. Sem a foto por trás. É o mesmo do perfil aberto no mapa (§0 «Ver mapa»).
- **Escolher os menus — sempre por quantidade** (pedido 2026-12-26, mockups 16b e 16c; manda sobre o «pessoa a pessoa» de 2026-11-22 e o limite de 4): quando escolhes por **mais do que uma pessoa** (as que pagas: os acompanhantes ou toda a gente com «Pagamos nós»; quem paga o seu escolhe o seu), abre **sem nomes**, em **«QUANTOS DE CADA»** — «PAGAS POR N PESSOAS» 12, «Quantos de cada?» 22 e «Quem tem a app pode trocar o seu depois.» 13; cada menu numa linha (foto 52, nome 16, o que inclui 13, «18 € por pessoa» 13 negrito) com o «−» e o «+» em círculos `#F2F2F2` 36 e o número 16 ao meio. A barra diz «3 de 3 menus» e o valor, e o botão o que falta («Faltam 3 menus») ou «Continuar». Depois o menu aberto (17b) com **a linha dos passos** em cima (pedido 2026-12-27) — **sempre 3 passos**, um traço 4 cada com o nome 11 por baixo: **«Menus»**, **«Dividir»** e **«Pagar»**; feitos e o de agora a verde, os seguintes cinzentos `#E0E0E0` —; nos Menus, por baixo, **«Menu 2 de 7, Petiscos, 1»** 13 (o «Menu 2 de 7» a negrito) e **um pontinho 8 por menu** à direita (verde os feitos e o de agora), para qualquer número de menus; em cada menu os extras só desse menu e o botão da barra leva ao passo seguinte («Próximo menu», «Para dividir», «Ver e pagar»); o passo **«Dividir»** (17e) junta o que vem para a mesa e se divide por quem o escolher, e «Pagar» é o resumo (20); as alergias de todos e **um só pagamento**. **Com um só menu**, «Para ti» / «Para dividir» escolhem-se na mesma página, como no 17b. Nas reservas, o que pagaste sem nome fica teu até o dares (41c); «Por pessoa (N)» continua lá para dar a alguém. **Na mesa (45) também é por quantidade** (pedido 2026-12-26): «QUANTOS DE CADA?» com o «−» / «+» em cada menu, o teu e o de quem pedes contigo (um filho, por exemplo), que pagas tu; a barra diz «2 menus» e o valor; sai o «+ Juntar mais um menu». Depois, **os mesmos 3 passos, com o último «Pedir»** (pedido 2026-12-27): **«Menus»** (um menu de cada vez, «Menu 1 de 2, Tasca, 1» e os pontinhos, os extras só desse menu e as alergias dele, 45f e 45f′; também quem tem reserva e lê o QR, 45g), **«Dividir»** (45h, só com mais do que um menu) e **«Pedir»** (o «Pedir para a mesa», 48); no tablet, o passo em que se vai fica na coluna da direita. Quem tem telemóvel lê o QR e pede o seu. **Alergias na mesa** (pedido 2026-12-26, 45f): por baixo dos extras, «ALERGIAS OU INTOLERÂNCIAS» com uma linha por menu que pedes («Nenhuma» por omissão; toca-se para escrever) — vão com o pedido para a cozinha. O «Pedir para a mesa» (48) mostra só o teu pedido. **Dar os menus nas reservas:** só na aba Convidados do organizador («MENUS POR DAR», §0 «Menus por dar»), com «Dar a…» em cada menu (abre o 41c) e «Dar os N de uma vez».
- **«Nós pagamos por» depois da reserva** (pedido 2026-11-22, migração
  218): no topo do popup dos menus do organizador, quando cada convite
  paga o seu — «Nós pagamos por · N pessoas» + «Escolher» (abre «Por quem
  pagamos?»); ao guardar, essas pessoas passam para a vossa conta e
  escolhes o menu delas.
- **Trocar o menu que outro paga** (pedido 2026-11-22, migração 219): quem
  tem a comida paga por outros vê o menu escolhido («Escolhido por quem
  paga») e pode trocar por um **do mesmo valor ou mais caro** — os mais
  baratos ficam apagados («Mais barato: não dá para trocar»), os mais caros
  dizem «+ 16 € · pagas tu»; **a diferença paga-a quem troca**. Se quem paga
  mudar o menu, a troca sai.
- **«Quem paga?» na reserva** (mockup «Menus por convite e cadeirinhas»,
  2026-11-22): «Pagamos nós» ou «Cada convite paga o seu» (opção escolhida
  a verde) e, neste, «NÓS PAGAMOS POR (SE QUISERES)» — um cartão `#F2F2F2`
  com «Pessoas» + «Escolhe pelo nome · 2 escolhidas» e «Escolher» (contorno
  36); as escolhidas ficam **dentro do cartão** em pílulas verdes 38 com o
  «×» num círculo; por baixo a nota 13. «Escolher» abre **«Por quem
  pagamos?»**: voltar + «×», «2 pessoas escolhidas», «Procurar
  convidado» e um grupo por convite — «**João** traz Ana e Manuel» 13 por
  cima e uma linha por pessoa (avatar 44 branco com as iniciais, nome 16,
  «Paga por si» / «Pagas tu» a verde / «Paga João», visto verde à
  direita); «Guardar · 2 pessoas» preto 52.
- **Pagar:** cartão, Apple Pay e Google Pay em toda a app, sem Multibanco (pedido 2026-11-22); **na conta da mesa (dine in) também MB WAY** (pedido 2026-12-26).

## 6.7 Páginas do evento (pedido do Rafael, 2026-11-22; mockups «Páginas do evento · com molduras» e «… quando estão vazias»)

O mesmo desenho do painel novo (§6.5) em Orçamento, Convidados, Reservas,
Mesas, Convidar, Para os convidados, Presentes, Definições do evento e
«Pedidos para entrar»: voltar preto 44 (sem rodar), título 28 + subtítulo
13, filtros em pílulas, o **resumo branco** do topo e **cada secção numa
moldura** (`SectionFrame`). Peças partilhadas em
`shared/widgets/section_frame.dart`: `FrameTaskRow` (aviso com a linha
amarela/vermelha e o botão 36), `FrameNumbers` (números em caixas),
`FrameEmpty` (mascote animada a dormir — ou a piscar o olho em «Está tudo
tratado» —, título 16, frase 13 e a ação), `FrameNote`, `FrameButton36`,
`FrameButton44`.

- **Orçamento:** em «Todos», o resumo de todos os eventos (gasto de
  todos os tetos), «Gasto» e «Por pagar» e «Por evento · N» (uma linha por
  evento, que abre o desse evento); num evento, tocar no resumo muda o **teto** («Mudar o teto ›»; sem
  teto, «Definir o teto»); números «Gasto» e «Por pagar»; pagamentos — os
  das reservas em aviso com «Pagar», os que fazes por fora com «Marcar
  pago» (contorno) ou «Pago»; categorias **aparecem sozinhas** (com gastos
  ou teto) e, sem teto, «Pôr teto».
- **Convidados:** o resumo mostra o **teto de convidados** do onboarding
  («120 de 150 convidados», tocar muda; sem ele, «Definir o teto»);
  «Pedidos para entrar» até 4 em aviso com «Ver» e, a mais, «+X pedidos»
  com as fotos e «Ver»; a lista em molduras por resposta («Por responder»,
  «Vão», «Não vão»), 5 de cada e **«Ver todos (N)»** (contorno 44).
- **Pedidos para entrar** (`/guests/pedidos`): um pedido de cada vez —
  foto 76, nome 20, @ e cidade, eventos, em comum e quem traz, as fotos em
  comum, as respostas, «Quem é para vocês?», «Ver perfil», «Recusar» +
  «Aceitar»; os outros por baixo com «Ver».
- **Barra de eventos** (pedido 2026-11-23, só em Reservas e Orçamento;
  `EventPills`, `shared/widgets/event_pills.dart`): por baixo do título,
  «Todos» + uma pílula por evento que organizas; abre no **evento
  aberto**. Com um só evento não aparece. Só se carrega o que está
  escolhido.
- **Reservas:** as do evento escolhido na barra («Os parceiros de
  <evento>»; em «Todos», as de todos os eventos com o nome do evento em
  cada linha, sem «Já têm tratado?»); **«Para fazer»** com os pagamentos
  («Pagar», abre os popups) e as **propostas recebidas** (linha amarela).
  Por baixo dos serviços, a moldura **«Já têm tratado? · N de M»**
  (pedido 2026-11-23: a página «Serviços tratados» juntou-se às Reservas):
  uma linha por categoria (nome 16, «Na app · …» / «Fora da app» / «Não
  precisam» 13, etiqueta «Tratado» / «Dispensado» / «Por tratar» e seta);
  tocar abre o popup com «Ainda precisamos» · «Já tratámos» · «Não
  precisamos» (círculo verde com o visto), «Com quem?» se foi fora da app,
  e «Guardar» preto 52.
- **Mesas:** **sem Mesa de Honra nem pista de dança**; mesas em caixas
  brancas com os lugares à volta, «n/8» ao centro e o estado por baixo
  («6 de 8», «Completa», «Bloqueada» — **sem cadeado**); a mesa escolhida
  com quem lá está por baixo; «Por sentar» e «Para o local» (copiar a
  lista) em molduras.
- **Presentes:** «Já oferecidos» no resumo; «Receber» com o **Envelope —
  em dinheiro ou por transferência** (IBAN, `events.gift_iban`), os
  envelopes recebidos e a morada; a lista numa moldura.
- **Definições do evento:** «Organizadores» (quem organiza, avatar 44 +
  nome 16 + papel 13, «Ainda organizas sozinho.» e «Convidar quem ajuda» —
  preto quando estás sozinho, contorno com mais gente), «O convite» (o
  código com «Copiar» e «Copiar o link do convite»), «O evento»,
  «Conteúdo» (Para os convidados, galeria, presentes/bilhetes) e
  «Arquivo», cada um numa moldura.
- **Vazio:** a mascote a dormir com o que vai aparecer e a ação; resumos a
  0 com a barra vazia; nada de avisos para o que falta escrever (diz-se no
  valor da linha, p. ex. «Por escrever»).

## 6.8 Painéis do parceiro (pedido do Rafael, 2026-11-25; mockups «Parceiro · painéis»)

O mesmo desenho do painel do organizador (§6.5, §6.7): resumo branco em
cima, cada secção numa moldura (`SectionFrame`), «Para fazer» com a linha
amarela/vermelha (`FrameTaskRow`) e os três estados do §4, números em
caixas (`FrameNumbers`). Notificações, mensagens e conversas são as mesmas
peças dos organizadores (§6).

- **Perfil por completar** (pedido 2026-11-27, prancheta «Parceiro 5»;
  `PartnerProfileProgress`): enquanto o perfil não está publicado, o Início
  abre com o cartão branco «O TEU PERFIL» (percentagem 40, barra, «Completa
  o perfil a 100 % para a equipa te verificar.», os passos feitos com o visto
  verde e os que faltam com o botão 36: fotos do trabalho, descrição,
  preços e dados bancários, NIF e IBAN) e a moldura «VERIFICAÇÃO»: antes
  dos 100 % «Ainda não podes pedir» com «Pedir verificação» apagado; a 100 %
  o botão preto (`submit_partner_profile_for_review`); depois «A equipa
  responde em 24 h». Os pedidos só aparecem depois de verificado.
- **Início:** topo (logótipo + nome, QR, sino, ⋯) · «Olá, Nome!» 28 ·
  resumo «ESTE MÊS» (receita 40, linha preta 1,5) · PARA FAZER (pedidos e
  avaliações por responder) · ESTA SEMANA (7 dias, hoje a preto, ponto
  verde nos dias com eventos, e os próximos) · NÚMEROS · O TEU NEGÓCIO
  (calendário, pagamentos, resultados, avaliações, contratos) · **A TUA
  PÁGINA** (ver como os clientes, preços, portefólio, disponibilidade,
  localização, dados do negócio, cancelamento, loja) · convidar.
- **Pedidos:** pílulas Recebidos / Confirmados / Concluídos, resumo e
  molduras por estado (Por responder, Proposta enviada, À espera do sinal,
  Confirmadas, Concluídos).
- **Pedido / Reserva:** título 28 + «tipo · dia · cidade», aviso «Por
  responder» ou o resumo «Faltam N dias», e O pedido, Mensagem, a
  informação do evento por categoria (§6.2) e Documentos em molduras.
- **Perfil** (pedido 2026-11-25, mockup «Perfil igual ao que os
  organizadores veem»): com o perfil publicado, é **a mesma página do
  parceiro** que os organizadores abrem (§6.2) — no topo o sino e as
  Definições (pretos 44, sem aro) em vez de voltar / favorito;
  «Editar perfil» + «Partilhar perfil» em vez de Seguir + Mensagem; sem a
  barra de reservar; no fim «O TEU LINK E QR» e «MODO PRO». **Sempre esta
  página**, também antes de publicado (o estado da verificação vai no fim).
- **Horário de funcionamento** (migração 241, 2026-11-25; `OpeningHours`,
  `shared/widgets/opening_hours.dart`): pede-se no onboarding («Quando estão
  abertos?», em cima «Todos os dias» com «Aplicar a todos» — as mesmas
  horas em todos os dias abertos —, e uma linha por dia com as horas numa
  pílula — abre a roda «ABRE ÀS / FECHA ÀS» — e o interruptor aberto /
  fechado), muda-se em **Disponibilidade** (Início › A tua página ›
  Horário e disponibilidade, «HORÁRIO DE FUNCIONAMENTO» em cima) e aparece na página do parceiro em
  «HORÁRIO» numa **linha curta que abre** (pedido 2026-11-25): o ponto (verde aberto, cinzento fechado), «Aberto agora · fecha às 19:00» / «Fechado agora · abre amanhã às 10:00» 16 negrito e a seta; tocar abre o popup «Horário» com os 7 dias (hoje a negrito).
- **Pagamentos e Resultados:** resumo branco sem sombra; o resto em
  molduras.
- **Pedidos · Alterações:** os pedidos de alteração e de outro dia do
  cliente por responder, com a linha amarela e «Ver».
- **Calendário:** resumo «ESTE MÊS» (eventos), o mês numa moldura, o dia
  escolhido e «A SEGUIR · N».
- **Avaliações:** resumo com a nota e as barras; «POR RESPONDER» e
  «RESPONDIDAS» em molduras; vazio com a estrela a dormir.
- **Contratos:** resumo «CONTRATADO» (valor, barra, recebido / falta) e os
  contratos por estado (Aguardam o sinal, Em vigor, Concluídos,
  Cancelados) em molduras.
- **Serviços e preços:** pílulas Pacotes / Só orçamento; «PACOTES · N» com
  «+ Adicionar pacote» (contorno 44), «EXTRAS · N» com «+ Adicionar extra»;
  em só orçamento, «QUANTO PODE CUSTAR».

## 6.9 Fluxos novos: boas-vindas, conta, criar evento e parceiro (pedido do Rafael, 2026-11-27)

Pranchetas «Fluxo novo» do canvas. Peças em `shared/widgets/flow_kit.dart`
(`FlowPage`, `FlowCta`, `FlowField`, `FlowChoiceCard`, `FlowCheckBox`,
`FlowPillGrid`).

- **Desenho:** fundo **branco** em todos os ecrãs (pedido 2026-11-28; antes
  fundos suaves de cor — `FlowTint` ficou branco), traços do progresso (4) em
  cima, «À Nossa!» (ou «Novo evento») à esquerda e «Saltar», «Voltar» ou
  «Fechar» à direita; o conteúdo; o **título 54 por baixo do conteúdo** (era 44, pedido 2026-11-28); o
  botão preto 56 com o texto à esquerda e o círculo branco 40 com a seta; um
  rodapé 15 («Já tens conta? **Entrar**»). A mascote **sem círculo por trás**, maior
  (`FlowStarHalo`, 1,15× da caixa) e com uma **mancha abstrata verde
  eucalipto** `#C9DDD4` por trás; a sombra no chão é uma mancha irregular
  `#4F6B4A` (em toda a app). As caixas, cartões, mosaicos e pílulas não
  escolhidos são brancos com a **linha preta 1,5**; o rodapé fica a **32**
  do botão e a **32** do fundo (mais a barra do iPhone) (pedidos
  2026-11-28). Escolhido: **preto** (cartões, mosaicos e pílulas); nas
  categorias do parceiro, as outras com a linha preta 1,5.
- **Boas-vindas 1 a 3** (só na primeira vez, sem conta): estrela, título e
  botão, sem frase. **Boas-vindas 4** «Como vais usar a À Nossa!?»: dois
  cartões grandes (organizar eventos ou ter um negócio), obrigatório, sem
  visto. **Boas-vindas 5** «Entra na À Nossa!»: Apple, Google e a caixa
  **«Tenho 18 anos ou mais e aceito os Termos e a Privacidade»**
  (obrigatória antes de qualquer botão). **Boas-vindas 6** «Entra com o teu
  email»: email, palavra-passe com «Mostrar» e a regra a verde, os 18 anos e
  «Criar conta».
- **Organizador:** «O teu perfil» (foto, nome, @ com a verificação, bio
  opcional) e «Tudo pronto, Nome!» com «Começar» (vai ao Explorar) e «Criar o
  meu evento». As permissões pedem-se ao entrar na app logo a seguir a criar
  a conta (`/permissoes`), nunca dentro do criar evento.
- **Criar evento** (o «+» de Meus eventos, `/novo-evento`), em **dois
  ecrãs** (pedido 2026-11-28): 1 «Que evento vais criar?» — o tipo em
  mosaicos 82, **3 por linha e todos da mesma largura** (na última linha os
  lugares vazios guardam a largura) e «Como vai ser?» (Comer fora / Num
  espaço / Em casa), «Continuar»; 2 «Como se chama?» — o nome e «Quando?»
  («Dia e hora» numa só pílula, que abre «Quando é?»: o calendário do mês e
  a roda «A QUE HORAS?», com «Só o dia» para quem ainda não sabe a hora;
  `showOnbDayTimeSheet`) e «Confirmar evento». **Ao reservar** (pedido
  2026-11-28), se o parceiro está aberto à hora do evento, a hora já vem
  posta e o passo salta; se não, o passo «Para que horas queres reservar?»
  abre com o aviso amarelo «O evento está marcado para as 21:00, mas X só
  está aberto das 12:00 às 20:00. Escolhe outra hora.» Depois «Evento
  feito!» com «Convidar» (a
  página Convidar: por link ou a pessoas da app). O «Como vai ser?» fica em
  `events.event_format` (migração 245).
- *(Saiu a 2027-01-02, pedido do Rafael: o evento novo abre logo o painel com as abas, §0 «Painéis, mockups de 2026-12-27».)* **Painel do evento acabado de criar** (sem convidados nem reservas;
  `FreshEventPanel`): cartão azul com a capa por pôr, o dia, o nome 28 e
  «Convidar» 52; «A seguir» com «Quantas pessoas» e «A que horas» (pessoas
  previstas, sem limite de entradas); o caminho «Até ao …» em três paragens
  (comer fora: «Até ao jantar»; em casa, a meio «Comida e bebidas»). Com o
  primeiro convidado ou reserva, volta o painel normal (§6.5).
- **Parceiro:** depois de entrar, sempre: 1 «Como se chama o teu negócio?»
  (nome e o que faz, até 3, grelha de 3 iguais), 2 «Onde trabalhas?» (morada,
  mapa e «Deslocas-te até», grelha de 2), 3 «A tua foto de perfil» com a
  pré-visualização do cartão e «Criar o meu perfil», 4 «Já está quase!» (os
  passos que faltam) e o Início com o perfil por completar (§6.8).

## 7. Alertas

- **Alertas suaves** (pedido 2026-12-20, mockup 25; manda sobre o resto
  deste §7): os alertas e avisos são uma **caixa da cor suave do tom, sem
  linha nem ponto**, cantos 6, com o título 13/14 negrito na cor escura do
  tom e a frase 13 — amarelo `#FDF1DC` / `#8A5A00`, vermelho `#F8E4DF` /
  `#9A3B27`, verde `#F1F6F2` / `#263B2D` (`AlertOutline` com o fundo por
  omissão, `AlertStrip`, `alertSoftFill`, `alertInk`). A moldura dos cartões
  de evento (fundo transparente) mantém a linha da cor do tom.
- *(Antes de 2026-12-20: fundo branco + linha fina 1,5 da cor do tom com um
  ponto antes do texto.)*
- Tons:
  - **Amarelo** `#F2A01B` — pendente (para fazer, falta o sinal,
    "Proposta por responder", taxas a descontar…).
  - **Vermelho** `#C8553D` — urgente: o prazo acaba em **3 dias ou menos**
    (ou já acabou). `toneForDue(prazo)` decide.
  - **Verde** `#4F6B4A` — convite para um evento.
- **Brilho:** ao aparecer (entrar na aba), a linha brilha uns segundos e
  depois fica parada. O brilho **pulsa só na linha e uns pixéis para dentro**
  (pedido 2026-11-22) — nunca à volta da caixa nem por cima do cartão todo. Amarelo e verde 3 vezes (2 s / 2,4 s), vermelho 4 vezes
  (1,4 s). Nunca a piscar sem parar.
- **Alertas nos cartões de evento** (pedido do Rafael, 2026-11-22, mockup
  «Alerta com ação nos cartões», forma A; sem o sinal «!» na foto desde
  2026-11-22): a linha à volta do cartão (a moldura do §4) fica na cor
  do tom, com o brilho só na linha (para dentro), e por baixo do rodapé
  vem a tarefa **sem pílula nem fundo**: o ponto, a tarefa com o prazo mais perto em 13 negrito («Pagar o sinal ao
  fotógrafo · +1») e o botão preto 36 com a ação — «Pagar» (pagamentos),
  «Ver» (propostas, presente), «Responder» («Diz se vais»), «Fazer» (o
  resto). **Cor pelo prazo de cada coisa**: vermelho a **3 dias ou menos**
  do prazo (ou já passado), amarelo antes disso; sem prazo, conta a data do
  evento; com amarelas e vermelhas ao mesmo tempo, a cor da mais urgente.
  Pagamentos: o sinal conta logo (amarelo); o resto, o pagamento único (sem
  sinal) e a parte do convidado **só aparecem nos 6 dias antes do prazo**
  (amarelo) e ficam vermelhos nos últimos 3. Tocar abre o «Para fazer»
  (organizador: o painel do evento; convidado: a página do evento).
  **Só conta o que está na lista «Para fazer»** (pedido 2026-11-22) —
  organizador: pagamentos com prazo, propostas dos parceiros e pedidos
  para entrar; convidado: responder, escolher/pagar a parte e o presente.
  As **sugestões nunca** fazem alerta nos cartões.
- Convite: uma linha fina (envelope num círculo verde claro, "CONVITE POR
  RESPONDER" 11, frase 15 negrito, data 13, e por baixo «Não vou» com contorno + «Vou» preto, 36), nunca um
  bloco verde cheio.

## 8. Texto e tom

- Português de Portugal. "Taxa de serviço", nunca "comissão".
- **Nunca o «·» no texto da app** (regra do Rafael, 2026-11-28: «sem estes
  · regra!»): partes de uma linha separam-se com **vírgula** («Casamento,
  Sáb, 12 jun 2027», «Fotografia, Porto»); contadores entre **parênteses**
  («PARA FAZER (2)», «Programa (5)»); o valor num botão só com um espaço
  («Pagar 120,00 €», «Continuar 98 €»); números de conta «terminado em
  1234». Os exemplos com «·» que ainda aparecem neste documento leem-se
  assim.
- **Eventos e organizadores, nunca «casal»/«noivos»** (pedido 2026-11-23):
  «Código do evento», «aguarda aprovação dos organizadores», «Os
  organizadores ainda não indicaram…».
- Botões com verbos curtos ("Pedir orçamento", "Ver evento").
- Sem funcionalidades inventadas: o design não promete o que a app não faz.
