(() => {
  const lang = () => localStorage.getItem('marcenaria-lopes-language') === 'pt-BR' ? 'pt' : 'es';
  const copy = {es:{back:'← Volver a las inspiraciones',explore:'Elegí una dirección',choose:'Elegí una atmósfera',next:'Explorar esta dirección',budget:'Llevar esta idea al presupuesto',detail:'La elección cambia la lectura del espacio.',cta:'Esta atmósfera también puede ser tuya.',ctaLead:'Llevá esta idea a tu casa y construyamos un ambiente pensado para tu rutina.'},pt:{back:'← Voltar às inspirações',explore:'Escolha uma direção',choose:'Escolha uma atmosfera',next:'Explorar esta direção',budget:'Levar esta ideia ao orçamento',detail:'A escolha muda a leitura do ambiente.',cta:'Essa atmosfera também pode ser sua.',ctaLead:'Leve esta ideia para a sua casa e vamos criar um ambiente pensado para a sua rotina.'}};
  const data = {
    cozinha:{theme:'kitchen',pt:{kicker:'A cozinha como encontro',title:'Cozinha',lead:'Uma marcenaria que organiza o preparo, aproxima as pessoas e deixa a rotina fluir.',caption:'Composição contemporânea em MDF',intro:'A cozinha certa não é só uma sequência de módulos. É o cenário dos cafés rápidos, das conversas longas e dos encontros que acontecem enquanto algo termina de cozinhar.',quote:'Tudo começa com a forma como você gosta de estar junto.',points:[['Convívio','Uma ilha que aproxima e uma circulação que acolhe.'],['Fluxo','Cada tarefa encontra seu lugar sem interromper a conversa.'],['Acabamento','MDF, luz e ferragens escolhidos para durar na rotina.']],styles:[{name:'Clássica / Shaker',desc:'Molduras suaves, luz quente e uma sensação de casa que permanece.',img:'../img/cozinhaclássica (1).jpg',list:['Frentes com moldura limpa','Metais em latão ou bronze','Bancada clara e acolhedora']},{name:'Minimalista',desc:'Volumes contínuos e poucos ruídos para uma cozinha visualmente leve.',img:'../img/cozinhaminimalista (1).jpg',list:['Frentes lisas e supermate','Puxador cava ou perfil','Torre e eletros integrados']},{name:'Contemporânea',desc:'Contrastes precisos, madeira na medida e uma presença arquitetônica.',img:'../img/Cozinha contemporânea (1).jpg',list:['Armários até o teto','Ilha como centro do ambiente','Madeira e neutros aquecidos']}]},es:{kicker:'La cocina como encuentro',title:'Cocina',lead:'Una carpintería que organiza la preparación, acerca a las personas y deja fluir la rutina.',caption:'Composición contemporánea en MDF',intro:'La cocina correcta no es solo una secuencia de módulos. Es el escenario de los cafés rápidos, las charlas largas y los encuentros que ocurren mientras algo termina de cocinarse.',quote:'Todo empieza con la forma en que te gusta estar junto a los tuyos.',points:[['Encuentro','Una isla que acerca y una circulación que abraza.'],['Flujo','Cada tarea encuentra su lugar sin interrumpir la charla.'],['Acabado','MDF, luz y herrajes elegidos para durar en la rutina.']],styles:[{name:'Clásica / Shaker',desc:'Molduras suaves, luz cálida y sensación de hogar que permanece.',img:'../img/cozinhaclássica (1).jpg',list:['Frentes con moldura limpia','Herrajes en latón o bronce','Cubierta clara y acogedora']},{name:'Minimalista',desc:'Volúmenes continuos y pocos ruidos para una cocina visualmente ligera.',img:'../img/cozinhaminimalista (1).jpg',list:['Frentes lisos y supermate','Tirador gola o perfil','Torre y electrodomésticos integrados']},{name:'Contemporánea',desc:'Contrastes precisos, madera en su medida y presencia arquitectónica.',img:'../img/Cozinha contemporânea (1).jpg',list:['Muebles hasta el techo','Isla como centro del espacio','Madera y neutros cálidos']}]}},
    quarto:{theme:'bedroom',pt:{kicker:'Um lugar para desacelerar',title:'Quarto',lead:'Cabeceira, armários e luz desenhados para fazer o descanso começar antes da cama.',caption:'Atmosfera de descanso em madeira clara',intro:'O quarto pede menos excesso e mais intenção. A marcenaria cria continuidade, organiza o que precisa ficar perto e deixa o olhar pousar.',quote:'O descanso também é uma decisão de projeto.',points:[['Silêncio','Portas e volumes que reduzem o ruído visual.'],['Conforto','Luz indireta e materiais que aquecem a atmosfera.'],['Respiro','Tudo que é necessário, nada que disputa atenção.']],styles:[{name:'Moderno',desc:'Base quente, linhas contínuas e uma cabeceira que abraça.',img:'../img/quartomoderno (1).jpg',list:['Painel de cabeceira','Armários de leitura contínua','Madeiras médias e neutros']},{name:'Escandinavo',desc:'Leveza, luz natural e madeiras claras para respirar melhor.',img:'../img/quartoescadinavo (1).jpg',list:['Carvalho claro','Frentes leves','Tecidos naturais']},{name:'Clássico',desc:'Boiserie, molduras e detalhes atemporais sem perder a serenidade.',img:'../img/quartoclassico (1).jpg',list:['Molduras e relevos','Metais delicados','Off-white e tons suaves']}]},es:{kicker:'Un lugar para bajar el ritmo',title:'Dormitorio',lead:'Cabecero, placares y luz diseñados para que el descanso empiece antes de la cama.',caption:'Atmósfera de descanso en madera clara',intro:'El dormitorio pide menos exceso y más intención. La carpintería crea continuidad, organiza lo que necesitás cerca y deja descansar la mirada.',quote:'El descanso también es una decisión de diseño.',points:[['Silencio','Puertas y volúmenes que reducen el ruido visual.'],['Confort','Luz indirecta y materiales que calientan la atmósfera.'],['Respiro','Todo lo necesario, nada que compita por atención.']],styles:[{name:'Moderno',desc:'Base cálida, líneas continuas y un cabecero que abraza.',img:'../img/quartomoderno (1).jpg',list:['Panel de cabecero','Placares continuos','Maderas medias y neutros']},{name:'Escandinavo',desc:'Ligereza, luz natural y maderas claras para respirar mejor.',img:'../img/quartoescadinavo (1).jpg',list:['Roble claro','Frentes ligeros','Textiles naturales']},{name:'Clásico',desc:'Boiserie, molduras y detalles atemporales sin perder serenidad.',img:'../img/quartoclassico (1).jpg',list:['Molduras y relieves','Herrajes delicados','Off-white y tonos suaves']}] }},
    sala:{theme:'living',pt:{kicker:'A casa como encontro',title:'Sala',lead:'Painéis, estantes e racks que organizam sem endurecer o lugar onde a vida acontece.',caption:'Arquitetura integrada para conviver',intro:'A sala não precisa parecer pronta o tempo todo. Ela precisa acolher: a chegada, o filme, o livro aberto e aquilo que ainda não encontrou lugar.',quote:'Organizar também pode ser uma forma de acolher.',points:[['Presença','Um painel que enquadra sem dominar.'],['Flexibilidade','Estantes e módulos para a vida real.'],['Integração','Marcenaria conversando com luz, tecido e arte.']],styles:[{name:'Contemporânea',desc:'Linhas limpas, volumes baixos e luz indireta para destacar o essencial.',img:'../img/salamoderna (1).jpg',list:['Painel contínuo','Rack suspenso','Neutros aquecidos']},{name:'Industrial',desc:'Metal, madeira e módulos fechados em um equilíbrio urbano.',img:'../img/salaindustrical (1).jpg',list:['Estrutura preta','Prateleiras encorpadas','Texturas de concreto']},{name:'Orgânica',desc:'Cantos suaves e materiais naturais para uma sala mais fluida.',img:'../img/salaorganica (1).jpg',list:['Curvas e bordas suaves','Areia e terracota','Madeira de toque natural']}]},es:{kicker:'La casa como encuentro',title:'Sala',lead:'Paneles, estanterías y racks que organizan sin endurecer el lugar donde sucede la vida.',caption:'Arquitectura integrada para convivir',intro:'La sala no necesita verse lista todo el tiempo. Necesita abrazar: la llegada, la película, el libro abierto y aquello que todavía no encontró su lugar.',quote:'Organizar también puede ser una forma de abrazar.',points:[['Presencia','Un panel que enmarca sin dominar.'],['Flexibilidad','Estantes y módulos para la vida real.'],['Integración','Carpintería que conversa con luz, tejido y arte.']],styles:[{name:'Contemporánea',desc:'Líneas limpias, volúmenes bajos y luz indirecta para destacar lo esencial.',img:'../img/salamoderna (1).jpg',list:['Panel continuo','Rack suspendido','Neutros cálidos']},{name:'Industrial',desc:'Metal, madera y módulos cerrados en un equilibrio urbano.',img:'../img/salaindustrical (1).jpg',list:['Estructura negra','Estantes robustos','Texturas de concreto']},{name:'Orgánica',desc:'Cantos suaves y materiales naturales para una sala más fluida.',img:'../img/salaorganica (1).jpg',list:['Curvas y bordes suaves','Arena y terracota','Madera natural']}] }},
    closet:{theme:'closet',pt:{kicker:'Ordem que acolhe',title:'Closet',lead:'Uma arquitetura interna para cada ritual: vestir, escolher, guardar e encontrar.',caption:'Organização com atmosfera de boutique',intro:'O closet começa por dentro. Quando cada peça tem uma casa, a rotina desacelera e o espaço passa a trabalhar a favor de quem vive nele.',quote:'A melhor organização é aquela que parece natural.',points:[['Visibilidade','Tudo acessível, sem excesso de portas.'],['Precisão','Gavetas, cabideiros e nichos no tamanho certo.'],['Atmosfera','Luz e acabamento para transformar o ritual.']],styles:[{name:'Minimalista',desc:'Um fundo silencioso para roupas e acessórios serem protagonistas.',img:'../img/ClosetMinimalista (1).jpg',list:['Greige e off-white','Gavetas organizadoras','LED integrado']},{name:'Aberto / Funcional',desc:'Leitura direta, acesso rápido e uma organização que acompanha o dia.',img:'../img/closetaberto (1).jpg',list:['Cabideiros duplos','Colmeias e sapateira','Módulos sem portas']},{name:'Boutique',desc:'Vidro, luz e madeira para uma experiência de vestir mais especial.',img:'../img/closetelegante (1).jpg',list:['Portas de vidro','LED por sensor','Detalhes de alfaiataria']}]},es:{kicker:'Orden que abraza',title:'Vestidor',lead:'Una arquitectura interior para cada ritual: vestirse, elegir, guardar y encontrar.',caption:'Organización con atmósfera de boutique',intro:'El vestidor empieza por dentro. Cuando cada pieza tiene una casa, la rutina baja el ritmo y el espacio empieza a trabajar para quien lo vive.',quote:'La mejor organización es la que parece natural.',points:[['Visibilidad','Todo accesible, sin exceso de puertas.'],['Precisión','Cajones, barras y nichos en el tamaño justo.'],['Atmósfera','Luz y acabado para transformar el ritual.']],styles:[{name:'Minimalista',desc:'Un fondo silencioso para que ropa y accesorios sean protagonistas.',img:'../img/ClosetMinimalista (1).jpg',list:['Greige y off-white','Cajones organizadores','LED integrado']},{name:'Abierto / Funcional',desc:'Lectura directa, acceso rápido y organización para el día.',img:'../img/closetaberto (1).jpg',list:['Barras dobles','Colmenas y zapatero','Módulos sin puertas']},{name:'Boutique',desc:'Vidrio, luz y madera para una experiencia de vestir especial.',img:'../img/closetelegante (1).jpg',list:['Puertas de vidrio','LED por sensor','Detalles de sastrería']}] }},
    banheiro:{theme:'bath',pt:{kicker:'Cuidado e pausa',title:'Banheiro',lead:'MDF adequado à umidade, luz calma e uma bancada que transforma o gesto cotidiano.',caption:'Banheiro texturizado com atmosfera de spa',intro:'Mesmo em poucos metros, o banheiro pode ter presença. A textura, o espelho e o móvel suspenso criam uma pausa entre um momento e outro do dia.',quote:'O cuidado diário merece um espaço à altura.',points:[['Resistência','Escolhas adequadas à umidade e ao uso real.'],['Textura','Frisos e relevos que aparecem com a luz.'],['Leveza','Móveis suspensos para ampliar o ambiente.']],styles:[{name:'Texturizado',desc:'Ripados, frisados e canelados para uma superfície viva.',img:'../img/Banheirotexturizado (1).jpg',list:['MDF Ultra ou Hidrófugo','Relevo que disfarça marcas','Madeira e pedra clara']},{name:'Spa contemporâneo',desc:'Neutros minerais, espelho iluminado e silêncio visual.',img:'../img/BanheiroContemporâneo (1).jpg',list:['Gabinete suspenso','LED indireto','Tons areia e seixo']}]},es:{kicker:'Cuidado y pausa',title:'Baño',lead:'MDF adecuado para la humedad, luz serena y un mueble que transforma el gesto cotidiano.',caption:'Baño texturizado con atmósfera de spa',intro:'Incluso en pocos metros, el baño puede tener presencia. La textura, el espejo y el mueble suspendido crean una pausa entre un momento y otro del día.',quote:'El cuidado diario merece un espacio a la altura.',points:[['Resistencia','Elecciones adecuadas para la humedad y el uso real.'],['Textura','Listones y relieves que aparecen con la luz.'],['Ligereza','Muebles suspendidos para ampliar el ambiente.']],styles:[{name:'Texturizado',desc:'Listones, frisos y acanalados para una superficie viva.',img:'../img/Banheirotexturizado (1).jpg',list:['MDF Ultra o Hidrófugo','Relieve que disimula marcas','Madera y piedra clara']},{name:'Spa contemporáneo',desc:'Neutros minerales, espejo iluminado y silencio visual.',img:'../img/BanheiroContemporâneo (1).jpg',list:['Mueble suspendido','LED indirecto','Tonos arena y piedra']}] }},
    'home-office':{theme:'office',pt:{kicker:'Espaço para criar',title:'Home office',lead:'Ergonomia, cabeamento e foco em uma composição silenciosa para produzir melhor.',caption:'Estúdio de trabalho em MDF fosco',intro:'Trabalhar em casa pede um espaço que desapareça quando o dia termina e funcione com precisão enquanto ele acontece.',quote:'Foco também é uma forma de conforto.',points:[['Ergonomia','Altura, profundidade e apoio pensados para você.'],['Foco','Acabamentos foscos que não brigam com a tela.'],['Ordem','Cabeamento, livros e ferramentas no lugar certo.']],styles:[{name:'Minimalista',desc:'Um cenário calmo para concentração longa e rotina leve.',img:'../img/Homeofficeminimalisata (1).jpg',list:['Tampos confortáveis','Passagem de cabos','MDF fosco']},{name:'Criativo',desc:'Cor, estante e referências para um espaço com identidade.',img:'../img/Homeofficecriativo (1).jpg',list:['Painel para referências','Nichos abertos','Cores autorais']}]},es:{kicker:'Espacio para crear',title:'Oficina en casa',lead:'Ergonomía, cableado y foco en una composición silenciosa para producir mejor.',caption:'Estudio de trabajo en MDF mate',intro:'Trabajar en casa pide un espacio que desaparezca cuando termina el día y funcione con precisión mientras sucede.',quote:'El foco también es una forma de confort.',points:[['Ergonomía','Altura, profundidad y apoyo pensados para vos.'],['Foco','Acabados mate que no compiten con la pantalla.'],['Orden','Cables, libros y herramientas en su lugar.']],styles:[{name:'Minimalista',desc:'Un escenario calmo para concentración larga y rutina ligera.',img:'../img/Homeofficeminimalisata (1).jpg',list:['Cubiertas cómodas','Paso de cables','MDF mate']},{name:'Creativo',desc:'Color, estantería y referencias para un espacio con identidad.',img:'../img/Homeofficecriativo (1).jpg',list:['Panel para referencias','Nichos abiertos','Colores con identidad']}]}}};

  data.lavanderia = {
    theme: 'laundry',
    pt: {
      kicker: 'Funcionalidade para a rotina',
      title: 'Lavanderia',
      lead: 'Organização que facilita o cuidado com a casa, aproveita cada centímetro e dá um lugar certo para cada tarefa.',
      caption: 'Lavanderia planejada sob medida',
      intro: 'Uma lavanderia bem resolvida tira o peso das tarefas do dia a dia. A marcenaria aproveita cada centímetro, organiza produtos, roupas e equipamentos e cria uma sequência prática entre lavar, secar e guardar.',
      quote: 'Funcionalidade também pode deixar a rotina mais leve.',
      points: [
        ['Espaço', 'Soluções que aproveitam paredes e alturas.'],
        ['Organização', 'Nichos, portas e gavetões para cada item.'],
        ['Resistência', 'Materiais e ferragens escolhidos para o uso diário.']
      ],
      styles: [
        {
          name: 'Minimalista Compacta',
          desc: 'Uma solução para apartamentos e plantas integradas, com tudo no lugar e pouco ruído visual.',
          list: ['Portas lisas com cava ou push', 'Torre vertical para lava e seca', 'Bancada contínua e vassoureiro estreito'],
          tones: [
            { name: 'Areia', img: '../img/lavanderiaminimalistaAreia.jpeg', swatch: '#d4c7b5' },
            { name: 'Branco Ártico', img: '../img/lavanderiaminimalistaBrancoÁrtico.jpeg', swatch: '#f1f1ee' },
            { name: 'Carvalho Suave', img: '../img/lavanderiaminimalistaCarvalho Suave.jpeg', swatch: '#c8a77a' },
            { name: 'Cinza Sagrado', img: '../img/lavanderiaminimalistaCinza Sagrado.jpeg', swatch: '#a9aaa7' },
            { name: 'Névoa', img: '../img/lavanderiaminimalistaNévoa.jpeg', swatch: '#d9ddda' }
          ]
        },
        {
          name: 'Escandinava / Acolhedora',
          desc: 'Ergonomia e calor visual, com materiais amadeirados aplicados em pontos protegidos da umidade.',
          list: ['Nichos e prateleiras em altura acessível', 'Bancada de apoio para dobrar roupas', 'Madeira em áreas protegidas e bem seladas'],
          tones: [
            { name: 'Carvalho Americano', img: '../img/lavanderiaEscandinavaCarvalho Americano.jpeg', swatch: '#b98c62' },
            { name: 'Carvalho Natural', img: '../img/lavanderiaEscandinavaCarvalho Natural.jpeg', swatch: '#c39a6b' },
            { name: 'Freijó Puro', img: '../img/lavanderiaEscandinavaFreijó Puro.jpeg', swatch: '#a9784f' },
            { name: 'Jequitibá', img: '../img/lavanderiaEscandinavaJequitibá.jpeg', swatch: '#8c5a3c' },
            { name: 'Marfim Amadeirado', img: '../img/lavanderiaEscandinavaMarfim Amadeirado.jpeg', swatch: '#d8c6a7' }
          ]
        },
        {
          name: 'Industrial / Alta Durabilidade',
          desc: 'Uma composição robusta para casas e famílias com rotina intensa, priorizando uso diário e manutenção simples.',
          list: ['Estrutura reforçada e gavetões de alta carga', 'Espaço para tanque e varal retrátil', 'Ferragens robustas e acabamentos resistentes'],
          tones: [
            { name: 'Carvalho Escuro', img: '../img/lavanderiaindustrialCarvalho Escuro.jpeg', swatch: '#604839' },
            { name: 'Carvalho Suave', img: '../img/lavanderiaindustrialCarvalho Suave.jpeg', swatch: '#bb9871' },
            { name: 'Grafite', img: '../img/lavanderiaindustrialgrafite.jpeg', swatch: '#484949' },
            { name: 'Jatobá Queimado', img: '../img/lavanderiaindustrialJatobá Queimado.jpeg', swatch: '#70472e' },
            { name: 'Marfim Amadeirado', img: '../img/lavanderiaindustrialMarfim Amadeirado.jpeg', swatch: '#d8c3a0' }
          ]
        }
      ]
    },
    es: {
      kicker: 'Funcionalidad para la rutina',
      title: 'Lavadero',
      lead: 'Organización que facilita el cuidado de la casa, aprovecha cada centímetro y da un lugar a cada tarea.',
      caption: 'Lavadero a medida',
      intro: 'Un lavadero bien resuelto aligera las tareas de todos los días. La carpintería aprovecha cada centímetro, organiza productos, ropa y equipos, y crea una secuencia práctica para lavar, secar y guardar.',
      quote: 'La funcionalidad también puede hacer más liviana la rutina.',
      points: [
        ['Espacio', 'Soluciones que aprovechan paredes y alturas.'],
        ['Organización', 'Nichos, puertas y cajones para cada cosa.'],
        ['Resistencia', 'Materiales y herrajes elegidos para el uso diario.']
      ],
      styles: [
        {
          name: 'Minimalista Compacta',
          desc: 'Una solución para apartamentos y espacios integrados, con cada cosa en su lugar y poco ruido visual.',
          list: ['Puertas lisas con gola o sistema push', 'Torre vertical para lavarropas y secarropas', 'Mesada continua y armario angosto para escobas']
        },
        {
          name: 'Escandinava / Acogedora',
          desc: 'Ergonomía y calidez visual, con madera en sectores protegidos de la humedad.',
          list: ['Nichos y estantes a una altura cómoda', 'Mesada de apoyo para doblar ropa', 'Madera en áreas protegidas y bien selladas']
        },
        {
          name: 'Industrial / Alta Durabilidad',
          desc: 'Una composición robusta para hogares y familias con una rutina intensa, pensada para el uso diario.',
          list: ['Estructura reforzada y cajones de alta carga', 'Espacio para pileta y tender retráctil', 'Herrajes robustos y acabados resistentes']
        }
      ]
    }
  };

  const tonePrefixes = {
    cozinha:[['cozinhaclássica','Clássica'],['cozinhaminimalista','Minimalista'],['Cozinha contemporânea','Contemporânea']],
    quarto:[['quartomoderno','Moderno'],['quartoescadinavo','Escandinavo'],['quartoclassico','Clássico']],
    sala:[['salamoderna','Contemporânea'],['salaindustrical','Industrial'],['salaorganica','Orgânica']],
    closet:[['ClosetMinimalista','Minimalista'],['closetaberto','Aberto'],['closetelegante','Boutique']],
    banheiro:[['Banheirotexturizado','Texturizado'],['BanheiroContemporâneo','Spa contemporâneo']],
    'home-office':[['Homeofficeminimalisata','Minimalista'],['Homeofficecriativo','Criativo']]
  };
  const toneProfiles = {
    cozinha:[
      {names:['Carvalho mel','Greige taupe','Verde sálvia','Off-white','Branco quente'],swatches:['#b58a5e','#8c8880','#6f7d70','#e6e2da','#d8d4cb']},
      {names:['Cinza névoa','Grafite','Fendi quente','Cinza claro','Off-white'],swatches:['#aaa9a1','#3f4240','#8c877f','#c8c9c4','#e4e2db']},
      {names:['Nogueira','Verde mineral','Grafite','Fendi','Carvalho natural'],swatches:['#4a3327','#66776d','#303331','#a69b8d','#b68d62']}
    ],
    quarto:[
      {names:['Freijó médio','Areia','Greige','Verde acinzentado','Nogueira'],swatches:['#9c7048','#c0b3a2','#9d9990','#7f8d83','#5c3e2c']},
      {names:['Linho claro','Off-white','Branco quente','Carvalho claro','Greige suave'],swatches:['#ddd6cb','#eeeae2','#e8e3d8','#c6a77c','#c1bbb1']},
      {names:['Nogueira escura','Azul acinzentado','Verde sálvia','Taupe','Off-white'],swatches:['#5a3b2b','#778594','#8c9b8b','#a49b8d','#e5ded3']}
    ],
    sala:[
      {names:['Areia quente','Carvalho','Grafite','Verde sálvia','Greige'],swatches:['#d1c5b4','#a77b4d','#464742','#728277','#aaa79e']},
      {names:['Nogueira','Carvalho mel','Grafite','Cinza urbano','Taupe'],swatches:['#6e4935','#b17c45','#41433f','#6f6c64','#82786d']},
      {names:['Verde mineral','Terracota','Madeira clara','Argila rosada','Areia'],swatches:['#829188','#b77c67','#bd9c71','#b68576','#d0c0ab']}
    ],
    closet:[
      {names:['Madeira mel','Cinza urbano','Linho','Taupe','Off-white'],swatches:['#9b7048','#62645f','#d4c9b9','#9d958a','#e7e0d4']},
      {names:['Nogueira','Carvalho natural','Carvalho claro','Greige','Branco'],swatches:['#62412e','#a9784d','#c3a57d','#aca79e','#e1ddd3']},
      {names:['Nogueira escura','Grafite','Carvalho médio','Cinza fumê','Preto carvão'],swatches:['#4d3327','#3f403d','#8b6548','#686863','#282a28']}
    ],
    banheiro:[
      {names:['Freijó','Fendi','Off-white','Verde sálvia','Nogueira'],swatches:['#ad7d4e','#958c81','#e7e1d7','#87978b','#714b34']},
      {names:['Greige mineral','Off-white orgânico','Verde eucalipto','Carvalho mel','Cinza bruma'],swatches:['#b8aea1','#e6e0d6','#84988d','#c1a078','#aeb6b5']}
    ],
    'home-office':[
      {names:['Off-white quente','Sálvia claro','Madeira natural','Verde mineral','Grafite'],swatches:['#e8e0d4','#9ba59d','#b7956b','#7a897e','#444743']},
      {names:['Azul petróleo','Terracota','Verde esmeralda','Ocre','Rosé antigo'],swatches:['#315260','#b26750','#3d735d','#bd9843','#ad8582']}
    ]
  };
  const key=document.body.dataset.room; const room=data[key]; if(!room)return;
  (room.pt.styles || []).forEach((style,index) => { if (style.tones?.length) return; const ref=tonePrefixes[key]?.[index]; style.tones=ref ? Array.from({length:5},(_,i)=>({name:toneProfiles[key]?.[index]?.names[i] || `Tom ${i+1}`,img:`../img/${ref[0]} (${i+1}).jpg`,swatch:toneProfiles[key]?.[index]?.swatches[i] || '#b8b1a6'})) : []; });
  (room.es.styles || []).forEach((style,index) => { style.tones=room.pt.styles[index].tones; });
  const tn=(n)=>window.mlT?window.mlT(n):n; let current=0, toneIndex=0; let lastLang=lang();
  const els={hero:document.querySelector('.room-hero'),intro:document.querySelector('.room-intro'),explorer:document.querySelector('.room-explorer'),note:document.querySelector('.room-note'),cta:document.querySelector('.room-cta')};
  function render(){const l=lang(),c=room[l],ui=copy[l],s=c.styles[current],tone=s.tones[toneIndex] || s; document.body.dataset.theme=room.theme;
    els.hero.innerHTML=`<div class="room-hero__copy"><a class="back-link" data-room-static href="../index.html#ambientes">${ui.back}</a><p class="room-kicker">${c.kicker}</p><h1>${c.title}</h1><p class="room-hero__lead">${c.lead}</p><div class="room-hero__meta"><span>${c.caption}</span><span>${ui.detail}</span></div></div><div class="room-hero__visual"><img src="${tone.img}" alt="${c.title} — ${s.name}"><div class="room-hero__caption">${s.name} · ${tn(tone.name)} · Marcenaria Lopes</div></div><span class="room-scroll">${ui.choose} ↓</span>`;
    els.intro.innerHTML=`<div><p class="room-label">${c.kicker}</p><h2>${c.intro.split('.')[0]}.</h2></div><div class="room-intro__text"><p>${c.intro}</p><div class="room-points">${c.points.map(p=>`<div class="room-point"><strong>${p[0]}</strong><span>${p[1]}</span></div>`).join('')}</div></div>`;
    els.explorer.innerHTML=`<div class="room-shell"><div class="room-explorer__head"><div><p class="room-label">${ui.explore}</p><h2>${ui.choose}</h2></div><p>${c.intro}</p></div><div class="room-tabs" role="tablist">${c.styles.map((x,i)=>`<button class="room-tab ${i===current?'is-active':''}" data-index="${i}" role="tab" aria-selected="${i===current}">${x.name}</button>`).join('')}</div><div class="room-canvas"><div class="room-image"><span class="room-image__tag">${c.title}</span><img src="${tone.img}" alt="${c.title} — ${s.name}"><div class="room-image__name">${s.name}</div></div><aside class="room-card"><div><p class="room-label">${ui.detail}</p><h3>${s.name}</h3><p>${s.desc}</p><ul class="room-card__list">${s.list.map(x=>`<li>${x}</li>`).join('')}</ul><div class="tone-strip" aria-label="Tonalidades">${s.tones.map((t,i)=>`<button class="tone-chip ${i===toneIndex?'is-active':''}" data-tone="${i}" title="${tn(t.name)}"><span style="background:${t.swatch}"></span><small>${tn(t.name)}</small></button>`).join('')}</div></div><a class="room-card__link" href="criarorçamento.html?ambiente=${encodeURIComponent(room.pt.title)}&estilo=${encodeURIComponent(s.name)}&tom=${encodeURIComponent(tone.name)}">${ui.budget} ↗</a></aside></div></div>`;
    els.note.innerHTML=`<div class="room-note__quote">${c.quote}</div><div class="room-note__copy"><p>${c.intro}</p><p><strong>${ui.detail}</strong></p></div>`;
    els.cta.innerHTML=`<div class="room-shell"><p class="room-label">Marcenaria Lopes</p><div class="room-cta__content"><div><h2>${ui.cta}</h2><p class="room-cta__lead">${ui.ctaLead}</p></div><a class="room-button" href="criarorçamento.html?ambiente=${encodeURIComponent(room.pt.title)}&estilo=${encodeURIComponent(s.name)}&tom=${encodeURIComponent(tone.name)}">${ui.next} <span>↗</span></a></div></div>`;
    document.querySelectorAll('.room-tab').forEach(b=>b.addEventListener('click',()=>{current=Number(b.dataset.index);toneIndex=0;render()})); document.querySelectorAll('.tone-chip').forEach(b=>b.addEventListener('click',()=>{toneIndex=Number(b.dataset.tone);render()}));
  }
  render(); addEventListener('load',render); setInterval(()=>{const l=lang(); if(l!==lastLang){lastLang=l;render()}},350);
})();
