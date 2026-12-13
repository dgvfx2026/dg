export const contact = {
  whatsapp: '5551980328211',
  instagram: 'https://www.instagram.com/dg_vfx/',
  email: ''
}
export const festival = 'https://aicreativefestival.com/en/shortlist/spec-ad/natura-ekos-aroma-da-natureza'
export const categories = ['Todos','Publicidade','FOOH','Cinematics','3D e VFX']

// A ordem aqui também define a navegação entre os filmes.
export const films = [
  {
    id:'natura-ekos', name:'Natura Ekos', title:'Aroma da Natureza', type:'Spec Ad', tags:[1,4], duration:30, wide:true,
    alt:'Frasco verde de Natura Ekos sobre um tronco, iluminado pelo sol entre as folhas.',
    text:'Como filmar um aroma? Segui uma gota de água pela floresta, das nervuras de uma folha até as curvas do frasco. Criei e finalizei sozinho este filme autoral de publicidade com IA.',
    cues:[[0,'Pássaros e cordas suaves na floresta.'],[4,'Uma gota cai e a água borbulha.'],[9,'As cordas ganham ritmo entre sons de água.'],[19,'A música desacelera. Ouvem-se pássaros.'],[26,'A orquestra se despede com duas gotas.']]
  },
  {
    id:'o-gigante-solitario',name:'O Gigante Solitário',title:'Na chuva',type:'Cinematic',tags:[3,4],duration:30,
    alt:'Uma criança de capa amarela e guarda-chuva vermelho se aproxima de um gigante de pedra.',
    text:'Todos correm quando o gigante chega à cidade. Uma criança faz o caminho contrário. A capa amarela e o guarda-chuva vermelho guiam o olhar em meio ao cinza da chuva.',
    cues:[[0,'Gritos e passos pesados.'],[4,'Piano lento e um trovão distante.'],[11,'Passos pequenos atravessam as poças.'],[18,'Um som grave acompanha o gigante.'],[23,'Chuva e notas de piano.']]
  },
  {
    id:'kitkat',name:'KitKat',title:'Em escala urbana',type:'FOOH',tags:[1,2,4],duration:19,pos:43,
    alt:'Uma embalagem vermelha gigante de KitKat ocupa o espaço entre arranha-céus.',
    text:'Do alto da cidade, uma faixa vermelha chama a atenção. Só na altura dos pedestres a escala fica clara. A embalagem ocupa o vão entre os prédios e muda a paisagem da rua.',
    cues:[[0,'Trânsito ao fundo.'],[3,'Um estrondo se aproxima entre os prédios.'],[12,'Impacto. A multidão reage em coro.'],[16,'Buzinas na rua.']]
  },
  {
    id:'wepink-scarlette',name:'Wepink',title:'Scarlette Radiance',type:'Publicidade',tags:[1],duration:15,pos:43,
    alt:'Frasco de perfume Scarlette em tons de rosa e dourado contra o céu azul.',
    text:'O rosa passa da lataria do carro para a caixa e, por fim, para o perfume. A cor conecta a cena de rua aos detalhes do vidro em um filme vertical de 15 segundos.',
    cues:[[0,'Ritmo eletrônico e motor de carro.'],[7,'Transição rápida para notas de piano.'],[13,'Som de passagem e impacto curto.']]
  },
  {
    id:'trem-do-passado',name:'Trem do Passado',title:'Pela janela',type:'Cinematic',tags:[3],duration:30,
    alt:'Um passageiro e um menino se olham pelo vidro iluminado pelo pôr do sol.',
    text:'A janela de um trem se abre para lembranças de infância. Mantive o passageiro no mesmo lado do quadro enquanto a luz azul do vagão dá lugar ao sol de uma tarde em família.',
    cues:[[0,'Trem em movimento. O passageiro suspira.'],[5,'Pássaros e vozes de crianças ao longe.'],[10,'Vozes do jogo, indistintas.'],[14,'Risadas e um suspiro.'],[19,'Piano e respiração ofegante.'],[24,'O apito do trem interrompe a lembrança.']]
  },
  {
    id:'dg-smokehouse',name:'DG Smokehouse',title:'Na brasa',type:'Publicidade',tags:[1,4],duration:18,wide:true,
    alt:'Pão, queijo e hambúrgueres suspensos sobre o balcão de uma cozinha.',
    text:'Faca, chapa, queijo derretido. Depois de acompanhar o preparo bem de perto, a câmera recua para mostrar o sanduíche montado no ar, camada por camada.',
    cues:[[0,'Batida eletrônica e som de lâmina.'],[3,'Carne chia na chapa.'],[8,'A música cresce com efeitos de passagem.'],[13,'Impacto grave e labaredas.']]
  },
  {
    id:'dragon-fly',name:'Dragon Fly',title:'Voo rasante',type:'Cinematic',tags:[3,4],duration:40,wide:true,
    alt:'Um dragão branco abre as asas em voo rasante sobre um lago entre montanhas.',
    text:'A câmera atravessa uma cachoeira e mergulha com o dragão até tocar a água. Alternei a visão do cavaleiro com planos abertos para dar velocidade ao voo e dimensão ao vale.',
    cues:[[0,'Coro, rugidos e asas batendo.'],[6,'Vento forte e água.'],[11,'Cordas e batidas cada vez mais rápidas.'],[16,'Rugido. O cavaleiro grita.'],[20,'A música cresce sobre a água.'],[26,'Cachoeira e som de asas.'],[31,'O cavaleiro grita. A orquestra sobe.'],[37,'A música chega ao fim.']]
  },
  {
    id:'invictus-victory',name:'Invictus Victory',title:'Na plataforma',type:'FOOH',tags:[1,2,4],duration:15,
    alt:'Frasco azul e preto de Invictus em tamanho monumental na plataforma do metrô.',
    text:'O trem funciona como uma cortina. Quando o último vagão sai de quadro, o perfume ocupa a plataforma. Os passageiros continuam andando e dão a medida do frasco.',
    cues:[[0,'Trem acelerando na estação.'],[6,'O ruído dos trilhos diminui.'],[9,'Passos e vozes indistintas na plataforma.']]
  },
  {
    id:'agua-da-pedra',name:'Água da Pedra',title:'Três sabores',type:'Produto',tags:[1,4],duration:15,
    alt:'Pedaços de abacaxi e folhas de hortelã flutuam ao redor de uma lata amarela.',
    text:'Frutas, gotas de água e luz de janela dão uma pista do sabor de cada lata. A montagem intercala composições de produto e pequenos momentos de consumo.',
    cues:[[0,'Música instrumental alegre, com baixo e percussão.'],[9,'A batida acompanha as trocas de sabor.']]
  },
  {
    id:'predator-helios',name:'Predator Helios Neo',title:'Da partícula ao produto',type:'Produto',tags:[1,4],duration:30,wide:true,
    alt:'Notebook Predator com teclado colorido sobre uma superfície escura, sob luz azul.',
    text:'Um ponto de luz percorre o contorno do notebook. As partículas revelam as conexões, a textura da tampa e o teclado antes do plano aberto com o produto inteiro.',
    cues:[[0,'Ruído eletrônico agudo e pulsos graves.'],[8,'Sons metálicos percorrem o espaço.'],[16,'Batida grave e sintetizador crescente.'],[23,'Eco eletrônico se dissipa.']]
  }
]
export const services = [
  ['Campanhas com IA','Parto da ideia da campanha e desenvolvo a linguagem visual, os planos e a montagem. Entrego filmes e imagens que funcionam juntos, do anúncio principal aos cortes para redes sociais.',0],
  ['Filmes de produto','Para um lançamento, escolho o que mostrar primeiro. Pode ser a textura, uma função ou a forma da embalagem. Uso luz, movimento e planos de detalhe para colocar esse diferencial em cena.',9],
  ['FOOH e 3D','Integro produtos em escala impossível a ruas, fachadas e espaços públicos. Perspectiva, sombra e movimento fazem a intervenção digital parecer parte da cidade.',2],
  ['Cinematics e VFX','Crio personagens e ambientes ou trabalho sobre cenas da sua produtora. Cuido da composição, dos efeitos visuais e da cor até o último plano.',6]
]
export const brands = ['Nestlé','Tommy Hilfiger','Vivo','Wepink','Accor','K18 Hair','Ballena','Carapreta','Lovenzé','Liga Portugal']
