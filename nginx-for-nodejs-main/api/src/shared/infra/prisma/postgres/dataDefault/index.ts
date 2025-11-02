const groups = [
  {
    id: 'cjld2cjzh0074qzrmn831i7uj',
    name: 'role-super-admin',
    description: 'Super Administrador',
  },

  {
    id: 'cjld2cjzh0077qzrmn831i7um',
    name: 'role-admin',
    description: 'Administrador',
  },
  {
    id: 'cjld2cjzh0069qzrmn831i7ue',
    name: 'role-user',
    description: 'Usuário',
  },
  {
    id: 'cjld2cjzh0080qzrmn831i7up',
    name: 'role-client',
    description: 'Colaborador',
  },
]

const person = {
  id: 'cjld2cjzh0088qzrmn831i7ux',
  name: 'Djamilson',
  email: 'djamilson@gmail.com',
  cpf: '17984639035',
}
// 123456
const user = {
  id: 'cjld2cjzh002zrmn831i7sl',
  password: '$2y$10$ZNKCF9dhjcRMMwrD4jCI6OFynK3Gs058UUBSPpCImVwY2TouPWYlG',
  person_id: 'cjld2cjzh0088qzrmn831i7ux',
}


const personClient = {
  id: 'cmhggam1500197twmmm6mmal9',
  name: 'Cliente Teste',
  email: 'cliente@gmail.com',
  cpf: '17984639032',
}

const userClient = {
  id: 'cmhggam1500197twmmm6mmal8',
  password: '$2y$10$ZNKCF9dhjcRMMwrD4jCI6OFynK3Gs058UUBSPpCImVwY2TouPWYlG',
  person_id: 'cmhggam1500197twmmm6mmal9',
}

const usersCompaniesGroups = [
  {
    user_id: 'cjld2cjzh002zrmn831i7sl',
    group_id: 'cjld2cjzh0077qzrmn831i7um',
    company_id: 'cjld2cjzh0060qzrmn831i7tv',
  },
  {
    user_id: 'cjld2cjzh002zrmn831i7sl',
    group_id: 'cjld2cjzh0074qzrmn831i7uj',
    company_id: 'cjld2cjzh0060qzrmn831i7tv',
  },
  {
    user_id: 'cjld2cjzh002zrmn831i7sl',
    group_id: 'cjld2cjzh0080qzrmn831i7up',
    company_id: 'cjld2cjzh0060qzrmn831i7tv',
  },

  {
    user_id: 'cmhggam1500197twmmm6mmal8',
    group_id: 'cjld2cjzh0080qzrmn831i7up',
    company_id: 'cjld2cjzh0060qzrmn831i7tv',
  },
]

const politicsSummaries = [
  {
    id: 'cjld2cjzh0060qzrmn831i7tv',
    title: 'Resumo da política',
    sub_title: 'Política de trocas e devoluções',
  },
  {
    id: 'cjld2cjzh0085qzrmn831i7uu',
    title: 'Casos sem reembolso',
    sub_title:
      'Importante lembrar que não vamos fazer a devolução do valor se:',
  },
  {
    id: 'cjld2cjzh0086qzrmn831i7uv',
    title: 'Como cancelar',
    sub_title: 'Como realizar o cancelamento',
  },
  {
    id: 'cjld2cjzh0092qzrmn831i7vb',
    title: 'Como trocar',
    sub_title: 'Como realizar a troca',
  },

  {
    id: 'cjld2cjzh0091qzrmn831i7va',
    title: 'Troca por defeito',
    sub_title: 'Troca por defeito',
  },

  {
    id: 'cjld2cjzh0078qzrmn831i7un',
    title: 'Prazo para concluir o processo de troca',
    sub_title: 'Prazo para concluir o processo de troca',
  },
  {
    id: 'cjld2cjzh0081qzrmn831i7uq',
    title: 'Como devolver',
    sub_title: 'Como devolver',
  },
  {
    id: 'cjld2cjzh0076qzrmn831i7ul',
    title: 'Reembolso',
    sub_title: 'Devolução do valor pago',
  },
  {
    id: 'cjld2cjzh0083qzrmn831i7us',
    title: 'Quando recusar a entrega',
    sub_title: 'Quando recusar a entrega',
  },

  {
    id: 'cjld2cjzh0070qzrmn831i7uf',
    title: 'Mais informações',
    sub_title: 'Mais informações',
  },
]

const politicsSummariesItems = [
  {
    description:
      'Para trocar ou devolver um produto o prazo é de até 7 (sete) dias corridos;',
    politic_summary_id: 'cjld2cjzh0060qzrmn831i7tv',
  },
  {
    description:
      'A exceção são os itens de moda como bolsas, sapatos e roupas, vendidos e entregues pela Shooferta, que podem ser devolvidos em até 30 (trinta) dias corridos;',
    politic_summary_id: 'cjld2cjzh0060qzrmn831i7tv',
  },
  {
    description:
      'Estando dentro desses prazos, a troca ou devolução é grátis. ;)',
    politic_summary_id: 'cjld2cjzh0060qzrmn831i7tv',
  },

  {
    description:
      'Não houver uma solicitação de troca registrada antes pelo Minha Conta;',
    politic_summary_id: 'cjld2cjzh0085qzrmn831i7uu',
  },
  {
    description: 'A solicitação estiver fora do prazo;',
    politic_summary_id: 'cjld2cjzh0085qzrmn831i7uu',
  },
  {
    description:
      'A gente receber o que você devolveu no Centro de Distribuição da Shooferta, analisar e não estiver tudo de acordo com o que você relatou;',
    politic_summary_id: 'cjld2cjzh0085qzrmn831i7uu',
  },
  {
    description:
      'O produto tenha itens/acessórios que você não devolveu junto com ele.',
    politic_summary_id: 'cjld2cjzh0085qzrmn831i7uu',
  },

  {
    description:
      'Para realizar o cancelamento de um pedido pelo site, é só entrar em Minha Conta, depois na seção Pedidos, escolher o pedido e clicar em Cancelar.',
    politic_summary_id: 'cjld2cjzh0086qzrmn831i7uv',
  },
  {
    description: 'Após a entrega, você poderá só trocar ou devolver.',
    politic_summary_id: 'cjld2cjzh0086qzrmn831i7uv',
  },
  {
    description:
      'Se o seu produto internacional foi taxado pelos Correios e voce deseja desistir da entrega por isso, você precisa entrar no    site do Correios para recusar o objeto. Após a recusa, é só entrar em contato com a gente que vamos fazer o reembolso do valor. ;)',
    politic_summary_id: 'cjld2cjzh0086qzrmn831i7uv',
  },
  {
    description:
      'Para realizar pelo site é só entrar em Minha Conta, depois na seção Pedidos, escolher o pedido e clicar em Trocar ou Devolver.',
    politic_summary_id: 'cjld2cjzh0092qzrmn831i7vb',
  },

  {
    description:
      'A devolução do produto pode ser realizada por postagem nos Correios, por coleta ou devolução na própria loja em que retirou.',
    politic_summary_id: 'cjld2cjzh0092qzrmn831i7vb',
  },

  {
    description:
      'É só conferir como fazer em cada caso na seção Como devolver. ;)',
    politic_summary_id: 'cjld2cjzh0092qzrmn831i7vb',
  },

  {
    description:
      'Comunicações sobre produtos com defeito devem ser feitas em até 90 (noventa) dias corridos, se forem bens duráveis (por exemplo, geladeira e ar-condicionado}, e 30 (trinta) dias corridos, se forem bens não duráveis (por exemplo, alimentos e bebidas)',
    politic_summary_id: 'cjld2cjzh0091qzrmn831i7va',
  },

  {
    description:
      'Entre em contato com o fornecedor para que ele informe a rede de atendimento credenciada. Veja aqui os telefones das assistências técnicas.',
    politic_summary_id: 'cjld2cjzh0091qzrmn831i7va',
  },
  {
    description:
      'Antes de pedir ajuda, consulte o manual de instruções que acompanha o produto. Ele traz dicas importantes sobre instalação e  manutenção, além dos telefones dos postos autorizados.',
    politic_summary_id: 'cjld2cjzh0091qzrmn831i7va',
  },
  {
    description:
      'Se o fabricante não corrigir o defeito em  até 30 (trinta) dias corridos, você tem direito a um produto novo, à devolução do valor pago ou a um abatimento no preço que pagou.',
    politic_summary_id: 'cjld2cjzh0091qzrmn831i7va',
  },
  {
    description: 'Caso não consiga uma solução, avise a gente.',
    politic_summary_id: 'cjld2cjzh0091qzrmn831i7va',
  },

  {
    description:
      'A gente tem o prazo de até 30 (trinta) dias corridos, contados a partir do recebimento do produto no Centro de Distribuição, para verificar se a solicitação está dentro da nossa política de trocas e devoluções.',
    politic_summary_id: 'cjld2cjzh0078qzrmn831i7un',
  },

  {
    description:
      'No caso de produtos comprados de lojas parceiras, no nosso Marketplace, também contamos o prazo de 30 (trinta) dias corridos a partir do recebimento do produto no estoque deles.',
    politic_summary_id: 'cjld2cjzh0078qzrmn831i7un',
  },

  {
    description:
      'Você viu que está dentro dos nossos prazos pra troca ou devolução, pediu a troca pelo Minha Conta ou pelo aplicativo e agora quer saber como fazer pra devolver o produto? É fácil:',
    politic_summary_id: 'cjld2cjzh0081qzrmn831i7uq',
  },
  {
    description:
      'O produto deve ser devolvido na embalagem original ou similar;',
    politic_summary_id: 'cjld2cjzh0081qzrmn831i7uq',
  },
  {
    description:
      'Sem indícios de uso, sem violação do lacre original do fabricante;',
    politic_summary_id: 'cjld2cjzh0081qzrmn831i7uq',
  },
  {
    description:
      'Acompanhado da Nota Fiscal (o Danfe) com o motivo pelo qual está devolvendo escrito atrás da nota;',
    politic_summary_id: 'cjld2cjzh0081qzrmn831i7uq',
  },
  {
    description:
      'Acompanhado também dos manuais e todas as peças/acessórios que o acompanham.',
    politic_summary_id: 'cjld2cjzh0081qzrmn831i7uq',
  },

  {
    description:
      'A gente vai devolver o valor do produto dependendo da forma de pagamento que você escolheu durante a compra. Ou seja, se você pagou com:',
    politic_summary_id: 'cjld2cjzh0076qzrmn831i7ul',
  },

  {
    description:
      'Cartão de crédito: a administradora do cartão recebe a notificação e, então, você vai ser estornado de todo o valor do produto devolvido de uma vez, mesmo que tenha escolhido pagar parcelado. Você pode conferir o reembolso do valor na fatura do cartão, que vai estar como crédito.',
    politic_summary_id: 'cjld2cjzh0076qzrmn831i7ul',
  },

  {
    description:
      'O prazo do estorno depende da administradora do cartão, mas geralmente o valor aparece em até duas faturas, geradas depois da sua solicitação de devolução do produto.',
    politic_summary_id: 'cjld2cjzh0076qzrmn831i7ul',
  },
  {
    description:
      'Boleto bancário ou débito em conta: vamos fazer um depósito em até 10 (dez) dias úteis na conta corrente de quem fez a compra, que não pode ser uma conta conjunta.',
    politic_summary_id: 'cjld2cjzh0076qzrmn831i7ul',
  },

  {
    description:
      'O CPF do titular da conta corrente tem que ser o mesmo que consta lá no pedido, que também é igual ao que está no cadastro da pessoa que comprou.',
    politic_summary_id: 'cjld2cjzh0076qzrmn831i7ul',
  },

  {
    description:
      'Se quem comprou não tiver uma conta corrente com esses requisitos, vai ser gerada, também em até 10 (dez) dias úteis, uma Ordem de Pagamento no valor do produto em nome de quem fez a compra. Ela vai poder ser resgatada em qualquer agência do Banco Itaú, só precisando apresentar documento de identidade e CPF. Esse valor fica disponível até 60 (sessenta) dias corridos, então cuidado pra não perder o prazo, tá?',
    politic_summary_id: 'cjld2cjzh0076qzrmn831i7ul',
  },
  {
    description: 'Recebimento do valor reembolsado',
    politic_summary_id: 'cjld2cjzh0076qzrmn831i7ul',
  },

  {
    description:
      'PIX: você recebe um crédito em conta no valor do PIX feito, em até 2 (duas) horas.',
    politic_summary_id: 'cjld2cjzh0076qzrmn831i7ul',
  },

  {
    description:
      'Vale presente ou vale compra: você recebe o vale de volta em até 1 (um) dia útil.',
    politic_summary_id: 'cjld2cjzh0076qzrmn831i7ul',
  },

  {
    description:
      'A gente envia os produtos exatamente como eles chegam do fabricante. Você deve recusar a entrega e descrever o motivo no verso da Nota Fiscal (Danfe) nos seguintes casos:',
    politic_summary_id: 'cjld2cjzh0083qzrmn831i7us',
  },
  {
    description:
      'Você já solicitou o cancelamento, mas o produto já estava em rota de entrega;',
    politic_summary_id: 'cjld2cjzh0083qzrmn831i7us',
  },
  {
    description:
      'Embalagem aberta ou avariada, por exemplo, amassada ou molhada;',
    politic_summary_id: 'cjld2cjzh0083qzrmn831i7us',
  },
  {
    description: 'Produto quebrado, amassado, riscado ou danificado;',
    politic_summary_id: 'cjld2cjzh0083qzrmn831i7us',
  },
  {
    description: 'Produto completamente diferente do que você   comprou;',
    politic_summary_id: 'cjld2cjzh0083qzrmn831i7us',
  },
  {
    description: 'Peças ou acessórios faltando;',
    politic_summary_id: 'cjld2cjzh0083qzrmn831i7us',
  },

  {
    description:
      'Se, por qualquer razão, você não recusar a entrega, tem até 90 (noventa) dias corridos para entrar em contato com a gente, se forem bens duráveis, e até 30 (trinta) dias corridos se forem bens não duráveis.',
    politic_summary_id: 'cjld2cjzh0083qzrmn831i7us',
  },
  {
    description:
      'Se ficar alguma dúvida, você pode acessar nossa página de Perguntas e Respostas Frequentes. ;)',
    politic_summary_id: 'cjld2cjzh0070qzrmn831i7uf',
  },
]

const politics = [
  {
    id: 'cjld2cjzh0089qzrmn831i7uy',
    name: 'Política de troca',
    reading_time: 1,
    slug: 'politica-de-troca',
    description:
      'Como faço para solicitar uma troca? Você pode efetuar a solicitação de troca em até 7 (sete) dias corridos após o recebimento do seu pedido, mas fique atento às nossas regras de trocas: Devem ser enviados pelo cliente todos os itens da solicitação de devolução; O produto deve ser devolvido em sua embalagem original; O produto não pode conter indícios de uso; O produto deve conter todas as etiquetas intactas; O produto deve ser enviado juntamente com manuais e acessórios. Caso as regras não sejam cumpridas, a solicitação de troca não será aceita e os custos de reenvio serão de responsabilidade do cliente. Solicitar a troca do seu produto é muito simples! Basta enviar um e-mail com o título: Solicitação de troca, informando o motivo e o número do pedido para o e-mail emaildaloja@nomelja.com.br . Inclua as fotos do produto que está solicitando a devolução. Você receberá um e-mail com todas as instruções. Vários tipos de mercadorias estão isentos de devolução. Produtos perecíveis, tais como alimentos, flores, jornais ou revistas não podem ser devolvidos. Nós também não aceitamos produtos íntimos ou sanitários, materiais perigosos, líquidos ou gases inflamáveis. Itens adicionais que não podem ser devolvidos: * Cartões presente * Produtos de software para download * Alguns itens de higiene pessoal e de saúde Para efetuar a devolução, apresente o recibo ou comprovante de compra. Por favor, não envie sua compra de volta ao fabricante. Em certos casos, serão emitidos apenas reembolsos parciais (quando aplicável): * Livros com sinais óbvios de uso * CDs, DVDs, fitas VHS, software, vídeo games, fitas cassete, ou discos de vinil que tenham sido abertos. * Qualquer produto                que não esteja em sua condição original, que esteja danificado ou com partes faltando, não sendo devido a qualquer erro de nossa parte. * Qualquer produto que for devolvido mais de 30 dias após a entrega Reembolsos (quando aplicável) Uma vez que o produto para devolução for recebido e verificado, enviaremos um e-mail para notificá-lo que recebemos sua mercadoria para devolução. Também iremos notificá-lo sobre a aprovação ou rejeição do seu reembolso. Caso seja aprovado, o seu reembolso será processado. Emitiremos o crédito automaticamente no seu cartão de crédito ou método de pagamento da compra em alguns dias. Reembolso atrasado ou não recebido (quando aplicável) Se você ainda não recebeu o reembolso, primeiro verifique sua conta bancária novamente. Em seguida, entre em contato com sua empresa de cartão de crédito, já que pode demorar algum tempo até o reembolso ser lançado. Depois entre em contato com o seu banco. Geralmente, existe um tempo processamento antes de lançar um reembolso. Se você já fez tudo isso e ainda não recebeu o reembolso, por favor, entre em contato conosco através do emaildaloja@ermail.com.br. Mercadorias em oferta (quando aplicável) Você só pode pedir o reembolso de produtos com preço normal. Infelizmente, não é possível solicitar reembolso de mercadorias em oferta. Trocas (quando aplicável) Só trocamos produtos que vierem com defeito ou danificados. Se você precisar trocá-lo pelo mesmo produto, envie um e-mail para o shooferta@gmail.com e envie o seu produto para: Quadra 1003 Sul, AL 28, QI-17, LT 13, Palmas-TO, CEP: 77.018-452, plano diretor Sul. Presentes Se o produto foi marcado como presente durante a compra e foi enviado diretamente para você, você receberá um vale presente com o mesmo valor da compra. Você receberá um vale presente pelo correio quando recebermos o produto devolvido. Se o produto não foi marcado como presente durante a compra, ou caso quem o presenteou enviou o produto para si mesmo para entregá-lo pessoalmente, enviaremos um reembolso a quem deu o presente. Essa pessoa vai saber que você solicitou a devolução. Frete Para fazer a devolução do produto, você deve informa o email para shooferta@gmail.com que enviaremos o endereço de devolução. Você será responsável pelo pagamento do frete para devolver o produto. Não reembolsamos o frete. Se você receber um reembolso, o custo do frete de devolução será deduzido do seu reembolso. Dependendo de onde você mora, o tempo de frete de devolução pode variar. Se você vai enviar um produto acima de R$100,00, considere contratar um serviço de transporte com rastreamento ou seguro de transporte. Não podemos garantir o recebimento do produto que você enviar de volta.',
  },
  {
    id: 'cjld2cjzh0090qzrmn831i7uz',
    name: 'Política de devolução',
    reading_time: 1,
    slug: 'politica-de-devolucao',
    description:
      'DEVOLUÇÕES ---- Nossa política é de 30 dias. Passados os 30 dias da compra, infelizmente não é possível solicitar reembolso ou troca. Para poder efetuar a devolução, o produto não pode ter sido usado e deve estar nas mesmas condições que você o recebeu. Ele também deve estar na embalagem original. Vários tipos de mercadorias estão isentos de devolução. Produtos perecíveis, tais como alimentos, flores, jornais ou revistas não podem ser devolvidos. Nós também não aceitamos produtos íntimos ou sanitários, materiais perigosos, líquidos ou gases inflamáveis. Itens adicionais não retornáveis: * Cartões-presente * Produtos de software que podem ser baixados * Alguns itens de saúde e cuidados pessoais Para concluir seu retorno, solicitamos um recibo ou uma prova de compra. Por favor, não envie sua compra de volta ao fabricante. Há certas situações em que apenas reembolsos parciais são concedidos (se aplicáveis) * Livro com sinais óbvios de uso * CD, DVD, fita VHS, software, videogame, fita cassete ou disco de vinil que tenha sido aberto. * Qualquer produto que não esteja em sua condição original, que esteja danificado ou com partes faltando, não sendo devido a qualquer erro de nossa parte. * Qualquer produto que for devolvido mais de 30 dias após a entrega Reembolsos (se aplicável) Uma vez que o produto para devolução for recebido e verificado, enviaremos um e-mail para notificá-lo que recebemos sua mercadoria para devolução. Também vamos notificar você sobre a aprovação ou rejeição do seu reembolso. Caso seja aprovado, o seu reembolso será processado. Emitiremos o crédito automaticamente no seu cartão de crédito ou forma de pagamento da compra em alguns dias. Reembolso atrasado ou ausente (se aplicável) Se você ainda não recebeu o reembolso, primeiro verifique sua conta bancária novamente. Em seguida, entre em contato com sua operadora de cartão de crédito, já que pode levar algum tempo até o reembolso ser efetuado. Depois entre em contato com o seu banco. Em geral, existe um tempo de processamento antes de um reembolso ser efetuado. Se você já fez tudo isso e ainda não recebeu seu reembolso, entre em contato conosco pelo e-mail shooferta@gmail.com. Mercadorias em promoção (se aplicável) Apenas itens com preços normais podem ser reembolsados, infelizmente as mercadorias em promoção não podem ser reembolsadas. Trocas (se aplicável) Selecionar um plano Apenas substituímos itens se estiverem com defeito de fabricação ou danificados. Se você precisar trocá-lo pelo mesmo item, envie-nos um e-mail shooferta@gmail.com e envie seu item para: Brasil Qd 1003 Sul, Al 28, QI 17 Lt 13, Plano Diretor Sul, Al 28 QI 17, Palmas, TO, 77018-452, Brasil. Presentes Se o item tiver sido marcado como um presente quando foi comprado e enviado diretamente para você, você receberá um crédito de presente no valor da sua devolução. Você receberá um cartão-presente pelo correio quando recebermos item devolvido. Se o item não foi marcado como presente durante a compra, ou caso a pessoa que fez a compra enviou o item para si mesma para entregar para você pessoalmente, enviaremos um reembolso a quem deu o presente, e essa pessoa saberá que você solicitou a devolução. Frete Para fazer a devolução, envie o produto para: Brasil Qd 1003 Sul, Al 28, QI 17 Lt 13, Plano Diretor Sul, Al 28 QI 17, Palmas, TO, 77018-452, Brasil. Você será responsável pelo pagamento do custo de frete para devolver o item. Os custos de frete não são reembolsáveis. Se você receber um reembolso, o custo do frete de devolução será deduzido do seu reembolso. Dependendo de onde você mora, o tempo de frete de devolução pode variar. Se você vai enviar um produto acima de $75, considere contratar um serviço de frete com rastreamento ou um seguro de frete. Não garantimos o recebimento do item que você devolver.',
  },
  {
    id: 'cjld2cjzh0029qzrmn831i7sq',
    name: 'Política de privacidade',
    reading_time: 1,
    slug: 'politica-de-privacidade',
    description:
      'Fui Editado com sucesso. Esta Política de privacidade descreve como suas informações essoais são coletadas, usadas e compartilhadas quando você visita ou faz uma compra no www.shooferta.com.br (o "Site"). INFORMAÇÕES PESSOAIS QUE COLETAMOS Quando você visita o Site, coletamos automaticamente determinadas informações sobre o seu dispositivo, incluindo informações sobre seu navegador da web, endereço IP, fuso horário e de alguns dos cookies instalados no seu dispositivo. Além disso, à medida que você navega no Site, coletamos informações sobre as páginas da web ou produtos individuais que você visualiza, quais sites ou termos de pesquisa que indicaram o Site a você e informações sobre como você interage com o Site. Referimo-nos a essa informação coletada automaticamente como "Informações do dispositivo". Coletamos Informações do dispositivo usando as seguintes tecnologias: COOKIES Segue uma lista dos cookies que usamos. Nós os listamos para que você possa escolher se você quer optar pelos cookies. _session_id, token único, por sessão, Permite ao Shopify armazenar informações sobre sua sessão (referenciador, landing page, etc.) _shopify_visit, nenhum dado retido, Persistente por 30 minutos da última visita, Usado pelo rastreador de estatísticas interno do provedor do site para gravar o número de visitas _shopify_uniq, nenhum dado retido, expira à meia-noite (relativo ao visitante) do próximo dia, Conta o número de visitas de uma loja de um único cliente. carrinho, token único, persistente por 2 semanas, Armazena informações sobre os itens do seu carrinho. _secure_session_id, token único, por sessão storefront_digest, token único, indefinido, Se a loja tem uma senha, ela é usada para determinar se o visitante atual tem acesso. - “Arquivos de log” rastreiam ações que ocorrem no Site e coletam dados, incluindo seu endereço IP, tipo de navegador, provedor de serviços de Internet, páginas de referência/saída e registros de data/hora. - “Beacons da web”, “tags” e “pixels” são arquivos eletrônicos usados para registrar informações sobre como você navega no Site. [[INSIRA DESCRIÇÕES DE OUTROS TIPOS DE TECNOLOGIAS DE RASTREAMENTO UTILIZADAS]] Além disso, quando você faz uma compra ou tenta fazer uma compra no Site, nós coletamos algumas informações suas, incluindo seu nome, endereço de faturamento, endereço de entrega, informações de pagamento (incluindo números de cartão de crédito [[INSERIR QUALQUER OUTRO TIPO DE PAGAMENTO ACEITO]]}, endereço de e-mail e número de telefone. Nós chamamos essas informações de “Informações do pedido”. [[INSERIR QUALQUER OUTRA INFORMAÇÃO COLETADA: DADOS OFFLINE, DADOS/LISTAS DE MARKETING COMPRADOS]] Quando falamos sobre “Informações pessoais” nesta Política de privacidade, estamos falando sobre Informações do dispositivo e Informações do pedido. COMO USAMOS SUAS INFORMAÇÕES PESSOAIS? Em geral, nós usamos as Informações do pedido que coletamos para processar quaisquer pedidos feitos por meio do Site (incluindo o processamento das suas informações de pagamento, a organização do frete e o fornecimento de faturas e/ou confirmações de pedidos). Além disso, usamos essas Informações do pedido para: nos comunicarmos com você; rastrear nossos pedidos para identificar possíveis riscos ou fraudes; e quando de acordo com as preferências que você compartilhou conosco, para fornecer informações ou publicidade relacionadas aos nossos produtos ou serviços. [[INSERIR OUTROS USOS DE INFORMAÇÕES DO PEDIDO]] Nós usamos as Informações do dispositivo que coletamos para nos ajudar a rastrear possíveis riscos e fraudes (especificamente seu endereço IP) e, de forma mais geral, para melhorar e otimizar o nosso Site (por exemplo, gerando análises sobre como nossos clientes navegam e interagem com o Site, e para avaliar o sucesso das nossas campanhas de marketing e publicidade). [[INSERIR OUTROS USOS DE INFORMAÇÕES DO DISPOSITIVO, INCLUINDO: PUBLICIDADE/RETARGETING]] COMPARTILHAMENTO DE SUAS INFORMAÇÕES PESSOAIS Nós compartilhamos suas Informações pessoais com terceiros para nos ajudar a usá-las conforme descrito acima. Por exemplo, nós usamos a Shopify para alimentar nossa loja virtual. Você pode ler mais sobre como a Shopify usa suas Informações pessoais aqui: https://www.shopify.com/legal/privacy. Também usamos o Google Analytics para nos ajudar a entender como nossos clientes usam o Site. Você pode ler mais sobre como o Google usa suas Informações pessoais aqui: https://www.google.com/intl/pt-BR/policies/privacy/. Você também pode desativar o Google Analytics aqui: https://tools.google.com/dlpage/gaoptout. Por fim, podemos também compartilhar suas Informações pessoais para cumprir com as leis e regulamentos cabíveis, para responder a uma intimação, mandado de busca ou outra solicitação legal de informações que recebermos, ou para proteger nossos direitos. [[INCLUIR SE USAR REMARKETING OU PUBLICIDADE SEGMENTADA]] PUBLICIDADE COMPORTAMENTAL Conforme descrito acima, nós usamos suas Informações pessoais para fornecer anúncios ou comunicações de marketing segmentadas que acreditamos ser de seu interesse. Para saber mais sobre como a publicidade segmentada funciona, visite a página educacional da Network Advertising Initiative (“NAI”) em http://www.networkadvertising.org/understanding-online-advertising/how-does-it-work. Você pode desativar a publicidade segmentada usando os links abaixo: [[ INCLUIR LINKS DE DESCADASTRAMENTO DOS SERVIÇOS USADOS. LINKS FREQUENTES: FACEBOOK - https://www.facebook.com/settings/?tab=ads GOOGLE - https://www.google.com/settings/ads/anonymous BING - https://advertise.bingads.microsoft.com/en-us/resources/policies/personalized-ads ]] Além disso, é possível desativar alguns desses serviços acessando o portal de descadastramento da Digital Advertising Alliance em http://optout.aboutads.info/. NÃO RASTREAR Por favor, observe que nós não alteramos a coleta de dados e as práticas de uso do nosso Site quando vemos um sinal de Não rastrear no seu navegador. [[INCLUIR SE A LOJA ESTIVER LOCALIZADA NA EUROPA OU SE A LOJA TIVER CLIENTES NA EUROPA]] SEUS DIREITOS Se você é um residente europeu, tem o direito de acessar as informações pessoais que mantemos sobre você e de solicitar que suas informações pessoais sejam corrigidas, atualizadas ou excluídas. Se você quiser exercer esse direito, entre em contato conosco usando as informações de contato abaixo. Além disso, se você for um residente europeu, observe que estamos processando suas informações para cumprir os contratos que podemos ter com você (por exemplo, se você fizer um pedido pelo Site) ou para proteger nossos interesses comerciais legítimos listados acima. Além disso, observe que suas informações serão transferidas para fora da Europa, inclusive para o Canadá e os Estados Unidos. RETENÇÃO DE DADOS Ao fazer um pedido no Site, nós manteremos suas Informações do pedido em nossos registros a menos e até que você nos peça para excluir essas informações. [[INCLUIR RESTRIÇÃO DE IDADE SE NECESSÁRIO]] MENORES DE IDADE O Site não é destinado para pessoas com menos de [[INSERIR IDADE]]. MUDANÇAS Nós podemos atualizar esta Política de privacidade periodicamente para refletir, por exemplo, mudanças em nossas práticas ou por outros motivos operacionais, legais ou regulamentares. FALE CONOSCO Para saber mais sobre nossas práticas de privacidade, caso tenha dúvidas ou se quiser fazer uma reclamação, entre em contato conosco por e-mail em shooferta@gmail.com ou pelo correio usando as informações abaixo: Brasil Qd 1003 Sul, Al 28, QI 17 Lt 13, Plano Diretor Sul, Al 28 QI 17, Palmas, TO, 77018-452, Brasil',
  },
  {
    id: 'cjld2cjzh0060qzrmn831i7tv',
    name: 'Termos e condições',
    reading_time: 1,
    slug: 'termos-e-condicoes',
    description:
      'TERMOS DE SERVIÇO ---- VISÃO GERAL Este site é operado pela SHOOFERA. Em todo o site, os termos "nós", "nós" e "nosso" se referem à SHOOFERTA. SHOOFERTA oferece este site, incluindo todas as informações, ferramentas e serviços disponíveis neste site, para você, o usuário, mediante a sua aceitação de todos os termos, condições, políticas e avisos estabelecidos aqui. Ao visitar nosso site e/ou comprar alguma coisa no nosso site, você está utilizando nossos "Serviços" e, consequentemente, concorda com os seguintes termos e condições ("Termos de serviço", "Termos"}, incluindo os termos e condições e políticas adicionais mencionados neste documento e/ou disponíveis por hyperlink. Esses Termos de serviço se aplicam a todos os usuários do site, incluindo, entre outros, os usuários que são visualizadores, fabricantes, clientes, lojistas e/ou colaboradores de conteúdo. Leia estes Termos de serviço cuidadosamente antes de acessar ou utilizar o nosso site. Ao acessar ou usar qualquer parte do site, você concorda com os Termos de serviço. Se você não concorda com todos os termos e condições deste contrato, então você não pode acessar o site ou usar quaisquer serviços. Se esses Termos de serviço são considerados uma oferta, a aceitação é expressamente limitada a esses Termos de serviço. Quaisquer novos recursos ou ferramentas que forem adicionados à loja atual também devem estar sujeitos aos Termos de serviço. Você pode revisar a versão mais atual dos Termos de serviço quando quiser nesta página. Reservamo-nos o direito de atualizar, alterar ou trocar qualquer parte desses Termos de serviço ao publicar atualizações e/ou alterações no nosso site. É sua responsabilidade verificar periodicamente as alterações feitas nesta página. Seu uso contínuo ou acesso ao site após a publicação de quaisquer alterações constitui aceitação de tais alterações. Nossa loja está hospedada na Shopify Inc. Esta empresa nos fornece a plataforma de e-commerce online que nos permite vender nossos produtos e serviços para você. SEÇÃO 1 - TERMOS DA LOJA VIRTUAL Ao concordar com estes Termos de serviço, você declara que tem idade mínima de maioridade em seu estado ou município de residência, ou que é maior de idade em seu estado ou município de residência, e que nos deu sua permissão para permitir que qualquer um de seus dependentes menores use este site. Você não deve usar nossos produtos para qualquer fim ilegal ou não autorizado. Você também não pode, ao usufruir deste Serviço, violar quaisquer leis em sua jurisdição (incluindo, entre outras, as leis de direitos autorais). Você não deve transmitir nenhum vírus ou qualquer código de natureza destrutiva. Violar qualquer um dos Termos resultará na rescisão imediata dos seus Serviços. SEÇÃO 2 - CONDIÇÕES GERAIS Reservamo-nos o direito de recusar o serviço a qualquer pessoa, por qualquer motivo, a qualquer momento. Você entende que o seu conteúdo (não incluindo informações de cartão de crédito) pode ser transferido sem criptografia e pode: (a) ser transmitido por várias redes; e (b) sofrer alterações para se adaptar e se adequar às exigências técnicas de conexão de redes ou dispositivos. As informações de cartão de crédito sempre são criptografadas durante a transferência entre redes. Você concorda em não reproduzir, duplicar, copiar, vender, revender ou explorar qualquer parte do Serviço, uso do Serviço, acesso ao Serviço, ou qualquer contato no site através do qual o Serviço seja fornecido, sem nossa permissão expressa por escrito. Os títulos usados neste contrato são incluídos apenas por conveniência e não limitam ou afetam os Termos. SEÇÃO 3 - PRECISÃO, COMPLETUDE E PERÍODO DE VALIDADE DAS INFORMAÇÕES Não nos responsabilizamos se as informações disponibilizadas neste site não forem precisas, completas ou atuais. O material deste site é fornecido apenas para fins informativos e não deve ser usado como a única base para tomar decisões sem consultar fontes de informações primárias, mais precisas, mais completas ou mais atuais. Qualquer utilização do material deste site é por sua conta e risco. Este site pode conter certas informações históricas. As informações históricas podem não ser atuais e são fornecidas apenas para sua referência. Reservamo-nos o direito de modificar o conteúdo deste site a qualquer momento, mas nós não temos obrigação de atualizar nenhuma informação em nosso site. Você concorda que é de sua responsabilidade acompanhar as alterações no nosso site. SEÇÃO 4 - ALTERAÇÕES DO SERVIÇO E DOS PREÇOS Os preços de nossos produtos estão sujeitos a alterações sem aviso prévio. Reservamo-nos o direito de, a qualquer momento, modificar ou descontinuar o Serviço (ou qualquer parte ou conteúdo do mesmo) sem aviso prévio em qualquer momento. Não nos responsabilizamos por você ou por qualquer terceiro por qualquer modificação, alteração de preço, suspensão ou descontinuação do Serviço. SEÇÃO 5 - PRODUTOS OU SERVIÇOS (se aplicável) Certos produtos ou serviços podem estar disponíveis exclusivamente online através do site. Tais produtos ou serviços podem ter quantidades limitadas e são sujeitos a apenas devolução ou troca, de acordo com nossa Política de devolução. Fizemos todo o esforço possível para exibir da forma mais precisa as cores e imagens dos nossos produtos que aparecem na loja. Não podemos garantir que a exibição de qualquer cor no monitor do seu computador será precisa. Reservamo-nos o direito de, mas não somos obrigados a, limitar as vendas de nossos produtos ou Serviços para qualquer pessoa, região geográfica ou jurisdição. Podemos exercer esse direito conforme cada caso individual. Reservamo-nos o direito de limitar as quantidades de quaisquer produtos ou serviços que oferecemos. Todas as descrições de produtos ou preços de produtos são sujeitos a alteração a qualquer momento sem aviso prévio, a nosso critério exclusivo. Reservamo-nos o direito de descontinuar qualquer produto a qualquer momento. Qualquer oferta de produtos ou serviços neste site é nula onde for proibido por lei. Não garantimos que a qualidade de quaisquer produtos, serviços, informações ou outros materiais comprados ou obtidos por você vão atender às suas expectativas, ou que quaisquer erros no Serviço serão corrigidos. SEÇÃO 6 - PRECISÃO DE COBRANÇA E INFORMAÇÕES DA CONTA Nós nos reservamos o direito de recusar qualquer pedido que você fizer conosco. Podemos, a nosso próprio critério, limitar ou cancelar o número de produtos comprados por pessoa, por domicílio ou por pedido. Tais restrições podem incluir pedidos feitos na mesma conta de cliente, no mesmo cartão de crédito, e/ou pedidos que usem a mesma fatura e/ou endereço de entrega. Caso façamos uma alteração ou cancelemos um pedido, podemos tentar notificá-lo entrando em contato com o endereço de e-mail e/ou o número de telefone/endereço de faturamento fornecido no momento em que o pedido foi feito. Reservamo-nos o direito de limitar ou proibir pedidos que, a nosso critério exclusivo, pareçam ter sido feitos por lojistas, revendedores ou distribuidores. Você concorda em fornecer suas informações de conta e compra completas para todas as compras feitas em nossa loja. Você concorda em atualizar prontamente sua conta e outras informações, incluindo seu e-mail, números de cartão de crédito e datas de validade, para que possamos completar suas transações e contatar você quando preciso. Para mais informações, por favor, veja nossa Política de devolução. SEÇÃO 7 - FERRAMENTAS OPCIONAIS Podemos fornecer a você acesso a ferramentas de terceiros sobre as quais não monitoramos nem temos controle ou entrada. Você reconhece e concorda que nós fornecemos acesso a tais ferramentas no estado em que se encontram e conforme a disponibilidade, sem quaisquer garantias, declarações ou condições de qualquer tipo e sem qualquer endosso. Não nos responsabilizamos de forma alguma pelo seu uso de ferramentas opcionais de terceiros. O uso de ferramentas opcionais oferecidas por meio do site é inteiramente por sua conta e risco, e você deve se familiarizar e aprovar os termos das ferramentas que são fornecidas por fornecedor(es) terceiro(s). Também podemos, futuramente, oferecer novos serviços e/ou recursos por meio do site (incluindo o lançamento de novas ferramentas e recursos). Tais recursos e/ou serviços novos também devem estar sujeitos a esses Termos de serviço. SEÇÃO 8 - LINKS DE TERCEIROS Determinados conteúdos, produtos e serviços disponíveis através do nosso Serviço podem incluir materiais de terceiros. Os links de terceiros nesse site podem direcionar você a sites de terceiros que não são Afiliados a nós. Não nos responsabilizamos por examinar ou avaliar o conteúdo ou sua precisão. Não garantimos e nem temos obrigação ou responsabilidade por quaisquer materiais ou sites de terceiros, ou por quaisquer outros materiais, produtos ou serviços de terceiros. Não somos responsáveis por quaisquer danos ou prejuízos relacionados com a compra ou uso de mercadorias, serviços, recursos, conteúdo, ou quaisquer outras transações feitas em conexão com quaisquer sites de terceiros. Por favor, leia com cuidado as políticas e práticas de terceiros e certifique-se de que você as entende antes de efetuar qualquer transação. As queixas, reclamações, preocupações ou questões relativas a produtos de terceiros devem ser direcionadas à respectiva empresa terceira. SEÇÃO 9 - COMENTÁRIOS, FEEDBACK E OUTRAS INTERAÇÕES DO USUÁRIO Se, a nosso pedido, você executar determinadas ações específicas (por exemplo, inscrições em concursos) ou, sem solicitação de nossa parte, enviar ideias criativas, sugestões, propostas, planos ou outros materiais, seja online, por e-mail, correio ou de outra forma (em conjunto designados "comentários"}, você concorda que podemos, a qualquer momento, sem restrições, editar, copiar, publicar, distribuir, traduzir e usar, em qualquer meio, quaisquer comentários que você encaminhar para nós. Não nos responsabilizamos por: (1) manter quaisquer comentários em sigilo; (2) indenizar por quaisquer comentários; ou (3) responder quaisquer comentários. Podemos, mas não temos a obrigação, de monitorar, editar ou remover conteúdo que nós determinamos a nosso próprio critério ser contra a lei, ofensivo, ameaçador, calunioso, difamatório, pornográfico, obsceno ou censurável, ou que viole a propriedade intelectual de terceiros ou estes Termos de serviço. Você concorda que seus comentários não violarão qualquer direito de terceiros, incluindo direitos autorais, marcas registradas, privacidade, personalidade ou outro direito pessoal ou de propriedade. Você concorda que os seus comentários não conterão material difamatório, ilegal, abusivo ou obsceno. Eles também não conterão nenhum vírus de computador ou outro malware que possa afetar a operação do Serviço ou qualquer site relacionado. Você não poderá usar endereço de e-mail falso, fingir ser alguém diferente de si mesmo ou, de outra forma, enganar a nós ou terceiros quanto à origem de quaisquer comentários. Você é o único responsável por quaisquer comentários que faz e pela veracidade deles. Nós não assumimos qualquer responsabilidade ou obrigação por quaisquer comentários publicados por você ou por terceiros. SEÇÃO 10 - INFORMAÇÕES PESSOAIS Sua apresentação de informações pessoais por meio da loja é regida pela nossa Política de privacidade. Consulte a nossa Política de privacidade. SEÇÃO 11 - ERROS, IMPRECISÕES E OMISSÕES Por vezes, pode haver informações em nosso site ou no Serviço que contenham erros tipográficos, imprecisões ou omissões que possam estar relacionadas a descrições de produtos, preços, promoções, ofertas, cobranças de frete de produtos, tempos de trânsito e disponibilidade. Reservamo-nos o direito de corrigir quaisquer erros, imprecisões ou omissões, e de alterar ou atualizar informações ou cancelar pedidos caso qualquer informação no Serviço ou em qualquer site relacionado seja imprecisa, a qualquer momento e sem aviso prévio (até mesmo depois de você ter enviado o seu pedido). Não assumimos nenhuma obrigação de atualizar, alterar ou explicar informações no Serviço ou em qualquer site relacionado, incluindo, entre outras, as informações sobre preços, exceto conforme exigido por lei. Nenhuma atualização específica ou data de atualização no Serviço ou em qualquer site relacionado deve ser utilizada para indicar que todas as informações do Serviço ou em qualquer site relacionado tenham sido modificadas ou atualizadas. SEÇÃO 12 - USOS PROIBIDOS Além de outras proibições estabelecidas nos Termos de serviço, você está proibido de usar o site ou seu conteúdo para: (a) qualquer finalidade ilícita; (b) solicitar a outros que realizem ou participem de atos ilegais; (c) violar quaisquer regulamentos, regras, leis ou leis locais, internacionais, federais, municipais ou estaduais; (d) infringir ou violar nossos direitos de propriedade intelectual ou os direitos de propriedade intelectual de terceiros; (e) assediar, abusar, insultar, prejudicar, difamar, caluniar, desacreditar, intimidar ou discriminar com base no gênero, orientação sexual, religião, etnia, raça, idade, nacionalidade ou deficiência; (f) apresentar informações falsas ou enganosas; (g) enviar ou transmitir vírus ou qualquer outro tipo de código malicioso, que será ou poderá ser usado de qualquer forma que afete a funcionalidade ou operação do Serviço ou de qualquer site relacionado, outros sites ou a internet; (h) coletar ou rastrear as informações pessoais de terceiros; (i) prática de spam, phishing, pharm, pretext, spider, crawl ou scrape; (j) qualquer propósito obsceno ou imoral; ou para (k) interferir ou contornar os recursos de segurança do Serviço ou de qualquer site relacionado, outros sites ou a internet. Reservamo-nos o direito de rescindir o seu uso do Serviço ou de qualquer site relacionado por violar qualquer um dos usos proibidos. SEÇÃO 13 - ISENÇÃO DE GARANTIAS; LIMITAÇÃO DE RESPONSABILIDADE Nós não prometemos, representamos ou garantimos que seu uso de nosso serviço será ininterrupto, oportuno, seguro ou livre de erros. Não garantimos que os resultados que possam ser obtidos pelo uso do serviço serão precisos ou confiáveis. Você concorda que, de tempos em tempos, podemos remover o serviço por períodos indefinidos de tempo ou cancelá-lo a qualquer momento, sem enviar aviso prévio para você. Você concorda que o seu uso ou incapacidade de usar o serviço é por sua conta e risco. O serviço e todos os produtos e serviços entregues através do serviço são (exceto conforme declarado por nós) fornecidos sem garantia e conforme a disponibilidade para seu uso, sem qualquer declaração, garantias ou condições de qualquer tipo, expressas ou implícitas, incluindo todas as garantias implícitas ou condições de comercialização, quantidade, adequação a uma finalidade específica, durabilidade, título e não violação. Em nenhum caso, a SHOOFERA, nossos diretores, executivos, funcionários, Afiliados, agentes, contratados, estagiários, fornecedores, provedores de serviços ou licenciantes serão responsáveis por qualquer dano, perda, reivindicação ou qualquer dano direto, indireto, incidental, punitivo, especial ou consequencial de qualquer tipo, incluindo, entre outros, lucros perdidos, perda de receita, perda de economias, perda de dados, custos de substituição ou quaisquer danos semelhantes, seja com base em contrato, ato ilícito (incluindo negligência}, responsabilidade estrita ou não, decorrentes do uso de qualquer um dos serviços ou quaisquer produtos adquiridos usando o serviço, ou para qualquer outra reivindicação relacionada de qualquer forma ao seu uso do serviço ou qualquer produto, incluindo, entre outros, quaisquer erros ou omissões em qualquer conteúdo, ou qualquer perda ou dano de qualquer tipo incorrido como resultado do uso do serviço ou de qualquer conteúdo (ou produto) publicado, transmitido ou de outra forma disponibilizado através do serviço, mesmo se avisado de sua possibilidade. Como alguns estados ou jurisdições não permitem a exclusão ou a limitação de responsabilidade por danos indiretos ou incidentais, em tais estados ou jurisdições, a nossa responsabilidade será limitada à extensão máxima permitida por lei. SEÇÃO 14 - INDENIZAÇÃO Você concorda em indenizar, defender e isentar SHOOFERA e nossa matriz, subsidiárias, afiliadas, parceiros, executivos, diretores, agentes, contratados, licenciantes, prestadores de serviços, subcontratados, fornecedores, estagiários e funcionários, de qualquer reivindicação ou demanda, incluindo honorários advocatícios razoáveis, feitos por terceiros, devido a ou decorrente de sua violação destes Termos de serviço ou dos documentos que incorporam por referência, ou sua violação de qualquer lei ou dos direitos de terceiros. SEÇÃO 15 - INDEPENDÊNCIA No caso de qualquer disposição destes Termos de serviço ser considerada ilegal, nula ou inexequível, tal disposição será, no entanto, executável na extensão máxima permitida pela lei aplicável, e a parte inexequível será considerada como cortada destes Termos de serviço, e tal determinação não afetará a validade e aplicabilidade de quaisquer outras disposições remanescentes. SEÇÃO 16 - RESCISÃO As obrigações e as responsabilidades das partes incorridas antes da data de rescisão sobreviverão à rescisão deste contrato para todos os fins. Estes Termos de serviço permanecem em vigor, a menos que sejam rescindidos por você ou por nós. Você pode rescindir estes Termos de serviço a qualquer momento, notificando-nos que já não deseja utilizar os nossos serviços, ou quando você deixar de usar o nosso site. Se em nosso critério exclusivo você não cumprir com qualquer termo ou disposição destes Termos de serviço, nós também podemos rescindir este contrato a qualquer momento sem aviso prévio e você ficará responsável por todas as quantias devidas até a data da rescisão; também podemos lhe negar acesso a nossos Serviços (ou qualquer parte deles). SEÇÃO 17 - ACORDO INTEGRAL A falha de nossa parte em exercer ou executar qualquer direito ou disposição destes Termos de Serviço não constituirá uma renúncia de tal direito ou disposição. Estes Termos de serviço e quaisquer políticas ou normas operacionais publicadas por nós neste site ou no que diz respeito ao serviço constituem a totalidade do acordo entre nós. Estes termos regem o seu uso do Serviço, substituindo quaisquer acordos anteriores ou contemporâneos, comunicações e propostas, sejam verbais ou escritos, entre você e nós (incluindo, entre outros, quaisquer versões anteriores dos Termos de serviço). Quaisquer ambiguidades na interpretação destes Termos de serviço não devem ser interpretadas contra a parte que os redigiu. SEÇÃO 18 - LEGISLAÇÃO APLICÁVEL Estes Termos de serviço e quaisquer contratos separados nos quais fornecemos a você os Serviços serão regidos e interpretados de acordo com as leis de Brasil Qd 1003 Sul, Al 28, QI 17 Lt 13, Plano Diretor Sul, Al 28 QI 17, Palmas, TO, 77018-452, Brasil. SEÇÃO 19 - MUDANÇAS NOS TERMOS DE SERVIÇO Você pode revisar a versão mais atual dos Termos de serviço a qualquer momento nesta página. Reservamo-nos o direito, a nosso critério, de atualizar, modificar ou substituir qualquer parte destes Termos de serviço ao publicar atualizações e alterações no nosso site. É sua responsabilidade verificar periodicamente se há alterações em nosso site. Seu uso contínuo ou acesso ao nosso site ou ao Serviço após a publicação de quaisquer alterações a estes Termos de serviço constitui aceitação dessas alterações. SEÇÃO 20 - INFORMAÇÕES DE CONTATO Perguntas sobre os Termos de serviço devem ser enviadas para nós em shooferta@gmail.com.',
  },
  {
    id: 'cjld2cjzh0027qzrmn831i7so',
    name: 'Quem somos',
    reading_time: 1,
    slug: 'quem-somos',
    description:
      'Nessa página a sugestão é que você a utilize como carta de apresentação do seu negócio, o que pode ser muito útil para oferecer confiança aos seus clientes. Por exemplo, você pode responder às seguintes perguntas: Quem você é. Como nasceu o seu negócio. Porque você vende esse tipo de produto. Há quanto tempo você vende esse tipo de produto. Quem participa da sua equipe de trabalho. Pode escolher uma imagem que reflita a cultura e o estilo do seu negócio.',
  },
  {
    id: 'cjld2cjzh0026qzrmn831i7sn',
    name: 'Política de entrega',
    reading_time: 1,
    slug: 'politica-de-entrega',
    description:
      'Os produtos apresentados em nosso site não se encontram no Brasil e são enviados diretamente de nossos fabricantes localizados na Dinamarca, China, Suécia e Alemanha. O prazo de postagem dos produtos começa a vigorar logo após a aprovação de pagamento da compra, que pode variar de 1 a 7 dias úteis (Esse tempo compreende a separação do material junto ao fornecedor, processo de embalagem, e despacho para o destino). O prazo médio estimado de entrega dos produtos é de 15 à 60 dias úteis (Contados a partir da postagem do produto}, podendo haver variações no prazo por parte dos Correios e da Receita Federal e possíveis problemas e greves dos Correios, além de outros fatores alheios ao nosso controle. Estes prazos são válidos para Capitais e Regiões Metropolitanas além de serem prazos estimados pelos Correios. Caso ocorra algum tipo de atraso nos correios internacional, esse prazo pode ser prolongado de até 15 dias úteis para 75 dias úteis. Entregas no interior ou áreas de difícil acesso podem demorar mais (Ou em áreas com restrição de entrega, terão que ser ser retiradas na agência dos Correios). <p> Outra informação importante é que os produtos chegam no Brasil na fiscalização da alfândega em Curitiba, e só posteriormente seguem para entrega nas cidades de destino. Todas as compras possuem código de rastreamento que será enviado ao e-mail do cliente dentro do prazo de 12 dias úteis que pode ser acompanhado desde a saída do país de origem até a chegada em sua residência. A entrega é sempre feita pelos Correios, porém, em alguns casos, como destinatário ausente, regiões com restrição de entrega, entre outros motivos, os Correios poderão deixar um aviso para retirar os produtos na agência mais próxima do endereço fornecido. Baseados em nossa experiência, 95% dos produtos são entregues em até 20 dias após postagem. Caso o pedido seja de 2 ou mais produtos, os mesmos poderão ser enviados em fretes separados e será emitido um código de rastreamento para cada produto. <p> Pedimos atenção no preenchimento do endereço de entrega para garantir que a mesma seja feita dentro do prazo estabelecido. Lembrando que o mesmo não poderá ser alterado após 24 horas de efetuado o pedido no site, pois dentro desse prazo já é feito a separação do produto para envio, e também não será possível fazer o cancelamento da compra após 24 horas. Por se tratar de encomenda internacional, as informações no rastreamento no site dos Correios poderão ocorrer entre 5 a 20 dias úteis após a informação do código de rastreamento. <p> Produtos danificados durante o transporte são da responsabilidade dos serviços postais. O preenchimento do endereço de entrega deverá ser revisado pelo comprador antes da confirmação de compra, e havendo devolução do produto por endereço incorreto ou dados insuficientes será de inteira responsabilidade do cliente. Em caso de tentativa de entrega pelos Correios sem resultado, ficando na agência à disposição para ser retirada, mas não sendo, seja devolvida para o remetente no Exterior. <p> Após confirmação de reenvio, o prazo de entrega passará a valer a partir da data desta confirmação que ficará registrada no cadastro do pedido. Por se tratar de um serviço de importação, toda e qualquer mercadoria está sujeita a burocracias ou tributações alfandegárias. <p> A empresa SHOOFERTA se responsabiliza pelos possíveis custos (taxas, encargos e impostos) acrescidos pelo governo. O cliente que for taxado tem 48 horas para entrar em contato com a empresa, enviando o documento preenchido nos correios que corresponde à tributação. Em caso de reenvio, passará a valer novo prazo de entrega. Qualquer dúvida referente aos prazos, nossa equipe estará sempre à disposição através dos canais de atendimento do site ou pelo email:shooferta@gmail.com Ao efetuar uma compra, o cliente estará de acordo com as condições e normas determinadas pela ‘SHOOFERTA’',
  },
  {
    id: 'cjld2cjzh0025qzrmn831i7sm',
    name: 'Análises e classificações do cliente – Termos e condições',
    reading_time: 1,
    slug: 'analises-e-classificacoes-do-cliente-termos-e-condicoes',
    description:
      'Análises e classificações do cliente – Termos e condições Estes termos de uso governam sua conduta associada ao serviço de perfis dos clientes oferecido pela americanas (O "serviço de perfis de clientes"). Onde houver conflito entre a política de privacidade de americanas e estes termos de uso, estes termos de uso devem prevalecer, no que diz respeito ao serviço de perfis de clientes. Ao submeter qualquer conteúdo para a americanas, você representa e garante que: é o autor exclusivo e proprietário dos direitos propriamente intelectuais para; todos os "direitos morais" que tenha, assim como, o conteúdo seja voluntariamente renunciado por você; todo conteúdo que postar seja seguro; você tem no mínimo 13 anos de idade;uso do conteúdo fornecido não viola os Termos de Uso e não causará danos a qualquer pessoa ou entidade. Você concorda e garante que não enviará qualquer conteúdo: falso, impreciso ou ilusório; que viola os direitos autorais de terceiras partes, patente, marca comercial, comércio secreto ou outros direitos do proprietário ou direitos de publicidade ou privacidade; que viola alguma lei, estatura, mandato ou regulamentação (incluindo, mas não limitado, controle dos governantes, proteção ao consumidor, competição incorreta, anti-discriminação ou propaganda falsa},que, ou pode ser considerado, difamatório, acusatório, odioso, racialmente ou religiosamente preconceituoso ou ofensivo, de modo ilegal, ameaçador ou assédio ilegal para qualquer indivíduo, sociedade ou corporação; Para o qual foi compensado ou concedido alguma consideração por qualquer terceira parte; que inclua qualquer informação que faça referência a outros websites, endereços, endereços de e-mail, informações de contato ou números de telefone; que contenha qualquer vírus de computador,worms ou outros arquivos ou programas potencialmente danosos. Você concorda em indenizar e aguardar a americanas (e seus oficiais, diretores, agentes, subsidiários, empresas comuns, empregados e fornecedores de serviços terceirizados, incluindo mas não limitado ao Bazaarvoice, Inc.}, sem danos a partir das declarações, demandas e danos (real ou conseqüencial) de qualquer tipo e natureza, conhecidos e desconhecidos, incluindo remuneração de advogado, levantamento de uma quebra de suas representações e garantias definidos logo acima, ou a violação de qualquer lei ou direitos de um terceiro. Para qualquer conteúdo que enviar, você concede à americanas licença e direitos perpétuos, irrevogáveis e livres de royalties para usar, copiar, modificar, excluir em sua totalidade, adaptar, publicar, traduzir, criar trabalhos derivados e/ou vender e/ou distribuir tal conteúdo e/ou incorporá-lo a qualquer forma, meio ou tecnologia em todo o mundo sem remuneração para você. Todo o conteúdo que você enviar pode ser usado em americanas segundo os critérios de americanas. americanas se reserva o direito de mudar, condensar ou apagar qualquer conteúdo no site que americanas considerar, de acordo com seus próprios critérios, uma violação das diretrizes de conteúdo ou qualquer outra instância destes Termos de uso. americanas não garante que você terá qualquer recurso para editar ou apagar qualquer conteúdo que tenha enviado. Classificações e comentários escritos em geral são postados dentro de dois a quatro dias úteis. No entanto, americanas se reserva o direito de remover ou recusar-se a postar qualquer envio por qualquer motivo. Você reconhece ser você mesmo, e não americanas, o responsável pelo conteúdo de seu envio. Nenhuma parte do conteúdo que você enviar pode estar sujeita a qualquer obrigação de confidencialidade da parte de americanas, seus agentes, subsidiárias, afiliados, parceiros ou provedores de serviços e seus respectivos diretores, representantes e funcionários. Ao enviar seu endereço de e-mail ligado ao seu perfil, você concorda que americanas e seus provedores de serviço podem usar seu endereço de e-mail para entrar em contato com você em respeito à situação de seu perfil e por outros motivos administrativos.',
  },
]

const titlesEcommerce = [
  {
    user_id_create: 'cjld2cjzh002zrmn831i7sl',
    name: 'verão 2023',
    publisher: true,
    title_start: 'Tudo pro seu verão?',
    title_center: 'relaxa, na SHOOFERTA você acha :)',
    title_end: '. queeero',
  },
]


export {
  groups,
  person,
  politics,
  politicsSummaries,
  politicsSummariesItems,
  titlesEcommerce,
  user,
  userClient,
  personClient,
  usersCompaniesGroups,
}

