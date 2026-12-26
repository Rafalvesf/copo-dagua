/// Termos e Política de Privacidade da À Nossa! (2026-10-25).
///
/// Rascunho preparado com base no funcionamento real da app (pagamentos
/// retidos, comissão, reembolsos, disputas, dados tratados). Deve ser
/// revisto por um advogado antes do lançamento. Os dados da empresa estão
/// em [LegalEntity] — preencher antes de publicar.
library;

class LegalEntity {
  static const name = '[Nome legal da empresa]';
  static const nif = '[NIF]';
  static const address = '[Morada da sede]';
  static const email = '[email de contacto]';
  static const updated = '16 de novembro de 2026';
}

class LegalSection {
  final String title;
  final List<String> paragraphs;
  const LegalSection(this.title, this.paragraphs);
}

class LegalDoc {
  final String title;
  final String intro;
  final List<LegalSection> sections;
  const LegalDoc(this.title, this.intro, this.sections);
}

const termsDoc = LegalDoc(
  'Termos e Condições',
  'Estes termos regem a utilização da À Nossa!, a app que liga quem organiza um evento aos parceiros que o tornam possível. Ao criar conta, aceitas estes termos.',
  [
    LegalSection('1. Quem somos', [
      'A À Nossa! é explorada por ${LegalEntity.name}, NIF ${LegalEntity.nif}, com sede em ${LegalEntity.address} ("À Nossa!", "nós"). Contacto: ${LegalEntity.email}.',
      'A À Nossa! é uma plataforma de intermediação: os serviços do evento (espaço, catering, fotografia, música, etc.) são prestados pelos parceiros, que são os únicos responsáveis por eles. A À Nossa! não é parte do contrato de prestação de serviços entre o organizador e o parceiro.',
    ]),
    LegalSection('2. Contas', [
      'Há três tipos de conta: organizador (quem organiza o evento), parceiro (quem presta serviços) e convidado (quem é convidado para um evento).',
      'Para criar uma conta de organizador ou de parceiro tens de ter pelo menos 18 anos. Os dados que indicas têm de ser verdadeiros e estar atualizados.',
      'És responsável por manter a tua palavra-passe em segredo e por tudo o que é feito com a tua conta. Se suspeitares de uso indevido, avisa-nos.',
    ]),
    LegalSection('3. Parceiros', [
      'Os perfis de parceiro são revistos pela À Nossa! antes de aparecerem aos organizadores. Para receber pagamentos, o parceiro tem de indicar os dados de identificação e a conta bancária pedidos na app, que são enviados à Stripe, a entidade que processa os pagamentos.',
      'O parceiro é responsável pela qualidade e legalidade dos seus serviços, pelas licenças necessárias e por emitir a fatura legal ao organizador. Os comprovativos gerados pela app não são faturas.',
      'Os preços indicados pelos parceiros incluem IVA.',
    ]),
    LegalSection('4. Propostas, reservas e pagamentos', [
      'O organizador pede um orçamento (ou escolhe um pacote), o parceiro envia uma proposta (ou aceita o pedido) e a reserva fica a aguardar o primeiro pagamento: o sinal ou, nas categorias sem sinal, o valor todo. A reserva só fica confirmada quando esse pagamento é feito.',
      'O sinal corresponde à percentagem indicada na proposta (por defeito, 30%) e tem de ser pago até 30 dias antes do evento; se a reserva for aceite depois disso, tem de ser pago nas 48 horas seguintes. O sinal pode e deve ser pago logo: só com o sinal pago a data fica garantida; até lá, o parceiro pode cancelar a reserva e aceitar outro pedido para o mesmo dia. O restante tem de ser pago até 14 dias antes do evento, ou no prazo mais curto que o parceiro indicar (no mínimo 1 dia antes), e só pode ser pago nos 6 dias anteriores a esse prazo. A app avisa 6 dias antes de cada prazo e nos últimos 3 dias. Se o sinal ou o restante não forem pagos até ao prazo, a reserva é cancelada e o que já foi pago não é devolvido. Em restaurantes, bares, flores e decoração, bolos, convites, aluguer, photobooth, experiências, atividades, jogos, animação infantil, spa e transporte não há sinal: paga-se o valor todo de uma vez. Esse pagamento segue o prazo do restante, menos nos restaurantes: aí cada pessoa escolhe o seu menu e o de quem traz e paga logo, até 2 dias antes do evento (a app avisa 7 dias antes, 3 dias antes e no último dia); quem não paga até lá sai da reserva e os outros vão na mesma; quem paga tem 48 horas para cancelar e receber tudo de volta. O mesmo vale para todas as reservas sem sinal (pagas de uma vez). Passadas as 48 horas, quem pagou ainda pode cancelar, mas a taxa de serviço não é devolvida e fica para o parceiro uma parte do valor da reserva, conforme a antecedência: 2,5 % com mais de 30 dias até ao evento, 10 % entre 7 e 30 dias e 25 % a menos de 7 dias; se a regra de cancelamento do parceiro for mais favorável, vale essa. Nas reservas com sinal, o sinal é devolvido se cancelares nas 48 horas seguintes ao pagamento; depois, perdes o sinal, mas podes cancelar e não pagas o restante. Os produtos da Loja também se pagam por inteiro.',
      'Sobre o valor do parceiro, a À Nossa! cobra ao organizador uma taxa de serviço, por escalões sobre o valor total da reserva (atualmente 5% até 2 000 € e 4% acima, mais 1 € por pagamento, IVA incluído), mostrada antes de pagar. Esta taxa remunera o serviço da À Nossa! (plataforma, proteção do pagamento e apoio) e é igual para todos os métodos de pagamento: nunca há qualquer encargo por pagar com cartão ou com outro meio. Ao parceiro é descontada uma taxa de serviço, também por escalões sobre o valor total da reserva (atualmente 5% até 2 000 € e 4% acima, mais 1 € por pagamento, IVA incluído, igual à do organizador), no momento em que o dinheiro é libertado; parceiros novos não pagam esta taxa nos dois primeiros meses depois de criarem o perfil (três meses para os primeiros 100 parceiros, "Parceiros Fundadores"). Convites: parceiros e organizadores têm um link de convite; a cada cinco pessoas que entram por esse link e fazem o primeiro pagamento, quem convidou tem 50% de desconto na taxa de serviço da sua transação seguinte. Só conta quem ainda não tinha feito nenhum pagamento na À Nossa! (no caso de clientes de um parceiro, quem abre o link antes de qualquer pedido ou reserva com esse parceiro). Todas as contas novas têm 50% de desconto na taxa de serviço da primeira transação: o organizador no primeiro pagamento, o parceiro na primeira reserva paga que recebe. O parceiro pode pôr-se em destaque (sem mensalidade e pelo tempo que quiser): as reservas de clientes que chegaram ao parceiro através do destaque têm mais 6 pontos percentuais nesta taxa. A À Nossa! emite fatura de ambas.',
      'Bilhetes de eventos públicos pagos: quem compra paga apenas o preço anunciado pelo organizador. O valor é pago diretamente ao organizador, a quem é descontada a taxa de serviço da À Nossa! (atualmente 5% do valor mais 1 € por compra, IVA incluído), a que se soma o custo cobrado pelo processador de pagamentos ao organizador. Quem compra nunca paga qualquer encargo pelo meio de pagamento. Para vender bilhetes, o organizador tem de confirmar os seus dados junto da Stripe na app.',
      'Os pagamentos são processados pela Stripe, o nosso processador de pagamentos (cartão, Apple Pay ou Google Pay). A À Nossa! nunca vê nem guarda os dados do teu cartão.',
      'O sinal pago com cartão (incluindo Apple Pay e Google Pay) fica cativo no cartão durante as 48 horas em que pode ser recuperado e só é cobrado quando elas acabam; se a reserva for cancelada antes, é libertado todo, sem nenhuma cobrança. Os pagamentos de reservas só se fazem com cartão, Apple Pay ou Google Pay. O dinheiro pago fica retido pela À Nossa! e é transferido ao parceiro assim: o sinal, 48 horas depois de ser pago (quando deixa de poder ser recuperado pelo organizador); o restante e os pagamentos do valor todo (categorias sem sinal), 3 dias depois da data do evento, desde que não tenha sido reportado nenhum problema nesse período.',
    ]),
    LegalSection('5. Cancelamentos e reembolsos', [
      'Se o organizador cancelar a reserva: o sinal só é devolvido se o cancelamento for feito nas 48 horas seguintes ao seu pagamento e se a proposta do parceiro o permitir; o restante é devolvido se o cancelamento for feito com pelo menos 30 dias de antecedência do evento. Nas categorias sem sinal, o valor todo é devolvido se o cancelamento for feito nas 48 horas seguintes ao pagamento (se a proposta o permitir) ou dentro do prazo de cancelamento grátis do parceiro.',
      'Se o parceiro cancelar a reserva, o organizador recebe de volta o que pagou, menos a taxa de serviço.',
      'Cada parceiro define a sua regra de cancelamento, mostrada no perfil antes de reservar. Por defeito: restaurantes, bares, atividades, experiências, jogos, spa e animação infantil até 2 horas antes do início; transporte e alojamento segundo as condições do parceiro; prendas de grupo até à compra e, depois, segundo o parceiro; restantes serviços segundo a regra base deste ponto (sinal nas primeiras 48 horas, restante até 30 dias antes). Com cartão, o valor fica cativo até ao fim do prazo de cancelamento grátis, enquanto o banco o permitir; depois é cobrado e, se cancelares a tempo, reembolsado. Um valor ainda cativo é libertado todo, sem nenhuma cobrança. De um valor já cobrado devolve-se tudo menos a taxa de serviço, seja quem for a cancelar. Bilhetes não se cancelam, mas podem ser revendidos na app. Quando a regra do parceiro difere destas, vale a que estiver no perfil no momento da reserva.',
      'Os reembolsos são feitos para o meio de pagamento usado e chegam normalmente em 5 a 10 dias úteis.',
      'Estas regras não afastam os direitos que a lei te dá enquanto consumidor.',
    ]),
    LegalSection('6. Problemas com um serviço', [
      'Se houver um problema com um serviço, reporta-o na app até 3 dias depois do evento. Enquanto o problema estiver em análise, o pagamento ao parceiro fica retido.',
      'A À Nossa! analisa a informação das duas partes e pode decidir devolver ao organizador todo ou parte do valor pago. Fazemos o possível por resolver com justiça, mas a responsabilidade pelo serviço é sempre do parceiro.',
    ]),
    LegalSection('7. Avaliações e conteúdos', [
      'Só podes avaliar um parceiro depois de uma reserva concluída. As avaliações têm de ser verdadeiras e respeitosas.',
      'És responsável pelo que publicas (mensagens, fotos da galeria, comentários). Não é permitido conteúdo ilegal, ofensivo, enganoso ou que viole direitos de terceiros. Ao publicar, autorizas a À Nossa! a mostrar esse conteúdo às pessoas do evento ou da conversa a que se destina.',
      'Podemos remover conteúdos e suspender contas que violem estes termos.',
    ]),
    LegalSection('8. Responsabilidade', [
      'Fazemos o possível para que a app funcione sem falhas, mas não garantimos que esteja sempre disponível. Na medida permitida por lei, a À Nossa! não é responsável pelos serviços prestados pelos parceiros nem por danos indiretos resultantes do uso da app.',
    ]),
    LegalSection('9. Alterações', [
      'Podemos atualizar estes termos. Se a alteração for importante, avisamos-te na app antes de entrar em vigor.',
    ]),
    LegalSection('10. Lei e litígios', [
      'Estes termos regem-se pela lei portuguesa.',
      'Em caso de litígio de consumo, podes recorrer a uma entidade de resolução alternativa de litígios, como o Centro de Arbitragem de Conflitos de Consumo de Lisboa (www.centroarbitragemlisboa.pt) ou outra da lista em www.consumidor.gov.pt. Tens também o Livro de Reclamações Eletrónico (www.livroreclamacoes.pt).',
    ]),
    LegalSection('11. Contactos', [
      'Para qualquer questão, usa "Falar com a equipa À Nossa!" nas Definições ou escreve para ${LegalEntity.email}.',
    ]),
  ],
);

const privacyDoc = LegalDoc(
  'Política de Privacidade',
  'Explicamos aqui que dados pessoais tratamos, para quê e quais são os teus direitos, de acordo com o Regulamento Geral sobre a Proteção de Dados (RGPD).',
  [
    LegalSection('1. Responsável pelo tratamento', [
      '${LegalEntity.name}, NIF ${LegalEntity.nif}, ${LegalEntity.address}. Contacto para privacidade: ${LegalEntity.email}.',
    ]),
    LegalSection('2. Que dados tratamos', [
      'Conta: nome, email, telemóvel, tipo de conta e palavra-passe (guardada de forma cifrada).',
      'Evento: tipo e data do evento, local, orçamento, tarefas, plano de mesas, fotos da galeria e mensagens trocadas na app.',
      'Convidados: os dados que o organizador introduz (nome, contacto, acompanhantes, resposta ao convite, menu e restrições alimentares) e os que o próprio convidado indica.',
      'Parceiros: dados do negócio, fotos e preços. Os dados de identificação e o IBAN para receber pagamentos são enviados diretamente à Stripe e não ficam guardados pela À Nossa!.',
      'Pagamentos: valores, datas e estado dos pagamentos. Os dados do cartão são tratados apenas pela Stripe.',
      'Com a tua autorização: localização aproximada (para mostrar parceiros perto de ti), câmara (para fotos) e notificações.',
      'Dados técnicos: registos de erros da app (o erro, o tipo de dispositivo e o identificador da conta — sem nome nem email), para corrigirmos problemas.',
      'Utilização da app: passos importantes (por exemplo, criar o evento ou pedir um orçamento), categorias de parceiros que vês e cliques em parceiros em destaque, ligados à tua conta, para melhorar a app e as sugestões. Não são partilhados com anunciantes.',
    ]),
    LegalSection('3. Para que usamos os dados', [
      'Para prestar o serviço que pediste: criar e gerir o evento, ligar-te aos parceiros, processar reservas, pagamentos e reembolsos (execução do contrato).',
      'Para cumprir obrigações legais, como as fiscais e contabilísticas.',
      'Para manter a app segura, prevenir fraude e corrigir erros (interesse legítimo).',
      'Para notificações, localização e câmara, apenas com o teu consentimento, que podes retirar a qualquer momento nas definições do telemóvel.',
      'Não vendemos os teus dados nem os usamos para publicidade de terceiros.',
    ]),
    LegalSection('4. Dados dos convidados', [
      'Quando o organizador adiciona convidados, é ele quem decide que dados introduz e tem de ter legitimidade para o fazer (por exemplo, o convidado deu-lhe esses contactos). Os convidados podem pedir-nos acesso, correção ou eliminação dos seus dados a qualquer momento.',
      'As restrições alimentares e alergias podem revelar informação de saúde. Só são pedidas para o organizador e o catering prepararem o evento, e são apagadas automaticamente 90 dias depois da data do evento.',
    ]),
    LegalSection('5. Com quem partilhamos', [
      'Dentro da app: com as pessoas do mesmo evento ou conversa, na medida necessária (por exemplo, o parceiro vê os dados da reserva e o nome do organizador).',
      'Depois de pago o sinal de uma reserva, o parceiro contratado vê, para preparar o serviço, o número de convidados confirmados, os nomes, os menus escolhidos, as alergias e restrições alimentares indicadas e a distribuição pelas mesas. Não vê emails nem telefones dos convidados.',
      'Prestadores de serviços que tratam dados por nossa conta: Supabase (base de dados e autenticação, servidores na UE, em Frankfurt), Stripe (pagamentos), GitHub e Vercel (alojamento da app e do painel de administração), Sentry (registo de erros), Google Firebase Cloud Messaging (notificações no telemóvel Android e iPhone), InvoiceXpress (emissão de faturas), Google e Apple (só se escolheres entrar com essas contas) e Giphy (pesquisa de GIFs no chat, só o termo pesquisado).',
      'Alguns destes prestadores podem tratar dados fora da UE; nesse caso, existem as garantias exigidas pelo RGPD, como as cláusulas contratuais-tipo da Comissão Europeia.',
      'Autoridades, quando a lei o exigir.',
    ]),
    LegalSection('6. Durante quanto tempo', [
      'Enquanto a tua conta estiver ativa. Podes apagá-la a qualquer momento em Definições › Conta › Apagar conta: os teus dados pessoais são apagados de imediato, exceto os que a lei nos obriga a guardar (por exemplo, registos de pagamentos, durante 10 anos, sem o teu nome). Se tiveres reservas ativas, tens de as cancelar ou esperar que o evento passe.',
      'Alguns dados têm prazos mais curtos, apagados automaticamente: alergias e restrições alimentares e pedidos para entrar num evento, 90 dias depois do evento; passos de utilização sem conta iniciada, 90 dias; dados de utilização ligados à conta, 24 meses.',
      'Para estatística, a app não guarda identificadores no teu dispositivo: o identificador anónimo de utilização existe só enquanto a app está aberta.',
    ]),
    LegalSection('7. Os teus direitos', [
      'Podes apagar a tua conta e descarregar uma cópia dos teus dados diretamente em Definições › Conta ("Apagar conta" e "Descarregar os meus dados"). As notificações desligam-se em Definições › Conta › Notificações. Podes também pedir acesso aos teus dados, a sua correção, eliminação ou portabilidade, opor-te a um tratamento ou pedir a sua limitação, e retirar um consentimento dado. Para isso, usa "Falar com a equipa À Nossa!" nas Definições ou escreve para ${LegalEntity.email}. Respondemos no prazo de um mês.',
      'Tens também o direito de apresentar reclamação à Comissão Nacional de Proteção de Dados (www.cnpd.pt).',
    ]),
    LegalSection('8. Segurança', [
      'Os dados viajam sempre cifrados, o acesso é limitado por regras de permissões em cada tabela e a equipa só acede ao necessário para dar suporte.',
    ]),
    LegalSection('9. Armazenamento no dispositivo', [
      'A app guarda no teu dispositivo apenas o necessário para funcionar: a sessão iniciada, preferências (por exemplo, o evento aberto e os filtros) e, se aceitares, a subscrição das notificações. É armazenamento estritamente necessário, por isso não pedimos consentimento para ele.',
      'Não usamos cookies nem identificadores de publicidade, nem ferramentas de estatística de terceiros.',
    ]),
    LegalSection('10. Menores', [
      'As contas de organizador e de parceiro são para maiores de 18 anos. Dados de menores (por exemplo, crianças acompanhantes de um convidado) só são tratados quando introduzidos por um adulto responsável, para a organização do evento.',
    ]),
    LegalSection('11. Alterações', [
      'Se alterarmos esta política de forma importante, avisamos-te na app.',
    ]),
  ],
);

/// Página pública para pedir a eliminação da conta (2026-10-28) — a
/// Google Play exige um endereço web para isto, sem ter de instalar a app.
const deleteAccountDoc = LegalDoc(
  'Apagar a tua conta',
  'Podes apagar a tua conta da À Nossa! e os dados associados a qualquer momento, sem custos.',
  [
    LegalSection('Na app (o mais rápido)', [
      '1. Entra na tua conta na app ou em rafalvesf.github.io/copo-dagua.',
      '2. Abre Definições › Conta › Apagar conta.',
      '3. Escreve APAGAR para confirmar. A conta é apagada de imediato.',
    ]),
    LegalSection('Sem acesso à app', [
      'Envia um email para ${LegalEntity.email} a partir do endereço da conta, com o assunto "Apagar conta". Apagamos a conta em até 30 dias e confirmamos por email.',
    ]),
    LegalSection('O que é apagado', [
      'Nome, email, telefone, fotografia de perfil, mensagens, fotografias e comentários na galeria, convidados e listas, e o perfil de parceiro (deixa de aparecer na pesquisa).',
    ]),
    LegalSection('O que guardamos e durante quanto tempo', [
      'Registos de pagamentos e faturas, sem o teu nome, durante 10 anos, porque a lei fiscal portuguesa o obriga. Eventos partilhados com outras pessoas passam para o outro organizador.',
      'Se tiveres reservas ativas, tens de as cancelar ou esperar que o evento passe antes de apagar a conta.',
    ]),
  ],
);
