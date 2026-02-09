import { Question, OptionComment } from "./oabData";

function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return s / 2147483647;
  };
}

interface QuestionTemplate {
  text: string;
  options: OptionComment[];
}

const questionBanks: Record<string, QuestionTemplate[]> = {
  etica: [
    {
      text: "Um advogado, no exercício da profissão, deve observar princípios éticos fundamentais previstos no Estatuto da Advocacia e no Código de Ética e Disciplina da OAB. Considerando essas normas, assinale a alternativa correta.",
      options: [
        { text: "É permitido ao advogado mercantilizar livremente seus serviços, desde que informe valores ao público.", explanation: "Incorreta. A mercantilização é vedada pelas normas éticas da advocacia.", isCorrect: false },
        { text: "O advogado pode divulgar resultados de causas como forma de autopromoção profissional.", explanation: "Incorreta. A divulgação de resultados caracteriza captação indevida de clientela.", isCorrect: false },
        { text: "O exercício da advocacia é incompatível com qualquer forma de captação ativa de clientela.", explanation: "Correta. A captação ativa de clientela é vedada pelo Estatuto e pelo Código de Ética.", isCorrect: true },
        { text: "O advogado pode atuar mesmo em situação de conflito de interesses, se houver autorização verbal do cliente.", explanation: "Incorreta. Conflito de interesses impede a atuação, salvo exceções legais formais.", isCorrect: false },
        { text: "É facultado ao advogado compartilhar informações sigilosas quando não houver prejuízo aparente.", explanation: "Incorreta. O sigilo profissional é dever absoluto do advogado.", isCorrect: false },
      ],
    },
    {
      text: "Acerca dos honorários advocatícios, conforme o Estatuto da Advocacia (Lei nº 8.906/94), assinale a alternativa correta.",
      options: [
        { text: "Os honorários podem ser fixados livremente, sem qualquer parâmetro legal.", explanation: "Incorreta. Os honorários devem respeitar os parâmetros do Estatuto e da tabela da OAB.", isCorrect: false },
        { text: "O contrato de honorários é obrigatório e deve ser escrito em todos os casos.", explanation: "Incorreta. O contrato é recomendado, mas não obrigatório em todas as hipóteses.", isCorrect: false },
        { text: "É vedado o pacto de quota litis em qualquer circunstância.", explanation: "Incorreta. O pacto de quota litis é permitido dentro de certos limites éticos.", isCorrect: false },
        { text: "Os honorários advocatícios pertencem ao advogado, tendo natureza alimentar.", explanation: "Correta. Conforme art. 23 do Estatuto, os honorários pertencem ao advogado e têm natureza alimentar.", isCorrect: true },
        { text: "O advogado pode cobrar honorários inferiores ao mínimo da tabela da OAB sem restrições.", explanation: "Incorreta. Cobrar abaixo do mínimo da tabela pode configurar infração disciplinar.", isCorrect: false },
      ],
    },
    {
      text: "Sobre as incompatibilidades e impedimentos para o exercício da advocacia, assinale a alternativa correta.",
      options: [
        { text: "Ocupantes de cargos do Poder Executivo podem exercer a advocacia livremente.", explanation: "Incorreta. Ocupantes de cargos no Executivo possuem impedimento para advocacia.", isCorrect: false },
        { text: "Magistrados aposentados podem advogar imediatamente após a aposentadoria.", explanation: "Incorreta. Existe o prazo de quarentena antes de poder advogar.", isCorrect: false },
        { text: "A incompatibilidade resulta na proibição total do exercício da advocacia, enquanto o impedimento é parcial.", explanation: "Correta. A incompatibilidade proíbe totalmente o exercício; o impedimento restringe parcialmente.", isCorrect: true },
        { text: "Membros do Ministério Público podem advogar em causas que não envolvam a instituição.", explanation: "Incorreta. Membros do MP são incompatíveis com a advocacia.", isCorrect: false },
        { text: "A incompatibilidade e o impedimento possuem os mesmos efeitos práticos.", explanation: "Incorreta. Possuem efeitos distintos: proibição total versus restrição parcial.", isCorrect: false },
      ],
    },
    {
      text: "Quanto ao processo disciplinar na OAB, assinale a alternativa correta.",
      options: [
        { text: "O processo disciplinar pode ser instaurado de ofício pelo Conselho Seccional.", explanation: "Correta. O processo pode ser instaurado de ofício, mediante representação ou a pedido do interessado.", isCorrect: true },
        { text: "O advogado não tem direito à ampla defesa no processo disciplinar.", explanation: "Incorreta. O advogado tem garantia constitucional de ampla defesa e contraditório.", isCorrect: false },
        { text: "A suspensão é a única sanção disciplinar prevista no Estatuto.", explanation: "Incorreta. Existem diversas sanções: censura, suspensão, exclusão, multa.", isCorrect: false },
        { text: "O prazo prescricional para infrações éticas é imprescritível.", explanation: "Incorreta. A prescrição da pretensão punitiva é de 5 anos.", isCorrect: false },
        { text: "Apenas o cliente pode apresentar representação contra o advogado.", explanation: "Incorreta. Qualquer pessoa pode representar, e a OAB pode agir de ofício.", isCorrect: false },
      ],
    },
    {
      text: "Sobre a publicidade profissional do advogado, conforme o Código de Ética da OAB, assinale a alternativa correta.",
      options: [
        { text: "O advogado pode utilizar meios de comunicação de massa para anunciar seus serviços.", explanation: "Incorreta. A publicidade deve ser discreta e informativa, vedada em meios de massa.", isCorrect: false },
        { text: "É permitida a publicidade que contenha fotos de clientes com autorização.", explanation: "Incorreta. Mesmo com autorização, é vedada publicidade que exponha clientes.", isCorrect: false },
        { text: "A publicidade na advocacia deve ser meramente informativa, discreta e moderada.", explanation: "Correta. Conforme o Código de Ética, a publicidade deve ser informativa, discreta e moderada.", isCorrect: true },
        { text: "Advogados podem patrocinar eventos com fins comerciais livremente.", explanation: "Incorreta. O patrocínio deve observar as normas de moderação e discrição.", isCorrect: false },
        { text: "Divulgação de preços de serviços é permitida em redes sociais.", explanation: "Incorreta. A divulgação de preços é vedada nas normas de publicidade advocatícia.", isCorrect: false },
      ],
    },
    {
      text: "Acerca do mandato judicial e dos poderes do advogado, assinale a alternativa correta.",
      options: [
        { text: "A procuração ad judicia confere poderes para transigir, desistir e dar quitação.", explanation: "Incorreta. Esses são poderes especiais que precisam de cláusula expressa.", isCorrect: false },
        { text: "O substabelecimento sem reservas transfere todos os poderes ao substabelecido.", explanation: "Correta. O substabelecimento sem reservas transfere integralmente os poderes.", isCorrect: true },
        { text: "O advogado pode renunciar ao mandato e abandonar o cliente imediatamente.", explanation: "Incorreta. Deve continuar representando por 10 dias após notificação.", isCorrect: false },
        { text: "A procuração para o foro em geral não precisa ser por instrumento público.", explanation: "Incorreta. Pode ser por instrumento particular, mas existem exceções legais.", isCorrect: false },
        { text: "O advogado não precisa de procuração para consultar autos de processos.", explanation: "Incorreta. Em regra, precisa de procuração para acessar processos em segredo de justiça.", isCorrect: false },
      ],
    },
    {
      text: "Sobre os deveres do advogado previstos no Código de Ética e Disciplina da OAB, assinale a alternativa correta.",
      options: [
        { text: "O advogado pode abandonar a causa sem justa razão, desde que notifique o cliente.", explanation: "Incorreta. O abandono sem justa causa constitui infração disciplinar.", isCorrect: false },
        { text: "É dever do advogado guardar sigilo sobre fatos de que tome conhecimento no exercício da profissão.", explanation: "Correta. O sigilo profissional é dever fundamental previsto no Código de Ética.", isCorrect: true },
        { text: "O advogado pode recusar a prestação de contas ao cliente sobre valores recebidos.", explanation: "Incorreta. A prestação de contas é dever do advogado.", isCorrect: false },
        { text: "É facultado ao advogado utilizar expressões ofensivas em peças processuais.", explanation: "Incorreta. O advogado deve manter urbanidade e respeito nos atos profissionais.", isCorrect: false },
        { text: "O advogado não é obrigado a informar o cliente sobre os riscos da demanda.", explanation: "Incorreta. Informar sobre riscos é dever de lealdade e informação.", isCorrect: false },
      ],
    },
    {
      text: "Quanto às infrações disciplinares e sanções na advocacia, assinale a alternativa correta.",
      options: [
        { text: "A censura é a sanção mais grave aplicável ao advogado.", explanation: "Incorreta. A exclusão é a sanção mais grave.", isCorrect: false },
        { text: "A exclusão pode ser aplicada por decisão monocrática do presidente da OAB.", explanation: "Incorreta. A exclusão exige votação qualificada e procedimento específico.", isCorrect: false },
        { text: "A suspensão impede o exercício da advocacia em todo o território nacional pelo prazo determinado.", explanation: "Correta. A suspensão impede o exercício profissional pelo período fixado.", isCorrect: true },
        { text: "O advogado suspenso pode continuar atuando em processos já iniciados.", explanation: "Incorreta. A suspensão impede qualquer atuação profissional.", isCorrect: false },
        { text: "Não existe pena de multa no Estatuto da Advocacia.", explanation: "Incorreta. A multa pode ser aplicada cumulativamente com a censura.", isCorrect: false },
      ],
    },
    {
      text: "Sobre a sociedade de advogados, conforme o Estatuto da OAB, assinale a alternativa correta.",
      options: [
        { text: "A sociedade de advogados pode ter sócios não advogados.", explanation: "Incorreta. Apenas advogados podem ser sócios de sociedade de advogados.", isCorrect: false },
        { text: "A sociedade de advogados é registrada no Registro Civil de Pessoas Jurídicas.", explanation: "Incorreta. O registro é feito no Conselho Seccional da OAB.", isCorrect: false },
        { text: "A sociedade de advogados não pode ser constituída sob a forma de sociedade empresária.", explanation: "Correta. A sociedade de advogados é de natureza civil, sendo vedada a forma empresária.", isCorrect: true },
        { text: "Os advogados sócios respondem solidariamente por qualquer ato dos demais sócios.", explanation: "Incorreta. A responsabilidade é subsidiária e limitada ao ato praticado pelo sócio.", isCorrect: false },
        { text: "É possível a sociedade multidisciplinar entre advogados e contadores.", explanation: "Incorreta. A legislação não permite sociedade multidisciplinar com profissionais de outras áreas.", isCorrect: false },
      ],
    },
    {
      text: "A respeito dos direitos do advogado previstos no Estatuto da Advocacia, assinale a alternativa correta.",
      options: [
        { text: "O advogado não pode ser preso em flagrante por desacato no exercício da profissão.", explanation: "Incorreta. Pode ser preso, mas tem direito à presença de representante da OAB.", isCorrect: false },
        { text: "O advogado tem direito de ingressar livremente em qualquer repartição pública.", explanation: "Incorreta. O ingresso é garantido, mas com as restrições legais aplicáveis.", isCorrect: false },
        { text: "É assegurado ao advogado o direito de não ser recolhido preso antes de sentença transitada em julgado, senão em sala de Estado Maior.", explanation: "Correta. É direito do advogado a prisão em sala de Estado Maior, na falta, prisão domiciliar.", isCorrect: true },
        { text: "O advogado não pode recusar-se a depor como testemunha sobre fatos profissionais.", explanation: "Incorreta. O advogado tem direito ao sigilo e pode recusar depoimento sobre fatos profissionais.", isCorrect: false },
        { text: "O escritório do advogado pode ser livremente violado para busca e apreensão.", explanation: "Incorreta. O escritório é inviolável, salvo com mandado judicial fundamentado.", isCorrect: false },
      ],
    },
  ],
  constitucional: [
    {
      text: "Sobre os direitos e garantias fundamentais previstos na Constituição Federal de 1988, assinale a alternativa correta.",
      options: [
        { text: "Os direitos fundamentais são absolutos e não podem ser restringidos em nenhuma hipótese.", explanation: "Incorreta. Os direitos fundamentais não são absolutos e podem sofrer restrições proporcionais.", isCorrect: false },
        { text: "O mandado de segurança pode ser impetrado contra ato de particular.", explanation: "Incorreta. O mandado de segurança é cabível contra ato de autoridade pública ou agente delegado.", isCorrect: false },
        { text: "Os direitos e garantias fundamentais têm aplicação imediata, conforme art. 5º, §1º da CF.", explanation: "Correta. As normas definidoras de direitos fundamentais têm aplicação imediata.", isCorrect: true },
        { text: "O habeas corpus pode ser utilizado para proteger o direito de locomoção e outros direitos líquidos e certos.", explanation: "Incorreta. O habeas corpus protege exclusivamente o direito de locomoção.", isCorrect: false },
        { text: "A ação popular só pode ser proposta por pessoa jurídica.", explanation: "Incorreta. A ação popular é instrumento do cidadão (pessoa física no gozo dos direitos políticos).", isCorrect: false },
      ],
    },
    {
      text: "Acerca do controle de constitucionalidade no direito brasileiro, assinale a alternativa correta.",
      options: [
        { text: "Qualquer cidadão pode propor Ação Direta de Inconstitucionalidade perante o STF.", explanation: "Incorreta. A ADI só pode ser proposta pelos legitimados do art. 103 da CF.", isCorrect: false },
        { text: "A decisão em ADI tem efeitos inter partes e ex nunc.", explanation: "Incorreta. A decisão em ADI tem efeitos erga omnes e, em regra, ex tunc.", isCorrect: false },
        { text: "O controle difuso é exercido por qualquer juiz ou tribunal no caso concreto.", explanation: "Correta. No controle difuso, qualquer órgão jurisdicional pode declarar a inconstitucionalidade incidentalmente.", isCorrect: true },
        { text: "A ADPF é cabível mesmo quando houver outro meio eficaz para sanar a lesividade.", explanation: "Incorreta. A ADPF é subsidiária, cabível apenas quando não houver outro meio eficaz.", isCorrect: false },
        { text: "O Senado Federal pode modular os efeitos da decisão do STF em controle concentrado.", explanation: "Incorreta. A modulação é competência do próprio STF, conforme art. 27 da Lei 9.868/99.", isCorrect: false },
      ],
    },
    {
      text: "Sobre a organização dos Poderes na Constituição Federal, assinale a alternativa correta.",
      options: [
        { text: "O Presidente da República pode legislar por meio de medidas provisórias sobre qualquer matéria.", explanation: "Incorreta. Existem matérias vedadas à edição de medidas provisórias (art. 62, §1º da CF).", isCorrect: false },
        { text: "O STF é composto por 11 Ministros, nomeados pelo Presidente e aprovados pelo Senado.", explanation: "Correta. O STF possui 11 Ministros, nomeados pelo Presidente após aprovação pela maioria absoluta do Senado.", isCorrect: true },
        { text: "Os deputados federais possuem mandato de 8 anos.", explanation: "Incorreta. O mandato dos deputados federais é de 4 anos.", isCorrect: false },
        { text: "O Poder Judiciário pode propor emendas constitucionais.", explanation: "Incorreta. A iniciativa de emenda constitucional é dos legitimados do art. 60 da CF.", isCorrect: false },
        { text: "Os senadores são eleitos pelo sistema proporcional.", explanation: "Incorreta. Os senadores são eleitos pelo sistema majoritário.", isCorrect: false },
      ],
    },
    {
      text: "Em relação aos remédios constitucionais, assinale a alternativa correta.",
      options: [
        { text: "O habeas data serve para garantir o acesso a informações de interesse público.", explanation: "Incorreta. O habeas data assegura acesso a informações pessoais do impetrante em bancos de dados.", isCorrect: false },
        { text: "O mandado de injunção visa suprir omissão legislativa que inviabilize o exercício de direito constitucional.", explanation: "Correta. O mandado de injunção é cabível quando a falta de norma regulamentadora torne inviável o exercício de direito constitucional.", isCorrect: true },
        { text: "O mandado de segurança coletivo pode ser impetrado por qualquer pessoa.", explanation: "Incorreta. Só pode ser impetrado por partido político, organização sindical, entidade de classe ou associação.", isCorrect: false },
        { text: "A ação popular exige a demonstração de dano material efetivo.", explanation: "Incorreta. A ação popular pode ser preventiva, não exigindo dano consumado.", isCorrect: false },
        { text: "O habeas corpus não pode ser concedido de ofício pelo juiz.", explanation: "Incorreta. O juiz pode conceder habeas corpus de ofício.", isCorrect: false },
      ],
    },
    {
      text: "Sobre os princípios fundamentais da República Federativa do Brasil, assinale a alternativa correta.",
      options: [
        { text: "A República Federativa do Brasil é formada pela união indissolúvel dos Estados, Municípios, Distrito Federal e Territórios.", explanation: "Incorreta. Os Territórios não são entes federativos autônomos.", isCorrect: false },
        { text: "A soberania popular é exercida exclusivamente por meio de representantes eleitos.", explanation: "Incorreta. A soberania popular é exercida por representantes e diretamente (plebiscito, referendo, iniciativa popular).", isCorrect: false },
        { text: "A dignidade da pessoa humana é um dos fundamentos da República Federativa do Brasil.", explanation: "Correta. Conforme art. 1º, III da CF, a dignidade da pessoa humana é fundamento da República.", isCorrect: true },
        { text: "A prevalência dos direitos humanos é fundamento da República.", explanation: "Incorreta. É princípio das relações internacionais (art. 4º), não fundamento da República (art. 1º).", isCorrect: false },
        { text: "O Brasil adota a forma unitária de Estado.", explanation: "Incorreta. O Brasil adota a forma federativa de Estado.", isCorrect: false },
      ],
    },
  ],
  civil: [
    {
      text: "Sobre a capacidade civil, conforme o Código Civil brasileiro, assinale a alternativa correta.",
      options: [
        { text: "Os menores de 16 anos são relativamente incapazes.", explanation: "Incorreta. Os menores de 16 anos são absolutamente incapazes.", isCorrect: false },
        { text: "A emancipação pode ocorrer aos 16 anos por concessão dos pais.", explanation: "Correta. A emancipação voluntária pode ser concedida pelos pais ao menor que tenha 16 anos completos.", isCorrect: true },
        { text: "O ébrio habitual é absolutamente incapaz.", explanation: "Incorreta. Após a Lei 13.146/2015, o ébrio habitual não é mais considerado incapaz.", isCorrect: false },
        { text: "A capacidade civil plena se inicia aos 21 anos.", explanation: "Incorreta. A capacidade civil plena se inicia aos 18 anos.", isCorrect: false },
        { text: "A pessoa com deficiência é sempre considerada relativamente incapaz.", explanation: "Incorreta. O Estatuto da Pessoa com Deficiência alterou essa regra; a deficiência não afeta a capacidade civil.", isCorrect: false },
      ],
    },
    {
      text: "Acerca da prescrição e decadência no Código Civil, assinale a alternativa correta.",
      options: [
        { text: "A prescrição pode ser reconhecida de ofício pelo juiz.", explanation: "Correta. Conforme art. 487, II do CPC, o juiz pode reconhecer a prescrição de ofício.", isCorrect: true },
        { text: "A decadência convencional pode ser reconhecida de ofício.", explanation: "Incorreta. Apenas a decadência legal pode ser reconhecida de ofício.", isCorrect: false },
        { text: "A prescrição extingue o direito subjetivo.", explanation: "Incorreta. A prescrição extingue a pretensão, não o direito em si.", isCorrect: false },
        { text: "Os prazos prescricionais podem ser alterados por acordo entre as partes.", explanation: "Incorreta. Os prazos prescricionais são fixados em lei e não podem ser alterados pela vontade das partes.", isCorrect: false },
        { text: "A prescrição corre contra menores impúberes.", explanation: "Incorreta. A prescrição não corre contra absolutamente incapazes.", isCorrect: false },
      ],
    },
    {
      text: "Sobre os contratos no Código Civil brasileiro, assinale a alternativa correta.",
      options: [
        { text: "O contrato preliminar produz os mesmos efeitos do contrato definitivo.", explanation: "Incorreta. O contrato preliminar gera obrigação de fazer, não os efeitos do definitivo.", isCorrect: false },
        { text: "A função social do contrato é princípio que pode limitar a liberdade contratual.", explanation: "Correta. Conforme art. 421 do CC, a liberdade contratual é limitada pela função social do contrato.", isCorrect: true },
        { text: "Contratos unilaterais não geram obrigações para nenhuma das partes.", explanation: "Incorreta. Contratos unilaterais geram obrigações para apenas uma das partes.", isCorrect: false },
        { text: "A cláusula resolutória tácita não existe no direito brasileiro.", explanation: "Incorreta. A cláusula resolutória tácita é reconhecida pelo art. 475 do CC.", isCorrect: false },
        { text: "O pacta sunt servanda impede qualquer revisão contratual.", explanation: "Incorreta. A revisão é possível por onerosidade excessiva e imprevisão.", isCorrect: false },
      ],
    },
    {
      text: "Acerca da responsabilidade civil, conforme o Código Civil, assinale a alternativa correta.",
      options: [
        { text: "A responsabilidade civil subjetiva exige a demonstração de dolo, não bastando a culpa.", explanation: "Incorreta. A responsabilidade subjetiva abrange tanto dolo quanto culpa.", isCorrect: false },
        { text: "O empregador não responde pelos atos dos empregados praticados no exercício da função.", explanation: "Incorreta. O empregador responde objetivamente (art. 932, III do CC).", isCorrect: false },
        { text: "A responsabilidade objetiva independe de culpa, bastando o nexo causal e o dano.", explanation: "Correta. Na responsabilidade objetiva, basta demonstrar conduta, nexo causal e dano.", isCorrect: true },
        { text: "O dano moral não é indenizável no direito civil brasileiro.", explanation: "Incorreta. O dano moral é plenamente indenizável conforme a CF e o CC.", isCorrect: false },
        { text: "A culpa exclusiva da vítima não exclui a responsabilidade do agente.", explanation: "Incorreta. A culpa exclusiva da vítima é causa excludente de responsabilidade.", isCorrect: false },
      ],
    },
  ],
  "processo-civil": [
    {
      text: "Sobre a competência no processo civil brasileiro, assinale a alternativa correta.",
      options: [
        { text: "A competência absoluta pode ser modificada por convenção das partes.", explanation: "Incorreta. Apenas a competência relativa pode ser modificada por convenção.", isCorrect: false },
        { text: "A competência relativa pode ser declarada de ofício pelo juiz.", explanation: "Incorreta. A incompetência relativa deve ser alegada pela parte em preliminar de contestação.", isCorrect: false },
        { text: "A incompetência absoluta pode ser alegada em qualquer tempo e grau de jurisdição.", explanation: "Correta. A incompetência absoluta não preclui e pode ser alegada a qualquer tempo.", isCorrect: true },
        { text: "O foro de eleição prevalece sobre a competência absoluta.", explanation: "Incorreta. O foro de eleição só prevalece em matéria de competência relativa.", isCorrect: false },
        { text: "A conexão é causa de incompetência absoluta.", explanation: "Incorreta. A conexão é causa de modificação de competência relativa.", isCorrect: false },
      ],
    },
    {
      text: "Sobre os recursos no Código de Processo Civil, assinale a alternativa correta.",
      options: [
        { text: "O recurso de apelação tem apenas efeito devolutivo.", explanation: "Incorreta. A apelação tem, em regra, efeito devolutivo e suspensivo.", isCorrect: false },
        { text: "Os embargos de declaração interrompem o prazo para interposição de outros recursos.", explanation: "Correta. Os embargos de declaração interrompem o prazo para outros recursos (art. 1.026 do CPC).", isCorrect: true },
        { text: "O agravo de instrumento é cabível contra qualquer decisão interlocutória.", explanation: "Incorreta. O agravo de instrumento tem hipóteses taxativas de cabimento (art. 1.015 do CPC).", isCorrect: false },
        { text: "O recurso especial é dirigido ao STF.", explanation: "Incorreta. O recurso especial é dirigido ao STJ.", isCorrect: false },
        { text: "Não existe prazo para interposição de embargos de declaração.", explanation: "Incorreta. O prazo é de 5 dias (art. 1.023 do CPC).", isCorrect: false },
      ],
    },
  ],
  penal: [
    {
      text: "Sobre a aplicação da lei penal no tempo, conforme o Código Penal brasileiro, assinale a alternativa correta.",
      options: [
        { text: "A lei penal mais grave pode retroagir para prejudicar o réu em qualquer caso.", explanation: "Incorreta. A lei penal não retroage, salvo para beneficiar o réu.", isCorrect: false },
        { text: "A lei penal mais benéfica retroage para beneficiar o réu, mesmo após trânsito em julgado.", explanation: "Correta. A lex mitior retroage para beneficiar o réu, inclusive após trânsito em julgado (art. 2º, parágrafo único do CP).", isCorrect: true },
        { text: "A ultra-atividade da lei penal mais benéfica é vedada pelo ordenamento jurídico.", explanation: "Incorreta. A lei penal mais benéfica é ultra-ativa quando era vigente na data do fato.", isCorrect: false },
        { text: "As leis temporárias perdem eficácia e não podem mais ser aplicadas após seu período de vigência.", explanation: "Incorreta. As leis temporárias são ultra-ativas e se aplicam aos fatos praticados durante sua vigência.", isCorrect: false },
        { text: "A abolitio criminis não extingue os efeitos penais da condenação.", explanation: "Incorreta. A abolitio criminis extingue todos os efeitos penais.", isCorrect: false },
      ],
    },
    {
      text: "Acerca do concurso de crimes no direito penal brasileiro, assinale a alternativa correta.",
      options: [
        { text: "No concurso formal próprio, as penas são somadas.", explanation: "Incorreta. No concurso formal próprio, aplica-se a pena mais grave aumentada.", isCorrect: false },
        { text: "O crime continuado é uma ficção jurídica que beneficia o réu.", explanation: "Correta. O crime continuado é ficção jurídica que unifica crimes para fins de aplicação de pena mais benéfica.", isCorrect: true },
        { text: "No concurso material, aplica-se a pena do crime mais grave.", explanation: "Incorreta. No concurso material, as penas são somadas (cúmulo material).", isCorrect: false },
        { text: "O concurso formal impróprio resulta em exasperação da pena.", explanation: "Incorreta. No concurso formal impróprio, as penas são somadas (cúmulo material).", isCorrect: false },
        { text: "Não existe limite máximo para o cumprimento de penas no concurso material.", explanation: "Incorreta. O limite máximo é de 40 anos de reclusão.", isCorrect: false },
      ],
    },
  ],
  "processo-penal": [
    {
      text: "Sobre o inquérito policial no processo penal brasileiro, assinale a alternativa correta.",
      options: [
        { text: "O inquérito policial é peça indispensável para a propositura da ação penal.", explanation: "Incorreta. O inquérito é dispensável se o MP dispuser de elementos suficientes.", isCorrect: false },
        { text: "O inquérito policial é procedimento administrativo, inquisitório e informativo.", explanation: "Correta. O inquérito é procedimento administrativo de natureza inquisitória que visa subsidiar a ação penal.", isCorrect: true },
        { text: "O contraditório e a ampla defesa são obrigatórios no inquérito policial.", explanation: "Incorreta. O inquérito é inquisitório, sem contraditório e ampla defesa obrigatórios.", isCorrect: false },
        { text: "O delegado de polícia pode arquivar o inquérito de ofício.", explanation: "Incorreta. O arquivamento depende de pedido do MP e decisão judicial.", isCorrect: false },
        { text: "O indiciado não tem direito a advogado durante o inquérito.", explanation: "Incorreta. O indiciado tem direito à assistência de advogado.", isCorrect: false },
      ],
    },
  ],
  trabalho: [
    {
      text: "Sobre o contrato de trabalho, conforme a CLT, assinale a alternativa correta.",
      options: [
        { text: "O contrato de trabalho por prazo determinado pode ser estipulado por até 3 anos.", explanation: "Incorreta. O prazo máximo é de 2 anos (art. 445 da CLT).", isCorrect: false },
        { text: "A alteração do contrato de trabalho é lícita desde que haja mútuo consentimento e não resulte em prejuízo ao empregado.", explanation: "Correta. Conforme art. 468 da CLT, a alteração requer mútuo consentimento e ausência de prejuízo.", isCorrect: true },
        { text: "O contrato de experiência pode durar até 120 dias.", explanation: "Incorreta. O prazo máximo é de 90 dias (art. 445, parágrafo único da CLT).", isCorrect: false },
        { text: "O empregador pode alterar unilateralmente o contrato desde que notifique o empregado.", explanation: "Incorreta. Alterações unilaterais lesivas são vedadas.", isCorrect: false },
        { text: "O contrato de trabalho verbal não tem validade jurídica.", explanation: "Incorreta. O contrato de trabalho pode ser verbal ou escrito (art. 443 da CLT).", isCorrect: false },
      ],
    },
  ],
  "processo-trabalho": [
    {
      text: "Sobre a competência da Justiça do Trabalho, assinale a alternativa correta.",
      options: [
        { text: "A Justiça do Trabalho é competente apenas para relações de emprego.", explanation: "Incorreta. Após a EC 45/2004, a competência abrange todas as relações de trabalho.", isCorrect: false },
        { text: "A Justiça do Trabalho é competente para julgar ações sobre direito de greve.", explanation: "Correta. A competência para ações sobre greve é da Justiça do Trabalho (art. 114, II da CF).", isCorrect: true },
        { text: "Conflitos entre servidores estatutários e a administração são julgados pela Justiça do Trabalho.", explanation: "Incorreta. Servidores estatutários são julgados pela Justiça Comum.", isCorrect: false },
        { text: "A Justiça do Trabalho não possui competência para executar contribuições previdenciárias.", explanation: "Incorreta. A JT é competente para executar contribuições previdenciárias de ofício.", isCorrect: false },
        { text: "Ações de indenização por acidente de trabalho são da competência da Justiça Comum.", explanation: "Incorreta. A competência é da Justiça do Trabalho (Súmula Vinculante 22 do STF).", isCorrect: false },
      ],
    },
  ],
  administrativo: [
    {
      text: "Sobre os princípios da administração pública, conforme a Constituição Federal, assinale a alternativa correta.",
      options: [
        { text: "O princípio da eficiência foi incluído pela EC 19/98 como princípio constitucional expresso.", explanation: "Correta. O princípio da eficiência foi acrescentado ao art. 37 pela EC 19/1998.", isCorrect: true },
        { text: "O princípio da legalidade permite ao administrador fazer tudo que a lei não proíbe.", explanation: "Incorreta. Na administração pública, o princípio da legalidade impõe que só se pode fazer o que a lei autoriza.", isCorrect: false },
        { text: "O princípio da impessoalidade se aplica apenas às contratações públicas.", explanation: "Incorreta. A impessoalidade se aplica a toda a atuação administrativa.", isCorrect: false },
        { text: "A moralidade administrativa não é princípio constitucional expresso.", explanation: "Incorreta. A moralidade é princípio expressamente previsto no art. 37 da CF.", isCorrect: false },
        { text: "O princípio da publicidade não admite qualquer exceção.", explanation: "Incorreta. A publicidade admite exceções quando a segurança do Estado ou da sociedade o exigir.", isCorrect: false },
      ],
    },
  ],
  tributario: [
    {
      text: "Sobre os princípios constitucionais tributários, assinale a alternativa correta.",
      options: [
        { text: "O princípio da anterioridade se aplica a todos os tributos sem exceção.", explanation: "Incorreta. Existem tributos excepcionados da anterioridade (II, IE, IPI, IOF, etc.).", isCorrect: false },
        { text: "O princípio da legalidade tributária exige lei para instituir ou majorar tributos.", explanation: "Correta. Conforme art. 150, I da CF, é vedado exigir tributo sem lei que o estabeleça.", isCorrect: true },
        { text: "A capacidade contributiva se aplica a todos os tributos.", explanation: "Incorreta. A capacidade contributiva se aplica aos impostos, sempre que possível.", isCorrect: false },
        { text: "A imunidade tributária pode ser revogada por lei complementar.", explanation: "Incorreta. Imunidades são normas constitucionais e não podem ser revogadas por lei.", isCorrect: false },
        { text: "O princípio da irretroatividade não se aplica à legislação tributária.", explanation: "Incorreta. A irretroatividade é princípio constitucional tributário expresso.", isCorrect: false },
      ],
    },
  ],
  empresarial: [
    {
      text: "Sobre o empresário no Direito Empresarial brasileiro, assinale a alternativa correta.",
      options: [
        { text: "Qualquer pessoa pode exercer atividade empresarial, incluindo incapazes.", explanation: "Incorreta. Em regra, o exercício requer capacidade civil plena, salvo exceções legais.", isCorrect: false },
        { text: "O empresário individual tem responsabilidade limitada ao capital investido.", explanation: "Incorreta. O empresário individual tem responsabilidade ilimitada.", isCorrect: false },
        { text: "O registro do empresário na Junta Comercial é obrigatório e tem natureza constitutiva.", explanation: "Incorreta. O registro é obrigatório, mas tem natureza declaratória, não constitutiva.", isCorrect: false },
        { text: "Considera-se empresário quem exerce profissionalmente atividade econômica organizada para a produção ou circulação de bens ou serviços.", explanation: "Correta. É a definição do art. 966 do Código Civil.", isCorrect: true },
        { text: "Profissionais liberais são sempre considerados empresários.", explanation: "Incorreta. Profissionais liberais, em regra, não são considerados empresários (art. 966, parágrafo único do CC).", isCorrect: false },
      ],
    },
  ],
  ambiental: [
    {
      text: "Sobre a responsabilidade ambiental no direito brasileiro, assinale a alternativa correta.",
      options: [
        { text: "A responsabilidade civil ambiental é subjetiva, exigindo prova de culpa.", explanation: "Incorreta. A responsabilidade civil ambiental é objetiva (art. 14, §1º da Lei 6.938/81).", isCorrect: false },
        { text: "A responsabilidade penal ambiental é aplicável apenas a pessoas físicas.", explanation: "Incorreta. Pessoas jurídicas também respondem penalmente por crimes ambientais.", isCorrect: false },
        { text: "A responsabilidade civil por dano ambiental é objetiva, baseada na teoria do risco integral.", explanation: "Correta. A responsabilidade é objetiva, independendo de culpa, baseada no risco integral.", isCorrect: true },
        { text: "O caso fortuito exclui a responsabilidade civil ambiental.", explanation: "Incorreta. Na teoria do risco integral, não se admitem excludentes tradicionais.", isCorrect: false },
        { text: "A reparação do dano ambiental é sempre in natura, nunca pecuniária.", explanation: "Incorreta. A reparação pode ser in natura ou por indenização pecuniária.", isCorrect: false },
      ],
    },
  ],
  consumidor: [
    {
      text: "Sobre os direitos básicos do consumidor no CDC, assinale a alternativa correta.",
      options: [
        { text: "A inversão do ônus da prova é automática em toda ação consumerista.", explanation: "Incorreta. A inversão depende de verossimilhança ou hipossuficiência, a critério do juiz.", isCorrect: false },
        { text: "A responsabilidade do fornecedor por vício do produto é sempre subjetiva.", explanation: "Incorreta. A responsabilidade por vício é objetiva (art. 18 do CDC).", isCorrect: false },
        { text: "O consumidor tem direito à informação adequada e clara sobre os produtos e serviços.", explanation: "Correta. Conforme art. 6º, III do CDC, é direito básico a informação adequada e clara.", isCorrect: true },
        { text: "O CDC não se aplica a serviços públicos.", explanation: "Incorreta. O CDC se aplica a serviços públicos prestados mediante remuneração.", isCorrect: false },
        { text: "Apenas o consumidor direto é protegido pelo CDC.", explanation: "Incorreta. O CDC protege também o consumidor por equiparação (bystander).", isCorrect: false },
      ],
    },
  ],
  internacional: [
    {
      text: "Sobre as fontes do Direito Internacional Público, assinale a alternativa correta.",
      options: [
        { text: "Os tratados internacionais prevalecem sempre sobre a legislação interna.", explanation: "Incorreta. No Brasil, tratados em geral têm status de lei ordinária, salvo os de direitos humanos.", isCorrect: false },
        { text: "O costume internacional é fonte secundária do Direito Internacional.", explanation: "Incorreta. O costume é fonte primária, ao lado dos tratados e princípios gerais.", isCorrect: false },
        { text: "Os tratados internacionais de direitos humanos aprovados pelo rito do §3º do art. 5º da CF possuem status de emenda constitucional.", explanation: "Correta. Tratados de DH aprovados em dois turnos por 3/5 dos votos equivalem a emenda constitucional.", isCorrect: true },
        { text: "As resoluções da Assembleia Geral da ONU são vinculantes para todos os Estados.", explanation: "Incorreta. As resoluções da AG da ONU são, em regra, recomendatórias.", isCorrect: false },
        { text: "A jurisprudência internacional não é fonte do Direito Internacional.", explanation: "Incorreta. A jurisprudência é meio auxiliar para determinação das regras de direito.", isCorrect: false },
      ],
    },
  ],
  humanos: [
    {
      text: "Sobre o Sistema Interamericano de Direitos Humanos, assinale a alternativa correta.",
      options: [
        { text: "A Comissão Interamericana e a Corte Interamericana são o mesmo órgão.", explanation: "Incorreta. São órgãos distintos com funções diferentes.", isCorrect: false },
        { text: "Qualquer pessoa pode peticionar diretamente à Corte Interamericana.", explanation: "Incorreta. Apenas a Comissão e os Estados podem submeter casos à Corte.", isCorrect: false },
        { text: "A Corte Interamericana de Direitos Humanos tem competência contenciosa e consultiva.", explanation: "Correta. A Corte possui dupla competência: contenciosa e consultiva.", isCorrect: true },
        { text: "O Brasil não reconhece a jurisdição da Corte Interamericana.", explanation: "Incorreta. O Brasil reconheceu a jurisdição da Corte em 1998.", isCorrect: false },
        { text: "As decisões da Corte Interamericana são meramente recomendatórias.", explanation: "Incorreta. As sentenças da Corte são vinculantes e obrigatórias.", isCorrect: false },
      ],
    },
  ],
  eca: [
    {
      text: "Sobre as medidas socioeducativas previstas no ECA, assinale a alternativa correta.",
      options: [
        { text: "O adolescente pode ser preso como um adulto a partir dos 16 anos.", explanation: "Incorreta. Adolescentes não são presos; ficam sujeitos a medidas socioeducativas.", isCorrect: false },
        { text: "A internação é medida socioeducativa privativa de liberdade sujeita aos princípios de brevidade e excepcionalidade.", explanation: "Correta. A internação é excepcional, breve e respeita a condição peculiar de pessoa em desenvolvimento.", isCorrect: true },
        { text: "Crianças podem receber medidas socioeducativas.", explanation: "Incorreta. Crianças (menores de 12 anos) recebem medidas de proteção, não socioeducativas.", isCorrect: false },
        { text: "A medida de internação não tem prazo máximo.", explanation: "Incorreta. O prazo máximo de internação é de 3 anos.", isCorrect: false },
        { text: "O adolescente infrator não tem direito à ampla defesa.", explanation: "Incorreta. O adolescente tem todas as garantias processuais, incluindo ampla defesa.", isCorrect: false },
      ],
    },
  ],
  filosofia: [
    {
      text: "Sobre as correntes do pensamento jurídico, assinale a alternativa correta.",
      options: [
        { text: "O positivismo jurídico considera que o direito natural prevalece sobre o direito positivo.", explanation: "Incorreta. O positivismo jurídico rejeita o direito natural como fonte do direito.", isCorrect: false },
        { text: "O jusnaturalismo defende que existem direitos inatos e universais anteriores ao Estado.", explanation: "Correta. O jusnaturalismo sustenta a existência de direitos naturais anteriores e superiores ao direito positivo.", isCorrect: true },
        { text: "Hans Kelsen defendia que o direito deve ser analisado com base na moral.", explanation: "Incorreta. Kelsen propôs a separação entre direito e moral na Teoria Pura do Direito.", isCorrect: false },
        { text: "O realismo jurídico não considera a prática judicial como fonte do direito.", explanation: "Incorreta. O realismo jurídico enfatiza a importância da prática judicial na formação do direito.", isCorrect: false },
        { text: "O pós-positivismo rejeita completamente os princípios como normas jurídicas.", explanation: "Incorreta. O pós-positivismo reconhece os princípios como espécie normativa.", isCorrect: false },
      ],
    },
  ],
  eleitoral: [
    {
      text: "Sobre a propaganda eleitoral, conforme a legislação brasileira, assinale a alternativa correta.",
      options: [
        { text: "A propaganda eleitoral pode ser realizada a qualquer tempo.", explanation: "Incorreta. A propaganda eleitoral é permitida somente após o dia 15 de agosto do ano eleitoral.", isCorrect: false },
        { text: "É permitida a propaganda eleitoral paga na internet.", explanation: "Incorreta. A propaganda paga é vedada, exceto impulsionamento de conteúdo.", isCorrect: false },
        { text: "A propaganda eleitoral antecipada pode resultar em multa ao candidato.", explanation: "Correta. A propaganda antes do período permitido configura irregularidade passível de multa.", isCorrect: true },
        { text: "Outdoors são permitidos durante o período eleitoral.", explanation: "Incorreta. A utilização de outdoors para propaganda eleitoral é proibida.", isCorrect: false },
        { text: "Não há regras sobre propaganda eleitoral na internet.", explanation: "Incorreta. A Lei 9.504/97 regulamenta expressamente a propaganda na internet.", isCorrect: false },
      ],
    },
  ],
  previdenciario: [
    {
      text: "Sobre os benefícios previdenciários no RGPS, assinale a alternativa correta.",
      options: [
        { text: "A aposentadoria por idade exige apenas a idade mínima, sem carência.", explanation: "Incorreta. Além da idade mínima, exige-se tempo mínimo de contribuição.", isCorrect: false },
        { text: "A pensão por morte é devida apenas ao cônjuge sobrevivente.", explanation: "Incorreta. A pensão é devida a todos os dependentes previstos em lei.", isCorrect: false },
        { text: "O salário-maternidade é pago durante 120 dias à segurada gestante.", explanation: "Correta. O salário-maternidade tem duração de 120 dias, conforme art. 71 da Lei 8.213/91.", isCorrect: true },
        { text: "O auxílio-doença não exige carência em nenhuma hipótese.", explanation: "Incorreta. Em regra, exige-se carência de 12 contribuições, salvo exceções legais.", isCorrect: false },
        { text: "Todos os benefícios previdenciários são vitalícios.", explanation: "Incorreta. Diversos benefícios são temporários, como o auxílio-doença e a pensão por morte em certos casos.", isCorrect: false },
      ],
    },
  ],
  digital: [
    {
      text: "Sobre a Lei Geral de Proteção de Dados (LGPD), assinale a alternativa correta.",
      options: [
        { text: "A LGPD se aplica apenas a dados digitais, não abrangendo dados em meio físico.", explanation: "Incorreta. A LGPD se aplica a dados pessoais em qualquer meio, inclusive físico.", isCorrect: false },
        { text: "O consentimento é a única base legal para tratamento de dados pessoais.", explanation: "Incorreta. Existem 10 bases legais, incluindo legítimo interesse, execução de contrato, etc.", isCorrect: false },
        { text: "O titular tem direito de solicitar a eliminação de dados pessoais tratados com base no consentimento.", explanation: "Correta. Conforme art. 18, VI da LGPD, o titular pode solicitar a eliminação dos dados.", isCorrect: true },
        { text: "Dados pessoais sensíveis podem ser tratados livremente pelo controlador.", explanation: "Incorreta. Dados sensíveis possuem regime de proteção especial e mais restritivo.", isCorrect: false },
        { text: "A ANPD é um órgão do Poder Judiciário.", explanation: "Incorreta. A ANPD é órgão da administração pública federal vinculado à Presidência.", isCorrect: false },
      ],
    },
  ],
};

export function generateQuestions(subjectId: string): Question[] {
  const templates = questionBanks[subjectId] || questionBanks["etica"];
  const rand = seededRandom(subjectId.split("").reduce((a, c) => a + c.charCodeAt(0), 0));

  const questions: Question[] = [];

  for (let i = 0; i < 60; i++) {
    const template = templates[i % templates.length];
    const variantSuffix = Math.floor(i / templates.length);

    // For variants beyond the first cycle, slightly modify the question text
    let text = template.text;
    if (variantSuffix > 0) {
      const prefixes = [
        "Ainda sobre o tema, ",
        "Considerando a legislação vigente, ",
        "De acordo com a doutrina majoritária, ",
        "Conforme entendimento jurisprudencial, ",
        "Com base na legislação aplicável, ",
      ];
      text = prefixes[variantSuffix % prefixes.length] + text.charAt(0).toLowerCase() + text.slice(1);
    }

    // Shuffle options deterministically
    const optionsCopy = [...template.options];
    for (let j = optionsCopy.length - 1; j > 0; j--) {
      const k = Math.floor(rand() * (j + 1));
      [optionsCopy[j], optionsCopy[k]] = [optionsCopy[k], optionsCopy[j]];
    }

    const correctIndex = optionsCopy.findIndex(o => o.isCorrect);

    questions.push({
      id: i + 1,
      subject: subjectId,
      text,
      options: optionsCopy,
      correctIndex,
    });
  }

  return questions;
}
