const ICONS = {
  animal_safari: ['🦁','🐘','🦒','🐼','🦓','🐒','🦊','🦘','🐅','🐆','🦛','🦏'],
  food_garden: ['🍎','🍌','🍇','🍓','🥕','🌽','🥭','🍍','🍉','🍒','🍑','🍊'],
  space_quest: ['🚀','🪐','⭐','🌕','🛰️','👽','☄️','🌌','🌑','🌟','🛸','🌠'],
  ocean_deep: ['🐠','🐬','🦈','🐙','🪼','🦀','🐢','🌊','🐡','🦞','🐳','🦑'],
  jungle_adventure: ['🐯','🦜','🦍','🦥','🐍','🐆','🦋','🌴','🐊','🦎','🐸','🦚'],
  dinosaur_valley: ['🦖','🦕','🥚','🪨','🌋','🌿','🪶','🦴','🦎','🦇','🌾','🦗'],
  bird_song_garden: ['🐦','🦉','🦅','🦢','🦚','🐧','🐤','🌸','🦜','🦩','🐣','🦤'],
  insect_world: ['🐞','🦋','🐝','🐜','🪲','🦟','🕷️','🌼','🐛','🦗','🪳','🪰'],
  weather_station: ['☀️','🌧️','⛈️','❄️','🌈','🌪️','🌬️','🌡️','☁️','⛅','🌩️','🌨️'],
  plant_kingdom: ['🌱','🌿','🌷','🌻','🌵','🍄','🍀','🌳','🌲','🌴','🌾','🌺'],
  transport_town: ['🚗','🚌','🚲','🚂','✈️','🚢','🛵','🚦','🚁','🚤','🚑','🚒'],
  home_helpers: ['🛏️','🪑','🪟','🧹','🍳','🛁','💡','🧴','🧺','🪞','🧻','🗑️'],
  community_heroes: ['👩‍⚕️','👨‍🚒','👮','👩‍🏫','🧑‍🌾','🧑‍🔧','👷','🏥','🧑‍⚕️','👩‍🚒','👩‍⚖️','👨‍🚀'],
  sports_arena: ['⚽','🏀','🏏','🎾','🏐','🥇','🏆','🏃','🏊','🚴','🏋️','🤸'],
  music_festival: ['🎵','🎸','🥁','🎹','🎺','🎻','🎤','🎧','🎷','🪕','🎼','🥢'],
  science_lab: ['🔬','⚗️','🧪','🧫','📡','🧲','🔋','🧠','🔭','🧬','🦠','🔌'],
  robot_city: ['🤖','🦾','⚙️','🛰️','🚦','🏭','🔌','💻','🦿','🕹️','🦻','🛸'],
  world_landmarks: ['🗽','🗼','🎡','🕌','⛩️','🕍','🏰','🌍','🗿','🎢','🌉','🏛️'],
  number_quest: ['1️⃣','2️⃣','3️⃣','4️⃣','5️⃣','6️⃣','7️⃣','8️⃣','9️⃣','🔟','#️⃣','*️⃣'],
  shape_studio: ['🔺','⬛','⬜','🔵','🟡','🔸','➕','➖','🔷','🟢','🔻','🔘'],
  colour_carnival: ['🔴','🟠','🟡','🟢','🔵','🟣','🩷','🤎','🩵','🩶','🟤','⬛'],
  emotion_match: ['😀','😢','😡','😴','😲','🤩','🥳','😌','😭','😤','😍','🤔'],
  devanagari_adventure: ['अ','आ','इ','ई','उ','ऊ','ए','ओ','क','ख','ग','घ'],
  simple_words: ['ॐ','धर्म','ज्ञान','शान्ति','सत्य','प्रेम','वेद','मन्त्र','आत्मा','ब्रह्म','कर्म','योग'],
  garden_blooms: ['🌹','🌻','🌷','🌺','🌸','🪷','🌼','💐','🌿','🍀','🍁','🌱'],
  travel_kit: ['🎒','🧳','🧭','🗺️','📷','🔦','⛺','🥾','🕶️','🧢','🧴','🧤']
};

const STORY_PAIRS = {
  puranic_family: [
    { id: 'vasudeva-devaki', left: 'vasudeva', right: 'devaki', relation: 'Parents', fact: 'Kṛṣṇa’s parents', source: 'SB 10.3.32–45' },
    { id: 'nanda-yashoda', left: 'nanda', right: 'yashoda', relation: 'Vraja parents', fact: 'Kṛṣṇa’s Vraja parents', source: 'SB 10.8.36; 10.8.50–51' },
    { id: 'rohini-balarama', left: 'rohini', right: 'balarama', relation: 'Mother · son', fact: 'Rohiṇī and Balarāma', source: 'SB 10.8.12, 23' },
    { id: 'devaka-devaki', left: 'devaka', right: 'devaki', relation: 'Father · daughter', fact: 'Devaka and Devakī', source: 'SB 10.1.31–32' },
    { id: 'ugrasena-kamsa', left: 'ugrasena', right: 'kamsa', relation: 'Father · son', fact: 'Ugrasena and Kaṁsa', source: 'SB 10.1.69' }
  ],
  shiva_family: [
    { id: 'shiva-parvati', left: 'shiva', right: 'parvati', relation: 'Divine pair', fact: 'Śiva · Pārvatī', source: 'Śiva Purāṇa 2.4.12.21–26' },
    { id: 'parvati-ganesha', left: 'parvati', right: 'ganesha', relation: 'Mother · son', fact: 'Pārvatī · Gaṇeśa', source: 'Śiva Purāṇa 2.4.13.20–29' },
    { id: 'shiva-kartikeya', left: 'shiva', right: 'kartikeya', relation: 'Father · son', fact: 'Śiva · Kārttikeya', source: 'Śiva Purāṇa 2.4.12.21–25' },
    { id: 'parvati-kartikeya', left: 'parvati', right: 'kartikeya', relation: 'Mother · son', fact: 'Pārvatī · Kārttikeya', source: 'Śiva Purāṇa 2.4.12.25' }
  ],
  vishnu_forms: [
    { id: 'varaha', left: 'vishnu', right: 'varaha', relation: 'Boar form', fact: 'Varāha', source: 'SB 1.3.7' },
    { id: 'matsya', left: 'vishnu', right: 'matsya', relation: 'Fish form', fact: 'Matsya', source: 'SB 1.3.15' },
    { id: 'kurma', left: 'vishnu', right: 'kurma', relation: 'Tortoise form', fact: 'Kūrma', source: 'SB 1.3.16' },
    { id: 'narasimha', left: 'vishnu', right: 'narasimha', relation: 'Lion form', fact: 'Nṛsiṁha', source: 'SB 1.3.18' }
  ],
  puranic_adversaries: [
    { id: 'kamsa-krishna', left: 'kamsa', right: 'krishna', relation: 'Opponent', fact: 'Kaṁsa · Kṛṣṇa', source: 'SB 10.44.34–38' },
    { id: 'putana-krishna', left: 'putana', right: 'krishna', relation: 'Opponent', fact: 'Pūtanā · Kṛṣṇa', source: 'SB 10.6.2, 10–14' },
    { id: 'trinavarta-krishna', left: 'trinavarta', right: 'krishna', relation: 'Opponent', fact: 'Tṛṇāvarta · Kṛṣṇa', source: 'SB 10.7.20, 26–30' },
    { id: 'aghasura-krishna', left: 'aghasura', right: 'krishna', relation: 'Opponent', fact: 'Aghāsura · Kṛṣṇa', source: 'SB 10.12.14, 28–32' },
    { id: 'dhenuka-balarama', left: 'dhenuka', right: 'balarama', relation: 'Opponent', fact: 'Dhenuka · Balarāma', source: 'SB 10.15.22–33' },
    { id: 'kaliya-krishna', left: 'kaliya', right: 'krishna', relation: 'Opponent', fact: 'Kāliya · Kṛṣṇa', source: 'SB 10.16.1, 54–60' },
    { id: 'pralamba-balarama', left: 'pralamba', right: 'balarama', relation: 'Opponent', fact: 'Pralamba · Balarāma', source: 'SB 10.18.17–32' },
    { id: 'keshi-krishna', left: 'keshi', right: 'krishna', relation: 'Opponent', fact: 'Keśī · Kṛṣṇa', source: 'SB 10.37.1–8' },
    { id: 'chanura-krishna', left: 'chanura', right: 'krishna', relation: 'Opponent', fact: 'Cāṇūra · Kṛṣṇa', source: 'SB 10.44.20–23' },
    { id: 'mustika-balarama', left: 'mustika', right: 'balarama', relation: 'Opponent', fact: 'Muṣṭika · Balarāma', source: 'SB 10.44.24–25' },
    { id: 'vyoma-krishna', left: 'vyoma', right: 'krishna', relation: 'Opponent', fact: 'Vyomāsura · Kṛṣṇa', source: 'SB 10.37.28–33' }
  ]
};

const STORY_SEQUENCES = {
  govardhana: {
    title: 'Govardhana',
    source: 'SB 10.24–25',
    steps: [
      { id: 'worship', label: 'Pūjā', source: '10.24.24–30' },
      { id: 'storm', label: 'Storm', source: '10.25.1–13' },
      { id: 'shelter', label: 'Shelter', source: '10.25.19–23' },
      { id: 'sunshine', label: 'Clear skies', source: '10.25.24–33' }
    ]
  }
};

const WORLD_LIST = [
  {id:'animal_safari',title:'Animal Safari',icon:'🦁',desc:'Friendly animal cards inspired by the zoo game style.',goal:'Match animals and remember their places.'},
  {id:'food_garden',title:'Food Garden',icon:'🍎',desc:'Colourful fruits and foods for younger learners.',goal:'Match healthy foods and play with bright colors.'},
  {id:'space_quest',title:'Space Quest',icon:'🚀',desc:'High-energy boards with stronger challenge.',goal:'Explore space-themed memory matches.'},
  {id:'ocean_deep',title:'Ocean Deep',icon:'🌊',desc:'Calmer theme with bright sea creature decks.',goal:'Match sea creatures and ocean items.'},
  {id:'jungle_adventure',title:'Jungle Adventure',icon:'🌴',desc:'A lively jungle journey with wild friends.',goal:'Remember jungle animals and nature.'},
  {id:'dinosaur_valley',title:'Dinosaur Valley',icon:'🦖',desc:'Prehistoric fun with dinosaurs and fossils.',goal:'Match dinosaurs and ancient clues.'},
  {id:'bird_song_garden',title:'Bird Song Garden',icon:'🐦',desc:'A soft sky world filled with birds and flowers.',goal:'Match birds and gentle garden items.'},
  {id:'insect_world',title:'Insect World',icon:'🐞',desc:'Tiny creatures with big memory fun.',goal:'Match insects and flower companions.'},
  {id:'weather_station',title:'Weather Station',icon:'☀️',desc:'Learn the sky and weather patterns.',goal:'Match weather signs and seasons.'},
  {id:'plant_kingdom',title:'Plant Kingdom',icon:'🌱',desc:'A green world about plants and growth.',goal:'Match leaves, seeds, and flowers.'},
  {id:'transport_town',title:'Transport Town',icon:'🚗',desc:'Vehicles, roads, and movement everywhere.',goal:'Match transport and traffic icons.'},
  {id:'home_helpers',title:'Home Helpers',icon:'🧹',desc:'Common objects children see at home.',goal:'Match everyday items and household tools.'},
  {id:'community_heroes',title:'Community Heroes',icon:'👩‍⚕️',desc:'People who help us in daily life.',goal:'Match helpers and public service roles.'},
  {id:'sports_arena',title:'Sports Arena',icon:'⚽',desc:'Energetic sports and awards world.',goal:'Match sports and victory symbols.'},
  {id:'music_festival',title:'Music Festival',icon:'🎵',desc:'Rhythm, instruments, and sound fun.',goal:'Match instruments and music symbols.'},
  {id:'science_lab',title:'Science Lab',icon:'🔬',desc:'Discover tools, atoms, and experiments.',goal:'Match lab tools and science ideas.'},
  {id:'robot_city',title:'Robot City',icon:'🤖',desc:'A future city with smart machines.',goal:'Match robots, gears, and circuits.'},
  {id:'world_landmarks',title:'World Landmarks',icon:'🗽',desc:'Famous places from around the planet.',goal:'Match landmark images and global symbols.'},
  {id:'number_quest',title:'Number Quest',icon:'1️⃣',desc:'A learning world focused on numbers.',goal:'Match digits in simple numerical play.'},
  {id:'shape_studio',title:'Shape Studio',icon:'🔺',desc:'Explore shapes and patterns.',goal:'Match circles, squares, triangles, and symbols.'},
  {id:'colour_carnival',title:'Colour Carnival',icon:'🎨',desc:'A bright rainbow world of colors.',goal:'Match color chips and visual memory.'},
  {id:'emotion_match',title:'Emotion Match',icon:'😀',desc:'A gentle world for feelings and faces.',goal:'Match emotions with expressive icons.'},
  {id:'devanagari_adventure',title:'Devanagari Adventure',icon:'अ',desc:'Letters and learning through memory fun.',goal:'Match Devanagari letters.'},
  {id:'simple_words',title:'Simple Words',icon:'ॐ',desc:'Simple symbols and meaningful words.',goal:'Match sacred words and symbols.'},
  {id:'garden_blooms',title:'Garden Blooms',icon:'🌻',goal:'Match the same'},
  {id:'travel_kit',title:'Travel Kit',icon:'🎒',goal:'Match the same'},
  {id:'ramayana',title:'Rāmāyaṇa',icon:'🏹',goal:'Match pictures',characters:['ry_rama','ry_sita','ry_lakshmana','ry_hanuman','ry_dasaratha','ry_janaka','ry_kausalya','ry_sumitra','ry_kaikeyi','ry_urmila','ry_mandavi','ry_shrutakirti','ry_vasistha','ry_visvamitra','ry_agastya','ry_angada','ry_jambavan','ry_jatayu','ry_nala','ry_nila','ry_sugriva','ry_vali','ry_tara','ry_ruma','ry_sampati'],preview:['ry_rama','ry_sita','ry_hanuman']},
  {id:'mahabharata',title:'Mahābhārata',icon:'🏹',goal:'Match pictures',characters:['krishna','mb_yudhishthira','mb_bhima','mb_arjuna','mb_nakula','mb_sahadeva','mb_kunti','mb_madri','mb_draupadi','mb_subhadra','mb_dhritarashtra','mb_sanjaya','mb_bhishma','mb_drona','mb_kripa','mb_ashvatthama','mb_karna','mb_shalya','mb_jayadratha'],preview:['mb_arjuna','mb_bhima','mb_draupadi']},
  {id:'ayodhya',title:'Ayodhyā',icon:'🏹',goal:'Match pictures',characters:['ry_rama','ry_sita','ry_lakshmana','ry_dasaratha','ry_kausalya','ry_sumitra','ry_kaikeyi','ry_urmila','ry_mandavi','ry_shrutakirti','ry_vasistha'],preview:['ry_rama','ry_lakshmana','ry_dasaratha']},
  {id:'vanara_allies',title:'Kiṣkindhā',icon:'🌿',goal:'Match pictures',characters:['ry_hanuman','ry_angada','ry_jambavan','ry_nala','ry_nila','ry_sugriva','ry_vali','ry_tara','ry_ruma'],preview:['ry_hanuman','ry_angada','ry_jambavan']},
  {id:'pandava_circle',title:'Pāṇḍava circle',icon:'🏹',goal:'Match pictures',characters:['mb_yudhishthira','mb_bhima','mb_arjuna','mb_nakula','mb_sahadeva','mb_kunti','mb_madri','mb_draupadi','mb_subhadra'],preview:['mb_yudhishthira','mb_bhima','mb_arjuna']},
  {id:'devatas',title:'Devatās',icon:'🪷',goal:'Match pictures',characters:['dt_brahma','dt_vishnu','dt_shiva','dt_durga','dt_ganesha','dt_kartikeya','dt_hanuman','dt_surya','dt_chandra','dt_agni','dt_varuna','dt_vayu','dt_yama','dt_narada'],preview:['dt_brahma','dt_vishnu','dt_shiva']},
  {id:'divine_families',title:'Divine families',icon:'🪷',goal:'Match pictures',characters:['shiva','parvati','ganesha','kartikeya','vishnu','lakshmi','krishna','balarama'],preview:['ganesha','vishnu','krishna']},
  {id:'divine_forms',title:'Daśāvatāra',icon:'🪷',goal:'Match pictures',characters:['matsya','kurma','varaha','narasimha','vamana','parashurama','rama','krishna','buddha','kalki'],preview:['matsya','rama','kalki']}
];

const PORTRAITS = {
  vasudeva: { name: 'Vasudeva', skin: '#b87950', cloth: '#3e7591', crown: '#e6bb60' },
  devaki: { name: 'Devakī', skin: '#c98059', cloth: '#a74469', crown: '#f1ca66', feminine: true },
  nanda: { name: 'Nanda', skin: '#b8784f', cloth: '#527c48', crown: '#deb85b', beard: true },
  yashoda: { name: 'Yaśodā', skin: '#bd7958', cloth: '#b84f70', crown: '#f4c86b', feminine: true },
  rohini: { name: 'Rohiṇī', skin: '#c78260', cloth: '#a65085', crown: '#f3c76a', feminine: true },
  balarama: { name: 'Balarāma', skin: '#e3c89b', cloth: '#4d8298', crown: '#efc65b', image: 'puranic-art/balarama.webp' },
  devaka: { name: 'Devaka', skin: '#b77750', cloth: '#75588b', crown: '#d6b55e', beard: true },
  ugrasena: { name: 'Ugrasena', skin: '#b27653', cloth: '#465f83', crown: '#e4bb58', beard: true },
  kamsa: { name: 'Kaṁsa', skin: '#a9654e', cloth: '#854965', crown: '#c8a344' },
  garga: { name: 'Garga', skin: '#c28b63', cloth: '#9e7445', beard: true, hair: '#e4d4b7' },
  krishna: { name: 'Kṛṣṇa', skin: '#4775c6', cloth: '#d9a933', crown: '#f4cb58', feather: true, image: 'puranic-art/krishna.webp' },
  putana: { name: 'Pūtanā', skin: '#b07a67', cloth: '#76548d', crown: '#d3b761', feminine: true },
  trinavarta: { name: 'Tṛṇāvarta', skin: '#9b715f', cloth: '#58647f', crown: '#c2aa62' },
  aghasura: { name: 'Aghāsura', skin: '#65916e', cloth: '#45655c', animal: 'snake' },
  dhenuka: { name: 'Dhenuka', skin: '#a87b62', cloth: '#775b48', animal: 'donkey' },
  kaliya: { name: 'Kāliya', skin: '#597b93', cloth: '#4a657c', animal: 'snake' },
  pralamba: { name: 'Pralamba', skin: '#aa7659', cloth: '#6a6579', crown: '#c7a354' },
  keshi: { name: 'Keśī', skin: '#a87556', cloth: '#765c4d', animal: 'horse' },
  chanura: { name: 'Cāṇūra', skin: '#a86f55', cloth: '#814b4a', crown: '#c8a450' },
  mustika: { name: 'Muṣṭika', skin: '#a9795d', cloth: '#78534b', crown: '#c9a457' },
  vyoma: { name: 'Vyomāsura', skin: '#937458', cloth: '#5a607c', crown: '#c5a659' },
  shiva: { name: 'Śiva', skin: '#87a9b7', cloth: '#52647e', crown: '#e9d989', crescent: true, tripundra: true, image: 'puranic-art/shiva-family.webp' },
  parvati: { name: 'Pārvatī', skin: '#c77a56', cloth: '#a74469', crown: '#f2c75d', feminine: true, bindi: true, image: 'puranic-art/shiva-parvati.webp' },
  ganesha: { name: 'Gaṇeśa', skin: '#d39a6a', cloth: '#b75852', crown: '#efc45a', elephant: true, image: 'puranic-art/ganapati.webp' },
  kartikeya: { name: 'Kārttikeya', skin: '#c88660', cloth: '#397e85', crown: '#e9bf55', feather: true, image: 'puranic-art/kartikeya.webp' },
  vishnu: { name: 'Viṣṇu', skin: '#4f77c6', cloth: '#dfa936', crown: '#f1ca62', tilak: true, image: 'puranic-art/vishnu.webp' },
  lakshmi: { name: 'Lakṣmī', skin: '#bd7958', cloth: '#a65085', crown: '#f3c76a', feminine: true, image: 'puranic-art/lakshmi.webp' },
  varaha: { name: 'Varāha', skin: '#705f9c', cloth: '#b78135', crown: '#e6c05b', animal: 'boar', image: 'puranic-art/varaha.webp' },
  matsya: { name: 'Matsya', skin: '#398c9c', cloth: '#4f70a2', animal: 'fish', image: 'puranic-art/matsya.webp' },
  kurma: { name: 'Kūrma', skin: '#448578', cloth: '#96703a', animal: 'turtle', image: 'puranic-art/kurma.webp' },
  narasimha: { name: 'Nṛsiṁha', skin: '#c88c43', cloth: '#98513b', animal: 'lion', image: 'puranic-art/narasimha.webp' },
  vamana: { name: 'Vāmana', image: 'puranic-art/vamana.webp' },
  parashurama: { name: 'Paraśurāma', image: 'puranic-art/parashurama.webp' },
  rama: { name: 'Rāma', image: 'puranic-art/rama.webp' },
  buddha: { name: 'Buddha', image: 'puranic-art/buddha.webp' },
  kalki: { name: 'Kalki', image: 'puranic-art/kalki.webp' },
  sita: { name: 'Sītā', image: 'puranic-art/sita.webp' },
  hanuman: { name: 'Hanumān', image: 'puranic-art/hanuman.webp' },
  arjuna: { name: 'Arjuna', image: 'puranic-art/arjuna.webp' },
  draupadi: { name: 'Draupadī', image: 'puranic-art/draupadi.webp' },
  yudhishthira: { name: 'Yudhiṣṭhira', image: 'puranic-art/yudhishthira.webp' }
};

const SCENE_LABELS = {
  worship: 'Pūjā', storm: 'Storm', shelter: 'Shelter', sunshine: 'Clear skies'
};

const suppliedPortraits = {
  ramayana: [
    ['rama', 'Rāma', 'rama.webp'], ['sita', 'Sītā', 'sita.webp'],
    ['lakshmana', 'Lakṣmaṇa', 'lakshmana.webp'], ['hanuman', 'Hanumān', 'hanuman.webp'],
    ['dasaratha', 'Daśaratha', 'dasaratha.webp'], ['janaka', 'Janaka', 'janaka.webp'],
    ['kausalya', 'Kausalyā', 'kausalya.webp'], ['sumitra', 'Sumitrā', 'sumitra.webp'],
    ['kaikeyi', 'Kaikeyī', 'kaikeyi.webp'], ['urmila', 'Ūrmilā', 'urmila.webp'],
    ['mandavi', 'Māṇḍavī', 'mandavi.webp'], ['shrutakirti', 'Śrutakīrti', 'shrutakirti.webp'],
    ['vasistha', 'Vasiṣṭha', 'Vashistha.webp'], ['visvamitra', 'Viśvāmitra', 'vishwamitra.webp'],
    ['agastya', 'Agastya', 'agasthya.webp'], ['angada', 'Aṅgada', 'angada.webp'],
    ['jambavan', 'Jāmbavān', 'jambavan.webp'], ['jatayu', 'Jaṭāyu', 'jatayu.webp'],
    ['nala', 'Nala', 'nala.webp'], ['nila', 'Nīla', 'nila.webp'],
    ['sugriva', 'Sugrīva', 'sugriva.webp'], ['vali', 'Vāli', 'vali.webp'],
    ['tara', 'Tārā', 'tara.webp'], ['ruma', 'Rumā', 'ruma.webp'],
    ['sampati', 'Sampāti', 'sampati.webp']
  ],
  mahabharata: [
    ['yudhishthira', 'Yudhiṣṭhira', '01_Yudhisṭhira.webp'], ['bhima', 'Bhīma', '02_Bhima.webp'],
    ['arjuna', 'Arjuna', '03_Arjuna.webp'], ['nakula', 'Nakula', '04_Nakula.webp'],
    ['sahadeva', 'Sahadeva', '05_Sahadeva.webp'], ['kunti', 'Kuntī', '06_Kunti.webp'],
    ['madri', 'Mādrī', '07_Madri.webp'], ['draupadi', 'Draupadī', '08_Draupadi.webp'],
    ['subhadra', 'Subhadrā', '09_Subhadra.webp'], ['dhritarashtra', 'Dhṛtarāṣṭra', '01_Dhritarashtra.webp'],
    ['sanjaya', 'Sañjaya', '02_Sanjaya.webp'], ['bhishma', 'Bhīṣma', '03_Bhishma.webp'],
    ['drona', 'Droṇa', '04_Drona.webp'], ['kripa', 'Kṛpa', '05_Kripa.webp'],
    ['ashvatthama', 'Aśvatthāmā', '06_Ashvatthama.webp'], ['karna', 'Karṇa', '07_Karna.webp'],
    ['shalya', 'Śalya', '08_Shalya.webp'], ['jayadratha', 'Jayadratha', '09_Jayadratha.webp']
  ],
  'puranic-art': [
    ['brahma', 'Brahmā', '01_Brahma.webp'], ['vishnu', 'Viṣṇu', '02_Vishnu.webp'],
    ['shiva', 'Śiva', '03_Siva.webp'], ['durga', 'Durgā', '04_Devi_Durga.webp'],
    ['ganesha', 'Gaṇeśa', '05_Ganesa.webp'], ['kartikeya', 'Kārttikeya', '06_Subrahmanya_Karttikeya.webp'],
    ['hanuman', 'Hanumān', '07_Hanuman.webp'], ['surya', 'Sūrya', '08_Surya.webp'],
    ['chandra', 'Candra', '09_Candra.webp'], ['agni', 'Agni', '10_Agni.webp'],
    ['varuna', 'Varuṇa', '11_Varuna.webp'], ['vayu', 'Vāyu', '12_Vayu.webp'],
    ['yama', 'Yama', '14_Yama.webp'], ['narada', 'Nārada', '15_Narada.webp']
  ]
};
for (const [folder, portraits] of Object.entries(suppliedPortraits)) {
  const prefix = folder === 'ramayana' ? 'ry' : folder === 'mahabharata' ? 'mb' : 'dt';
  for (const [id, name, filename] of portraits) {
    PORTRAITS[`${prefix}_${id}`] = { name, image: `${folder}/${filename}` };
  }
}

function portraitSvg(id, defer = false) {
  const p = PORTRAITS[id] || { name: id, skin: '#b9815d', cloth: '#657798', crown: '#e4bc58' };
  const safeId = id.replace(/[^a-z0-9-]/gi, '');
  if (p.image) {
    return `<img class="puranic-art" ${defer ? 'data-src' : 'src'}="${p.image}" alt="${p.name}" data-portrait="${safeId}" loading="lazy" decoding="async">`;
  }
  throw new Error(`No approved artwork for ${id}`);
}

function sceneSvg(id) {
  const drawings = {
    worship: '<path d="M19 87Q64 18 109 87Z" fill="#71935a"/><path d="M32 88H96M43 76h42M54 63h20" stroke="#e6d6a8" stroke-width="4" stroke-linecap="round"/><circle cx="64" cy="45" r="8" fill="#f6d36d"/>',
    storm: '<path d="M34 68a19 19 0 0 1 5-37 27 27 0 0 1 50 8 18 18 0 0 1 8 35H35Z" fill="#d8e6f1"/><path d="m62 70-9 19h12l-5 17 19-26H67l7-10Z" fill="#ffd24e"/><path d="M43 84l-4 9m48-10-4 9" stroke="#59c5d1" stroke-width="4" stroke-linecap="round"/>',
    shelter: '<path d="M18 92Q63 14 110 92Z" fill="#7f9b62"/><path d="M27 92h73M47 83 64 31l17 52" fill="none" stroke="#f7e8bf" stroke-width="5" stroke-linecap="round"/><circle cx="64" cy="68" r="10" fill="#4775c6"/><path d="M48 94q16-16 32 0" fill="#d9a933"/>',
    sunshine: '<circle cx="64" cy="58" r="23" fill="#f7cd5c"/><path d="M64 17v12m0 58v12M23 58h12m58 0h12M35 29l9 9m40 40 9 9m0-58-9 9m-40 40-9 9" stroke="#ffe9a1" stroke-width="5" stroke-linecap="round"/><path d="M25 91q15-12 30 0t30 0 20 0" fill="none" stroke="#7db8ce" stroke-width="6"/>'
  };
  return `<svg class="sequence-art" viewBox="0 0 128 128" aria-hidden="true">${drawings[id] || drawings.shelter}</svg>`;
}

const state = {
  world: WORLD_LIST[0].id,
  difficulty: 'easy',
  selected: [],
  roundId: 0,
  matchSize: 2,
  first: null,
  second: null,
  locked: false,
  moves: 0,
  score: 0,
  matched: 0,
  totalPairs: 0,
  sequenceProgress: 0,
  timer: 0,
  timerId: null,
  audioUnlocked: false,
  soundEnabled: true,
  roundWon: false,
  boardCards: []
};

const settings = { easy: 8, medium: 10, hard: 12, hardest1: 8, hardest2: 10, hardest3: 12 };
const matchSizes = { easy: 2, medium: 2, hard: 2, hardest1: 3, hardest2: 4, hardest3: 4 };
const levelLabels = { easy: 'Easy', medium: 'Medium', hard: 'Hard', hardest1: 'Expert', hardest2: 'Master', hardest3: 'Legend' };
const progressKey = 'smriti-completed-levels-v1';
const completedLevels = loadProgress();
const recordsKey = 'smriti-best-results-v1';
const bestResults = loadBestResults();

function loadBestResults() {
  const records = {};
  try {
    const saved = JSON.parse(localStorage.getItem(recordsKey) || '{}');
    WORLD_LIST.forEach(world => {
      Object.keys(settings).forEach(level => {
        const record = saved?.[world.id]?.[level];
        const compatible = record?.matchSize === matchSizes[level] || (level === 'easy' && record?.matchSize === undefined);
        const groups = Math.min(settings[level], world.characters?.length || ICONS[world.id]?.length || 0);
        const sameBoardSize = record?.groups === groups || (record?.groups === undefined && !['ramayana', 'mahabharata'].includes(world.id));
        if (compatible && sameBoardSize && Number.isSafeInteger(record?.time) && record.time >= 0 && Number.isSafeInteger(record?.moves) && record.moves > 0) {
          records[world.id] ||= {};
          records[world.id][level] = { time: record.time, moves: record.moves, matchSize: matchSizes[level], groups };
        }
      });
    });
  } catch {}
  return records;
}

function nextUnfinishedLevel() {
  const completed = completedLevels[state.world] || [];
  return Object.keys(settings).find(level => !completed.includes(level) && levelUnlocked(level));
}

function updateBestResult() {
  if (!els.bestResult) return;
  const record = bestResults[state.world]?.[state.difficulty];
  els.bestResult.hidden = !record;
  els.bestResult.textContent = record ? `Best ${record.time}s · Fewest ${record.moves} moves` : '';
}

function loadProgress() {
  const progress = {};
  try {
    const saved = JSON.parse(localStorage.getItem(progressKey) || '{}');
    WORLD_LIST.forEach(world => {
      if (Array.isArray(saved?.[world.id])) {
        progress[world.id] = saved[world.id].filter(level => Object.hasOwn(settings, level));
      }
    });
  } catch {}
  return progress;
}

function levelUnlocked(level, worldId = state.world) {
  if (!Object.hasOwn(settings, level)) return false;
  if (['easy', 'medium', 'hard'].includes(level)) return true;
  const completed = completedLevels[worldId] || [];
  if (!['easy', 'medium', 'hard'].every(basic => completed.includes(basic))) return false;
  if (level === 'hardest1') return true;
  if (!completed.includes('hardest1')) return false;
  return level === 'hardest2' || completed.includes('hardest2');
}

const els = {
  worldGrid: document.getElementById('worldGrid'),
  heroBox: document.getElementById('heroBox'),
  gameArea: document.getElementById('gameArea'),
  board: document.getElementById('board'),
  hudWorld: document.getElementById('hudWorld'),
  hudMoves: document.getElementById('hudMoves'),
  hudTime: document.getElementById('hudTime'),
  hudScore: document.getElementById('hudScore'),
  goalPill: document.getElementById('goalPill'),
  backBtn: document.getElementById('backBtn'),
  shuffleBtn: document.getElementById('shuffleBtn'),
  easyBtn: document.getElementById('easyBtn'),
  mediumBtn: document.getElementById('mediumBtn'),
  hardBtn: document.getElementById('hardBtn'),
  hardest1Btn: document.getElementById('hardest1Btn'),
  hardest2Btn: document.getElementById('hardest2Btn'),
  hardest3Btn: document.getElementById('hardest3Btn'),
  soundBtn: document.getElementById('soundBtn'),
  winOverlay: document.getElementById('winOverlay'),
  winText: document.getElementById('winText'),
  matchFact: document.getElementById('matchFact'),
  nextWorldBtn: document.getElementById('nextWorldBtn'),
  nextLevelBtn: document.getElementById('nextLevelBtn'),
  bestResult: document.getElementById('bestResult'),
  winBestResult: document.getElementById('winBestResult'),
  playAgainBtn: document.getElementById('playAgainBtn')
};

function pickTheme(index) {
  const palettes = [
    ['#4b2a7a', '#d65aa6'],
    ['#2d7a5a', '#5ad6a6'],
    ['#7a3a2d', '#d65a5a'],
    ['#2d5a7a', '#5a9ad6'],
    ['#5a2d7a', '#9a5ad6'],
    ['#7a5a2d', '#d6a65a']
  ];
  const p = palettes[index % palettes.length];
  document.documentElement.style.setProperty('--bg1', p[0]);
  document.documentElement.style.setProperty('--bg2', p[1]);
}

function rng(seed) {
  let t = seed % 2147483647;
  return () => {
    t = (t * 16807) % 2147483647;
    return t / 2147483647;
  };
}

function shuffle(arr, seedStr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildDeck(worldId, difficulty) {
  const configuredPairs = settings[difficulty] || 8;
  const copies = matchSizes[difficulty] || 2;
  state.matchSize = copies;
  const pictureWorld = WORLD_LIST.find(world => world.id === worldId && world.characters);
  if (pictureWorld) {
    const characters = shuffle(pictureWorld.characters, `${worldId}-${Date.now()}`)
      .slice(0, configuredPairs);
    state.totalPairs = characters.length;
    const deck = [];
    characters.forEach((characterId, index) => {
      if (!PORTRAITS[characterId]?.image) throw new Error(`Missing artwork: ${characterId}`);
      for (let copy = 0; copy < copies; copy++) {
        deck.push({ id: index * copies + copy + 1, val: characterId, characterId });
      }
    });
    return shuffle(deck, `${worldId}-${difficulty}-${Date.now()}`);
  }
  const storyPairs = STORY_PAIRS[worldId];
  const base = ICONS[worldId] || ['🂠','🂡','🂢','🂣','🂤','🂥','🂦','🂧'];
  const availablePairs = storyPairs ? storyPairs.length : base.length;
  const pairs = Math.min(configuredPairs, availablePairs);
  state.totalPairs = pairs;

  if (storyPairs) {
    const deck = [];
    storyPairs.slice(0, pairs).forEach((pair, index) => {
      deck.push({ id: index * 2 + 1, val: pair.id, characterId: pair.left });
      deck.push({ id: index * 2 + 2, val: pair.id, characterId: pair.right });
    });
    return shuffle(deck, `${worldId}-${difficulty}-${Date.now()}`);
  }

  // If not enough unique icons, cycle through the array to fill
  const chosen = [];
  for (let i = 0; i < pairs; i++) {
    chosen.push(base[i % base.length]);
  }
  const deck = Array.from({ length: copies }, () => chosen).flat()
    .map((v, i) => ({ id: i + 1, val: v }));
  return shuffle(deck, `${worldId}-${difficulty}-${Date.now()}`);
}

function stopTimer() {
  if (state.timerId) {
    clearInterval(state.timerId);
    state.timerId = null;
  }
}

function startTimer() {
  stopTimer();
  state.timer = 0;
  els.hudTime.textContent = 'Time: 0s';
  state.timerId = setInterval(() => {
    state.timer++;
    els.hudTime.textContent = `Time: ${state.timer}s`;
  }, 1000);
}

function updateHud() {
  const w = WORLD_LIST.find(x => x.id === state.world);
  document.body.dataset.world = state.world;
  document.body.dataset.theme = state.world === 'space_quest' ? 'space'
    : w.characters ? 'heritage'
    : ['ocean_deep', 'weather_station'].includes(state.world) ? 'ocean'
    : ['animal_safari', 'food_garden', 'jungle_adventure', 'dinosaur_valley', 'bird_song_garden', 'insect_world', 'plant_kingdom', 'garden_blooms'].includes(state.world) ? 'garden'
    : ['transport_town', 'world_landmarks', 'travel_kit', 'community_heroes'].includes(state.world) ? 'travel' : 'studio';
  if (els.gameArea) {
    els.gameArea.style.setProperty('--match-progress', `${state.totalPairs ? state.matched / state.totalPairs * 100 : 0}%`);
  }
  els.hudWorld.textContent = `World: ${w.title}`;
  els.hudMoves.textContent = `Moves: ${state.moves}`;
  els.hudScore.textContent = `Score: ${state.score}`;
  els.goalPill.textContent = w.sequence ? 'Story order' : `Match ${state.matchSize}`;
  if (state.world === 'space_quest') els.goalPill.textContent += ` · ${state.matched}/${state.totalPairs}`;
  if (els.matchFact && !STORY_PAIRS[state.world]) {
    els.matchFact.hidden = true;
    els.matchFact.textContent = '';
  }
  pickTheme(WORLD_LIST.findIndex(x => x.id === state.world));
  updateBestResult();
}

function unlockAudio() {
  if (state.audioUnlocked) return;
  state.audioUnlocked = true;
}

function beep(type) {
  if (!state.audioUnlocked || !state.soundEnabled) return;
  try {
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) return;
    if (!beep.ctx) beep.ctx = new C();
    const ctx = beep.ctx;
    if (ctx.state === 'suspended') ctx.resume();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.connect(g);
    g.connect(ctx.destination);
    const map = {
      flip: [320, .06, .04],
      match: [520, .10, .05],
      wrong: [180, .10, .06],
      win: [720, .14, .06]
    };
    let [f, d, v] = map[type] || map.flip;
    if (state.world === 'space_quest') {
      const notes = { flip: [440, 660], match: [523.25, 659.25, 783.99], wrong: [220, 164.81], win: [523.25, 659.25, 783.99, 1046.5] };
      const melody = notes[type] || notes.flip;
      melody.forEach((frequency, index) => o.frequency.setValueAtTime(frequency, ctx.currentTime + index * .065));
      d = melody.length * .065;
      v = .035;
    } else {
      o.frequency.value = f;
    }
    o.type = state.world === 'space_quest' ? 'sine' : 'triangle';
    g.gain.value = v;
    o.start();
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + d);
    o.stop(ctx.currentTime + d);
  } catch (e) {}
}

function getGridColumns(cardCount) {
  const candidates = [2, 3, 4, 5, 6, 7, 8, 10];
  let best = 4;
  let bestScore = -Infinity;
  for (const c of candidates) {
    if (c > cardCount) continue;
    const rows = cardCount / c;
    const isClean = Number.isInteger(rows);
    const rowPenalty = -rows * 4;
    const widthBonus = c * 0.3;
    const score = (isClean ? 100 : 0) + rowPenalty + widthBonus;
    if (score > bestScore) { bestScore = score; best = c; }
  }
  return best;
}

function celebrate() {
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('.celebrate-overlay').forEach(overlay => overlay.remove());
  const overlay = document.createElement('div');
  overlay.className = 'celebrate-overlay';
  document.body.appendChild(overlay);
  
  const colors = ['#ffd34d', '#5dff9a', '#ff7a7a', '#5a9ad6', '#d65aa6', '#ff9a5d', '#ff5d8a', '#5dffa3', '#ffffff', '#ffdd00'];
  const shapes = ['circle', 'square', 'rect'];
  
  const spaceWorld = state.world === 'space_quest';
  for (let i = 0; i < (spaceWorld ? 36 : 120); i++) {
    const p = document.createElement('div');
    const shape = shapes[Math.floor(Math.random() * shapes.length)];
    p.className = 'particle';
    if (shape === 'square') p.classList.add('square');
    if (shape === 'rect') p.classList.add('rect');
    
    p.style.left = Math.random() * 100 + 'vw';
    p.style.background = colors[Math.floor(Math.random() * colors.length)];
    const size = 6 + Math.random() * 14;
    p.style.width = size + 'px';
    p.style.height = (shape === 'rect' ? size * 2.5 : size) + 'px';
    p.style.animationDuration = (spaceWorld ? 1.5 + Math.random() : 2 + Math.random() * 3.5) + 's';
    p.style.animationDelay = (Math.random() * (spaceWorld ? .3 : 2.5)) + 's';
    p.style.top = (-5 - Math.random() * 15) + 'vh';
    overlay.appendChild(p);
  }
  
  setTimeout(() => overlay.remove(), spaceWorld ? 3000 : 7000);
}

function renderWorlds() {
  els.worldGrid.innerHTML = '';
  const sections = [
    { title: 'Match the same', worlds: WORLD_LIST.filter(world => !world.characters && !world.sequence) },
    { title: 'Match pictures', worlds: WORLD_LIST.filter(world => world.characters) }
  ];
  let worldIndex = 0;
  sections.forEach(section => {
    if (!section.worlds.length) return;
    const sectionNode = document.createElement('section');
    sectionNode.className = 'world-section';
    const heading = document.createElement('h2');
    heading.className = 'world-section__heading';
    heading.textContent = section.title;
    const grid = document.createElement('div');
    grid.className = 'world-section__grid';
    sectionNode.append(heading, grid);
    section.worlds.forEach(w => {
    const d = document.createElement('div');
    d.className = 'world glass';
    d.dataset.id = w.id;
    d.style.animationDelay = `${Math.min(worldIndex * 0.035, 0.8)}s`;
    const hasStoryPairs = Boolean(STORY_PAIRS[w.id]);
    if (hasStoryPairs) d.classList.add('world-story');
    const preview = document.createElement('div');
    preview.className = 'world-preview';
    if (w.preview) {
      w.preview.forEach(id => {
        const art = document.createElement('span');
        art.className = 'world-preview__item';
        art.innerHTML = w.sequence ? sceneSvg(id) : portraitSvg(id);
        preview.appendChild(art);
      });
    } else {
      const icon = document.createElement('span');
      icon.className = 'icon';
      icon.setAttribute('aria-hidden', 'true');
      icon.textContent = w.icon;
      preview.appendChild(icon);
    }
    const title = document.createElement('h3');
    title.textContent = w.title;
    d.append(preview, title);
    const playButton = document.createElement('button');
    playButton.type = 'button';
    playButton.className = 'btn primary world-play';
    playButton.setAttribute('aria-label', `Play ${w.title}`);
    playButton.textContent = 'Play';
    playButton.addEventListener('click', () => {
      state.world = w.id;
      showGame(true);
    });
    d.appendChild(playButton);
    grid.appendChild(d);
    worldIndex++;
    });
    els.worldGrid.appendChild(sectionNode);
  });
}

function updateDifficultyButtons() {
  Object.entries(levelLabels).forEach(([level, label]) => {
    const button = els[`${level}Btn`];
    if (!button) return;
    const unlocked = levelUnlocked(level);
    const completed = (completedLevels[state.world] || []).includes(level);
    button.disabled = !unlocked;
    button.classList.toggle('active', state.difficulty === level);
    button.classList.toggle('level-completed', completed);
    button.setAttribute('aria-pressed', String(state.difficulty === level));
    button.setAttribute('aria-label', `${label}${completed ? ', completed' : ''}${unlocked ? '' : ', locked'}`);
    button.title = unlocked ? `Match ${matchSizes[level]} identical pictures` : level === 'hardest1'
      ? 'Complete Easy, Medium and Hard in this world'
      : `Complete ${levelLabels[level === 'hardest2' ? 'hardest1' : 'hardest2']} in this world`;
  });
}

function buildBoard() {
  state.roundWon = false;
  if (!levelUnlocked(state.difficulty)) state.difficulty = 'easy';
  state.roundId++;
  state.selected = [];
  const world = WORLD_LIST.find(item => item.id === state.world);
  if (world?.sequence) {
    buildSequenceBoard(STORY_SEQUENCES[world.sequence]);
    return;
  }

  const deck = buildDeck(state.world, state.difficulty);
  els.board.style.setProperty('--space-columns', String(deck.length <= 24 ? 4 : 6));
  els.board.classList.remove('board-arrive');
  if (state.world === 'space_quest') {
    void els.board.offsetWidth;
    els.board.classList.add('board-arrive');
  }
  state.boardCards = deck;
  els.board.classList.remove('sequence-board');
  state.first = null;
  state.second = null;
  state.locked = false;
  state.matched = 0;
  state.moves = 0;
  state.score = 0;
  updateHud();
  updateDifficultyButtons();

  const cols = getGridColumns(deck.length);
  els.board.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
  els.board.innerHTML = '';
  if (els.matchFact) {
    els.matchFact.hidden = true;
    els.matchFact.textContent = '';
  }

  deck.forEach((c, idx) => {
    const b = document.createElement('button');
    b.className = 'card';
    if (c.characterId) b.classList.add('story-card');
    b.dataset.val = c.val;
    b.dataset.idx = idx;
    const front = document.createElement('div');
    front.className = 'face front';
    const back = document.createElement('div');
    back.className = 'face back';
    if (c.characterId) {
      back.classList.add('portrait-back');
      back.innerHTML = portraitSvg(c.characterId, true);
      const cardText = document.createElement('strong');
      cardText.className = 'story-card-name';
      cardText.textContent = PORTRAITS[c.characterId]?.name || c.characterId;
      back.appendChild(cardText);
    } else {
      back.textContent = c.val;
    }
    b.append(front, back);
    b.addEventListener('click', () => flipCard(b));
    els.board.appendChild(b);
  });
}

function buildSequenceBoard(sequence) {
  const steps = sequence.steps;
  const options = shuffle(steps, `${sequence.title}-${Date.now()}`);
  state.sequenceProgress = 0;
  state.totalPairs = steps.length;
  state.boardCards = options;
  state.first = null;
  state.second = null;
  state.locked = false;
  state.matched = 0;
  state.moves = 0;
  state.score = 0;
  updateHud();
  updateDifficultyButtons();

  els.board.classList.add('sequence-board');
  els.board.style.gridTemplateColumns = '1fr';
  els.board.innerHTML = '';

  const track = document.createElement('div');
  track.className = 'sequence-track';
  track.setAttribute('aria-label', `${sequence.title} story order`);
  steps.forEach((step, index) => {
    const slot = document.createElement('div');
    slot.className = 'sequence-slot';
    slot.dataset.slot = String(index);
    slot.setAttribute('aria-label', `Step ${index + 1}`);
    const number = document.createElement('span');
    number.className = 'sequence-slot__number';
    number.textContent = String(index + 1);
    slot.appendChild(number);
    track.appendChild(slot);
  });

  const choices = document.createElement('div');
  choices.className = 'sequence-choices';
  options.forEach(step => {
    const choice = document.createElement('button');
    choice.type = 'button';
    choice.className = 'sequence-choice';
    choice.dataset.step = step.id;
    choice.innerHTML = `${sceneSvg(step.id)}<span>${step.label}</span>`;
    choice.addEventListener('click', () => chooseSequenceStep(choice, sequence));
    choices.appendChild(choice);
  });
  els.board.append(track, choices);
}

function chooseSequenceStep(choice, sequence) {
  if (choice.disabled || state.sequenceProgress >= sequence.steps.length) return;
  const expected = sequence.steps[state.sequenceProgress];
  state.moves++;
  if (choice.dataset.step !== expected.id) {
    choice.classList.remove('sequence-choice--wrong');
    void choice.offsetWidth;
    choice.classList.add('sequence-choice--wrong');
    setTimeout(() => choice.classList.remove('sequence-choice--wrong'), 420);
    updateHud();
    beep('wrong');
    return;
  }

  choice.disabled = true;
  choice.classList.add('sequence-choice--done');
  const slot = els.board.querySelector(`[data-slot="${state.sequenceProgress}"]`);
  slot.classList.add('sequence-slot--filled');
  slot.innerHTML = `${sceneSvg(expected.id)}<span class="sequence-slot__number">${state.sequenceProgress + 1}</span>`;
  state.sequenceProgress++;
  state.matched = state.sequenceProgress;
  state.score += 10;
  updateHud();
  beep('match');

  if (state.sequenceProgress === sequence.steps.length) {
    if (els.matchFact) {
      els.matchFact.replaceChildren();
      const title = document.createElement('strong');
      title.textContent = sequence.title;
      const source = document.createElement('small');
      source.textContent = sequence.source;
      els.matchFact.append(title, source);
      els.matchFact.hidden = false;
    }
    winGame();
  }
}

function flipCard(card) {
  unlockAudio();
  if (state.locked || card.classList.contains('flipped') || card.classList.contains('matched')) return;
  const image = card.querySelector('img[data-src]');
  if (image) {
    image.loading = 'eager';
    image.src = image.dataset.src;
    image.removeAttribute('data-src');
  }
  if (els.matchFact && STORY_PAIRS[state.world]) {
    els.matchFact.hidden = true;
    els.matchFact.textContent = '';
    els.matchFact.classList.remove('fact-pop');
  }
  beep('flip');
  card.classList.add('flipped');
  state.selected.push(card);
  if (state.selected.length < state.matchSize) return;
  const group = state.selected.slice();
  const roundId = state.roundId;
  state.moves++;
  updateHud();
  state.locked = true;

  if (group.every(selected => selected.dataset.val === group[0].dataset.val)) {
    const matchedPairId = group[0].dataset.val;
    group.forEach(c => {
      c.classList.add('matched');
      c.disabled = true;
      const s = document.createElement('div');
      s.className = state.world === 'space_quest' ? 'match-burst' : 'sparkle';
      if (state.world === 'space_quest') {
        for (let index = 0; index < 8; index++) {
          const particle = document.createElement('span');
          const angle = index * Math.PI / 4;
          particle.style.setProperty('--burst-x', `${Math.cos(angle) * 45}px`);
          particle.style.setProperty('--burst-y', `${Math.sin(angle) * 45}px`);
          s.appendChild(particle);
        }
      }
      c.appendChild(s);
      setTimeout(() => s.remove(), 600);
    });
    state.selected = [];
    state.first = null;
    state.second = null;
    state.locked = false;
    state.matched++;
    state.score += 10;
    const story = STORY_PAIRS[state.world]?.find(pair => pair.id === matchedPairId);
    if (els.matchFact && story) {
      els.matchFact.replaceChildren();
      const fact = document.createElement('strong');
      fact.textContent = story.fact;
      const relation = document.createElement('span');
      relation.textContent = story.relation;
      const source = document.createElement('small');
      source.textContent = story.source;
      els.matchFact.append(fact, relation, source);
      els.matchFact.hidden = false;
      els.matchFact.classList.remove('fact-pop');
      void els.matchFact.offsetWidth;
      els.matchFact.classList.add('fact-pop');
    }
    updateHud();
    els.hudScore.classList.add('bump');
    setTimeout(() => els.hudScore.classList.remove('bump'), 400);
    beep('match');
    if (state.matched === state.totalPairs) {
      winGame();
    }
  } else {
    if (state.world === 'space_quest') group.forEach(selected => selected.classList.add('match-miss'));
    beep('wrong');
    setTimeout(() => {
      if (roundId !== state.roundId) return;
      group.forEach(selected => selected.classList.remove('flipped', 'match-miss'));
      state.selected = [];
      state.first = null;
      state.second = null;
      state.locked = false;
    }, 700);
  }
}

function winGame() {
  if (state.roundWon || state.totalPairs <= 0 || state.matched !== state.totalPairs) return;
  state.roundWon = true;
  state.locked = true;
  stopTimer();
  beep('win');
  celebrate();
  const w = WORLD_LIST.find(x => x.id === state.world);
  els.winOverlay.querySelector('h3').textContent = state.world === 'space_quest' ? 'Orbit complete!' : 'Great job!';
  const isSequence = Boolean(WORLD_LIST.find(item => item.id === state.world)?.sequence);
  if (!isSequence) {
    const completed = completedLevels[state.world] || [];
    if (!completed.includes(state.difficulty)) completed.push(state.difficulty);
    completedLevels[state.world] = completed;
    try { localStorage.setItem(progressKey, JSON.stringify(completedLevels)); } catch {}
    const records = bestResults[state.world] ||= {};
    const previous = records[state.difficulty];
    records[state.difficulty] = {
      time: previous ? Math.min(previous.time, state.timer) : state.timer,
      moves: previous ? Math.min(previous.moves, state.moves) : state.moves,
      matchSize: state.matchSize,
      groups: state.totalPairs
    };
    try { localStorage.setItem(recordsKey, JSON.stringify(bestResults)); } catch {}
    updateBestResult();
    if (els.winBestResult) els.winBestResult.textContent = els.bestResult.textContent;
    updateDifficultyButtons();
  }
  if (els.nextLevelBtn) els.nextLevelBtn.hidden = !nextUnfinishedLevel();
  els.winText.textContent = `${isSequence ? 'Story complete' : 'All matched'} · ${state.moves} moves · ${state.timer}s`;
  els.winOverlay.classList.add('show');
}

function showGame(show) {
  document.body.classList.toggle('is-playing', show);
  const currentWorld = WORLD_LIST.find(item => item.id === state.world);
  document.body.classList.toggle('is-sequence', Boolean(show && currentWorld?.sequence));
  els.heroBox.classList.toggle('hidden', show);
  els.worldGrid.classList.toggle('hidden', show);
  els.gameArea.classList.toggle('hidden', !show);
  if (show) {
    updateHud();
    buildBoard();
    startTimer();
    document.querySelector('.wrap').scrollIntoView({ behavior: 'smooth', block: 'start' });
  } else {
    state.roundId++;
    state.selected = [];
    stopTimer();
    els.winOverlay.classList.remove('show');
  }
}

function nextWorld() {
  const idx = (WORLD_LIST.findIndex(w => w.id === state.world) + 1) % WORLD_LIST.length;
  state.world = WORLD_LIST[idx].id;
  els.winOverlay.classList.remove('show');
  showGame(true);
}

function resetCurrent() {
  els.winOverlay.classList.remove('show');
  showGame(true);
}

function setDifficulty(level) {
  if (!levelUnlocked(level)) return;
  els.winOverlay.classList.remove('show');
  state.difficulty = level;
  buildBoard();
  startTimer();
  updateHud();
}

els.backBtn.addEventListener('click', () => showGame(false));
els.shuffleBtn.addEventListener('click', () => { buildBoard(); startTimer(); });
els.easyBtn.addEventListener('click', () => setDifficulty('easy'));
els.mediumBtn.addEventListener('click', () => setDifficulty('medium'));
els.hardBtn.addEventListener('click', () => setDifficulty('hard'));
['hardest1', 'hardest2', 'hardest3'].forEach(level => {
  els[`${level}Btn`]?.addEventListener('click', () => setDifficulty(level));
});
els.soundBtn.addEventListener('click', () => {
  unlockAudio();
  state.soundEnabled = !state.soundEnabled;
  els.soundBtn.textContent = state.soundEnabled ? '🔊 Sound' : '🔇 Sound';
  els.soundBtn.setAttribute('aria-pressed', String(state.soundEnabled));
  beep('flip');
});
els.soundBtn.setAttribute('aria-pressed', 'true');
els.nextWorldBtn.addEventListener('click', nextWorld);
els.nextLevelBtn?.addEventListener('click', () => {
  if (!state.roundWon) return;
  const next = nextUnfinishedLevel();
  if (next) setDifficulty(next);
});
els.playAgainBtn.addEventListener('click', resetCurrent);

document.addEventListener('pointerdown', unlockAudio, { once: true });
document.addEventListener('keydown', unlockAudio, { once: true });

renderWorlds();
updateHud();