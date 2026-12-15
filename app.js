/* Uygulama kabuğu: ana menü, oyuncu oluşturma, deneme, teklifler, ana sayfa, antrenman, dükkân, hayat, olaylar. Maç game.js'te. */
(() => {
'use strict';
const $ = document.getElementById('app');
const KEY = 'onbir_save_v1';
const R = (a, b) => a + Math.random() * (b - a), RI = (a, b) => Math.floor(R(a, b + 1)), pick = a => a[Math.floor(Math.random() * a.length)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const NUM = n => Math.round(n).toLocaleString('tr-TR');
const TL = n => `<span style="white-space:nowrap"><img alt="" src="img/ic/para.webp?v=${window.__V || 0}" style="width:1.25em;height:1.25em;display:inline-block;vertical-align:-0.28em;margin-right:.25em">${NUM(n)}</span>`;   // oyun içi para: yeşil deste + rakam; ₺ yalnızca gerçek parayla satılanlarda

// Kurgusal kulüpler (gerçek kulüp adı yok). guc: 1-5
// 4 ülke x 3 lig x 10 kulüp. u: ülke, t: başlangıç ligi (0 alt, 2 üst), guc: lig içi güç (10 en güçlü)
const CLUBS = [
  { ad: "İzmir Alsancak", s: "ALS", k: "ALSANCAK", c: ['#15171c', '#f2f4f7'], guc: 10, u: 0, t: 0 },
  { ad: "Karşıkıyı", s: "KSK", k: "KARŞIKIYI", c: ['#16702f', '#cf1b1b'], guc: 9, u: 0, t: 0 },
  { ad: "Manisa Tarzan", s: "MAN", k: "MANİSA", c: ['#cf1b1b', '#f2f4f7'], guc: 8, u: 0, t: 0 },
  { ad: "Mersin İdman", s: "MİY", k: "MERSİN", c: ['#cf1b1b', '#14285e'], guc: 7, u: 0, t: 0 },
  { ad: "Diyarbakır Dicle", s: "DİC", k: "DİCLE", c: ['#cf1b1b', '#16702f'], guc: 6, u: 0, t: 0 },
  { ad: "Erzurum Dadaş", s: "ERZ", k: "ERZURUM", c: ['#1f4fd0', '#f2f4f7'], guc: 5, u: 0, t: 0 },
  { ad: "Malatya Kayısı", s: "MAL", k: "MALATYA", c: ['#f7d117', '#15171c'], guc: 4, u: 0, t: 0 },
  { ad: "Zonguldak Kömür", s: "ZON", k: "ZONGULDAK", c: ['#1f4fd0', '#cf1b1b'], guc: 3, u: 0, t: 0 },
  { ad: "Giresun Fındık", s: "GİR", k: "GİRESUN", c: ['#16702f', '#f2f4f7'], guc: 2, u: 0, t: 0 },
  { ad: "Balıkesir Kuvva", s: "BAL", k: "BALIKESİR", c: ['#a8121e', '#f2f4f7'], guc: 1, u: 0, t: 0 },
  { ad: "Bursa Yeşil", s: "BUR", k: "BURSA", c: ['#16a34a', '#f2f4f7'], guc: 10, u: 0, t: 1 },
  { ad: "Sivas Yiğido", s: "SVS", k: "SİVAS", c: ['#cf1b1b', '#f2f4f7'], guc: 9, u: 0, t: 1 },
  { ad: "Rize Çaykent", s: "RİZ", k: "RİZE", c: ['#16702f', '#1f4fd0'], guc: 8, u: 0, t: 1 },
  { ad: "Adana Demiryol", s: "ADS", k: "ADANA", c: ['#1ea7e0', '#14285e'], guc: 7, u: 0, t: 1 },
  { ad: "Ankara Başkent", s: "ANK", k: "ANKARA", c: ['#f7d117', '#14285e'], guc: 6, u: 0, t: 1 },
  { ad: "Kocaeli Körfez", s: "KOC", k: "KOCAELİ", c: ['#16702f', '#15171c'], guc: 5, u: 0, t: 1 },
  { ad: "Sakarya Nehir", s: "SAK", k: "SAKARYA", c: ['#2a8f4a', '#15171c'], guc: 4, u: 0, t: 1 },
  { ad: "Eskişehir Yıldız", s: "ESK", k: "ESKİŞEHİR", c: ['#cf1b1b', '#15171c'], guc: 3, u: 0, t: 1 },
  { ad: "Gaziantep Güney", s: "GAZ", k: "ANTEP", c: ['#a8121e', '#15171c'], guc: 2, u: 0, t: 1 },
  { ad: "Denizli Horoz", s: "DEN", k: "DENİZLİ", c: ['#1d9053', '#15171c'], guc: 1, u: 0, t: 1 },
  { ad: "Galata SK", s: "GS", k: "GALATA", c: ['#f5b800', '#a8121e'], guc: 10, u: 0, t: 2 },
  { ad: "Kadıköy FK", s: "KFK", k: "KADIKÖY", c: ['#f7d117', '#14285e'], guc: 9, u: 0, t: 2 },
  { ad: "Dolmabahçe JK", s: "DJK", k: "DOLMABAHÇE", c: ['#15171c', '#f2f4f7'], guc: 8, u: 0, t: 2 },
  { ad: "Trabzon Fırtına", s: "TF", k: "TRABZON", c: ['#7a1424', '#4aa3df'], guc: 7, u: 0, t: 2 },
  { ad: "Başakkent", s: "BŞK", k: "BAŞAKKENT", c: ['#f58a0e', '#14285e'], guc: 6, u: 0, t: 2 },
  { ad: "Samsun Kırmızı", s: "SMS", k: "SAMSUN", c: ['#cf1b1b', '#f2f4f7'], guc: 5, u: 0, t: 2 },
  { ad: "Güzeltepe", s: "GZT", k: "GÜZELTEPE", c: ['#f7d117', '#cf1b1b'], guc: 4, u: 0, t: 2 },
  { ad: "Antalya Akdeniz", s: "ANT", k: "ANTALYA", c: ['#e0362b', '#f2f4f7'], guc: 3, u: 0, t: 2 },
  { ad: "Konya Anadolu", s: "KON", k: "KONYA", c: ['#16702f', '#f2f4f7'], guc: 2, u: 0, t: 2 },
  { ad: "Kayseri Erciyes", s: "KYS", k: "KAYSERİ", c: ['#f5b800', '#cf1b1b'], guc: 1, u: 0, t: 2 },
  { ad: "Bolton Whites", s: "BOL", k: "BOLTON", c: ['#f2f4f7', '#14285e'], guc: 10, u: 1, t: 0 },
  { ad: "Portsmouth Blues", s: "POR", k: "PORTSMOUTH", c: ['#1f3fa8', '#f2f4f7'], guc: 9, u: 1, t: 0 },
  { ad: "Blackpool Tangerines", s: "BLP", k: "BLACKPOOL", c: ['#f58a0e', '#f2f4f7'], guc: 8, u: 1, t: 0 },
  { ad: "Bristol Robins", s: "BRS", k: "BRISTOL", c: ['#cf1b1b', '#f2f4f7'], guc: 7, u: 1, t: 0 },
  { ad: "Hull Tigers", s: "HUL", k: "HULL", c: ['#f5a800', '#15171c'], guc: 6, u: 1, t: 0 },
  { ad: "Plymouth Pilgrims", s: "PLY", k: "PLYMOUTH", c: ['#16702f', '#f2f4f7'], guc: 5, u: 1, t: 0 },
  { ad: "Oxford Yellows", s: "OXF", k: "OXFORD", c: ['#f7d117', '#14285e'], guc: 4, u: 1, t: 0 },
  { ad: "Reading Royals", s: "REA", k: "READING", c: ['#1f3fa8', '#f2f4f7'], guc: 3, u: 1, t: 0 },
  { ad: "Wigan Blues", s: "WIG", k: "WIGAN", c: ['#1f6fe0', '#f2f4f7'], guc: 2, u: 1, t: 0 },
  { ad: "Charlton Valley", s: "CHA", k: "CHARLTON", c: ['#cf1b1b', '#f2f4f7'], guc: 1, u: 1, t: 0 },
  { ad: "Leeds Whites", s: "LEE", k: "LEEDS", c: ['#f2f4f7', '#f5d313'], guc: 10, u: 1, t: 1 },
  { ad: "Leicester Foxes", s: "LEI", k: "LEICESTER", c: ['#1f3fa8', '#f2f4f7'], guc: 9, u: 1, t: 1 },
  { ad: "Sheffield Blades", s: "SHE", k: "SHEFFIELD", c: ['#cf1b1b', '#f2f4f7'], guc: 8, u: 1, t: 1 },
  { ad: "Wearside Cats", s: "WEA", k: "WEARSIDE", c: ['#cf1b1b', '#15171c'], guc: 7, u: 1, t: 1 },
  { ad: "Norwich Canaries", s: "NOR", k: "NORWICH", c: ['#f7d117', '#16702f'], guc: 6, u: 1, t: 1 },
  { ad: "Southampton Saints", s: "SOU", k: "SOUTHAMPTON", c: ['#cf1b1b', '#f2f4f7'], guc: 5, u: 1, t: 1 },
  { ad: "Nottingham Reds", s: "NOT", k: "NOTTINGHAM", c: ['#c8102e', '#f2f4f7'], guc: 4, u: 1, t: 1 },
  { ad: "Wolverhampton Gold", s: "WOL", k: "WOLVERHAMPTON", c: ['#f5a800', '#15171c'], guc: 3, u: 1, t: 1 },
  { ad: "Brighton Seagulls", s: "BRI", k: "BRIGHTON", c: ['#1f6fe0', '#f2f4f7'], guc: 2, u: 1, t: 1 },
  { ad: "Derby Rams", s: "DER", k: "DERBY", c: ['#f2f4f7', '#15171c'], guc: 1, u: 1, t: 1 },
  { ad: "Manchester Sky", s: "MCS", k: "MAN SKY", c: ['#6cabdd', '#f2f4f7'], guc: 10, u: 1, t: 2 },
  { ad: "Merseyside Reds", s: "MSR", k: "MERSEY REDS", c: ['#c8102e', '#f2f4f7'], guc: 9, u: 1, t: 2 },
  { ad: "London Cannons", s: "LC", k: "CANNONS", c: ['#e0362b', '#f2f4f7'], guc: 8, u: 1, t: 2 },
  { ad: "Manchester Reds", s: "MR", k: "MAN REDS", c: ['#c8102e', '#15171c'], guc: 7, u: 1, t: 2 },
  { ad: "West London Blues", s: "WLB", k: "W. LONDON", c: ['#1f3fa8', '#f2f4f7'], guc: 6, u: 1, t: 2 },
  { ad: "London Lilywhites", s: "LLW", k: "LILYWHITES", c: ['#f2f4f7', '#14285e'], guc: 5, u: 1, t: 2 },
  { ad: "Tyneside Magpies", s: "TYN", k: "TYNESIDE", c: ['#15171c', '#f2f4f7'], guc: 4, u: 1, t: 2 },
  { ad: "Birmingham Claret", s: "BIR", k: "BIRMINGHAM", c: ['#7a1424', '#7cc4f2'], guc: 3, u: 1, t: 2 },
  { ad: "East London Irons", s: "ELI", k: "IRONS", c: ['#7a1424', '#4aa3df'], guc: 2, u: 1, t: 2 },
  { ad: "Merseyside Blues", s: "MSB", k: "MERSEY BLUES", c: ['#1f3fa8', '#f2f4f7'], guc: 1, u: 1, t: 2 },
  { ad: "Córdoba Califa", s: "COR", k: "CÓRDOBA", c: ['#16702f', '#f2f4f7'], guc: 10, u: 2, t: 0 },
  { ad: "Murcia Pimentón", s: "MUR", k: "MURCIA", c: ['#cf1b1b', '#f2f4f7'], guc: 9, u: 2, t: 0 },
  { ad: "Alicante Costa", s: "ALI", k: "ALICANTE", c: ['#1f3fa8', '#f2f4f7'], guc: 8, u: 2, t: 0 },
  { ad: "Salamanca Charro", s: "SAL", k: "SALAMANCA", c: ['#f2f4f7', '#15171c'], guc: 7, u: 2, t: 0 },
  { ad: "Logroño Rioja", s: "LOG", k: "LOGROÑO", c: ['#cf1b1b', '#f2f4f7'], guc: 6, u: 2, t: 0 },
  { ad: "Castellón Orellut", s: "CAS", k: "CASTELLÓN", c: ['#15171c', '#f2f4f7'], guc: 5, u: 2, t: 0 },
  { ad: "Huelva Decano", s: "HUE", k: "HUELVA", c: ['#1f3fa8', '#f2f4f7'], guc: 4, u: 2, t: 0 },
  { ad: "Badajoz Frontera", s: "BAD", k: "BADAJOZ", c: ['#15171c', '#f2f4f7'], guc: 3, u: 2, t: 0 },
  { ad: "Lugo Muralla", s: "LUG", k: "LUGO", c: ['#cf1b1b', '#f2f4f7'], guc: 2, u: 2, t: 0 },
  { ad: "Burgos Castilla", s: "BUR", k: "BURGOS", c: ['#f2f4f7', '#15171c'], guc: 1, u: 2, t: 0 },
  { ad: "Zaragoza Maño", s: "ZAR", k: "ZARAGOZA", c: ['#f2f4f7', '#1f3fa8'], guc: 10, u: 2, t: 1 },
  { ad: "Gijón Rojiblanco", s: "GIJ", k: "GIJÓN", c: ['#cf1b1b', '#f2f4f7'], guc: 9, u: 2, t: 1 },
  { ad: "Oviedo Azul", s: "OVI", k: "OVIEDO", c: ['#1f3fa8', '#f2f4f7'], guc: 8, u: 2, t: 1 },
  { ad: "Málaga Costa", s: "MAL", k: "MÁLAGA", c: ['#4aa3df', '#f2f4f7'], guc: 7, u: 2, t: 1 },
  { ad: "Tenerife Isla", s: "TEN", k: "TENERIFE", c: ['#f2f4f7', '#1f3fa8'], guc: 6, u: 2, t: 1 },
  { ad: "Valladolid Pucela", s: "VLL", k: "VALLADOLID", c: ['#5f22a6', '#f2f4f7'], guc: 5, u: 2, t: 1 },
  { ad: "Cádiz Amarillo", s: "CAD", k: "CÁDIZ", c: ['#f7d117', '#1f3fa8'], guc: 4, u: 2, t: 1 },
  { ad: "Granada Nazarí", s: "GRA", k: "GRANADA", c: ['#cf1b1b', '#f2f4f7'], guc: 3, u: 2, t: 1 },
  { ad: "Valencia Granota", s: "VGR", k: "GRANOTA", c: ['#1f3fa8', '#a50044'], guc: 2, u: 2, t: 1 },
  { ad: "Santander Montaña", s: "SAN", k: "SANTANDER", c: ['#16702f', '#f2f4f7'], guc: 1, u: 2, t: 1 },
  { ad: "Madrid Blancos", s: "MB", k: "MADRID BLANCOS", c: ['#f2f4f7', '#c9a227'], guc: 10, u: 2, t: 2 },
  { ad: "Catalunya Blaugrana", s: "CAT", k: "CATALUNYA", c: ['#a50044', '#1f3fa8'], guc: 9, u: 2, t: 2 },
  { ad: "Madrid Rojiblanco", s: "MRJ", k: "ROJIBLANCO", c: ['#cf1b1b', '#f2f4f7'], guc: 8, u: 2, t: 2 },
  { ad: "Bilbao Leones", s: "BIL", k: "BILBAO", c: ['#cf1b1b', '#f2f4f7'], guc: 7, u: 2, t: 2 },
  { ad: "Sevilla Nervión", s: "SEV", k: "SEVILLA", c: ['#f2f4f7', '#cf1b1b'], guc: 6, u: 2, t: 2 },
  { ad: "Villarreal Amarillo", s: "VIL", k: "VILLARREAL", c: ['#f7d117', '#14285e'], guc: 5, u: 2, t: 2 },
  { ad: "Donostia Txuri", s: "DON", k: "DONOSTIA", c: ['#1f6fe0', '#f2f4f7'], guc: 4, u: 2, t: 2 },
  { ad: "Sevilla Verdiblanco", s: "SVB", k: "VERDIBLANCO", c: ['#16a34a', '#f2f4f7'], guc: 3, u: 2, t: 2 },
  { ad: "Valencia Naranja", s: "VAL", k: "VALENCIA", c: ['#f2f4f7', '#f58a0e'], guc: 2, u: 2, t: 2 },
  { ad: "Vigo Celeste", s: "VIG", k: "VIGO", c: ['#7cc4f2', '#f2f4f7'], guc: 1, u: 2, t: 2 },
  { ad: "Dresden Gelb", s: "DRE", k: "DRESDEN", c: ['#f7d117', '#15171c'], guc: 10, u: 3, t: 0 },
  { ad: "Rostock Kogge", s: "ROS", k: "ROSTOCK", c: ['#1f6fe0', '#f2f4f7'], guc: 9, u: 3, t: 0 },
  { ad: "München Löwen", s: "ML", k: "LÖWEN", c: ['#7cc4f2', '#f2f4f7'], guc: 8, u: 3, t: 0 },
  { ad: "Duisburg Zebra", s: "DUI", k: "DUISBURG", c: ['#1f3fa8', '#f2f4f7'], guc: 7, u: 3, t: 0 },
  { ad: "Aachen Tivoli", s: "AAC", k: "AACHEN", c: ['#f7d117', '#15171c'], guc: 6, u: 3, t: 0 },
  { ad: "Essen Rotweiss", s: "ESS", k: "ESSEN", c: ['#cf1b1b', '#f2f4f7'], guc: 5, u: 3, t: 0 },
  { ad: "Saarbrücken Saar", s: "SAA", k: "SAARBRÜCKEN", c: ['#1f3fa8', '#15171c'], guc: 4, u: 3, t: 0 },
  { ad: "Osnabrück Lila", s: "OSN", k: "OSNABRÜCK", c: ['#5f22a6', '#f2f4f7'], guc: 3, u: 3, t: 0 },
  { ad: "Mannheim Waldhof", s: "MAN", k: "MANNHEIM", c: ['#1f3fa8', '#15171c'], guc: 2, u: 3, t: 0 },
  { ad: "Magdeburg Elbe", s: "MAG", k: "MAGDEBURG", c: ['#1f6fe0', '#f2f4f7'], guc: 1, u: 3, t: 0 },
  { ad: "Hamburg Rothosen", s: "HR", k: "HAMBURG", c: ['#f2f4f7', '#0a3f86'], guc: 10, u: 3, t: 1 },
  { ad: "Gelsenkirchen Königsblau", s: "GEL", k: "GELSENKIRCHEN", c: ['#004d9d', '#f2f4f7'], guc: 9, u: 3, t: 1 },
  { ad: "Köln Geissbock", s: "KÖL", k: "KÖLN", c: ['#f2f4f7', '#ed1c24'], guc: 8, u: 3, t: 1 },
  { ad: "Berlin Blauweiss", s: "BER", k: "BERLIN", c: ['#005ca9', '#f2f4f7'], guc: 7, u: 3, t: 1 },
  { ad: "Hannover Rot", s: "HAN", k: "HANNOVER", c: ['#cf1b1b', '#15171c'], guc: 6, u: 3, t: 1 },
  { ad: "Nürnberg Club", s: "NÜR", k: "NÜRNBERG", c: ['#7a1424', '#f2f4f7'], guc: 5, u: 3, t: 1 },
  { ad: "Düsseldorf Rotweiss", s: "DÜS", k: "DÜSSELDORF", c: ['#cf1b1b', '#f2f4f7'], guc: 4, u: 3, t: 1 },
  { ad: "Kaiserslautern Teufel", s: "KAI", k: "LAUTERN", c: ['#b01226', '#f2f4f7'], guc: 3, u: 3, t: 1 },
  { ad: "Karlsruhe Blau", s: "KAR", k: "KARLSRUHE", c: ['#1f3fa8', '#f2f4f7'], guc: 2, u: 3, t: 1 },
  { ad: "Hamburg Kiez", s: "HK", k: "KIEZ", c: ['#6b4a2f', '#f2f4f7'], guc: 1, u: 3, t: 1 },
  { ad: "München Rot", s: "MR", k: "MÜNCHEN", c: ['#dc052d', '#f2f4f7'], guc: 10, u: 3, t: 2 },
  { ad: "Leverkusen Werk", s: "LEV", k: "LEVERKUSEN", c: ['#e32221', '#15171c'], guc: 9, u: 3, t: 2 },
  { ad: "Dortmund Schwarzgelb", s: "DOR", k: "DORTMUND", c: ['#fde100', '#15171c'], guc: 8, u: 3, t: 2 },
  { ad: "Leipzig Weiss", s: "LEI", k: "LEIPZIG", c: ['#f2f4f7', '#dd0741'], guc: 7, u: 3, t: 2 },
  { ad: "Frankfurt Adler", s: "FRA", k: "FRANKFURT", c: ['#15171c', '#e1000f'], guc: 6, u: 3, t: 2 },
  { ad: "Stuttgart Brustring", s: "STU", k: "STUTTGART", c: ['#f2f4f7', '#e32219'], guc: 5, u: 3, t: 2 },
  { ad: "Gladbach Fohlen", s: "GLA", k: "GLADBACH", c: ['#f2f4f7', '#16a34a'], guc: 4, u: 3, t: 2 },
  { ad: "Wolfsburg Grün", s: "WOB", k: "WOLFSBURG", c: ['#65b32e', '#f2f4f7'], guc: 3, u: 3, t: 2 },
  { ad: "Bremen Grünweiss", s: "BRE", k: "BREMEN", c: ['#1d9053', '#f2f4f7'], guc: 2, u: 3, t: 2 },
  { ad: "Freiburg Breisgau", s: "FRE", k: "FREIBURG", c: ['#cf1b1b', '#15171c'], guc: 1, u: 3, t: 2 }
];
CLUBS.forEach((c, i) => c.i = i);
const COUNTRY = [{ ad: "Türkiye", ligs: ["2. Lig", "1. Lig", "Süper Lig"] }, { ad: "İngiltere", ligs: ["3. Lig", "2. Lig", "Premier Lig"] }, { ad: "İspanya", ligs: ["3. Lig", "2. Lig", "Primera Lig"] }, { ad: "Almanya", ligs: ["3. Lig", "2. Lig", "Bundes Lig"] }], TIERX = [1, 2.2, 5];
const newLg = () => COUNTRY.map((c, u) => [0, 1, 2].map(t => CLUBS.filter(x => x.u === u && x.t === t).map(x => x.i)));
const zeroRow = () => ({ p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0 });
const SEHIR = ['İstanbul', 'Ankara', 'İzmir', 'Adana', 'Bursa', 'Trabzon', 'Antalya', 'Diyarbakır', 'Samsun', 'Konya', 'Gaziantep', 'Eskişehir', 'Kayseri', 'Rize', 'Mersin', 'Diğer'];
const UYRUK = ['Türkiye', 'İngiltere', 'İspanya', 'Almanya', 'Hollanda', 'Fransa', 'Azerbaycan', 'Bosna Hersek', 'Diğer'];
const MEVKI = ['Forvet', 'Kanat', 'Orta saha'];
const SK = [['hiz', 'Hız'], ['guc', 'Güç'], ['teknik', 'Teknik'], ['gorus', 'Görüş'], ['duran', 'Duran top']];
const STIL = [
  { id: 'bitirici', ad: 'Bitirici', acik: 'Ceza sahasında soğukkanlı. Şutların sert ve isabetli.', s: { hiz: 30, guc: 44, teknik: 40, gorus: 22, duran: 24 } },
  { id: 'kurucu', ad: 'Oyun kurucu', acik: 'Sahayı görürsün. Pasların adrese gider.', s: { hiz: 24, guc: 26, teknik: 42, gorus: 46, duran: 22 } },
  { id: 'surat', ad: 'Sürat kanadı', acik: 'Topla hızlısın. Rakip sana zor yetişir.', s: { hiz: 48, guc: 28, teknik: 38, gorus: 24, duran: 22 } },
  { id: 'duran', ad: 'Duran top ustası', acik: 'Serbest vuruş ve falsoda özel yeteneklisin.', s: { hiz: 24, guc: 34, teknik: 36, gorus: 28, duran: 48 } }
];
// antrenman: hangi mini oyun hangi yeteneği geliştirir
const DRILL = [{ k: 'sut', ad: 'Şut', sk: 'guc', acik: 'Kaleciyi geç' }, { k: 'pas', ad: 'Pas', sk: 'gorus', acik: 'Koşan arkadaşına at' }, { k: 'teknik', ad: 'Falso', sk: 'teknik', acik: 'Mankenlerin etrafından dolaştır' }, { k: 'duran', ad: 'Duran top', sk: 'duran', acik: 'Barajı aşır' }, { k: 'hiz', ad: 'Top sürme', sk: 'hiz', acik: 'Topla koş, halkalardan süre dolmadan geç' },
  { k: 'penalti', ad: 'Penaltı', sk: 'duran', acik: 'On bir metreden kaleciyi avla' }, { k: 'kafa', ad: 'Kafa topu', sk: 'guc', acik: 'Ortaya yüksel, köşeye gönder' }, { k: 'birebir', ad: 'Bire bir savunma', sk: 'hiz', acik: 'Analogla rakibin önünü kes, topu kap' }];
const ALLS = n => ({ hiz: n, guc: n, teknik: n, gorus: n, duran: n });
const BOOTS = [{ ad: 'Standart', f: 0, b: {} }, { ad: 'Derbi', f: 4000, b: { guc: 3 } }, { ad: 'Kadife', f: 9000, b: { teknik: 4 } }, { ad: 'Rüzgâr', f: 16000, b: { hiz: 5, teknik: 2 } },
  { ad: 'Kavis', prm: true, fp: '₺149,99', b: Object.assign(ALLS(6), { teknik: 12 }), after: true }, { ad: 'Doksan', prm: true, d90: true, after: true, b: ALLS(12) },
  { ad: 'Pusula', f: 26000, b: { gorus: 6, duran: 4 } }, { ad: 'Usta', f: 42000, b: { hiz: 4, guc: 4, teknik: 4, gorus: 3, duran: 3 } },
  { ad: 'Şimşek', prm: true, fp: '₺199,99', b: Object.assign(ALLS(8), { hiz: 16 }), after: true }, { ad: 'Balyoz', prm: true, fp: '₺199,99', b: Object.assign(ALLS(8), { guc: 16 }), after: true }];
const BORDER = [0, 1, 2, 3, 6, 7, 4, 8, 9, 5];   // dükkânda görünme sırası
const NPACK = [{ n: 1, f: 400 }, { n: 3, f: 1000 }, { n: 10, f: 3000 }], TPACK = [{ n: 3, f: '₺29,99' }, { n: 10, f: '₺79,99' }, { n: 25, f: '₺149,99' }];
const D90 = { sezon: 10, f10: '₺249,99', finf: '₺899,99' };
const SKX = { hiz: 'Topla daha hızlı koşarsın', guc: 'Vuruşların daha sert çıkar', teknik: 'Daha isabetli vurur, daha çok falso verirsin', gorus: 'Pasların arkadaşına daha kolay ulaşır', duran: 'Duran toplarda isabetin artar' };
const bootTxt = b => { const v = SK.map(([k]) => b.b[k] || 0), m = Math.min(...v), out = m > 0 ? [`Tüm yetenekler +${m}`] : []; SK.forEach(([k, n], x) => { if (v[x] > m) out.push(`${n} +${v[x]}`); }); if (b.after) out.push('Havada falso'); if (b.d90) out.push('Vuruşlar doksana'); return out.join(' · ') || 'Bonus yok'; };
const ITEMS = [{ id: 'ayk', ad: 'Spor ayakkabı', kat: 'Giyim', f: 1500, y: 2 }, { id: 'tkm', ad: 'Takım elbise', kat: 'Giyim', f: 6000, y: 5 }, { id: 'ceket', ad: 'Deri ceket', kat: 'Giyim', f: 12000, y: 6 }, { id: 'gardrop', ad: 'Tasarımcı gardırobu', kat: 'Giyim', f: 60000, y: 12 },
  { id: 'gozluk', ad: 'Güneş gözlüğü', kat: 'Aksesuar', f: 4000, y: 3 }, { id: 'kolye', ad: 'Altın zincir', kat: 'Aksesuar', f: 40000, y: 9 },
  { id: 'tel', ad: 'Akıllı telefon', kat: 'Teknoloji', f: 3000, y: 3 }, { id: 'kns', ad: 'Oyun konsolu', kat: 'Teknoloji', f: 5000, y: 3 }, { id: 'sinema', ad: 'Ev sineması', kat: 'Teknoloji', f: 30000, y: 7, rest: 2 },
  { id: 'kopek', ad: 'Köpek sahiplen', kat: 'Dost', f: 8000, y: 4, rest: 2 }];
// Evler: tek evde oturursun; daha iyisine taşınırken eskisinin %70'i düşülür. rest: maç sonrası ek dinlenme.
const HOMES = [{ ad: 'Aile evi', f: 0, y: 0, rest: 0, d: 'Ailenin yanında kalıyorsun.' }, { ad: 'Stüdyo daire', f: 120000, y: 20, rest: 8, d: 'İlk kendi evin.' }, { ad: 'Şehir dairesi', f: 350000, y: 35, rest: 12, d: 'Balkonlu, ferah bir daire. Aile kurmaya uygun.' },
  { ad: 'Rezidans', f: 900000, y: 55, rest: 16, d: 'Güvenlikli kule, teras katı.' }, { ad: 'Havuzlu villa', f: 2500000, y: 80, rest: 20, d: 'Bahçe, havuz, misafir odası.' }, { ad: 'Sahil malikânesi', f: 8000000, y: 120, rest: 26, d: 'Kendi iskelesi olan dev bir yalı.' }];
// Arabalar: Derin Dünya kataloğu (uydurma marka/model, fiyatlar bu oyunun parasına göre).
const CLS = { ekonomi: 'Ekonomi', orta: 'Orta sınıf', luks: 'Lüks', suv: 'SUV', spor: 'Spor', super: 'Süper spor', klasik: 'Klasik' };
const CCOL = [['siyah', 'Siyah', '#151517'], ['beyaz', 'Beyaz', '#e8e8ea'], ['fume', 'Füme', '#4b4e54'], ['mavi', 'Mavi', '#1f4fb8'], ['kirmizi', 'Kırmızı', '#9c1d21'], ['sari', 'Sarı', '#d6a11c'], ['yesil', 'Yeşil', '#24473b']];
const CARCAT = [
  ['dogan', "Tofan", "Atmaca SLX", 'klasik', 20000, { y: 1992 }], ['impala', "Chevalle", "Impero SS", 'klasik', 95000, { y: 1967 }], ['micra', "Nikko", "Mikro", 'ekonomi', 35000], ['sandero', "Dakra", "Sandera", 'ekonomi', 38000],
  ['fiesta', "Forge", "Festa", 'ekonomi', 38000], ['rio', "Kiva", "Rivo", 'ekonomi', 40000], ['egea', "Fiora", "Ege Sedan", 'ekonomi', 42000], ['accent', "Hanseo", "Akcento", 'ekonomi', 45000],
  ['clio', "Renova", "Clivo", 'ekonomi', 46000], ['corolla', "Tokai", "Corella", 'ekonomi', 62000], ['octavia', "Skorva", "Oktava", 'ekonomi', 65000], ['civic', "Hayato", "Civico RS", 'ekonomi', 68000],
  ['golf', "Volkner", "Golfo", 'ekonomi', 70000], ['mondeo', "Forge", "Mondo", 'orta', 75000], ['altima', "Nikko", "Altira", 'orta', 78000], ['k5', "Kiva", "K7", 'orta', 82000],
  ['insignia', "Opalis", "Insigno", 'orta', 82000], ['sonata', "Hanseo", "Sonatina", 'orta', 85000], ['mazda6', "Mazuro", "M6", 'orta', 88000], ['model3', "Volta", "Tri Elektrik", 'orta', 90000],
  ['passat', "Volkner", "Passato", 'orta', 95000], ['p508', "Pegor", "608", 'orta', 100000], ['superb', "Skorva", "Superba", 'orta', 105000], ['accord', "Hayato", "Concord", 'orta', 115000],
  ['camry', "Tokai", "Camara Hybrid", 'orta', 120000], ['b330', "Bavaro", "330i M", 'luks', 135000], ['maybach', "Merkür", "Monarch 680", 'luks', 950000], ['phantom', "Rollmont", "Fantom", 'luks', 1450000],
  ['lc300', "Tokai", "Sand Cruiser 300", 'suv', 290000], ['rrv', "Landor", "Vega", 'suv', 520000], ['g63', "Merkür", "GX 63", 'suv', 620000], ['urus', "Lambro", "Uro", 'suv', 920000],
  ['mustgt', "Forge", "Stallion GT", 'spor', 220000], ['rs6', "Aura", "RX6 Avant", 'spor', 410000], ['p911', "Porza", "912 Turbo S", 'spor', 720000], ['f296', "Ferro", "297 GTB", 'super', 1050000],
  ['tuatara', "SRC", "Tuara", 'super', 3000000], ['czinger', "Zinger", "22X", 'super', 3200000], ['venom', "Hennick", "Venin F5", 'super', 3600000], ['evija', "Lotera", "Evina", 'super', 3600000],
  ['nevera', "Rimar", "Tempesta", 'super', 3800000], ['speedtail', "McLane", "Swifttail", 'super', 4200000], ['t50', "Mercer", "M.50", 'super', 4500000], ['huayra', "Pagano", "Vento", 'super', 5000000],
  ['one', "Merkür", "Uno Hiper", 'super', 5200000], ['valkyrie', "Astor", "Valor", 'super', 5500000], ['jesko', "Königsberg", "Jessa", 'super', 6000000], ['bolide', "Bugara", "Bolido", 'super', 8500000]].map(([id, b, m, c, p, x]) => ({ id, b, m, n: (b ? b + ' ' : '') + m, c, p, ...(x || {}), k: Math.min(16, Math.max(1, Math.round(Math.log10(p / 10000) * 4) + 1)) }));
const OLDCAR = { sct: 'micra', hb: 'clio', sedan: 'passat', suv: 'lc300', spor: 'mustgt', klasik: 'impala', arazi: 'g63', super: 'f296', oto: 'clio' };   // önceki sürümün araçları
const CM = id => CARCAT.find(x => x.id === id) || CARCAT.find(x => x.id === OLDCAR[id]) || CARCAT[2];
const carPic = (m, col, w) => { const h = Math.round(w * 0.4375); return `<i style="display:block;flex:none;width:${w}px;height:${h}px;background:url(img/cars/${m.id}.webp) 0 ${-h * Math.max(0, CCOL.findIndex(c => c[0] === col))}px / ${w}px auto no-repeat"></i>`; };   // her modelin 7 rengi tek dikey şeritte
const colAd = c => (CCOL.find(x => x[0] === c) || ['', ''])[1];
const KUS = ['Kusursuz', 'Boyalı parçalar', 'Değişen parça', 'Ağır hasar kaydı', 'Motor sorunu'], GARCAP = [1, 1, 2, 3, 6, 12];
// Saatler: Derin Dünya koleksiyonu. [id, marka, model, dolar fiyatı, karizma, tip]; oyunda fiyat = dolar x 10.
const WATCHES = [
  ["v_ui", "Varenne Genève", "Grand Octa Ultra İnce", 75000, 5, "spor"],
  ["v_oto", "Varenne Genève", "Grand Octa Otomatik Yeşil", 45000, 4, "spor"],
  ["v_krr", "Varenne Genève", "Grand Octa Kronograf Rose", 85000, 6, "altin"],
  ["v_dkr", "Varenne Genève", "Octa Deniz Kronograf", 40000, 4, "spor"],
  ["v_ddl", "Varenne Genève", "Octa Deniz Dalgıç", 32000, 4, "spor"],
  ["v_tak", "Varenne Genève", "Grand Octa Sürekli Takvim", 160000, 8, "komp"],
  ["v_kon", "Varenne Genève", "Octa Konsept Tourbillon", 300000, 10, "komp"],
  ["v_isk", "Varenne Genève", "Grand Octa İskelet", 120000, 6, "komp"],
  ["v_tb", "Varenne Genève", "Grand Octa Tourbillon", 200000, 10, "komp"],
  ["v_k11", "Varenne Genève", "Kod 11 Otomatik", 28000, 3, "klasik"],
  ["v_k11k", "Varenne Genève", "Kod 11 Kronograf", 42000, 4, "klasik"],
  ["v_dtk", "Varenne Genève", "Grand Octa Dakika Tekrarlı", 650000, 12, "komp"],
  ["r_dd", "Regalis", "Derin Dalgıç", 14500, 2, "spor"],
  ["r_dl", "Regalis", "Dateline 41 Bicolor", 15000, 3, "klasik"],
  ["r_pk", "Regalis", "Pistmaster Kronograf", 36000, 4, "spor"],
  ["r_gmt", "Regalis", "Küresel GMT \"Kola\"", 23000, 3, "spor"],
  ["r_bsk", "Regalis", "Başkan 40 Altın", 46000, 4, "altin"],
  ["r_ks", "Regalis", "Kaşif 40", 9000, 2, "spor"],
  ["r_ym", "Regalis", "Yatmaster Titanyum", 18000, 3, "spor"],
  ["r_sd", "Regalis", "Deniz Kurdu", 15500, 3, "spor"],
  ["r_ist", "Regalis", "İstiridye 41 Turkuaz", 22000, 3, "klasik"],
  ["r_gy", "Regalis", "Gök Yolcusu Bicolor", 25000, 3, "komp"],
  ["r_mg", "Regalis", "Manyetik", 12000, 2, "spor"],
  ["r_cel", "Regalis", "Cellino Rose", 20000, 3, "klasik"],
  ["l_nav", "Lavalle & Fils", "Navigatör", 135000, 8, "spor"],
  ["l_akv", "Lavalle & Fils", "Akva", 72000, 5, "spor"],
  ["l_kal", "Lavalle & Fils", "Kalatra Rose", 36000, 4, "klasik"],
  ["l_bk", "Lavalle & Fils", "Büyük Komplikasyon 270", 210000, 10, "komp"],
  ["l_nay", "Lavalle & Fils", "Navigatör Ay Evresi", 140000, 8, "spor"],
  ["l_nsk", "Lavalle & Fils", "Navigatör Seyahat Kronografı", 160000, 8, "komp"],
  ["l_akv2", "Lavalle & Fils", "Akva 167", 70000, 5, "spor"],
  ["l_yt", "Lavalle & Fils", "Yıllık Takvim 205", 55000, 5, "komp"],
  ["l_kal2", "Lavalle & Fils", "Kalatra 227", 38000, 4, "klasik"],
  ["l_st", "Lavalle & Fils", "Sürekli Takvim 326", 110000, 6, "komp"],
  ["l_ae", "Lavalle & Fils", "Altın Elips", 35000, 4, "klasik"],
  ["l_gon", "Lavalle & Fils", "Gondola", 30000, 4, "klasik"]].map(([id, b, m, usd, k, tip]) => ({ id, b, m, f: usd * 10, y: k * 3, tip }));
const WTIP = { spor: 'Spor', klasik: 'Klasik', altin: 'Altın', komp: 'Komplikasyon' };
// İşletmeler: bir kez alınır, her hafta gelir getirir. Fiyat ve gelir ülke çarpanıyla ölçeklenir.
const BIZ = [{ id: 'kafe', ad: 'Kafe', f: 150000, g: 1500, d: 'Köşe başında küçük bir kafe.' }, { id: 'lokanta', ad: 'Restoran', f: 500000, g: 5500, d: 'Adını taşıyan şık bir restoran.' }, { id: 'salon', ad: 'Spor salonu', f: 1200000, g: 14000, d: 'Üyelikle çalışan modern salon.' }, { id: 'okul', ad: 'Futbol okulu', f: 3000000, g: 38000, d: 'Çocuklara futbol öğreten akademi. Taraftar seni sever.' }];
const bf = b => Math.round(b.f * COST[S.u] / 1000) * 1000, bg = b => Math.round(b.g * COST[S.u] / 100) * 100, bizInc = () => S.biz.reduce((a, id) => a + bg(BIZ.find(b => b.id === id)), 0);
const SMF = n => n >= 1e6 ? (n / 1e6).toFixed(n >= 1e7 ? 0 : 1).replace('.', ',') + ' Mn' : n >= 1000 ? Math.round(n / 1000) + ' B' : String(n);
// Kupalar: her ülkenin üç ligi ve ulusal kupası, Avrupa Kupası, Milletler Kupası. Görseller ChatGPT'de çizildi (img/kupa).
const TROPHY_IDS = [0, 1, 2, 3].flatMap(u => [`lig_${u}_2`, `kupa_${u}`, `lig_${u}_1`, `lig_${u}_0`]).concat(['avrupa', 'milli']);
const AWARD_IDS = ['golkrali', 'sezonun', 'genc', 'altintop'], AWARD = { golkrali: ['Gol Kralı', 'Ligin en golcüsü'], sezonun: ['Sezonun Oyuncusu', 'Sezon boyu en iyi performans'], genc: ['Yılın Genç Oyuncusu', '21 yaş ve altı'], altintop: ['Altın Top', 'Dünyanın en iyisi'] };
const trAd = id => { if (AWARD[id]) return AWARD[id][0]; const p = id.split('_'); return p[0] === 'lig' ? `${COUNTRY[+p[1]].ligs[+p[2]]} şampiyonluğu` : p[0] === 'kupa' ? `${COUNTRY[+p[1]].ad} Kupası` : id === 'avrupa' ? 'Avrupa Kupası' : 'Milletler Kupası'; };
const trUst = id => { if (AWARD[id]) return AWARD[id][1]; const p = id.split('_'); return p[0] === 'lig' || p[0] === 'kupa' ? COUNTRY[+p[1]].ad : id === 'avrupa' ? 'Kıta kulüp kupası' : 'Milli takımlar turnuvası'; };
const trImg = id => `img/kupa/${id}.webp?v=${window.__V || 0}`;
function trophy(id, kim) { gainXP(AWARD_IDS.includes(id) ? 80 : 60); S.tr = S.tr || []; S.tr.push({ id, y: S.year, kim }); S.cel = (S.cel || []).concat([{ id, kim, y: S.year }]); }
function cabinet() { const t = S.tr || [], n = id => t.filter(x => x.id === id).length;
  return `<div class="card col"><div class="row">${ic('kupa2', 34)}<div><b>Kupa dolabı</b><br><small style="color:var(--dim)">${t.length ? t.filter(x => !AWARD[x.id]).length + ' kupa · ' + t.filter(x => AWARD[x.id]).length + ' ödül · ' + new Set(t.filter(x => !AWARD[x.id]).map(x => x.id)).size + ' / ' + TROPHY_IDS.length + ' farklı kupa' : 'Henüz kupa kaldırmadın. Hepsi burada seni bekliyor.'}</small></div></div></div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">${TROPHY_IDS.map(id => { const k = n(id); return `<div class="card col" style="padding:10px 6px;gap:4px;align-items:center;text-align:center;${k ? 'outline:1.5px solid var(--acco)' : ''}"><img alt="" src="${trImg(id)}" style="width:76px;height:96px;object-fit:contain;${k ? 'filter:drop-shadow(0 6px 14px #c6ff3d33)' : 'filter:brightness(0) invert(.18);opacity:.75'}"><b style="font-size:11px;line-height:1.2">${trAd(id)}</b><span class="mic" style="font-size:9px;color:${k ? 'var(--acct)' : 'var(--dim)'}">${k ? k + ' kez' : trUst(id)}</span></div>`; }).join('')}</div>
    <div class="mic">Bireysel ödüller</div><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px">${AWARD_IDS.map(id => { const k = n(id); return `<div class="card col" style="padding:10px 4px;gap:4px;align-items:center;text-align:center;${k ? 'outline:1.5px solid var(--acco)' : ''}"><img alt="" src="${trImg(id)}" style="width:58px;height:64px;object-fit:contain;${k ? '' : 'filter:brightness(0) invert(.18);opacity:.75'}"><b style="font-size:10px;line-height:1.2">${AWARD[id][0]}</b><span class="mic" style="font-size:9px;color:${k ? 'var(--acct)' : 'var(--dim)'}">${k ? k + ' kez' : '—'}</span></div>`; }).join('')}</div>
    ${t.length ? `<div class="mic">Kazanılanlar</div>` + t.slice().reverse().map(x => `<div class="card row" style="padding:10px 12px"><img alt="" src="${trImg(x.id)}" style="width:34px;height:42px;object-fit:contain"><div style="flex:1"><b style="font-size:13px">${trAd(x.id)}</b><br><small style="color:var(--dim)">${x.y}. sezon · ${esc(x.kim || '')}</small></div></div>`).join('') : ''}`; }
// Kutlama: kupa kazanılınca tam ekran; takım kupayı kaldırır (arka plan ChatGPT, kupa ellere oturtulur).
function showCel() { if (!S || !S.cel || !S.cel.length || document.getElementById('cel')) return; const c = S.cel.shift(); save();
  const el = document.createElement('div'); el.id = 'cel'; el.className = 'dk'; el.style.cssText = 'position:fixed;inset:0;z-index:7;overflow:hidden;background:#07080c';
  const conf = Array.from({ length: 70 }, (_, i) => `<i style="position:absolute;top:-3%;left:${Math.random() * 100}%;width:${4 + Math.random() * 5}px;height:${8 + Math.random() * 8}px;background:${['#C6FF3D', '#ffd54a', '#fff', '#f2f4f7', '#ffb020'][i % 5]};opacity:.9;border-radius:1px;transform:rotate(${Math.random() * 360}deg);animation:celf ${2.6 + Math.random() * 3}s linear ${Math.random() * 3}s infinite"></i>`).join('');
  const crest = c.id === 'milli' ? '' : badge(club(), 40);
  // Sahne 2:3 oranlı kutu: kaptanın yumrukları kutunun %38'inde, kupa tam o ellerin üstüne oturur (her ekran boyunda aynı yerde)
  el.innerHTML = `<style>@keyframes celf{to{transform:translateY(105vh) rotate(720deg)}}@keyframes celup{0%{transform:translateY(40%) scale(.7);opacity:0}60%{transform:translateY(-3%) scale(1.03);opacity:1}100%{transform:translateY(0) scale(1)}}@keyframes celg{0%,100%{opacity:.5}50%{opacity:1}}</style>
    <div style="position:absolute;top:0;height:100%;aspect-ratio:2/3;left:50%;transform:translateX(-50%);background:url(img/cel.jpg?v=${window.__V || 0}) center/100% 100% no-repeat">
      <div style="position:absolute;left:28%;top:5%;width:44%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,rgba(255,236,170,.6),rgba(198,255,61,.12) 45%,transparent 70%);animation:celg 2.4s ease-in-out infinite"></div>
      <img alt="" src="${trImg(c.id)}" style="position:absolute;left:27.5%;top:9%;width:45%;aspect-ratio:1;object-fit:contain;object-position:center bottom;transform-origin:bottom center;animation:celup 1.1s cubic-bezier(.2,.8,.2,1) both;filter:drop-shadow(0 10px 18px rgba(0,0,0,.55)) drop-shadow(0 0 20px rgba(255,230,150,.4))">
    </div>${conf}
    <div style="position:absolute;left:0;right:0;bottom:0;padding:30px 18px max(24px,env(safe-area-inset-bottom));background:linear-gradient(180deg,transparent,rgba(7,8,12,.86) 26%,#07080c);display:flex;flex-direction:column;gap:9px;align-items:center;text-align:center">
      <div class="mic" style="color:var(--acct)">${c.y}. sezon · ${trUst(c.id)}</div>
      <b style="font-size:32px;line-height:1.05;letter-spacing:.5px">${AWARD[c.id] ? 'BİREYSEL ÖDÜL!' : c.id.startsWith('lig') ? 'ŞAMPİYON!' : 'KUPA SİZİN!'}</b>
      <b style="font-size:17px">${trAd(c.id)}</b>
      <div class="row" style="justify-content:center;gap:10px">${crest}<span style="color:var(--dim)">${esc(c.kim || '')} · ${esc(S.p.ad)} ${esc(S.p.soyad)} ${AWARD[c.id] ? 'ödülü aldı' : 'kupayı kaldırdı'}</span></div>
      <button class="btn" style="width:100%;margin-top:6px" data-cel="1">Kupayı dolaba koy</button></div>`;
  el.addEventListener('click', e => { if (!e.target.closest('[data-cel]')) return; el.remove(); if (S.cel && S.cel.length) showCel(); else render(); });
  document.body.appendChild(el); try { if (window.__sfx && window.__sfx.roar) window.__sfx.roar(); } catch (e) { /* ses yoksa sorun değil */ } }
// ---------- İLERLEYİŞ: seviye, gelişim puanı, kadro durumu, form, piyasa değeri, dünya sıralaması, hedefler ----------
const KADRO = ['Yedek', 'Rotasyon', 'İlk 11', 'Yıldız oyuncu', 'Kaptan'], KDX = [0.9, 0.95, 1, 1.08, 1.15];
const lvNeed = l => 80 + 20 * l;
const gpCost = v => v < 60 ? 1 : v < 75 ? 2 : v < 85 ? 3 : 4;      // yetenek yükseldikçe bir puan daha pahalı
const formAvg = () => S.form.length ? S.form.reduce((a, b) => a + b, 0) / S.form.length : 6.3;
const baseOv = () => Math.round(SK.reduce((a, [k]) => a + S.skills[k], 0) / SK.length);
function mvalue() { const a = S.age, af = a <= 20 ? 1.3 : a <= 24 ? 1.15 : a <= 28 ? 1 : a <= 31 ? 0.72 : 0.42;
  return Math.max(5000, Math.round(25000 * Math.pow(1.09, baseOv() - 50) * af * (0.8 + (formAvg() - 6) * 0.12) * (1 + S.tier * 0.6) * PAYX[S.u] * (0.9 + S.kadro * 0.06) / 1000) * 1000); }
function worldRank() { const ws = baseOv() + formAvg() * 1.5 + S.tier * 3 + Math.min(10, S.star) + S.kadro; return Math.max(1, Math.round(60000 * Math.exp(-(ws - 40) / 7.5))); }
const MNF = n => n >= 1e6 ? (n / 1e6).toLocaleString('tr-TR', { maximumFractionDigits: n >= 1e7 ? 0 : 1 }) + ' Mn' : NUM(Math.round(n));
function gainXP(n) { n = Math.max(0, Math.round(n)); S.lxp += n; let up = 0; while (S.lxp >= lvNeed(S.lvl)) { S.lxp -= lvNeed(S.lvl); S.lvl++; up++; S.gp += 3 + (S.lvl % 5 === 0 ? 2 : 0); } return up; }
function matchXP(r, special) { const ageX = S.age <= 21 ? 1.25 : S.age <= 25 ? 1.1 : S.age >= 31 ? 0.85 : 1;
  return Math.max(6, (20 + (r.rating - 6) * 14 + r.stats.gol * 12 + r.stats.asist * 7 + (r.score[0] > r.score[1] ? 8 : r.score[0] === r.score[1] ? 3 : 0) + (special ? 12 : 0)) * ageX); }
const snapNow = () => ({ lvl: S.lvl, lxp: S.lxp, gp: S.gp, val: mvalue(), rank: worldRank(), kadro: S.kadro, hed: Object.keys(S.hed).length });
// Kadro durumu: form, hocayla ilişki ve kulübe göre gücün belirler; her hafta en fazla bir basamak değişir.
function kadroTick() { const ben = baseOv() - POW(club(), S.tier) * 0.85, sc = formAvg() * 10 + (S.rel.hoca - 50) * 0.3 + ben * 0.8;
  let hedef = sc < 54 ? 0 : sc < 62 ? 1 : sc < 71 ? 2 : 3; if (hedef === 3 && S.rel.takim >= 75 && S.age >= 23 && S.clubMac >= 20) hedef = 4;
  if (hedef === S.kadro || S.form.length < 3) return ''; const old = S.kadro; S.kadro += hedef > S.kadro ? 1 : -1;
  const up = S.kadro > old; if (S.kadro === 4) haber(`${S.p.ad} ${S.p.soyad} ${club().ad}'ın yeni kaptanı`, 5); else if (up && S.kadro === 3) haber(`${club().ad}'da yıldız ${S.p.ad} ${S.p.soyad}`, 2);
  return up ? `Hoca seni terfi ettirdi: artık ${KADRO[S.kadro]}` : `Formun düştü: artık ${KADRO[S.kadro]}`; }
const benchNow = f => f.tip === 'lig' && (S.rel.hoca < 25 || S.kadro === 0 || (S.kadro === 1 && (S.year * 31 + S.week * 7 + S.club) % 100 < 35));
// Kariyer hedefleri: tamamlanınca para ve gelişim puanı. [id, ad, ilerleme fonksiyonu -> [şimdi, hedef], para, gelişim puanı, ikon]
const HEDEF = [
  ['g1', 'İlk profesyonel golün', () => [S.kar.gol, 1], 1000, 2, 'sut'], ['g10', 'Kariyerinde 10 gol', () => [S.kar.gol, 10], 5000, 3, 'sut'], ['g50', 'Kariyerinde 50 gol', () => [S.kar.gol, 50], 30000, 5, 'sut'], ['g150', 'Kariyerinde 150 gol', () => [S.kar.gol, 150], 150000, 8, 'sut'], ['g300', 'Kariyerinde 300 gol', () => [S.kar.gol, 300], 600000, 12, 'sut'],
  ['a10', '10 asist', () => [S.kar.asist, 10], 4000, 2, 'pas'], ['a50', '50 asist', () => [S.kar.asist, 50], 40000, 5, 'pas'], ['a120', '120 asist', () => [S.kar.asist, 120], 160000, 8, 'pas'],
  ['m50', '50 maça çık', () => [S.kar.mac, 50], 10000, 3, 'takvim'], ['m150', '150 maça çık', () => [S.kar.mac, 150], 80000, 6, 'takvim'], ['m300', '300 maça çık', () => [S.kar.mac, 300], 300000, 10, 'takvim'],
  ['l5', 'Seviye 5', () => [S.lvl, 5], 3000, 2, 'artis'], ['l15', 'Seviye 15', () => [S.lvl, 15], 40000, 4, 'artis'], ['l30', 'Seviye 30', () => [S.lvl, 30], 250000, 8, 'artis'],
  ['o70', 'Yetenek 70', () => [baseOv(), 70], 20000, 3, 'madalya'], ['o80', 'Yetenek 80', () => [baseOv(), 80], 100000, 5, 'madalya'], ['o90', 'Yetenek 90', () => [baseOv(), 90], 500000, 8, 'madalya'],
  ['k2', 'İlk 11\'e gir', () => [S.kadro, 2], 3000, 2, 'formano'], ['k3', 'Takımın yıldızı ol', () => [S.kadro, 3], 20000, 4, 'yildiz'], ['k4', 'Kaptanlık pazubandını tak', () => [S.kadro, 4], 60000, 6, 'pazubant'],
  ['up', 'Üst lige ulaş', () => [S.kar.tepe, 2], 50000, 5, 'kupa'], ['s1', 'Lig şampiyonluğu', () => [S.kar.samp, 1], 40000, 5, 'kupa2'], ['c1', 'Kupa kaldır', () => [S.kar.kupa, 1], 25000, 4, 'kupa2'], ['e1', 'Avrupa şampiyonu ol', () => [S.kar.avrupa || 0, 1], 300000, 10, 'kupa'],
  ['n1', 'Milli takıma çağrıl', () => [S.nat.in ? 1 : 0, 1], 15000, 4, 'milli'], ['n25', '25 milli maç', () => [S.nat.caps, 25], 80000, 6, 'milli'], ['nk', 'Milletler Kupası kazan', () => [S.nat.kupa || 0, 1], 400000, 10, 'milli'],
  ['r100', 'Dünyanın en iyi 100 oyuncusu', () => [worldRank() <= 100 ? 1 : 0, 1], 60000, 5, 'stat'], ['r10', 'Dünyanın en iyi 10 oyuncusu', () => [worldRank() <= 10 ? 1 : 0, 1], 300000, 8, 'stat'], ['r1', 'Dünyanın 1 numarası', () => [worldRank() === 1 ? 1 : 0, 1], 1000000, 12, 'yildiz'],
  ['v1', 'Piyasa değeri 1 Mn', () => [mvalue(), 1e6], 20000, 3, 'transfer'], ['v10', 'Piyasa değeri 10 Mn', () => [mvalue(), 1e7], 200000, 8, 'transfer'],
  ['gk', 'Gol kralı ol', () => [(S.tr || []).filter(x => x.id === 'golkrali').length, 1], 50000, 6, 'kr_altin'], ['at', 'Altın Top kazan', () => [(S.tr || []).filter(x => x.id === 'altintop').length, 1], 1000000, 15, 'yildiz'],
  ['f1', '1 Mn takipçi', () => [S.sm.t, 1e6], 30000, 3, 'sosyal'], ['h4', 'Havuzlu villaya taşın', () => [S.home, 4], 0, 3, 'home4'], ['r1', 'İlk röportajını ver', () => [S.rpt ? S.rpt.cnt : 0, 1], 1500, 1, 'mikrofon'], ['r10', '10 röportaj ver', () => [S.rpt ? S.rpt.cnt : 0, 10], 20000, 3, 'yorumcu'], ['rk', 'Bir derginin kapağında ol', () => [S.rpt ? S.rpt.kapak || 0 : 0, 1], 30000, 3, 'magazin']];
function hedefTick() { const done = []; for (const [id, ad, f, para, gp] of HEDEF) { if (S.hed[id]) continue; const [a, b] = f(); if (a >= b) { S.hed[id] = S.year; S.money += Math.round(para * PAYX[S.u]); S.gp += gp; done.push({ ad, para: Math.round(para * PAYX[S.u]), gp }); } } return done; }
// Sezon hedefi: hoca sezon başında koyar, sezon sonunda değerlendirilir.
function setSeasonGoal() { const base = { Forvet: 9, Kanat: 6, 'Orta saha': 4 }[S.p.mevki] || 6; S.sh = { gol: Math.max(2, Math.round(base * (0.6 + 0.2 * S.kadro))), puan: Math.round((6.6 + 0.15 * S.kadro) * 10) / 10 }; }
// Gol krallığı: her kulübün golcüsü uydurma bir isim; lig maçlarında takım gollerinin bir kısmını o atar.
const SCN = [[['Emre', 'Kerem', 'Arda', 'Mert', 'Yusuf', 'Cenk', 'Enes', 'Kaan', 'Oğuz', 'Umut', 'Hakan', 'Sinan'], ['Yıldız', 'Aydın', 'Kaya', 'Şahin', 'Demir', 'Çelik', 'Arslan', 'Koç', 'Kurt', 'Özdemir', 'Polat', 'Erdem']],
  [['Jack', 'Harry', 'Tom', 'Callum', 'Ryan', 'Liam', 'Mason', 'Jamie', 'Owen', 'Lewis', 'Danny', 'Kieran'], ['Walker', 'Hughes', 'Carter', 'Morgan', 'Bennett', 'Shaw', 'Fletcher', 'Bailey', 'Turner', 'Price', 'Doyle', 'Barnes']],
  [['Álvaro', 'Pablo', 'Diego', 'Sergio', 'Iker', 'Javi', 'Marcos', 'Rubén', 'Adrián', 'Hugo', 'Raúl', 'Nacho'], ['Moreno', 'Navarro', 'Torres', 'Romero', 'Ortega', 'Delgado', 'Castillo', 'Vidal', 'Molina', 'Serrano', 'Cano', 'Ibáñez']],
  [['Lukas', 'Jonas', 'Leon', 'Felix', 'Niklas', 'Tim', 'Florian', 'Jan', 'Max', 'Paul', 'Timo', 'Kai'], ['Bauer', 'Weber', 'Hoffmann', 'Schulz', 'Wagner', 'Becker', 'Krüger', 'Richter', 'Klein', 'Vogel', 'Brandt', 'Lange']]];
// Ülkeye göre kişiler: kadın adları; teknik direktör, başkan (İngiltere'de kulüp sahibi) ve takım arkadaşları kulübün ülkesinden
const SCNK = [['Defne', 'Elif', 'Zeynep', 'Selin', 'Ece', 'Deniz', 'Melis', 'İpek', 'Ceren', 'Duygu'], ['Emily', 'Chloe', 'Sophie', 'Grace', 'Lucy', 'Ella', 'Hannah', 'Amelia', 'Holly', 'Megan'], ['Lucía', 'Carmen', 'Paula', 'Marta', 'Alba', 'Sara', 'Elena', 'Irene', 'Nerea', 'Claudia'], ['Lena', 'Hanna', 'Lea', 'Anna', 'Laura', 'Marie', 'Sophie', 'Julia', 'Lisa', 'Mia']];
const hsh = (a, b) => Math.imul(a + 0x9e37, 2654435761) + Math.imul(b + 7, 40503) >>> 0;
const kisi = (u, sd) => { const L = SCN[u] || SCN[0], h = hsh(sd, 17); return `${L[0][h % L[0].length]} ${L[1][(h >>> 9) % L[1].length]}`; };
const hocaAd = (i = S.club) => kisi(CLUBS[i].u, i * 31 + 7);
const baskanAd = (i = S.club) => kisi(CLUBS[i].u, i * 53 + 1011);
const baskanRol = (i = S.club) => CLUBS[i].u === 1 ? 'Kulüp sahibi' : 'Başkan';
// Maçtaki takım arkadaşları: Türkiye'de ön adla, yurt dışında forma sırtındaki soyadıyla anılır
function kadroAd(i = S.club) { const u = CLUBS[i].u, L = SCN[u] || SCN[0], src = u === 0 ? L[0] : L[1], out = [], skip = [S.p && S.p.ad, S.p && S.p.soyad, ...hocaAd(i).split(' '), ...baskanAd(i).split(' ')];
  for (let k = 0; out.length < 10 && k < 80; k++) { const n = src[hsh(i * 97 + k, 5) % src.length]; if (!out.includes(n) && !skip.includes(n)) out.push(n); } return out; }
// Olay metinlerinde "Hoca" ve "kulüp başkanı" kişinin adıyla geçer
const adla = t => typeof t !== 'string' ? t : t.replace(/(^|[\s"(])Hoca(?=[\s,.])/, (m, p) => `${p}Hoca ${hocaAd()}`).replace(/[Kk]ulüp başkanı/, m => `${m[0] === 'K' ? baskanRol() : baskanRol().toLocaleLowerCase('tr-TR')} ${baskanAd()}`);
const scorer = i => { const c = CLUBS[i], L = SCN[c.u]; return `${L[0][(i * 7 + 3) % 12]} ${L[1][(i * 5 + 1) % 12]}`; };
function topScorers() { const me = { ad: `${S.p.ad} ${S.p.soyad}`, c: S.club, g: S.st.gol, me: true }; return league().filter(i => i !== S.club).map(i => ({ ad: scorer(i), c: i, g: S.gk[i] || 0 })).concat([me]).sort((a, b) => b.g - a.g || (b.me ? 1 : 0) - (a.me ? 1 : 0)); }
// Derbi: aynı şehrin kulüpleri
const CITY = { 'Galata SK': 'İstanbul', 'Kadıköy FK': 'İstanbul', 'Dolmabahçe JK': 'İstanbul', 'Başakkent': 'İstanbul', 'Güzeltepe': 'İzmir', 'İzmir Alsancak': 'İzmir', 'Karşıkıyı': 'İzmir', 'London Cannons': 'London', 'West London Blues': 'London', 'London Lilywhites': 'London', 'East London Irons': 'London', 'Charlton Valley': 'London' };
const city = c => CITY[c.ad] || c.ad.split(' ')[0];
const isDerby = (a, b) => a.i !== b.i && city(a) === city(b);
// Lig gündemi: her hafta ligden haberler
function gundem(lines) { S.news = lines.concat(S.news || []).slice(0, 8); }
function weekNews() { const r = ranked(), L = r[0], ts = topScorers()[0], out = [], w = S.week;
  if (L) out.push(`${w}. hafta sonunda lider ${CLUBS[L.i].ad} (${L.t.p} puan)`);
  if (ts && ts.g >= 3) out.push(`Gol krallığında ${ts.me ? 'zirvede sen varsın' : ts.ad + ' önde'}: ${ts.g} gol`);
  const mv = mvalue(); if (S.kadro >= 3 && Math.random() < 0.3) { const big = S.lg[S.u][2].concat(S.lg[(S.u + 1 + RI(0, 2)) % 4][2]).filter(i => i !== S.club); out.push(`Söylenti: ${CLUBS[pick(big)].ad}, ${S.p.ad} ${S.p.soyad} için ${MNF(Math.round(mv * 1.2))} gözden çıkarabilir`); }
  gundem(out.map(t => ({ t, w: `${S.year}. sezon · ${w}. hafta` }))); }
const CREW = { sofor: { ad: 'Özel şoför', f: 1500, d: 'Gece çıkışlarında direksiyona o geçer, arabalarının bakımını yaptırır, arabalar daha yavaş değer kaybeder, dinlenme +%3.' }, asistan: { ad: 'Kişisel asistan', f: 2000, d: 'Magazin krizlerinde imaj kaybın yarıya iner, haftada bir gezme hakkı daha, her hafta taraftar +1, ilişkin daha az yıpranır.' } };
const GEZ = { sahil: ['Sahil turu', 200, 'sahil', 'Arabanla sahil yolunda bir tur.'], avm: ['Alışveriş turu', 500, 'avm', 'Mağazaları gez, hayranlarla fotoğraf çekil.'], restoran: ['Şık restoran', 2500, 'restoran', 'Şehrin en iyi masasında akşam yemeği.'], kacamak: ['Hafta sonu kaçamağı', 12000, 'tatil', 'İki günlük sahil kasabası.'] };
const GECE = { sakin: ['Alkolsüz takıl', 1500, 12, 5, 0, 0.08], icki: ['Birkaç kadeh', 3000, 22, 8, 35, 0.22], sabah: ['Sabaha kadar', 6000, 40, 12, 70, 0.45] };   // [ad, para, enerji, takım, içki, yakalanma]
const PST = ['Flört', 'Sevgili', 'Nişanlı', 'Evli'], YUZUK = 30000, DUGUN = 150000, AILEEV = 200000;
const EVENTS = [
  { t: 'Maç çıkışı bir muhabir mikrofon uzattı: "Hocanın taktiği doğru muydu?"', o: [['Hocayı savun', { hoca: 6, taraftar: -2 }], ['Daha hücumcu olmalıydık', { hoca: -8, taraftar: 5 }]] },
  { t: 'Takım arkadaşların maçtan sonra dışarı çıkıyor. Yarın sabah antrenman var.', o: [['Onlarla git', { takim: 7, enerji: -15 }], ['Eve dön, dinlen', { takim: -3, enerji: 10 }]] },
  { t: 'Bir magazin muhabiri özel hayatınla ilgili soru sordu.', o: [['Kibarca geçiştir', { taraftar: 2 }], ['Sert cevap ver', { taraftar: -4, takim: 2 }]] },
  { t: 'Tanıdığın bir galerici yeni gelen arabayı denemen için ısrar ediyor. Yarın idman var.', o: [['Bir tur at', { taraftar: 2, enerji: -8 }], ['İdmana odaklan', { hoca: 3 }]] },
  { t: 'Bir çocuk hastanesi senden ziyaret rica etti.', o: [['Ziyarete git', { taraftar: 6, enerji: -6 }], ['Forma gönder', { taraftar: 2 }]] },
  { t: 'Mahalleden çocuklar imza için kapıda bekliyor.', o: [['Hepsiyle fotoğraf çekil', { taraftar: 7, enerji: -5 }], ['Acelem var de', { taraftar: -6 }]] },
  { t: 'Kaptan, takım kasasına katkı istiyor.', o: [['Katkı yap', { takim: 6, para: -400 }], ['Bu ay olmaz', { takim: -4 }]] },
  { t: 'Hoca ekstra şut çalışmasına çağırdı.', o: [['Kal ve çalış', { hoca: 6, enerji: -12, sk: 'guc' }], ['Yorgunum hocam', { hoca: -5 }]] },
  { t: 'Yerel bir esnaf dükkânının açılışına davet etti.', o: [['Açılışa katıl', { para: 600, enerji: -8, taraftar: 2 }], ['Teşekkür et, gitme', {}]] },
  { t: 'Sosyal medyada bir taraftar seni sert eleştirdi.', o: [['Sahada cevap veririm yaz', { taraftar: 4 }], ['Tartışmaya gir', { taraftar: -6, hoca: -3 }]] },
  { t: 'Genç bir takım arkadaşın senden pas çalışması istiyor.', o: [['Yardım et', { takim: 6, enerji: -8, sk: 'gorus' }], ['Kendi programım var', { takim: -3 }]] }
];

const CUPW = [4, 8, 12, 16], CUPR = ['Son 16', 'Çeyrek final', 'Yarı final', 'Final'], NATW = [6, 14], EUW = [3, 7, 11, 15], TURR = ['Grup · 1. maç', 'Grup · 2. maç', 'Grup · 3. maç', 'Çeyrek final', 'Yarı final', 'Final'];
// Ülkeye göre hayat pahalılığı: ev ve araba fiyatları bu çarpanla ölçeklenir (Türkiye, İngiltere, İspanya, Almanya).
const COST = [1, 1.6, 1.25, 1.4], PAYX = [1, 1.5, 1.2, 1.35];   // PAYX: aynı ülkede maç başı ücret çarpanı
const hf = i => Math.round(HOMES[i].f * COST[S.u] / 1000) * 1000, cp = m => Math.round(m.p * COST[S.u] / 100) * 100;   // bulunduğun ülkedeki ev ve sıfır araba fiyatı
const NATIONS = [{ ad: 'Türkiye', k: 'TÜRKİYE', c: ['#e0362b', '#f2f4f7'] }, { ad: 'Almanya', k: 'ALMANYA', c: ['#f2f4f7', '#15171c'] }, { ad: 'Hollanda', k: 'HOLLANDA', c: ['#f58a0e', '#f2f4f7'] }, { ad: 'Fransa', k: 'FRANSA', c: ['#1f3fa8', '#f2f4f7'] }, { ad: 'Azerbaycan', k: 'AZERBAYCAN', c: ['#1ea7e0', '#e0362b'] }, { ad: 'Bosna Hersek', k: 'BOSNA', c: ['#1f3fa8', '#f5c518'] },
  { ad: 'İtalya', k: 'İTALYA', c: ['#2f6fe0', '#f2f4f7'] }, { ad: 'İspanya', k: 'İSPANYA', c: ['#c8102e', '#1f3fa8'] }, { ad: 'Portekiz', k: 'PORTEKİZ', c: ['#a3122b', '#0f6b3a'] }, { ad: 'Brezilya', k: 'BREZİLYA', c: ['#f5d313', '#1f3fa8'] }, { ad: 'Arjantin', k: 'ARJANTİN', c: ['#7cc4f2', '#15171c'] }, { ad: 'Hırvatistan', k: 'HIRVATİSTAN', c: ['#f2f4f7', '#e0362b'] }, { ad: 'Belçika', k: 'BELÇİKA', c: ['#b01226', '#15171c'] }];
const TEN = ['#f1c9a5', '#dba77e', '#b37a50', '#7a4a2b'], SAC = ['#3b2616', '#15120f', '#a8743a', '#d9b56a', '#8a2f16'];
let S = null;
let view = 'title', step = 0, draft = null, tab = 'durum', shopTab = 'icecek', delAsk = -1, lifeTab = 'ben', garTab = 'benim', carCls = 'ekonomi', wBrand = 'Regalis', selCol = {}, toastT = null, ev = null;

// Beş kayıt yuvası: 0. yuva eski tek kaydın anahtarını kullanır, böylece eski kariyer kaybolmaz.
const SLOTS = 5, slotKey = i => i ? KEY + '_s' + i : KEY;
let slot = 0; try { slot = clamp(+localStorage.getItem('onbir_slot') || 0, 0, SLOTS - 1); } catch (e) { /* depolama yoksa 0. yuva */ }
function raw(i) { try { const j = JSON.parse(localStorage.getItem(slotKey(i))); return j && j.v === 1 ? j : null; } catch (e) { return null; } }
function load(i) { const j = raw(i == null ? slot : i); try { return j ? fix(j) : null; } catch (e) { return null; } }
function useSlot(i) { slot = i; try { localStorage.setItem('onbir_slot', String(i)); } catch (e) { /* yok say */ } S = load(i); }
S = load();
function fix(j) { j.lv = Object.assign({ sut: 1, pas: 1, teknik: 1, duran: 1, hiz: 1, penalti: 1, kafa: 1, birebir: 1 }, j.lv || {}); j.sm = j.sm || { t: 500, k: 0, sk: 0 }; if (!j.tr) { j.tr = []; const k = j.kar || {}, u = j.u || 0; for (let i = 0; i < (k.kupa || 0); i++) j.tr.push({ id: `kupa_${u}`, y: 0, kim: 'önceki sezonlar' }); for (let i = 0; i < (k.avrupa || 0); i++) j.tr.push({ id: 'avrupa', y: 0, kim: 'önceki sezonlar' }); for (let i = 0; i < ((j.nat || {}).kupa || 0); i++) j.tr.push({ id: 'milli', y: 0, kim: 'önceki sezonlar' }); for (let i = 0; i < (k.samp || 0); i++) j.tr.push({ id: `lig_${u}_${Math.min(2, j.tier || 0)}`, y: 0, kim: 'önceki sezonlar' }); } j.cel = j.cel || [];
  if (j.efor == null) { j.efor = 1; j.yon = 'denge'; j.cs = { mac: 0, gol: 0, asist: 0, rt: 0 }; j.hist = []; j.bw = {}; j.hw = 0; j.top = 0; j.kup = []; j.iz = 0; j.izL = 0; j.seen = []; j.res = {}; j.sabika = 0; j.atlar = []; }   /* maç planı, şans oyunları ve kariyer geçmişi öncesi kayıt */
  if (j.lvl == null) { j.lvl = 1 + Math.floor((j.kar ? j.kar.mac : 0) / 6); j.lxp = 0; j.gp = 0; j.form = []; j.vh = []; j.hed = {}; j.gk = {}; j.news = []; j.clubMac = j.kar ? j.kar.mac : 0; j.kadro = /İlk 11/.test(j.rol || '') ? 2 : 1; j.st.rt = j.st.rt || 0; }   /* ilerleyiş sistemi öncesi kayıt */ { const ref = { saat: 25000, lukssaat: 250000 }; j.items = j.items || []; j.items.forEach(id => { if (ref[id]) j.money = (j.money || 0) + ref[id]; }); j.items = j.items.filter(id => !ref[id]); } /* eski tekil saatler kaldırıldı, parası iade */ j.biz = j.biz || []; j.items = j.items || []; j.staff = j.staff || { menajer: 0, antrenor: 0 }; j.boots = j.boots || 0; j.own = j.own || [...new Set([0, j.boots])]; j.d90 = j.d90 || { own: false, inf: false, left: 0 }; j.tcans = j.tcans || 0;
  if (j.home == null) { j.home = j.items.includes('ev1') ? 1 : 0; j.cars = [j.items.includes('sct') && 'sct', j.items.includes('oto') && 'hb'].filter(Boolean); j.items = j.items.filter(x => !['ev1', 'sct', 'oto'].includes(x)); j.car = j.cars[j.cars.length - 1] || null; j.fam = { ev: false }; j.kids = 0; } if (j.partner && j.partner.st == null) j.partner.st = 0;
  if (j.cars.some(c => typeof c === 'string')) { const cur = j.car; j.cars = j.cars.map((c, i) => { const m = CM(c); return { uid: 'c' + i + Math.floor(Math.random() * 99999), mid: m.id, y: 2024 + (j.year || 1), km: 20000, col: 'siyah', val: Math.round(m.p * 0.85), cond: 90 }; }); j.car = (j.cars.find(o => o.mid === CM(cur).id) || j.cars[0] || {}).uid || null; }
  j.crew = j.crew || { sofor: false, asistan: false }; j.kd = j.kd || 0; j.alk = j.alk || 0; if (j.imaj == null) j.imaj = 50; j.mag = j.mag || []; j.watches = j.watches || []; j.wm = j.wm || {}; j.out = j.out || { k: 0, n: 0 }; j.eu = j.eu || { in: false }; if (j.tur === undefined) j.tur = null;
  if (!j.lg) { j.lg = newLg(); j.u = 0; j.tier = Math.min(2, j.tier || 0); j.club = j.lg[0][j.tier][(j.club || 0) % 10]; j.table = newTable(j.lg, 0, j.tier); const r = j.lg[0][j.tier].filter(i => i !== j.club); j.next = r[Math.floor(Math.random() * r.length)]; j.sp = null; } /* eski kayıt: Türkiye liglerine taşı */ j.cy = j.cy || 0; j.ban = j.ban || 0; j.inj = j.inj || 0; j.cup = j.cup || { alive: true, r: 0, w: 0 }; j.nat = j.nat || { in: false, caps: 0, gol: 0, w: 0 }; if (j.sp === undefined) j.sp = null; j.st = j.st || { mac: 0, gol: 0, asist: 0 }; j.kar = j.kar || { mac: j.st.mac, gol: j.st.gol, asist: j.st.asist, sezon: (j.year || 1) - 1, kupa: 0, samp: 0, kazanc: 0, tepe: j.tier || 0 }; if (j.p) { j.p.ten = j.p.ten || 0; j.p.sac = j.p.sac || 0; j.p.no = j.p.no || 9; } j.tier = j.tier || 0; j.eTs = j.eTs || Date.now(); if (j.partner === undefined) j.partner = null; if (j.sponsor === undefined) j.sponsor = null; j.rel = Object.assign({ hoca: 40, takim: 40, taraftar: 30 }, j.rel); return j; }
function save() { try { localStorage.setItem(slotKey(slot), JSON.stringify(S)); } catch (e) { /* kayıt yoksa oyun yine çalışır */ } }
function toast(t) { document.querySelectorAll('.toast').forEach(e => e.remove()); const d = document.createElement('div'); d.className = 'toast'; d.innerHTML = t; document.body.appendChild(d); clearTimeout(toastT); toastT = setTimeout(() => d.remove(), 2600 + Math.min(4000, String(t).length * 30)); }
const badge = (c, sz) => `<img class="badge" alt="" src="img/cr/${c.i}.webp?v=${window.__V || 0}" style="${sz ? `width:${sz}px;height:${sz}px` : ''}">`;
const kit = (c, sz) => { const z = sz || 46, mk = `-webkit-mask:url(img/ic/formano.webp) center/contain no-repeat;mask:url(img/ic/formano.webp) center/contain no-repeat`; return `<div style="width:${z}px;height:${z}px;flex:none;position:relative;filter:drop-shadow(0 0 1px rgba(255,255,255,.7))"><div style="position:absolute;inset:0;background:${c.c[0]};${mk}"></div><div style="position:absolute;inset:0;background:linear-gradient(${c.c[1]},${c.c[1]}) center 12%/46% 9% no-repeat;${mk};opacity:.95"></div></div>`; };   // formanın kulüp rengine boyanmış silüeti
const ic = (n, sz) => `<img class="ic" alt="" src="img/ic/${n}.webp?v=${window.__V || 0}" style="width:${sz || 40}px;height:${sz || 40}px">`;
const icb = (n, sz) => `<div class="icb" style="width:${sz || 56}px;height:${sz || 56}px">${ic(n, (sz || 56) - 14)}</div>`;
const SKI = { hiz: 'hiz', guc: 'guc', teknik: 'teknik', gorus: 'gorus', duran: 'duran' }, DRI = { sut: 'sut', pas: 'pas', teknik: 'falso', duran: 'duran', hiz: 'surme', penalti: 'penalti', kafa: 'kafatop', birebir: 'ikili' }, STI = { bitirici: 'bitirici', kurucu: 'kurucu', surat: 'surat', duran: 'korner' }, RLI = { hoca: 'duduk', takim: 'formalar', taraftar: 'megafon' };
const EVI = ['mikrofon', 'formalar', 'megafon', 'para', 'duduk', 'dukkan', 'tel', 'pas'];
const lbl = (i, n) => `<span class="row" style="gap:6px">${ic(i, 18)}${n}</span>`;
// küçük çizgi grafik (piyasa değeri geçmişi)
const spark = (vs, w, h) => { if (!vs || vs.length < 2) return ''; const mn = Math.min(...vs), mx = Math.max(...vs), d = mx - mn || 1, pts = vs.map((v, i) => `${(i / (vs.length - 1) * w).toFixed(1)},${(h - 2 - (v - mn) / d * (h - 4)).toFixed(1)}`).join(' ');
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="display:block"><polyline points="${pts}" fill="none" style="stroke:var(--acct)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg>`; };
const fchip = v => `<span style="display:inline-flex;align-items:center;justify-content:center;width:34px;height:24px;border-radius:7px;font-size:12px;font-weight:800;background:${v >= 7.5 ? '#C6FF3D' : v >= 6.5 ? '#3d4a24' : v >= 5.5 ? '#3a3d44' : '#5a2420'};color:${v >= 7.5 ? '#0b0c0f' : '#f2f4f7'}">${v.toFixed(1)}</span>`;
const arrow = (d, inv) => !d ? '<span style="color:var(--dim)">=</span>' : (inv ? d < 0 : d > 0) ? `<span style="color:var(--acct)">▲</span>` : `<span style="color:var(--red)">▼</span>`;
function lvlCard() { const need = lvNeed(S.lvl); return `<div class="card col"><div class="row">${ic('artis', 40)}<div style="flex:1"><div class="mic">Seviye</div><b style="font-size:22px">${S.lvl}</b></div><div style="text-align:right"><div class="mic">Gelişim puanı</div><b style="font-size:22px;color:${S.gp ? 'var(--acct)' : 'var(--txt)'}">${S.gp}</b></div></div>
  <div class="stat" style="grid-template-columns:1fr 70px">${bar(S.lxp / need * 100, true)}<small style="text-align:right;color:var(--dim)">${S.lxp} / ${need} TP</small></div>${S.gp ? '<button class="btn sm" style="width:100%" data-a="go" data-v="yetenek">Gelişim puanlarını harca</button>' : ''}</div>`; }
const bar = (v, acc) => `<div class="bar${acc ? ' acc' : ''}"><i style="width:${clamp(v, 0, 100)}%"></i></div>`;
const club = () => CLUBS[S.club], lig = () => COUNTRY[S.u].ligs[S.tier], league = () => S.lg[S.u][S.tier];
const locate = (id, lg) => { lg = lg || S.lg; for (let u = 0; u < lg.length; u++) for (let t = 0; t < 3; t++) if (lg[u][t].includes(id)) return [u, t]; return [0, 0]; };
const newTable = (lg, u, t) => Object.fromEntries(lg[u][t].map(i => [i, zeroRow()]));
const POW = (c, t) => Math.round(34 + t * 17 + c.guc * 2.2);          // kulüp gücü: alt lig sonuncusu 36, üst lig lideri 90
const eff = k => clamp(S.skills[k] + Math.round((BOOTS[S.boots].b[k] || 0) * bootK(S.boots)), 0, 99);
const overall = () => Math.round(SK.reduce((a, [k]) => a + eff(k), 0) / SK.length);
const gYear = () => 2025 + S.year;
const myCar = uid => S.cars.find(o => o.uid === uid);
const carVal = o => Math.round(o.val * (0.7 + 0.3 * o.cond / 100) / 100) * 100;
const bestHalf = ys => { ys = ys.slice().sort((a, b) => b - a); return ys.length ? ys[0] + Math.round(ys.slice(1).reduce((a, b) => a + b, 0) / 4) : 0; };
const carY = () => bestHalf(S.cars.map(o => CM(o.mid).k * 4));
const WT = id => WATCHES.find(w => w.id === id);
const wVal = o => Math.round(WT(o.id).f * (S.wm[o.id] || 1) / 100) * 100;
const watchY = () => bestHalf(S.watches.map(o => WT(o.id).y));
function carPrice(m, age, km) { if (m.c === 'klasik') return Math.round(cp(m) * RI(80, 135) / 100 / 100) * 100; const dep = { ekonomi: 0.9, orta: 0.88, luks: 0.87, suv: 0.9, spor: 0.91, super: 0.94 }[m.c] || 0.9; return Math.round(cp(m) * Math.pow(dep, age) * Math.max(0.6, 1 - km / 600000) * RI(90, 110) / 100 / 100) * 100; }
function genCars() { const out = [], lim = Math.max(160000, S.money * 1.5), all = CARCAT, pool = all.filter(x => x.c !== 'klasik' && cp(x) <= lim);
  for (let i = 0; i < 10; i++) { const m = Math.random() < 0.65 && pool.length ? pick(pool) : pick(all), age = m.c === 'klasik' ? gYear() - m.y : RI(1, 14), km = m.c === 'klasik' ? RI(20, 250) * 1000 : RI(8, 30) * 1000 * age;
    const who = pick(['Sahibinden', 'Sahibinden', 'Galeriden', 'Galeriden', 'Acil satılık']), fair = carPrice(m, age, km), fk = { 'Acil satılık': RI(74, 88), Sahibinden: RI(88, 104), Galeriden: RI(100, 114) }[who], kus = Math.random() < { 'Acil satılık': 0.38, Sahibinden: 0.3, Galeriden: 0.2 }[who] ? pick([1, 1, 1, 1, 2, 2, 2, 3, 3, 4]) : 0;
    out.push({ lid: 'l' + i + RI(0, 99999), mid: m.id, y: gYear() - age, km, col: pick(CCOL)[0], fair, kus, price: Math.round(fair * fk / 100 / 100) * 100, who, eks: false }); }
  return out.sort((a, b) => a.price - b.price); }
function cMarket() { const k = S.year * 100 + Math.floor((S.week - 1) / 3); if (!S.cm || S.cm.k !== k) S.cm = { k, items: genCars() }; return S.cm.items; }
const eksCost = l => 500 + Math.round(l.price * 0.002 / 100) * 100;
const outKey = () => S.year * 100 + S.week, outLeft = () => (S.crew.asistan ? 3 : 2) - (S.out.k === outKey() ? S.out.n : 0);
// Magazin: haber düşer, imaj oynar. Asistan varken imaj kayıpları yarıya iner.
function haber(t, d) { if (d < 0 && S.crew.asistan) d = Math.round(d / 2); S.imaj = clamp(S.imaj + d, 0, 100); S.mag.unshift({ t, d, w: `${S.year}. sezon · ${S.week}. hafta` }); S.mag = S.mag.slice(0, 12); }
function kadroDisi(n, neden) { S.kd += n; const c = Math.round(wage() / 2); S.money = Math.max(0, S.money - c); S.rel.hoca = clamp(S.rel.hoca - 8, 0, 100); haber(`${S.p.ad} ${S.p.soyad} kadro dışı: ${neden}`, -6); return ` Kadro dışı kaldın: ${n} maç, ${NUM(c)} para cezası.`; }
const imajX = () => 0.7 + S.imaj * 0.006;
const itemOf = id => ITEMS.find(x => x.id === id) || { y: 0, rest: 0 };
const evli = () => !!(S.partner && S.partner.st === 3);
const yasam = () => 5 + S.items.reduce((a, id) => a + itemOf(id).y, 0) + HOMES[S.home].y + carY() + watchY() + (S.fam.ev ? 15 : 0) + (evli() ? 10 : 0);
const restBonus = () => S.items.reduce((a, id) => a + (itemOf(id).rest || 0), 0) + Math.round(HOMES[S.home].rest * homeK()) + (evli() ? 4 : 0) + (S.crew.sofor ? 3 : 0);
const gider = () => Math.round(hf(S.home) * 0.0008 + S.cars.reduce((a, o) => a + o.val, 0) * 0.0012 + S.kids * 600 + (S.crew.sofor ? CREW.sofor.f : 0) + (S.crew.asistan ? CREW.asistan.f : 0) + ahirGider());
const homeCost = i => Math.max(0, hf(i) - Math.round(hf(S.home) * 0.7));
const wage = () => Math.round(S.ucret * TIERX[S.tier] * PAYX[S.u] * (KDX[S.kadro] || 1) * (S.staff.menajer > 0 ? 1.2 : 1));
const trainCost = () => S.staff.antrenor > 0 ? 10 : 15;
// enerji kapalıyken de yavaşça dolar: 6 dakikada %1
function regen() { if (!S) return; const n = Math.floor((Date.now() - S.eTs) / 360000); if (n > 0) { S.energy = clamp(S.energy + n, 0, 100); S.eTs += n * 360000; } if (S.energy >= 100) S.eTs = Date.now(); }
function addEnergy(n) { S.energy = clamp(Math.round(S.energy + n), 0, 100); if (S.energy < 100 && !S.eTs) S.eTs = Date.now(); }
function apply(e) { for (const k of ['hoca', 'takim', 'taraftar']) if (e[k]) S.rel[k] = clamp(S.rel[k] + e[k], 0, 100); if (e.para) S.money = Math.max(0, S.money + e.para); if (e.enerji) addEnergy(e.enerji); if (e.sk) S.skills[e.sk] = clamp(S.skills[e.sk] + 1, 0, 99); if (e.partner && S.partner) S.partner.v = clamp(S.partner.v + e.partner, 0, 100); }
const effV = v => typeof v === 'function' ? v() : v;
const effTxt = e => Object.entries(e).map(([k, v]) => { v = effV(v); return k === 'sk' ? `${SK.find(x => x[0] === v)[1]} +1` : k === 'inj' ? `Sakatlık riski %${Math.round(v * 100)}` : k === 'risk' ? `Yakalanma riski %${Math.round(v.p * 100)}` : k === 'move' ? 'Transfer teklifi gelebilir' : `${{ hoca: 'Hoca', takim: 'Takım', taraftar: 'Taraftar', para: 'Para', enerji: 'Enerji', partner: 'İlişki', imaj: 'İmaj' }[k]} ${v > 0 ? '+' : ''}${k === 'para' ? TL(v) : v}`; }).join(' · ');
function apply2(e0) { const e = {}, ad = `${S.p.ad} ${S.p.soyad}`; let n = ''; for (const k in e0) e[k] = effV(e0[k]); apply(e);
  if (e.imaj) S.imaj = clamp(S.imaj + e.imaj, 0, 100);
  if (e.inj && Math.random() < e.inj) { S.inj = Math.max(S.inj, RI(1, 3)); n += ` · Sakatlandın: ${S.inj} hafta`; }
  if (e.risk && Math.random() < e.risk.p) { apply(e.risk); haber(`${ad} ${e.risk.t}`, -6); n += ' · Yakalandın, manşetlere çıktın'; }
  if (e.move && S.askMove == null) { const cand = S.lg[S.u][Math.min(2, S.tier + 1)].filter(i => i !== S.club && CLUBS[i].guc >= club().guc); if (cand.length) S.askMove = pick(cand); }
  return n; }
function pickEvent() { const pool = EVENTS.map((e, i) => Object.assign({ k: 'e' + i }, e)).concat(DILEM).filter(e => (!e.need || e.need()) && !(S.seen || []).includes(e.k)); if (!pool.length) { S.seen = []; return null; }
  const e = pick(pool); S.seen = (S.seen || []).concat([e.k]).slice(-14); return Object.assign({}, e, { t: typeof e.t === 'function' ? e.t() : e.t, dil: DILEM.includes(e) }); }

// ---------- MAÇ PLANI: efor, oyun yönü, hava ----------
const EFOR = [['Az efor', 'Daha az pozisyon, enerjin korunur. Hoca tembellik sayar.'], ['Normal', 'Dengeli tempo.'], ['Tam gaz', 'Daha çok pozisyona girersin, enerji hızlı biter. Hoca bayılır.']];
const YONS = [['hucum', 'Hücum', 'Daha çok şut, orta ve çalım; iki kale de açılır'], ['denge', 'Dengeli', 'Her türden pozisyon'], ['savunma', 'Savunma', 'Daha çok top kapma; az gol yersiniz, az atarsınız']];
// Hava maçtan maça değişir ama aynı maç için hep aynıdır (yeniden yükleyince değişmez). Kışın yağış artar; kar en çok Almanya'da.
function havaOf(f) { const sp = S.sp, k = S.year * 977 + S.week * 131 + (sp ? (sp.tip === 'avrupa' ? 7 : sp.tip === 'kupa' ? 3 : 11) + (sp.tur || 0) * 17 : 0) + S.club * 5, rnd = n => { const x = Math.sin(k * 12.9898 + n * 78.233) * 43758.5453; return x - Math.floor(x); };
  const gece = f.tip === 'avrupa' || f.tip === 'milli' ? rnd(1) < 0.8 : rnd(1) < 0.42, kis = S.week >= 6 && S.week <= 13, u = S.u;
  const pr = [kis ? 0.22 : 0.08, kis ? 0.45 : 0.22, kis ? 0.12 : 0.05, kis ? 0.3 : 0.14][u], ps = kis ? [0.07, 0.05, 0.01, 0.16][u] : 0, r = rnd(2);
  return { gece, yagis: r < ps ? 'kar' : r < ps + pr ? 'yagmur' : 'yok' }; }
const havaTxt = h => [h.gece ? 'Gece maçı: ışıklar altında' : 'Gündüz maçı', h.yagis === 'yagmur' ? 'Yağmur: zemin kaygan, top yerde hızlı kayar, kaleciler topu tutmakta zorlanır' : h.yagis === 'kar' ? 'Kar: top yerde ağırlaşır, rüzgâr sertleşir' : ''].filter(Boolean);

// ---------- BASIN TOPLANTISI ve SÖZ ----------
// Maçtan sonra mikrofon uzatılır. Cevabın tonu ilişkileri ve imajı değiştirir, ertesi gün manşet olur. Bazı cevaplar söz sayılır; sözün hesabı sorulur.
function basinEv(r, c, o, lig) {
  const ad = `${S.p.ad} ${S.p.soyad}`, w = r.score[0] > r.score[1], l = r.score[0] < r.score[1], g = r.stats.gol, rt = r.rating, opp = o ? o.ad : 'rakip', Q = [];
  if (g >= 2) Q.push({ q: `"${g} gol attın, gecenin adamı sensin. Bu performansı neye borçlusun?"`, o: [['Takım arkadaşlarıma, onlarsız olmazdı', { takim: 6, taraftar: 2 }, `${ad}: "Goller takımın"`], ['Çok çalıştım, hak ettim', { taraftar: 3, takim: -4 }, `${ad}: "Bunu hak ettim"`], ['Daha başlangıç, gelecek maç da atacağım', { taraftar: 5 }, `${ad} iddialı: "Gelecek maç da atacağım"`, 'gol']] });
  if (l && rt < 5.5) Q.push({ q: '"Bugün sahada yoktun. Taraftar senden çok daha fazlasını bekliyor."', o: [['Haklısınız, sorumluluk bende', { taraftar: 4, hoca: 2 }, `${ad} taraftardan özür diledi`], ['Takım bana top taşımadı', { takim: -9, taraftar: -2 }, `${ad} takım arkadaşlarını suçladı`], ['Kötü günümdeydim, gelecek maç gol atarım', { taraftar: 2 }, `${ad}: "Gelecek maç konuşacağım"`, 'gol']] });
  if (l && rt >= 5.5) Q.push({ q: `"${opp} karşısında kaybettiniz. Hocanın taktiği doğru muydu?"`, o: [['Hocamızın arkasındayız', { hoca: 6, taraftar: -1 }, `${ad} hocasına sahip çıktı`], ['Daha hücumcu oynamalıydık', { hoca: -8, taraftar: 4 }, `${ad} hocanın taktiğini eleştirdi`], ['Bir sonraki maçı kazanacağız, söz', { taraftar: 3 }, `${ad} galibiyet sözü verdi`, 'galibiyet']] });
  if (w && lig) Q.push({ q: '"Bu galibiyetten sonra şampiyonluk konuşulur mu?"', o: [['Maç maç bakıyoruz', { hoca: 4 }, `${ad} ayakları yere bastı`], ['Bu takım şampiyon olur, söz veriyorum', { taraftar: 7, hoca: -2 }, `${ad} şampiyonluk sözü verdi`, 'sampiyon'], ['Rakiplerimiz bizden korksun', { taraftar: 4, imaj: -3 }, `${ad} rakiplere gözdağı verdi`]] });
  if (r.score[0] === r.score[1]) Q.push({ q: '"Bir puanla yetindiniz. Memnun musun?"', o: [['Bir puan da değerlidir', { hoca: 3 }, `${ad} beraberliği olumlu buldu`], ['Hayır, kazanmalıydık', { taraftar: 4, takim: -2 }, `${ad} beraberlikten mutsuz`], ['Hakem bize iki penaltı vermedi', { taraftar: 5, imaj: -5, para: -Math.round(wage() * 1.5) }, `${ad} hakemi eleştirdi, disipline sevk edildi`]] });
  if (S.kadro >= 3 && Math.random() < 0.5) Q.push({ q: '"Büyük kulüplerin seninle ilgilendiği konuşuluyor. Ayrılık var mı?"', o: [['Burada mutluyum, sözleşmeme saygılıyım', { taraftar: 8, hoca: 3 }, `${ad}: "Burada mutluyum"`], ['Kapım her teklife açık', { taraftar: -8, hoca: -4 }, `${ad} transfer kapısını araladı`], ['Menajerim konuşur', { imaj: -1 }, `${ad} transfer sorusunu geçiştirdi`]] });
  if (o && isDerby(c, o)) Q.push({ q: `"Derbi bitti. ${opp} taraftarına ne söylemek istersin?"`, o: [['Rakibe saygı duyuyoruz', { imaj: 4, taraftar: -1 }, `${ad} derbi sonrası centilmence konuştu`], ['Bu şehir bizim', { taraftar: 8, imaj: -4 }, `${ad} derbi sonrası ortalığı ısıttı`], ['Konuşmayacağım', { taraftar: -2 }, `${ad} derbi sonrası sessiz kaldı`]] });
  if (S.kadro <= 1 && Math.random() < 0.6) Q.push({ q: '"Yedek kulübesinde oturmak seni üzüyor mu?"', o: [['Hocanın kararı, çalışmaya devam', { hoca: 6 }, `${ad} hocasına saygılı`], ['Ben ilk 11 oyuncusuyum', { hoca: -7, taraftar: 3 }, `${ad} forma istiyor`], ['Kararımı sezon sonunda veririm', { hoca: -3, taraftar: -2 }, `${ad} ayrılık sinyali verdi`]] });
  if (!Q.length) Q.push({ q: '"Maç hakkında genel olarak ne düşünüyorsun?"', o: [['Herkes elinden geleni yaptı', { takim: 4 }, `${ad}: "Herkes savaştı"`], ['Hata çoktu, düzeltmemiz lazım', { hoca: 3, takim: -2 }, `${ad} hatalara dikkat çekti`], ['Sıradaki maça bakıyoruz', {}, `${ad} sıradaki maça odaklandı`]] });
  const x = pick(Q); return { t: x.q, o: x.o, basin: true };
}
const SOZ = { gol: 'Gelecek maç gol atacaksın', galibiyet: 'Gelecek maç kazanacaksınız', sampiyon: 'Bu sezon şampiyon olacaksınız' };
function sozCheck(r) { const z = S.soz; if (!z || z.tip === 'sampiyon') return ''; const ok = z.tip === 'gol' ? r.stats.gol > 0 : r.score[0] > r.score[1]; S.soz = null;
  if (ok) { S.rel.taraftar = clamp(S.rel.taraftar + 6, 0, 100); haber(`${S.p.ad} ${S.p.soyad} sözünü tuttu`, 4); return ' · Sözünü tuttun: taraftar +6'; }
  S.rel.taraftar = clamp(S.rel.taraftar - 6, 0, 100); haber(`${S.p.ad} ${S.p.soyad} verdiği sözü tutamadı`, -4); return ' · Sözünü tutamadın: taraftar −6'; }

// ---------- İKİLEMLER: iki taraf, iki seçenek; biri kazanır, öbürü kırılır ----------
const DILEM = [
  { k: 'kavga', t: 'Kaptan ile hoca soyunma odasında tartıştı. İkisi de senin tarafını tutmanı bekliyor.', o: [['Kaptanın yanında dur', { takim: 8, hoca: -8 }], ['Hocanın yanında dur', { hoca: 8, takim: -8 }]] },
  { k: 'kumar', t: 'Takım arkadaşların seni kumarhaneye çağırıyor. Hoca kulübün kumar yasağını hatırlatmıştı.', o: [['Onlarla git', { takim: 7, para: -1500, risk: { hoca: -10, t: 'kumarhanede takım arkadaşlarıyla görüntülendi', p: 0.35 } }], ['Kibarca reddet', { takim: -5, hoca: 2 }]] },
  { k: 'dogum', need: () => !!S.partner, t: () => `${S.partner.ad} doğum günü partisine çağırıyor ama ertesi sabah maç var.`, o: [['Partiye git', { partner: 12, enerji: -20 }], ['Erken yat', { partner: -10, enerji: 5 }]] },
  { k: 'tezahurat', t: 'Taraftar grubu yeni tezahürat videosu için seni istiyor. Hoca bu hafta tam odak istiyor.', o: [['Videoya katıl', { taraftar: 7, hoca: -4, enerji: -6 }], ['Kibarca reddet', { taraftar: -5, hoca: 3 }]] },
  { k: 'cekim', need: () => !!S.sponsor, t: () => `${S.sponsor.ad} reklam çekimi idmanla çakıştı.`, o: [['Çekime git', { para: () => Math.round(S.sponsor.f * 2), hoca: -6 }], ['İdmana git', { hoca: 5, imaj: -2 }]] },
  { k: 'penalti', t: 'Genç bir takım arkadaşın ilk golü için penaltıyı ona bırakmanı rica ediyor. Taraftar senin atmanı istiyor.', o: [['Penaltıyı ona bırak', { takim: 7, taraftar: -3 }], ['Penaltıyı ben atarım', { takim: -5, taraftar: 3 }]] },
  { k: 'fizyo', t: 'Fizyoterapist bu hafta dinlenmeni söylüyor. Hoca ise seni sahada görmek istiyor.', o: [['Oyna', { hoca: 6, inj: 0.3 }], ['Dinlen', { hoca: -5, enerji: 15 }]] },
  { k: 'muhbir', t: 'Bir muhabir takım içi kavgayı soruyor. Arkadaşını korumak ile doğruyu anlatmak arasındasın.', o: [['Arkadaşını koru', { takim: 7, imaj: -3 }], ['Doğruyu anlat', { imaj: 4, takim: -8 }]] },
  { k: 'borc', t: 'Takım arkadaşın zor durumda, senden borç istiyor. Menajerin "kimseye borç verme" diyor.', o: [['Borç ver', { para: () => -wage() * 2, takim: 8 }], ['Verme', { takim: -5 }]] },
  { k: 'menajer', t: 'Menajerin seni daha büyük bir kulübe götürmek için zorluyor. Başkan ise sadakat sözü istiyor.', o: [['Başkana söz ver', { taraftar: 6, hoca: 4 }], ['Menajerini dinle', { taraftar: -6, hoca: -3, move: true }]] },
  { k: 'baskin', t: 'Taraftarlar idmanı basıp seni ve takımı eleştirdi. Takım arkadaşın taraftarla tartışmaya girdi.', o: [['Arkadaşına destek ol', { takim: 6, taraftar: -6 }], ['Taraftarı sakinleştir', { taraftar: 6, takim: -4 }]] },
  { k: 'mevki', t: 'Hoca seni alışık olmadığın bir mevkide oynatmak istiyor. Taraftar seni yerinde görmek istiyor.', o: [['Kabul et', { hoca: 7, taraftar: -2 }], ['İtiraz et', { hoca: -7, taraftar: 2 }]] },
  { k: 'hayir', t: 'Bir çocuk hastanesi maç günü kısa bir ziyaret rica ediyor. Takım otobüsü kalkmak üzere.', o: [['Ziyarete uğra, sonra yetiş', { taraftar: 6, imaj: 4, hoca: -5 }], ['Otobüse bin', { hoca: 2, imaj: -1 }]] },
  { k: 'secim', t: 'Kulüp başkanı seçim kampanyası için seninle fotoğraf istiyor. Taraftarlar başkana karşı.', o: [['Fotoğraf çektir', { hoca: 4, taraftar: -7 }], ['Reddet', { taraftar: 5, hoca: -3 }]] },
  { k: 'kamp', need: () => S.nat.in, t: 'Milli takım hocası seni hazırlık kampına çağırdı. Kulüp hocan dinlenmeni istiyor.', o: [['Kampa git', { enerji: -15, taraftar: 4, hoca: -4 }], ['Sakatlık bahanesi uydur', { hoca: 4, imaj: -6, risk: { taraftar: -8, t: 'milli takımı ekmek için sakatlık uydurdu', p: 0.3 } }]] },
  { k: 'kiskirt', t: 'Rakip takımın yıldızı seni sosyal medyada alaya aldı. Takımın cevap vermeni bekliyor.', o: [['Sert cevap ver', { takim: 4, taraftar: 5, imaj: -5 }], ['Sahada cevap veririm', { imaj: 3, takim: -2 }]] },
  { k: 'icki', t: 'Hoca, takım arkadaşının dün gece içki içtiğini görüp görmediğini soruyor.', o: [['Gördüm, söylerim', { hoca: 8, takim: -10 }], ['Bir şey görmedim', { takim: 6, hoca: -4 }]] },
  { k: 'aile', t: 'Kuzeninin düğünü maç haftasına denk geldi. Ailen gelmeni bekliyor, hoca izin vermek istemiyor.', o: [['Düğüne git', { enerji: -15, hoca: -6, imaj: 2 }], ['Hocayı dinle', { hoca: 3, imaj: -1 }]] },
  { k: 'altyapi', t: 'Altyapıdan bir genç senin gibi olmak istiyor, hafta sonu birlikte çalışmak için yalvarıyor. Sevgilin o gün seninle plan yaptı.', need: () => !!S.partner, o: [['Gençle çalış', { taraftar: 5, partner: -8, enerji: -8 }], ['Sevgilinle ol', { partner: 8 }]] },
  { k: 'zam', t: 'Takım arkadaşların prim için yönetime karşı birlikte boykot önerdi. Yönetim seninle ayrı anlaşmak istiyor.', o: [['Takımla boykota katıl', { takim: 9, hoca: -6 }], ['Yönetimle anlaş', { para: () => wage() * 2, takim: -9 }]] }
];
// Rüşvet: şüpheli biri, takımın kaybederse para teklif eder. Kabul edersen yakalanma riski doğar; bazen teklif bir gazetenin tuzağıdır.
const rusvetEv = () => { const o = CLUBS[S.next], p = Math.round(wage() * 30 / 1000) * 1000; return { t: `Kapüşonlu biri otoparkta yanına yaklaştı: "${o.ad} maçını kaybederseniz ${NUM(p)} senin. Kimse bilmeyecek."`, o: [['Parayı kabul et', {}], ['Reddet, sus', {}], ['Federasyona bildir', { imaj: 6, hoca: 4, taraftar: 4 }]], rus: { opp: o.i, para: p, sting: Math.random() < 0.22, y: S.year, w: S.week } }; };

// ---------- KARİYER GEÇMİŞİ ve KARİYER PUANI ----------
const csZero = () => ({ mac: 0, gol: 0, asist: 0, rt: 0 });
function csAdd(r) { S.cs = S.cs || csZero(); S.cs.mac++; S.cs.gol += r.stats.gol; S.cs.asist += r.stats.asist; S.cs.rt += r.rating; }
function histPush(not) { const s = S.cs || csZero(); if (!s.mac && !not) return; S.hist = S.hist || []; S.hist.push({ y: S.year, yas: S.age, k: club().ad, c: S.club, l: lig(), u: S.u, mac: s.mac, gol: s.gol, asist: s.asist, ort: s.mac ? Math.round(s.rt / s.mac * 100) / 100 : 0, not: not || '' }); S.cs = csZero(); }
function kariyerPuani() { const k = S.kar, t = S.tr || [], kupa = t.filter(x => !AWARD[x.id]).length, odul = t.filter(x => AWARD[x.id]).length;
  return Math.max(0, Math.round(k.gol * 10 + k.asist * 6 + k.mac * 2 + S.nat.caps * 8 + S.nat.gol * 12 + kupa * 150 + odul * 250 + Object.keys(S.hed || {}).length * 40 + S.lvl * 15 + k.tepe * 100 - (S.sabika || 0) * 400)); }
function rekorGuncelle() { const p = kariyerPuani(); if (p <= 0) return false; try { const b = JSON.parse(localStorage.getItem('onbir_best') || 'null'); if (!b || p > b.p) { localStorage.setItem('onbir_best', JSON.stringify({ p, ad: `${S.p.ad} ${S.p.soyad}`, s: S.kar.sezon })); return true; } } catch (e) { /* yok say */ } return false; }
const rekor = () => { try { return JSON.parse(localStorage.getItem('onbir_best') || 'null'); } catch (e) { return null; } };

// ---------- KRAMPON YIPRANMASI, EV BAKIMI, ANTRENMAN TOPLARI ----------
const bootWear = i => (S.bw && S.bw[i]) || 0, bootK = i => { const w = bootWear(i); return BOOTS[i].prm || !i ? 1 : w >= 100 ? 0 : w >= 70 ? 0.5 : 1; };
const bootFixCost = i => Math.round(BOOTS[i].f * 0.12 * bootWear(i) / 100 / 100) * 100;
function wearBoot() { const i = S.boots; if (!i || BOOTS[i].prm || BOOTS[i].d90) return ''; S.bw = S.bw || {}; const w0 = bootWear(i); S.bw[i] = Math.min(100, w0 + 5); return w0 < 70 && S.bw[i] >= 70 ? ` · ${BOOTS[i].ad} yıprandı, etkisi yarıya indi` : w0 < 100 && S.bw[i] >= 100 ? ` · ${BOOTS[i].ad} artık işe yaramıyor, bakım gerek` : ''; }
const homeK = () => (S.home && (S.hw || 0) >= 60 ? 0.5 : 1), homeFixCost = () => Math.round(hf(S.home) * 0.0015 * (S.hw || 0) / 100) * 100;
const TOPS = [{ ad: 'Sokak topu', f: 0, x: 1, d: 'Antrenmanda standart tecrübe.' }, { ad: 'Antrenman topu', f: 3000, x: 1.15, d: 'Antrenmanda %15 fazla tecrübe.' }, { ad: 'Profesyonel maç topu', f: 15000, x: 1.3, d: 'Antrenmanda %30 fazla tecrübe.' }, { ad: 'Akıllı sensörlü top', f: 60000, x: 1.5, d: 'Antrenmanda %50 fazla tecrübe; seviye geçince yeteneğe +1 ek puan.' }];

// ---------- ŞANS OYUNLARI ----------
const wkKey = () => S.year * 100 + S.week;
function kzWeek(stake) { if (!S.kz || S.kz.w !== wkKey()) S.kz = { w: wkKey(), s: 0, n: 0 }; S.kz.s += stake; S.kz.n++; }
function kumarOyna(stake, back, paid) { kzWeek(stake); S.kzNet = (S.kzNet || 0) + back - stake; if (paid) S.money += back; else S.money += back - stake; }
// Kumarhanede tanınmak: her oyunda küçük bir ihtimalle magazine düşersin; yıldızın arttıkça ihtimal büyür.
function gossip() { if (Math.random() < Math.min(0.12, 0.02 + 0.01 * S.star)) { S.rel.hoca = clamp(S.rel.hoca - 3, 0, 100); haber(`${S.p.ad} ${S.p.soyad} kumarhanede görüntülendi`, -3); return ' · Kumarhanede objektiflere yakalandın'; } return ''; }
// 18 yaş altı: kumarhaneye giriş yasak. Sahte kimlikle denersen yakalanabilirsin.
const resit = () => S.age >= 18 || S.kimlik === wkKey();
const RED = new Set([1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36]);
const RULET = { kirmizi: ['Kırmızı', 2, n => RED.has(n)], siyah: ['Siyah', 2, n => n > 0 && !RED.has(n)], tek: ['Tek', 2, n => n % 2 === 1], cift: ['Çift', 2, n => n > 0 && n % 2 === 0], d1: ['1–12', 3, n => n >= 1 && n <= 12], d2: ['13–24', 3, n => n >= 13 && n <= 24], d3: ['25–36', 3, n => n >= 25] };
const SLOT = ['kupa2', 'yildiz', 'para', 'elmas', 'duduk', 'madalya', 'kalp', 'pazubant'];
function slotPay(r) { if (r[0] === r[1] && r[1] === r[2]) return r[0] === 'yildiz' ? 25 : 6; return r[0] === r[1] || r[1] === r[2] || r[0] === r[2] ? 2 : 0; }
const DECK = () => { const d = []; for (const s of ['♠', '♥', '♦', '♣']) for (const v of ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K']) d.push(v + s); return d.sort(() => Math.random() - 0.5); };
const cv = c => { const v = c.slice(0, -1); return v === 'A' ? 11 : 'JQK'.includes(v) ? 10 : +v; };
const handV = h => { let t = h.reduce((a, c) => a + cv(c), 0), a = h.filter(c => c[0] === 'A').length; while (t > 21 && a--) t -= 10; return t; };
const AT_AD = ['Rüzgârgülü', 'Karabaş', 'Yıldırım', 'Gece Kuşu', 'Boğaziçi', 'Kır Bulut', 'Demir Nal', 'Altın Toz', 'Fırtına', 'Sahil Prensi', 'Kara Elmas', 'Toros', 'Akdeniz', 'Gümüş Ok'];
function atYaris() { if (S.atw && S.atw.w === wkKey()) return S.atw; const ad = AT_AD.slice().sort(() => Math.random() - 0.5).slice(0, 6), s = ad.map(() => R(0.6, 1.6)), tot = s.reduce((a, x) => a + x * x, 0);
  S.atw = { w: wkKey(), at: ad.map((n, i) => ({ ad: n, p: s[i] * s[i] / tot, o: Math.max(1.3, Math.round(0.85 / (s[i] * s[i] / tot) * 10) / 10) })), kosu: 0 }; return S.atw; }
const ATF = [0, 30000, 80000, 180000, 400000, 900000], AHIR = 300000, atFiyat = y => Math.round(ATF[y] * COST[S.u] / 1000) * 1000;
const ahirGider = () => (S.atlar || []).reduce((a, h) => a + Math.round(atFiyat(h.y) * 0.01), 0);

// ---------- İDDİA (futbolcuya yasak) ve SORUŞTURMA ----------
// Kuponun ağırlığı: başka ülke ligi 1, kendi ligin 2, kendi maçında kendi takımın 3, kendi maçında kendi takımının aleyhine 4 (şike).
const IZB = [0, 4, 10, 25, 60], SUC = ['', 'Başka ülkelerin maçlarına bahis', 'Kendi ligine bahis', 'Kendi maçına bahis', 'Kendi takımının aleyhine bahis (şike)'];
function poisP(a, b) { const lam = t => 6 * (0.12 + CLUBS[t].guc * 0.018); let w = 0, d = 0; const N = 500, g = l => { let n = 0; for (let k = 0; k < 6; k++) if (Math.random() < l / 6) n++; return n; };
  for (let i = 0; i < N; i++) { const x = g(lam(a)) , y = g(lam(b)); if (x > y) w++; else if (x === y) d++; } return [w / N, d / N, (N - w - d) / N]; }
const oran = p => Math.max(1.05, Math.round(0.9 / Math.max(0.03, p) * 100) / 100);
function wfx() { const key = `${wkKey()}-${S.club}-${S.next}-${S.u}-${S.tier}`; if (S.wfx && S.wfx.key === key) return S.wfx;
  const rest = league().filter(i => i !== S.club && i !== S.next).sort(() => Math.random() - 0.5), ll = [], ab = [];
  for (let i = 0; i + 1 < rest.length; i += 2) ll.push([rest[i], rest[i + 1]]);
  [0, 1, 2, 3].filter(u => u !== S.u).forEach(u => { const t = S.lg[u][2].slice().sort(() => Math.random() - 0.5); ab.push([t[0], t[1], u]); });
  const ms = [{ id: 'M', a: S.club, b: S.next, own: true }].concat(ll.map((p, i) => ({ id: 'L' + i, a: p[0], b: p[1], lg: true })), ab.map((p, i) => ({ id: 'F' + i, a: p[0], b: p[1], u: p[2] })));
  ms.forEach(m => { const p = poisP(m.a, m.b); m.o = p.map(oran); });
  S.wfx = { key, w: wkKey(), ll, ms, res: {} }; return S.wfx; }
function legSuc(l) { const m = S.wfx.ms.find(x => x.id === l.id); return !m ? 1 : m.own ? (l.sel === '2' ? 4 : 3) : m.lg ? 2 : 1; }
// Haftalık takip: biriken iz büyüdükçe etik kurulun fark etme ihtimali artar; iz zamanla söner.
function izTick() { if (!S.iz) return; S.iz = Math.round(S.iz * 0.88 * 10) / 10; if (S.iz < 3) { S.iz = 0; S.izL = 0; return; }
  if (!S.sor && Math.random() < Math.min(0.6, 1 - Math.exp(-S.iz / 160))) S.sor = { lvl: S.izL || 1, kanit: S.iz, w: wkKey() }; }
function iddiaSonuc() { const W = S.wfx; if (!W || !S.kup || !S.kup.length) return ''; let out = '', kaz = 0;
  const sonuc = m => { if (W.res[m.id]) return W.res[m.id]; let x, y; if (m.u != null) { const g = t => { let n = 0; for (let k = 0; k < 6; k++) if (Math.random() < 0.12 + CLUBS[t].guc * 0.018) n++; return n; }; x = g(m.a); y = g(m.b); } else { const T = S.res && S.res[m.a + '-' + m.b]; if (!T) return null; [x, y] = T; } return (W.res[m.id] = x > y ? '1' : x === y ? 'X' : '2'); };
  S.kup = S.kup.filter(k => { if (k.w !== W.w) return true; const tut = k.legs.every(l => sonuc(W.ms.find(m => m.id === l.id)) === l.sel); if (tut) { const p = Math.round(k.stake * k.odd * (k.par ? 0.9 : 1)); S.money += p; kaz += p; S.kzNet = (S.kzNet || 0) + p - k.stake; } else S.kzNet = (S.kzNet || 0) - k.stake; out += tut ? ' · Kupon tuttu' : ' · Kupon yattı'; return false; });
  return out + (kaz ? ` (${NUM(kaz)})` : ''); }
// Soruşturmada cezalar: 1 uyarı ve para cezası, 2 dört maç men, 3 on maç men ve milli takımdan uzaklaştırma, 4 bir sezon men ve sözleşme feshi; ikinci kez şikeye bulaşan ömür boyu men yer.
function ceza(lvl) { const ad = `${S.p.ad} ${S.p.soyad}`, wg = wage(); let m = '';
  if (lvl <= 0) { S.imaj = clamp(S.imaj - 3, 0, 100); haber(`${ad} bahis soruşturmasından temiz çıktı`, 2); return 'Soruşturma delil yetersizliğinden düştü.'; }
  if (lvl === 1) { S.money = Math.max(0, S.money - wg * 5); S.rel.hoca = clamp(S.rel.hoca - 4, 0, 100); haber(`${ad} yabancı maçlara bahisten uyarı ve para cezası aldı`, -6); return `Uyarı ve ${NUM(wg * 5)} para cezası.`; }
  if (lvl === 2) { S.ban += 4; S.money = Math.max(0, S.money - wg * 10); S.rel.hoca = clamp(S.rel.hoca - 10, 0, 100); S.rel.taraftar = clamp(S.rel.taraftar - 8, 0, 100); haber(`Bahis skandalı: ${ad} 4 maç men cezası aldı`, -14); if (S.sponsor && S.imaj < 35) { S.sponsor = null; m = ' Sponsorun anlaşmayı feshetti.'; } return `4 maç men ve ${NUM(wg * 10)} para cezası.` + m; }
  if (lvl === 3) { S.ban += 10; S.money = Math.max(0, S.money - wg * 20); S.sponsor = null; S.nat.in = false; S.natBan = S.year + 1; S.tur = null; S.kadro = Math.max(0, S.kadro - 2); S.rel.taraftar = clamp(S.rel.taraftar - 15, 0, 100); haber(`Bahis skandalı büyüyor: ${ad} kendi maçına bahis oynamış, 10 maç men`, -25); return `10 maç men, ${NUM(wg * 20)} para cezası, sponsor feshi ve milli takımdan uzaklaştırma.`; }
  S.sabika = (S.sabika || 0) + 1;
  if (S.sabika >= 2) { S.done = true; S.omurBoyu = true; haber(`${ad} şikeye ikinci kez bulaştı: futboldan ömür boyu men`, -40); return 'İkinci şike suçu: futboldan ömür boyu men edildin. Kariyerin bitti.'; }
  histPush('Sözleşmesi feshedildi'); const low = S.lg[S.u][0].filter(i => i !== S.club), nc = pick(low); S.ban += 22; S.money = Math.max(0, S.money - wg * 30); S.sponsor = null; S.nat.in = false; S.natBan = S.year + 2; S.tur = null; S.imaj = 5; S.rel.taraftar = 10; S.rel.takim = 15; S.rel.hoca = 25;
  S.club = nc; S.tier = 0; S.table = newTable(S.lg, S.u, 0); S.cup = { alive: true, r: 0, w: 0 }; S.eu = { in: false }; S.gk = {}; S.kadro = 0; S.clubMac = 0; S.ucret = Math.round(S.ucret * 0.6); setSeasonGoal(); pickNext(); nextSpecial();
  haber(`ŞİKE: ${ad} bir sezon men edildi, kulübü sözleşmesini feshetti`, -40); return `Bir sezon men, ${NUM(wg * 30)} para cezası. Kulübün sözleşmeni feshetti; ${CLUBS[nc].ad} (${lig()}) sana son bir şans verdi.`; }
const sorEv = () => ({ t: `Federasyon Etik Kurulu hakkında bahis soruşturması başlattı. İddia: ${SUC[S.sor.lvl].toLocaleLowerCase('tr-TR')}. Savunman isteniyor.`, o: [[`Avukat tut · ${NUM(wage() * 8)}`, {}], ['Suçunu kabul et', {}], ['Her şeyi inkâr et', {}]], sor: true });
const santajEv = () => ({ t: 'Bahisleri senin adına oynayan kuzenin para istiyor: "Ödemezsen her şeyi anlatırım."', o: [[`Öde · ${NUM(wage() * 6)}`, {}], ['Reddet', {}]], santaj: true });

// ---------- MAÇ ÖNCESİ PLAN KARTI ----------
function planCard(f) { const h = havaOf(f), seg = (a, list, cur) => `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px">${list.map(([k, n], i) => { const v = a === 'efor' ? i : k, on = cur === v; return `<button class="btn sm ${on ? '' : 'ghost'}" style="padding:0 4px;font-size:12px" data-a="${a}" data-v="${v}">${a === 'efor' ? k : n}</button>`; }).join('')}</div>`;
  return `<div class="card col" style="gap:9px"><div class="row" style="gap:8px">${ic('pano', 26)}<span class="mic">Maç planın</span></div>
    <div class="mic" style="font-size:10px">Efor</div>${seg('efor', EFOR, S.efor)}<small style="color:var(--dim)">${EFOR[S.efor][1]}</small>
    <div class="mic" style="font-size:10px">Oyun yönü</div>${seg('yon', YONS, S.yon)}<small style="color:var(--dim)">${YONS.find(y => y[0] === S.yon)[2]}</small>
    <div class="row" style="gap:8px;padding-top:4px">${ic('ruzgar', 26)}<small>${havaTxt(h).join(' · ')}</small></div></div>`; }

// ---------- İLİŞKİ MİNİ OYUNU: hafıza kartları ----------
// 4x4 kart, 8 çift. Kartlar 2 sn açık gösterilir, kapanır. Üç denemede (her deneme iki kart) iki çift bulursan kazanırsın.
let haf = null;
function hafiza(k, done) {
  const IC = ['kupa2', 'yildiz', 'para', 'elmas', 'duduk', 'madalya', 'kalp', 'pazubant'], cards = IC.concat(IC).sort(() => Math.random() - 0.5);
  haf = { cards, open: [], found: [], tries: 3, show: true, pairs: 0, done: false, k };
  const el = document.createElement('div'); el.id = 'haf'; el.className = 'dk'; el.style.cssText = 'position:fixed;inset:0;z-index:7;background:rgba(11,12,15,.97);overflow:auto;padding:max(20px,env(safe-area-inset-top)) 18px 28px;display:flex;flex-direction:column;gap:14px';
  const ad = { hoca: 'Hocayla birebir görüşme', takim: 'Takım yemeği', taraftar: 'İmza günü' }[k];
  const draw = () => { const H = haf; el.innerHTML = `<div class="mic">İlişki · ${ad}</div><h2>${H.done ? (H.pairs >= 2 ? 'Harika geçti!' : H.pairs === 1 ? 'Fena değildi' : 'Pek iyi geçmedi') : H.show ? 'Kartları ezberle…' : 'Eşleşen iki çifti bul'}</h2>
      <div class="row" style="gap:14px"><span class="mic">Kalan deneme</span><b style="color:var(--acct)">${H.tries}</b><div class="sp"></div><span class="mic">Bulunan çift</span><b>${H.pairs} / 2</b></div>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px">${H.cards.map((c, i) => { const up = H.show || H.open.includes(i) || H.found.includes(i) || H.done; return `<div data-hc="${i}" style="aspect-ratio:1;border-radius:14px;display:grid;place-items:center;background:${H.found.includes(i) ? 'var(--accbg)' : up ? 'var(--card2)' : 'var(--card)'};outline:${H.found.includes(i) ? '1.5px solid var(--acco)' : '1px solid var(--line)'}">${up ? ic(c, 46) : `<b style="font-size:22px;color:var(--dim)">?</b>`}</div>`; }).join('')}</div>
      ${H.done ? `<div class="card"><small>${H.pairs >= 2 ? 'İlişki +9' : H.pairs === 1 ? 'İlişki +4' : 'İlişki −2'}</small></div><button class="btn" data-hc="ok">Devam</button>` : '<small style="color:var(--dim)">Her deneme iki kart açar. Eşleşmezse kartlar kapanır.</small>'}`; };
  el.addEventListener('click', e => { const t = e.target.closest('[data-hc]'); if (!t || haf.show) return; const v = t.dataset.hc, H = haf;
    if (v === 'ok') { el.remove(); const p = H.pairs; haf = null; done(p); return; }
    const i = +v; if (H.done || H.open.length >= 2 || H.open.includes(i) || H.found.includes(i)) return; H.open.push(i); draw();
    if (H.open.length === 2) { const [a, b] = H.open; H.tries--; setTimeout(() => { if (H.cards[a] === H.cards[b]) { H.found.push(a, b); H.pairs++; } H.open = []; if (H.pairs >= 2 || H.tries <= 0) H.done = true; draw(); }, 650); } });
  draw(); document.body.appendChild(el); setTimeout(() => { if (haf) { haf.show = false; draw(); } }, 2000);
}

// ---------- ŞANS: kumarhane, at yarışı, iddia ----------
let cz = { tab: 'kumar', oyun: 'rulet', bet: 1000, rsel: null, rnum: null, rres: null, bj: null, sres: null, ares: null, asel: null, kp: [], stake: 1000, par: false };
const BETS = [100, 1000, 5000, 25000, 100000];
function chips(a, cur) { return `<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:5px">${BETS.map(b => `<button class="btn sm ${cur === b ? '' : 'ghost'}" style="padding:0;font-size:12px" data-a="${a}" data-v="${b}">${b >= 1000 ? b / 1000 + ' B' : b}</button>`).join('')}</div>`; }
const card = c => `<span style="display:inline-grid;place-items:center;width:42px;height:58px;border-radius:8px;background:#f2f4f7;color:${/[♥♦]/.test(c) ? '#d3242b' : '#15171c'};font-weight:800;font-size:15px;margin-right:4px">${c}</span>`;
function sansTab() {
  const wg = wage(), sub = `<div class="tabs">${[['kumar', 'Kumarhane'], ['at', 'At yarışı'], ['iddia', 'İddia']].map(([k, n]) => `<div class="${cz.tab === k ? 'on' : ''}" data-a="cz" data-v="${k}">${n}</div>`).join('')}</div>`;
  const uyari = `<div class="card row" style="padding:10px 14px">${ic('ceza', 30)}<small style="color:var(--dim)">Oyunlar gerçek para değil, oyun parasıyla oynanır. Kumar haberleri hocayı ve taraftarı kızdırır; çok oynarsan magazin "kumar bağımlısı" diye yazar.</small></div>`;
  if (cz.tab === 'kumar') {
    if (!resit()) return sub + `<div class="card col">${ic('ceza', 72)}<b>Kumarhane 18 yaşından büyüklere açık</b><small style="color:var(--dim)">Henüz ${S.age} yaşındasın. Sahte kimlikle girmeyi deneyebilirsin ama yakalanırsan hem kulüp hem basın üstüne gelir.</small><button class="btn ghost sm" style="width:100%" data-a="kimlik">Sahte kimlikle dene · yakalanma %45</button></div>`;
    const og = `<div class="chips">${[['rulet', 'Rulet'], ['bj', 'Blackjack'], ['slot', 'Slot']].map(([k, n]) => `<div class="chip ${cz.oyun === k ? 'on' : ''}" data-a="czo" data-v="${k}">${n}</div>`).join('')}</div>`;
    let g = '';
    if (cz.oyun === 'rulet') g = `<div class="card col" style="gap:10px"><div class="row">${ic('altin', 44)}<div><b>Rulet</b><br><small style="color:var(--dim)">Renk, tek-çift: 2 kat · düzine: 3 kat · tek sayı: 36 kat</small></div></div>
        <div class="mic">Bahis</div>${chips('czbet', cz.bet)}
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:5px">${Object.entries(RULET).map(([k, x]) => `<button class="btn sm ${cz.rsel === k ? '' : 'ghost'}" style="padding:0;font-size:12px;${k === 'kirmizi' ? 'color:var(--red)' : ''}" data-a="rsel" data-v="${k}">${x[0]}</button>`).join('')}</div>
        <div style="display:grid;grid-template-columns:repeat(10,1fr);gap:3px">${Array.from({ length: 37 }, (_, n) => `<button data-a="rnum" data-v="${n}" style="height:28px;border-radius:6px;border:0;font-weight:800;font-size:11px;color:#fff;background:${cz.rsel === 'n' + n ? 'var(--acc)' : n === 0 ? '#1d7a3a' : RED.has(n) ? '#b3262c' : '#24262b'};${cz.rsel === 'n' + n ? 'color:#0b0c0f' : ''}">${n}</button>`).join('')}</div>
        ${cz.rres != null ? `<div class="card row" style="justify-content:center;gap:12px"><b style="font-size:34px;color:${cz.rres.n === 0 ? '#3fd07a' : RED.has(cz.rres.n) ? 'var(--red)' : 'var(--txt)'}">${cz.rres.n}</b><small>${cz.rres.t}</small></div>` : ''}
        <button class="btn ${cz.rsel && S.money >= cz.bet ? '' : 'ghost'}" data-a="rspin">Çarkı çevir · ${NUM(cz.bet)}</button></div>`;
    else if (cz.oyun === 'bj') { const B = cz.bj, ov = B && B.done;
      g = `<div class="card col" style="gap:10px"><div class="row">${ic('kese', 44)}<div><b>Blackjack</b><br><small style="color:var(--dim)">21'e yaklaş, krupiyeyi geç. Blackjack 2,5 kat öder; krupiye 17'de durur.</small></div></div>
        ${B ? `<div class="mic">Krupiye · ${ov ? handV(B.d) : '?'}</div><div>${B.d.map((c, i) => i === 1 && !ov ? `<span style="display:inline-block;width:42px;height:58px;border-radius:8px;background:repeating-linear-gradient(45deg,var(--line) 0 6px,var(--card2) 6px 12px);margin-right:4px"></span>` : card(c)).join('')}</div>
          <div class="mic">Sen · ${handV(B.p)}</div><div>${B.p.map(card).join('')}</div>
          ${ov ? `<div class="card"><b style="color:${B.win > B.bet ? 'var(--acct)' : B.win === B.bet ? 'var(--txt)' : 'var(--red)'}">${B.t}</b></div>` : `<div class="row" style="gap:8px"><button class="btn sm" style="flex:1" data-a="bj" data-v="hit">Kart çek</button><button class="btn sm ghost" style="flex:1" data-a="bj" data-v="stand">Dur</button>${B.p.length === 2 && S.money >= B.bet ? `<button class="btn sm ghost" style="flex:1" data-a="bj" data-v="double">İkiye katla</button>` : ''}</div>`}` : ''}
        ${!B || ov ? `<div class="mic">Bahis</div>${chips('czbet', cz.bet)}<button class="btn ${S.money >= cz.bet ? '' : 'ghost'}" data-a="bj" data-v="deal">Dağıt · ${NUM(cz.bet)}</button>` : ''}</div>`; }
    else g = `<div class="card col" style="gap:10px"><div class="row">${ic('sandik', 44)}<div><b>Slot</b><br><small style="color:var(--dim)">İki aynı: 2 kat · üç aynı: 6 kat · üç yıldız: 25 kat</small></div></div>
        <div class="row" style="justify-content:center;gap:10px">${(cz.sres ? cz.sres.r : ['yildiz', 'yildiz', 'yildiz']).map(s => `<div class="card" style="padding:12px;opacity:${cz.sres ? 1 : 0.35}">${ic(s, 64)}</div>`).join('')}</div>
        ${cz.sres ? `<div class="card" style="text-align:center"><b style="color:${cz.sres.x ? 'var(--acct)' : 'var(--dim)'}">${cz.sres.x ? cz.sres.x + ' kat! +' + NUM(cz.sres.win) : 'Olmadı'}</b></div>` : ''}
        <div class="mic">Bahis</div>${chips('czbet', cz.bet)}<button class="btn ${S.money >= cz.bet ? '' : 'ghost'}" data-a="slotc">Kolu çek · ${NUM(cz.bet)}</button></div>`;
    return sub + uyari + og + g + `<div class="kv"><span>Bu hafta oynanan</span><b>${NUM(S.kz && S.kz.w === wkKey() ? S.kz.s : 0)}</b></div><div class="kv"><span>Toplam kâr / zarar</span><b style="color:${(S.kzNet || 0) >= 0 ? 'var(--acct)' : 'var(--red)'}">${(S.kzNet || 0) >= 0 ? '+' : '−'}${NUM(Math.abs(S.kzNet || 0))}</b></div>`;
  }
  if (cz.tab === 'at') { const A2 = atYaris(), ah = S.ahir, cost = Math.round(AHIR * COST[S.u] / 1000) * 1000;
    const yaris = `<div class="card col" style="gap:10px"><div class="row">${ic('kupa', 44)}<div><b>Haftanın koşusu</b><br><small style="color:var(--dim)">Altı at, yalnız birinci kazandırır. Oran ne kadar yüksekse at o kadar zayıf.</small></div></div>
      ${A2.at.map((h, i) => `<div class="row" data-a="asel" data-v="${i}" style="padding:8px 10px;border-radius:12px;background:${cz.asel === i ? 'var(--accbg)' : 'var(--card2)'};outline:${cz.asel === i ? '1.5px solid var(--acco)' : 'none'}"><b style="width:20px">${i + 1}</b><span style="flex:1">${h.ad}</span>${cz.ares ? `<div style="width:90px" class="bar${cz.ares.win === i ? ' acc' : ''}"><i style="width:${cz.ares.pos[i]}%"></i></div>` : ''}<b style="width:52px;text-align:right">${h.o.toLocaleString('tr-TR')}</b></div>`).join('')}
      ${cz.ares ? `<div class="card"><b style="color:${cz.ares.win === cz.ares.sel ? 'var(--acct)' : 'var(--red)'}">${A2.at[cz.ares.win].ad} kazandı${cz.ares.win === cz.ares.sel ? ': +' + NUM(cz.ares.pay) : ''}</b></div>` : ''}
      ${A2.kosu >= 3 ? '<small style="color:var(--dim)">Bu haftanın koşuları bitti.</small>' : `<div class="mic">Bahis</div>${chips('czbet', cz.bet)}<button class="btn ${cz.asel != null && S.money >= cz.bet ? '' : 'ghost'}" data-a="atkos">Koşuyu başlat · ${NUM(cz.bet)}</button>`}</div>`;
    const ahir = !ah ? `<div class="card col">${ic('home5', 72)}<b>Kendi ahırın</b><small style="color:var(--dim)">Ahır alınca yarış atı alıp yarıştırabilirsin. Her atın haftalık bakım masrafı var (fiyatının %1'i). Yarışta ilk üç para kazanır.</small><button class="btn sm ${S.money < cost ? 'ghost' : ''}" style="width:100%" data-a="ahir">Ahır satın al · ${TL(cost)}</button></div>`
      : `<div class="row"><h2>Ahırın</h2><div class="sp"></div><span class="mic">Haftalık bakım ${NUM(ahirGider())}</span></div>` + (S.atlar || []).map((h, i) => `<div class="card col" style="gap:8px"><div class="row">${ic('kupa', 40)}<div style="flex:1"><b>${h.ad}</b><br><small style="color:var(--dim)">${'★'.repeat(h.y)}${'☆'.repeat(5 - h.y)} · ${h.k || 0} koşu, ${h.b || 0} birincilik</small></div></div><div class="row" style="gap:6px"><button class="btn sm ${h.w === wkKey() ? 'ghost' : ''}" style="flex:1" data-a="atrun" data-v="${i}">${h.w === wkKey() ? 'Bu hafta koştu' : 'Yarıştır'}</button>${h.y < 5 ? `<button class="btn sm ghost" style="flex:1" data-a="atup" data-v="${i}">Eğit · ${NUM(Math.round((atFiyat(h.y + 1) - atFiyat(h.y)) * 0.8))}</button>` : ''}<button class="btn sm ghost" style="flex:1" data-a="atsat" data-v="${i}">Sat · ${NUM(atFiyat(h.y) / 2)}</button></div></div>`).join('') +
        `<div class="card col"><div class="mic">At satın al</div>${[1, 2, 3, 4, 5].map(y => `<div class="row"><span style="flex:1">${'★'.repeat(y)}${'☆'.repeat(5 - y)}</span><button class="btn sm ${S.money < atFiyat(y) ? 'ghost' : ''}" data-a="atal" data-v="${y}">${TL(atFiyat(y))}</button></div>`).join('')}</div>`;
    return sub + uyari + yaris + ahir; }
  // iddia
  const W2 = wfx(), legs = cz.kp, odd = legs.reduce((a, l) => a * l.odd, 1), suc = legs.length ? Math.max(...legs.map(legSuc)) : 0, adet = (S.kup || []).filter(k => k.w === wkKey()).length;
  const row = m => { const A = CLUBS[m.a], B = CLUBS[m.b]; return `<div class="card col" style="gap:8px;${m.own ? 'outline:1.5px solid var(--red)' : ''}"><div class="row" style="gap:8px">${badge(A, 26)}<b style="flex:1;font-size:13px">${A.ad} – ${B.ad}</b>${badge(B, 26)}</div><small style="color:${m.own ? 'var(--red)' : 'var(--dim)'}">${m.own ? 'Kendi maçın · yakalanırsan ağır ceza' : m.lg ? lig() : COUNTRY[m.u].ad + ' · ' + COUNTRY[m.u].ligs[2]}</small>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px">${['1', 'X', '2'].map((s, j) => { const on = legs.some(l => l.id === m.id && l.sel === s); return `<button class="btn sm ${on ? '' : 'ghost'}" style="padding:0;font-size:12px" data-a="leg" data-v="${m.id}|${s}">${s} · ${m.o[j].toLocaleString('tr-TR')}</button>`; }).join('')}</div></div>`; };
  return sub + `<div class="card col" style="outline:1.5px solid var(--red)"><div class="row">${ic('tel', 44)}<div><b>İddia</b><br><small style="color:var(--dim)">Profesyonel futbolcuların bahis oynaması yasak. Kupon izi bırakır; iz biriktikçe Etik Kurul'un fark etme ihtimali artar.</small></div></div>
      ${[1, 2, 3, 4].map(l => `<div class="kv"><span>${SUC[l]}</span><b style="color:${l >= 3 ? 'var(--red)' : 'var(--txt)'}">${['', 'uyarı, para cezası', '4 maç men', '10 maç men, milli takım dışı', '1 sezon men, sözleşme feshi'][l]}</b></div>`).join('')}
      <small style="color:var(--dim)">Bir kez şikeyle cezalanan oyuncu ikinci kez yakalanırsa ömür boyu men edilir.</small></div>
    ${S.sor ? `<div class="card"><b style="color:var(--red)">Hakkında soruşturma açıldı.</b></div>` : ''}
    <div class="mic">Bu haftanın maçları</div>${W2.ms.map(row).join('')}
    <div class="card col" style="gap:10px"><div class="row"><b>Kupon</b><div class="sp"></div><span class="mic">${legs.length} maç · oran ${odd.toLocaleString('tr-TR', { maximumFractionDigits: 2 })}</span></div>
      ${legs.length ? `<small style="color:${suc >= 3 ? 'var(--red)' : 'var(--dim)'}">Bu kuponun suçu: ${SUC[suc].toLocaleLowerCase('tr-TR')}</small>` : '<small style="color:var(--dim)">Oranlara dokunarak en fazla 4 maç ekle.</small>'}
      <div class="mic">Yatırılan</div>${chips('stake', cz.stake)}
      <div class="row" data-a="par" style="gap:10px;padding:8px 10px;border-radius:12px;background:var(--card2)"><i style="width:22px;height:22px;border-radius:6px;display:grid;place-items:center;background:${cz.par ? 'var(--acc)' : 'transparent'};outline:1.5px solid var(--line)">${cz.par ? '✓' : ''}</i><small style="flex:1">Kuzeninin hesabından oyna: iz yarıya iner, kazançtan %10 komisyon alır, ileride şantaj yapabilir</small></div>
      <div class="kv"><span>Olası kazanç</span><b>${NUM(Math.round(cz.stake * odd * (cz.par ? 0.9 : 1)))}</b></div>
      <button class="btn ${legs.length && S.money >= cz.stake && adet < 3 ? '' : 'ghost'}" data-a="kupon">${adet >= 3 ? 'Bu hafta 3 kupon oynadın' : 'Kuponu yatır'}</button></div>
    ${(S.kup || []).length ? `<div class="mic">Bekleyen kuponlar</div>` + S.kup.map(k => `<div class="card row" style="padding:10px 14px"><small style="flex:1">${k.legs.map(l => { const m = W2.ms.find(x => x.id === l.id); return m ? `${CLUBS[m.a].s}-${CLUBS[m.b].s}: ${l.sel}` : l.sel; }).join(' · ')}</small><b>${NUM(k.stake)} × ${k.odd.toLocaleString('tr-TR', { maximumFractionDigits: 2 })}</b></div>`).join('') : ''}`;
}

// ---------- KARİYER GEÇMİŞİ ----------
function histSec() { const H = (S.hist || []).slice().reverse(), b = rekor();
  return `<div class="card row">${ic('stat', 40)}<div style="flex:1"><div class="mic">Kariyer puanı</div><b style="font-size:22px">${NUM(kariyerPuani())}</b></div><small style="color:var(--dim);text-align:right">${b ? 'Rekor ' + NUM(b.p) + '<br>' + esc(b.ad) : 'Henüz rekor yok'}</small></div>
    <div class="mic">Sezon sezon</div>${H.length ? `<div class="card" style="padding:6px 10px">${H.map(h => `<div class="row" style="gap:8px;padding:7px 0;border-bottom:1px solid var(--line)">${badge(CLUBS[h.c], 26)}<div style="flex:1"><b style="font-size:13px">${h.y}. sezon · ${esc(h.k)}</b><br><small style="color:var(--dim)">${h.l} · ${h.yas} yaş${h.not ? ' · ' + h.not : ''}</small></div><small style="text-align:right">${h.mac} maç<br>${h.gol} gol · ${h.asist} asist · ${h.ort ? h.ort.toLocaleString('tr-TR') : '–'}</small></div>`).join('')}</div>` : '<small style="color:var(--dim)">İlk sezonun bitince burada görünür.</small>'}`; }

// ---------- RÖPORTAJLAR ----------
// Gazete, canlı yayın, podcast, dergi kapağı ve akşam şovu. Teklifler haftalar içinde gelir; kabul edersen soru soru ilerleyen bir söyleşi açılır.
// Her cevabın bir tonu vardır; ton ilişkileri, imajı ve takipçiyi değiştirir. Söz verirsen hesabı sorulur, yalan söylersen ortaya çıkabilir,
// "burada mutluyum" deyip kısa süre sonra kulüp değiştirirsen manşet olursun.
const RP = () => S.rpt || (S.rpt = { of: [], gec: [], son: [], cnt: 0, kapak: 0 });
const rpWi = () => S.year * 18 + S.week;
const RPTT = {
  gazete: { ad: 'Gazete söyleşisi', ic: 'gazete', yer: ['Tribün Gazetesi', 'Futbol Ekspres', 'Yeşil Saha', 'Sabah Sporu'], n: 3, fee: 0.6, sm: 0.006, x: 1, need: () => true, d: 'Sakin bir kafe, masada kayıt cihazı' },
  podcast: { ad: 'Podcast', ic: 'mikrofon', yer: ['Kale Arkası', 'Soyunma Odası', 'Uzatmalar', 'Top Bizde'], n: 3, fee: 0.4, sm: 0.035, x: 1, need: () => S.sm.t >= 8000, d: 'Rahat sohbet, kulaklıklar takılı' },
  tv: { ad: 'Canlı yayın', ic: 'yorumcu', yer: ['Saha Kenarı', 'Gece Yarısı Futbol', '90+ Ekstra', 'Derbi Masası'], n: 4, fee: 1.6, sm: 0.015, x: 1.5, need: () => S.star >= 2 || S.sm.t >= 30000, d: 'Stüdyo ışıkları yanıyor, canlı yayında söylenen geri alınmaz' },
  dergi: { ad: 'Dergi kapağı', ic: 'magazin', yer: ['Stil', 'Yıldızlar', 'Kapak', 'Elit'], n: 4, fee: 3, sm: 0.02, x: 1.2, need: () => S.star >= 4 && S.imaj >= 50, d: 'Fotoğraf çekimi ve kapak söyleşisi' },
  show: { ad: 'Akşam şovu', ic: 'sinema', yer: ['Bu Gece', 'Gece Kuşu', 'Sahne Senin'], n: 4, fee: 5, sm: 0.03, x: 1.3, need: () => S.star >= 6 || S.sm.t >= 1e6, d: 'Seyirci önünde, ünlü sunucuyla' }
};
// Yurt dışında yerel (hayali) yayın organları
const RPYER = { 1: { gazete: ['The Touchline', 'Matchday Post', 'Northern Echo Sport'], podcast: ['Box to Box', 'The Far Post', 'Stoppage Time'], tv: ['Sunday Pitch', 'Final Whistle', 'Monday Kickoff'], dergi: ['Gent', 'Spotlight', 'Icon'], show: ['Late Night Live', 'The Big Chat'] },
  2: { gazete: ['Diario Balón', 'Tribuna Sport', 'La Grada'], podcast: ['El Larguero Libre', 'Fuera de Juego', 'Prórroga'], tv: ['Noche de Fútbol', 'Tiempo Extra', 'El Rondo'], dergi: ['Estilo', 'Brillo', 'Portada'], show: ['La Noche', 'Buenas Noches'] },
  3: { gazete: ['Fußball Kurier', 'Anstoß Zeitung', 'Rasen Report'], podcast: ['Nachspielzeit', 'Abseits', 'Doppelpass Pod'], tv: ['Abendspiel', 'Sport am Sonntag', 'Tor des Tages'], dergi: ['Stil', 'Glanz', 'Titelblatt'], show: ['Spät Show', 'Nachtgespräch'] } };
const RPKIM = ['Selin Aydın', 'Kerem Yalçın', 'Duygu Er', 'Mert Kaya', 'Ece Tan', 'Ozan Demir', 'Burcu Şen', 'Can Aksoy', 'Ayla Koç', 'Tolga Uz'];
const rpForm = () => { const f = (S.form || []).filter(x => typeof x === 'number'); return f.length >= 3 ? f.reduce((a, b) => a + b, 0) / f.length : 0; };
const rpRakip = () => { try { const c = club(); return CLUBS.find(o => o !== c && isDerby(c, o)) || null; } catch (e) { return null; } };
// Sorular. tip: hangi röportaj türlerinde çıkar (yoksa hepsinde). a: [cevap, ton, etki, manşet, tepki]
// Etkiler: hoca/takim/taraftar/imaj/partner/para, smx (takipçi payı), soz (gol|galibiyet|sampiyon), sadik, yalan, move
const RQ = [
  { id: 'form', need: () => rpForm() >= 7, q: () => 'Son maçlarda parlıyorsun. Bu formun sırrı ne?', a: ad => [
    ['Takım arkadaşlarım, onlar olmasa olmaz', 'Mütevazı', { takim: 5, imaj: 2 }],
    ['Çok çalışıyorum, karşılığını alıyorum', 'Dürüst', { hoca: 3, imaj: 1 }],
    ['Bu daha hiçbir şey, asıl şimdi başlıyorum', 'İddialı', { taraftar: 5, takim: -2, smx: 0.01 }, `${ad}: "Asıl şimdi başlıyorum"`]] },
  { id: 'kotu', need: () => rpForm() > 0 && rpForm() < 6, q: () => 'Son haftalarda eski sen yoksun. Neler oluyor?', a: ad => [
    ['Sorumluluk bende, düzelteceğim', 'Dürüst', { taraftar: 4, hoca: 2 }],
    ['Hocanın sistemi bana uymuyor', 'Sert', { hoca: -9, taraftar: 2, imaj: -2 }, `${ad} hocasının sistemini eleştirdi`],
    ['Gelecek maç gol atarım, görürsünüz', 'İddialı', { taraftar: 3, soz: 'gol' }, `${ad} gol sözü verdi`]] },
  { id: 'hoca', q: () => S.rel.hoca >= 60 ? 'Hocan seni övmekle bitiremiyor. Aranız nasıl?' : 'Hocanla aranın soğuk olduğu konuşuluyor. Doğru mu?', a: ad => [
    ['Hocam benim için bir baba gibi', 'Samimi', { hoca: 6, takim: -1 }],
    ['Profesyonel bir ilişkimiz var', 'Ölçülü', { hoca: 2 }],
    ['Bazı kararlarına katılmıyorum', 'Sert', { hoca: -9, taraftar: 3, imaj: -1 }, `${ad} hocasıyla ters düştü`]] },
  { id: 'transfer', need: () => S.kadro >= 2 || S.star >= 3, q: () => 'Büyük kulüplerin seni istediği söyleniyor. Gidecek misin?', a: ad => [
    ['Burada mutluyum, ayrılmayı düşünmüyorum', 'Sadık', { taraftar: 7, hoca: 2, sadik: 1 }, `${ad}: "Burada mutluyum, ayrılmam"`],
    ['Kariyerim için en doğrusunu yapacağım', 'Dürüst', { taraftar: -4, imaj: 1, move: true }, `${ad} transfer kapısını araladı`],
    ['Menajerim ilgileniyor, ben sahaya bakıyorum', 'Kaçamak', { imaj: -1 }]] },
  { id: 'milli', need: () => S.nat && S.nat.in, q: () => 'Milli formayı giymek nasıl bir duygu?', a: ad => [
    ['Ülkemi temsil etmek en büyük gururum', 'Samimi', { taraftar: 5, imaj: 3 }],
    ['Milli takımda daha çok süre istiyorum', 'İddialı', { imaj: -1, taraftar: 2 }, `${ad} milli takımda forma istiyor`],
    ['Hedefim büyük turnuvada gol atmak', 'İddialı', { taraftar: 4, smx: 0.01 }]] },
  { id: 'milliyok', need: () => S.nat && !S.nat.in && S.star >= 3, q: () => 'Bu formdasın ama milli takım seni çağırmıyor. Kırgın mısın?', a: ad => [
    ['Çalışmaya devam, sıram gelecek', 'Mütevazı', { imaj: 3 }],
    ['Milli takım hocası maç izlemiyor herhalde', 'Sert', { imaj: -5, taraftar: 4 }, `${ad} milli takım hocasına sert çıktı`],
    ['Kapıyı çalmaya devam edeceğim', 'Kararlı', { taraftar: 2, imaj: 1 }]] },
  { id: 'ozel', need: () => S.partner && S.partner.st >= 1, q: () => `Herkes ${S.partner.ad} ile ilişkinizi merak ediyor.`, a: ad => [
    ['Çok mutluyuz, hayatımın en güzel dönemi', 'Samimi', { partner: 6, imaj: 2, smx: 0.01 }, `${ad} aşkını ilan etti`],
    ['Özel hayatım bana kalsın', 'Ölçülü', { partner: -2, imaj: 1 }],
    ['Bir şey söylemek için henüz erken', 'Kaçamak', { partner: -7 }, `${ad} ilişkisine dair soruyu geçiştirdi`]] },
  { id: 'dugun', need: () => S.partner && S.partner.st === 2, tip: ['dergi', 'show', 'podcast'], q: () => 'Nişanlandınız! Düğün ne zaman?', a: ad => [
    ['Sezon bitince, herkesi davet edeceğiz', 'Samimi', { partner: 5, taraftar: 3, smx: 0.01 }, `${ad} düğün müjdesini verdi`],
    ['Tarihi ona bıraktım, ben sadece "evet" diyeceğim', 'Esprili', { partner: 4, smx: 0.015 }],
    ['Şimdilik futbola odaklıyım', 'Ölçülü', { partner: -5, hoca: 2 }]] },
  { id: 'bekar', need: () => !S.partner && S.age >= 19, tip: ['dergi', 'show', 'podcast'], q: () => 'Kalbin boş mu? Tribünlerden evlilik teklifleri geliyor.', a: ad => [
    ['Şu an tek aşkım futbol', 'Esprili', { taraftar: 3, smx: 0.01 }],
    ['Doğru kişiyi bekliyorum', 'Samimi', { imaj: 2 }],
    ['Takipte kalın', 'Esprili', { smx: 0.025, imaj: -1 }, `${ad}: "Takipte kalın"`]] },
  { id: 'luks', need: () => S.home >= 3 || S.cars.some(o => CM(o.mid).k >= 6), q: () => 'Evin ve arabaların çok konuşuluyor. Futbolcular fazla mı gösterişçi?', a: ad => [
    ['Çalıştım, kazandım, keyfini sürüyorum', 'Dürüst', { imaj: -3, smx: 0.015 }, `${ad}: "Kazandım, keyfini sürüyorum"`],
    ['Araba sadece araba, önemli olan saha', 'Mütevazı', { imaj: 2, hoca: 1 }],
    ['Gelirimin bir kısmını çocuklara ayırıyorum', 'Samimi', { imaj: 4, taraftar: 2 }]] },
  { id: 'para', need: () => S.star >= 3, q: () => 'Bu kadar para kazanmak seni değiştirdi mi?', a: ad => [
    ['Hâlâ mahalledeki çocuğum', 'Samimi', { taraftar: 5, imaj: 2 }],
    ['Elbette değiştirdi, kim değişmez ki?', 'Dürüst', { imaj: 1, smx: 0.005 }],
    ['Paranın lafı mı olur, kupaları konuşalım', 'İddialı', { taraftar: 3 }]] },
  { id: 'idol', q: () => 'Çocukken odanın duvarında kimin posteri vardı?', a: ad => [
    ['Mahalledeki ağabeyimin, ilk topumu o verdi', 'Samimi', { imaj: 2, taraftar: 2 }],
    ['Kendi posterimi asmayı hayal ediyordum', 'Esprili', { smx: 0.02, imaj: -1 }, `${ad}: "Kendi posterimi hayal ediyordum"`],
    ['Babamın, ilk hocam odur', 'Samimi', { imaj: 3 }]] },
  { id: 'taraftar', q: () => 'Taraftara bir mesajın var mı?', a: ad => [
    ['Bizi yalnız bırakmasınlar, sahada ölürüz', 'Coşkulu', { taraftar: 7 }],
    ['Sabırlı olsunlar, iyi şeyler geliyor', 'Ölçülü', { taraftar: 2, hoca: 2 }],
    ['Bu sezon şampiyon olacağız, söz', 'İddialı', { taraftar: 8, soz: 'sampiyon' }, `${ad} şampiyonluk sözü verdi`]] },
  { id: 'derbi', need: () => !!rpRakip(), q: () => `${rpRakip().ad} ile derbiler hakkında ne düşünüyorsun?`, a: ad => [
    ['Rakibe saygı duyuyoruz, sahada kazanan belli olur', 'Ölçülü', { imaj: 3 }],
    ['Bu şehir bizim, başka söze gerek yok', 'Sert', { taraftar: 8, imaj: -4 }, `${ad} derbi öncesi ortalığı ısıttı`],
    ['Derbide gol atacağım, yazın bunu', 'İddialı', { taraftar: 5, soz: 'gol' }, `${ad} derbide gol sözü verdi`]] },
  { id: 'kumar', need: () => (S.sabika || 0) > 0 || !!S.kzF, q: () => 'Kumarhanede görüntülendiğin iddiaları doğru mu?', a: ad => [
    ['Doğru, hata yaptım, bir daha olmayacak', 'Dürüst', { imaj: 3, hoca: 2 }, `${ad} hatasını kabul etti`],
    ['Hepsi yalan, iftira', 'Sert', { imaj: 1, yalan: 1 }, `${ad} kumar iddialarını yalanladı`],
    ['Yorum yapmayacağım', 'Kaçamak', { imaj: -2 }]] },
  { id: 'emekli', need: () => S.age >= 31, q: () => 'Futbolu bırakmayı düşünüyor musun?', a: ad => [
    ['Bacaklarım taşıdıkça oynayacağım', 'Kararlı', { taraftar: 4 }],
    ['Birkaç yılım kaldı, tadını çıkarıyorum', 'Samimi', { imaj: 2 }],
    ['Bıraktığımda teknik direktör olacağım', 'İddialı', { hoca: -2, smx: 0.01 }, `${ad} teknik direktörlük hayalini açıkladı`]] },
  { id: 'genc', need: () => S.age <= 19, q: () => 'Bu yaşta bu kadar ilgi başını döndürmüyor mu?', a: ad => [
    ['Ailem ayaklarımı yere bastırıyor', 'Mütevazı', { imaj: 3, hoca: 2 }],
    ['Biraz döndürüyor, yalan yok', 'Dürüst', { smx: 0.015, imaj: 1 }],
    ['İlgiye alışsınlar, daha çok konuşulacağım', 'İddialı', { taraftar: 3, hoca: -3 }, `${ad}: "Daha çok konuşulacağım"`]] },
  { id: 'sosyal', need: () => S.sm.t >= 50000, q: () => 'Sosyal medyada çok popülersin. Futbolu geri plana atıyor mu?', a: ad => [
    ['Telefon maç günü kapalı, söz', 'Kararlı', { hoca: 4 }],
    ['Takipçilerim benim ikinci ailem', 'Samimi', { smx: 0.03, hoca: -2 }],
    ['Paylaşımlarımı menajerim yapıyor', 'Esprili', { smx: 0.005, imaj: -1 }]] },
  { id: 'hakem', tip: ['tv', 'gazete'], need: () => (S.form || []).length > 0, q: () => 'Son maçta hakem kararları çok tartışıldı. Sen ne diyorsun?', a: ad => [
    ['Hakemler de insan, hata yapar', 'Ölçülü', { imaj: 2 }],
    ['Bu hakemlerle bu lig olmaz', 'Sert', { taraftar: 5, imaj: -4, para: -wage() }, `${ad} hakemleri hedef aldı, disipline sevk edildi`],
    ['Önce kendi hatalarımıza bakalım', 'Mütevazı', { hoca: 3 }]] },
  { id: 'soyunma', tip: ['podcast', 'show'], q: () => 'Soyunma odasının en komik ismi kim?', a: ad => [
    ['Kaptanımız, şakaları bitmez', 'Esprili', { takim: 5, smx: 0.01 }],
    ['Benim, herkes bana güler', 'Esprili', { takim: 3, smx: 0.02 }],
    ['Soyunma odasında olan orada kalır', 'Ölçülü', { takim: 3 }]] },
  { id: 'stil', tip: ['dergi'], q: () => 'Bu şıklığın arkasında kim var? Stilini kim belirliyor?', a: ad => [
    ['Kendim, aynanın karşısında saatler geçiriyorum', 'Esprili', { smx: 0.02 }],
    [S.partner ? `${S.partner.ad} seçiyor, ben giyiyorum` : 'Annem seçiyor, ben giyiyorum', 'Samimi', S.partner ? { partner: 5, imaj: 2 } : { imaj: 3 }],
    ['Futbolcu forma giyer, gerisi ayrıntı', 'Ölçülü', { imaj: 1 }]] },
  { id: 'sarki', tip: ['show'], q: () => 'Seyirciler senden bir şarkı istiyor!', a: ad => [
    ['Söylerim, ama sonuçtan ben sorumlu değilim', 'Esprili', { smx: 0.04, imaj: 2 }, `${ad} canlı yayında şarkı söyledi, sosyal medya yıkıldı`],
    ['Şarkı olmaz, top sektireyim', 'Esprili', { taraftar: 3, smx: 0.02 }],
    ['Ben futbolcuyum, şovmen değil', 'Sert', { imaj: -2 }]] },
  { id: 'hedef', q: () => 'Kariyerinin sonunda kendini nerede görüyorsun?', a: ad => [
    ['Avrupa\'nın en büyük kulübünde', 'İddialı', { imaj: 1, smx: 0.01, taraftar: -2 }],
    [`${club().ad} formasıyla efsane olarak`, 'Sadık', { taraftar: 6, sadik: 1 }, `${ad}: "Bu formayla efsane olacağım"`],
    ['Altın Top\'u kaldırırken', 'İddialı', { smx: 0.015, takim: -1 }, `${ad} Altın Top'u hedefliyor`]] },
  { id: 'kaptan', need: () => S.kadro === 4, q: () => 'Kaptan olarak takımı nasıl yönetiyorsun?', a: ad => [
    ['Önce dinliyorum, sonra konuşuyorum', 'Ölçülü', { takim: 5 }],
    ['Sahada en çok koşan ben olurum', 'Kararlı', { takim: 3, taraftar: 3 }],
    ['Bana uymayan kenarda oturur', 'Sert', { takim: -7, hoca: 2 }, `${ad}: "Bana uymayan kenarda oturur"`]] },
  { id: 'sakat', need: () => S.inj > 0, q: () => 'Sakatlıktan ne zaman dönüyorsun?', a: ad => [
    ['Erken dönmek için gece gündüz çalışıyorum', 'Kararlı', { taraftar: 3 }],
    ['Acele etmeyeceğim, sağlam döneceğim', 'Ölçülü', { hoca: 3 }],
    ['Gelecek hafta sahadayım', 'İddialı', { taraftar: 3, imaj: -1 }]] },
  { id: 'aile', need: () => S.fam.ev || S.kids > 0, q: () => 'Ailen bu başarıda nerede duruyor?', a: ad => [
    ['Her şeyimi onlara borçluyum', 'Samimi', { imaj: 4, taraftar: 2 }],
    ['İlk maaşımla anneme ev aldım', 'Samimi', S.fam.ev ? { imaj: 5, smx: 0.01 } : { imaj: 1, yalan: 1 }],
    ['Ailemi medyadan uzak tutuyorum', 'Ölçülü', { imaj: 2, partner: 2 }]] }
];
const RPTON = { 'Mütevazı': ['Başını salladı, not aldı.', '"Ayakları yere basıyor" diye fısıldadı.'], 'İddialı': ['Kaşlarını kaldırdı: "Bu manşet olur."', 'Kalemini hızla oynattı.'], 'Esprili': ['Kahkahayı bastı.', 'Gülmekten bir an toparlanamadı.'],
  'Sert': ['Bir an sessizlik oldu.', 'Gözlerini kırpıştırdı: "Bunu yazmamı istiyor musun?"'], 'Kaçamak': ['Pek tatmin olmadı.', '"Sorumu cevaplamadın ama" dedi.'], 'Samimi': ['Gözleri parladı: "Çok içten."', 'Sesi yumuşadı.'],
  'Dürüst': ['"Bu açık sözlülük az bulunur."', 'Saygıyla başını salladı.'], 'Ölçülü': ['"Diplomatik bir cevap."', 'Not aldı, devam etti.'], 'Sadık': ['"Taraftar bunu duymak istiyordu."'], 'Coşkulu': ['"Tribünler bunu sevecek."'], 'Kararlı': ['"Kararlılığın belli."'] };
const rpTepki = (tip, ton) => tip === 'tv' && /İddialı|Coşkulu|Sert/.test(ton) ? 'Stüdyoda uğultu yükseldi, yönetmen kamerayı sana çevirdi.' : tip === 'show' && ton === 'Esprili' ? 'Seyirciler gülmekten kırıldı, alkış koptu.' : pick(RPTON[ton] || ['Not aldı.']);
const rpToneCol = t => /Sert|Kaçamak/.test(t) ? 'var(--red)' : /İddialı|Coşkulu/.test(t) ? '#e08a00' : /Esprili/.test(t) ? '#3a78d8' : 'var(--acct)';

// Haftalık teklif üretimi
function rpTick(r) { const R0 = RP(), wi = rpWi();
  R0.of = R0.of.filter(o => o.son >= wi);
  if (R0.sadik && S.club !== R0.sadik.club) { if (wi - R0.sadik.wi <= 18) { haber(`${S.p.ad} ${S.p.soyad} "burada mutluyum" demişti: sözleri kısa sürede unutuldu`, -6); S.rel.taraftar = clamp(S.rel.taraftar - 4, 0, 100); } R0.sadik = null; }
  if (R0.yalan) { if (wi - R0.yalan > 20) R0.yalan = null; else if (Math.random() < 0.08) { R0.yalan = null; haber(`${S.p.ad} ${S.p.soyad} röportajda gerçeği söylemediği ortaya çıktı`, -8); S.rel.hoca = clamp(S.rel.hoca - 5, 0, 100); } }
  if (R0.of.length >= 2 || R0.cur) return;
  const first = !R0.cnt && !R0.of.length && (S.year > 1 || S.week >= 3);
  let p = 0.08 + 0.02 * S.star + (S.imaj - 50) / 600 + Math.min(0.1, S.sm.t / 1e7) + (r && r.rating >= 8 ? 0.15 : 0) + (r && r.stats && r.stats.gol >= 2 ? 0.1 : 0);
  if (!first && Math.random() > p) return;
  const ok = Object.keys(RPTT).filter(k => RPTT[k].need() && !R0.of.some(o => o.k === k));
  if (!ok.length) return;
  const k = first ? 'gazete' : (Math.random() < 0.55 ? ok[ok.length - 1] : pick(ok)), T = RPTT[k], YU = RPYER[S.u] && RPYER[S.u][k];
  R0.of.push({ id: 'r' + wi + Math.floor(Math.random() * 999), k, yer: pick(YU || T.yer), kim: S.u ? kisi(S.u, Math.floor(Math.random() * 1e6)) : pick(RPKIM), son: wi + 3, fee: Math.max(100, Math.round(wage() * T.fee / 10) * 10) });
}
// Röportajı başlat: sorular baştan seçilir ve metinleri sabitlenir, kayıt yarıda kalsa da aynı söyleşi sürer
function rpBasla(id) { const R0 = RP(), o = R0.of.find(x => x.id === id); if (!o) return false; const T = RPTT[o.k], ad = `${S.p.ad} ${S.p.soyad}`;
  const ok = RQ.filter(q => (!q.tip || q.tip.includes(o.k)) && (!q.need || q.need()));
  const fresh = ok.filter(q => !R0.son.includes(q.id)), pool = (fresh.length >= T.n ? fresh : ok).slice().sort(() => Math.random() - 0.5);
  const qs = pool.slice(0, T.n).map(q => ({ id: q.id, q: q.q(), a: q.a(ad).map(x => [x[0], x[1], Object.assign({}, x[2]), x[3] || null]) }));
  R0.son = R0.son.concat(qs.map(q => q.id)).slice(-10);
  R0.of = R0.of.filter(x => x.id !== id);
  const b = { hoca: S.rel.hoca, takim: S.rel.takim, taraftar: S.rel.taraftar, imaj: S.imaj, sm: S.sm.t, money: S.money, partner: S.partner ? S.partner.v : null };
  R0.cur = Object.assign({}, o, { qs, i: 0, log: [], pas: 0, b, man: [] });
  return true;
}
// Bir cevabın etkisini uygula. Röportaj türü etkiyi büyütür (canlı yayın en çok).
function rpCevap(j) { const R0 = RP(), C = R0.cur; if (!C || C.fin) return; const Q = C.qs[C.i], T = RPTT[C.k];
  if (j < 0) { C.pas++; S.imaj = clamp(S.imaj - 1, 0, 100); C.log.push({ q: Q.q, a: 'Bu soruya cevap vermeyeceğim', ton: 'Kaçamak', r: C.pas >= 2 ? `${C.kim} sabırsızlanmaya başladı.` : 'Bir sonraki soruya geçti.' }); }
  else { const x = Q.a[j], e = {}; for (const k in x[2]) e[k] = x[2][k];
    for (const k of ['hoca', 'takim', 'taraftar', 'imaj']) if (typeof e[k] === 'number') e[k] = Math.round(e[k] * (k === 'imaj' || k === 'taraftar' ? T.x : 1));
    const smx = e.smx || 0, soz = e.soz, sad = e.sadik, yal = e.yalan; delete e.smx; delete e.soz; delete e.sadik; delete e.yalan;
    const nt = apply2(e); if (nt) C.not = (C.not || '') + nt;
    if (smx) S.sm.t = Math.round(S.sm.t * (1 + smx * (C.k === 'podcast' ? 1.6 : 1)) + 100 * smx * 100);
    if (soz) S.soz = { tip: soz, y: S.year };
    if (sad) R0.sadik = { club: S.club, wi: rpWi() };
    if (yal) R0.yalan = rpWi();
    if (x[3]) C.man.push({ t: x[3], w: Math.abs(e.imaj || 0) + Math.abs(e.taraftar || 0) + Math.abs(e.hoca || 0), d: (e.imaj || 0) + ((e.taraftar || 0) > 0 ? 1 : 0) });
    C.log.push({ q: Q.q, a: x[0], ton: x[1], r: rpTepki(C.k, x[1]) }); }
  C.i++; if (C.i >= C.qs.length) rpBitir();
}
function rpBitir() { const R0 = RP(), C = R0.cur, T = RPTT[C.k], ad = `${S.p.ad} ${S.p.soyad}`;
  const fee = C.pas >= 2 ? Math.round(C.fee / 2) : C.fee; S.money += fee;
  S.sm.t = Math.round(S.sm.t * (1 + T.sm) + 50 * S.star);
  let m = C.man.slice().sort((a, b) => b.w - a.w)[0], head;
  if (m) { head = m.t; haber(m.t, clamp(m.d, -6, 6)); }
  else { const a0 = C.log.find(l => l.ton !== 'Kaçamak'); head = a0 ? `${C.yer} röportajında ${ad}: "${a0.a}"` : `${ad}, ${C.yer} röportajında suskun kaldı`; haber(head, a0 ? 1 : -2); }
  if (C.k === 'dergi') R0.kapak = (R0.kapak || 0) + 1;
  R0.cnt++; const b = C.b;
  C.fin = { fee, head, d: { hoca: S.rel.hoca - b.hoca, takim: S.rel.takim - b.takim, taraftar: S.rel.taraftar - b.taraftar, imaj: S.imaj - b.imaj, sm: S.sm.t - b.sm, partner: b.partner != null && S.partner ? S.partner.v - b.partner : 0 } };
  R0.gec.unshift({ k: C.k, yer: C.yer, head, w: `${S.year}. sezon · ${S.week}. hafta`, ad: S.p.ad + ' ' + S.p.soyad, club: S.club });
  R0.gec = R0.gec.slice(0, 12);
}
function rpCover(g, big) { const c = CLUBS[g.club] || club(), w = big ? 220 : 120, h = Math.round(w * 1.32), c1 = (c.c && c.c[0]) || '#333', c2 = (c.c && c.c[1]) || '#eee';
  return `<div style="position:relative;width:${w}px;height:${h}px;border-radius:${big ? 14 : 8}px;overflow:hidden;flex:none;background:linear-gradient(160deg,${c1},${c2});box-shadow:0 6px 18px rgba(0,0,0,.25)">
    <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.05) 40%,rgba(0,0,0,.65))"></div>
    <div style="position:absolute;left:0;right:0;top:${big ? 10 : 6}px;text-align:center;font-weight:900;letter-spacing:.08em;color:#fff;font-size:${big ? 34 : 19}px;font-family:Georgia,serif;text-shadow:0 2px 6px rgba(0,0,0,.4)">${esc(g.yer).toLocaleUpperCase('tr-TR')}</div>
    <div style="position:absolute;left:50%;top:${big ? 64 : 34}px;transform:translateX(-50%)">${kit(c, big ? 120 : 64)}</div>
    <div style="position:absolute;left:${big ? 12 : 7}px;right:${big ? 12 : 7}px;bottom:${big ? 12 : 7}px;color:#fff"><div style="font-weight:900;font-size:${big ? 22 : 12}px;line-height:1.05">${esc(g.ad)}</div><div style="font-size:${big ? 12 : 8}px;opacity:.9;margin-top:4px;line-height:1.25">${esc(g.head)}</div></div></div>`; }
// Ana sayfa bildirimi
function rpNote() { const R0 = RP(); if (R0.cur && !R0.cur.fin) return `<div class="card row" style="padding:12px 14px;outline:1.5px solid var(--acco)">${ic(RPTT[R0.cur.k].ic, 36)}<div style="flex:1"><div class="mic">Yarım kalan röportaj</div><b>${esc(R0.cur.yer)} · ${R0.cur.i + 1}. soru</b></div><button class="btn sm" data-a="rpdevam">Devam et</button></div>`;
  if (!R0.of.length) return ''; const o = R0.of[0];
  return `<div class="card row" style="padding:12px 14px;outline:1.5px solid var(--acco)">${ic(RPTT[o.k].ic, 36)}<div style="flex:1"><div class="mic">Röportaj teklifi${R0.of.length > 1 ? 'leri · ' + R0.of.length : ''}</div><b>${esc(o.yer)} · ${RPTT[o.k].ad}</b></div><button class="btn sm" data-a="rpbak">Bak</button></div>`; }
// Hayat > Sosyal bölümü
function rpSec() { const R0 = RP(), wi = rpWi();
  let h = `<div class="row"><h2>Röportajlar</h2><div class="sp"></div><span class="mic">${R0.cnt} röportaj</span></div>`;
  if (R0.cur && !R0.cur.fin) h += rpNote();
  if (R0.of.length) h += R0.of.map(o => { const T = RPTT[o.k], left = o.son - wi; return `<div class="card col" style="gap:10px"><div class="row">${icb(T.ic, 52)}<div style="flex:1"><div class="mic">${T.ad}</div><b style="font-size:16px">${esc(o.yer)}</b><br><small style="color:var(--dim)">Muhabir ${esc(o.kim)} · ${T.n} soru · ${left <= 0 ? 'son hafta' : left + ' hafta içinde'}</small></div></div>
      <small style="color:var(--dim)">${T.d}.${o.k === 'tv' ? ' Cevapların etkisi daha büyük olur.' : o.k === 'podcast' ? ' Takipçin hızla artar.' : o.k === 'dergi' ? ' Kapak olursun.' : ''}</small>
      <div class="row" style="gap:8px"><button class="btn sm ghost" style="flex:1" data-a="rpred" data-v="${o.id}">Geri çevir</button><button class="btn sm" style="flex:1.4" data-a="rpkabul" data-v="${o.id}">Kabul et · ${TL(o.fee)}</button></div></div>`; }).join('');
  else if (!R0.cur || R0.cur.fin) h += `<div class="card row" style="padding:12px 14px">${ic('mikrofon', 34)}<small style="color:var(--dim);flex:1">Şu an teklif yok. İyi maçlar, yıldızın ve imajın yükseldikçe gazeteler, podcastler, televizyonlar ve dergiler seni arar.</small></div>`;
  const kap = R0.gec.filter(g => g.k === 'dergi');
  if (kap.length) h += `<div class="mic">Dergi kapakların</div><div class="row" style="gap:10px;overflow-x:auto;padding-bottom:4px;flex:none;align-items:flex-start">${kap.map(g => rpCover(g, false)).join('')}</div>`;
  if (R0.gec.length) h += `<div class="mic">Geçmiş röportajlar</div>` + R0.gec.slice(0, 5).map(g => `<div class="card row" style="padding:10px 14px">${ic(RPTT[g.k].ic, 28)}<div style="flex:1;min-width:0"><b style="font-size:13px">${esc(g.yer)}</b><br><small style="color:var(--dim)">${esc(g.head)}</small></div><small style="color:var(--dim);text-align:right;flex:none">${g.w.replace(' · ', '<br>')}</small></div>`).join('');
  return h; }
// Röportaj ekranı
function rpView() { const R0 = RP(), C = R0.cur; if (!C) return V.hub(); const T = RPTT[C.k];
  const bub = (t, me, ton) => `<div style="align-self:${me ? 'flex-end' : 'flex-start'};max-width:84%;background:${me ? 'var(--acc)' : 'var(--card)'};color:${me ? 'var(--ink)' : 'var(--txt)'};padding:11px 14px;border-radius:${me ? '18px 18px 4px 18px' : '18px 18px 18px 4px'};font-size:15px;line-height:1.4;box-shadow:var(--sh)">${ton ? `<div style="font-size:10px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;opacity:.65;margin-bottom:3px">${ton}</div>` : ''}${t}</div>`;
  const nt = (t) => `<small style="align-self:flex-start;color:var(--dim);font-style:italic;padding:0 6px">${t}</small>`;
  let h = `<div class="scr" id="rpscr"><div class="row">${icb(T.ic, 52)}<div style="flex:1"><div class="mic">${T.ad}</div><b style="font-size:18px">${esc(C.yer)}</b><br><small style="color:var(--dim)">${esc(C.kim)} soruyor</small></div>${C.k === 'tv' || C.k === 'show' ? '<span class="mic" style="color:#fff;background:var(--red);padding:4px 8px;border-radius:8px">Canlı</span>' : ''}</div>
    <div class="steps">${C.qs.map((_, i) => `<i class="${i < C.i || C.fin ? 'on' : ''}"></i>`).join('')}</div>`;
  if (!C.log.length) h += nt(T.d + '.');
  C.log.forEach(l => { h += bub(esc(l.q), false) + bub(esc(l.a), true, l.ton) + nt(esc(l.r)); });
  if (!C.fin) { const Q = C.qs[C.i];
    h += bub(esc(Q.q), false) + `<div class="col" style="margin-top:6px">${Q.a.map((x, j) => `<button class="btn ghost" style="height:auto;padding:12px 16px;text-align:left;line-height:1.3;display:flex;flex-direction:column;align-items:flex-start;gap:3px" data-a="rpcev" data-v="${j}"><span style="font-size:10px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:${rpToneCol(x[1])}">${x[1]}</span><span style="font-size:15px">${esc(x[0])}</span></button>`).join('')}
      <button class="btn ghost sm" style="width:100%;opacity:.8" data-a="rpcev" data-v="-1">Bu soruya cevap verme</button></div>`; }
  else { const F = C.fin, d = F.d, sg = v => (v > 0 ? '+' : '') + v, row = (n, v, f) => v ? `<div class="kv"><span>${n}</span><b style="color:${v > 0 ? 'var(--acct)' : 'var(--red)'}">${f ? f(v) : sg(v)}</b></div>` : '';
    h += `${C.k === 'dergi' ? `<div class="row" style="justify-content:center;margin-top:8px">${rpCover({ yer: C.yer, ad: S.p.ad + ' ' + S.p.soyad, head: F.head, club: S.club }, true)}</div>` : ''}
      <div class="card col" style="gap:4px;margin-top:6px"><div class="row">${ic('gazete', 40)}<div style="flex:1"><div class="mic">Ertesi günün manşeti</div><b style="font-size:16px;line-height:1.3">${esc(F.head)}</b></div></div>
        <div class="kv" style="margin-top:8px"><span>Ücret</span><b>${TL(F.fee)}${C.pas >= 2 ? ' (yarısı, çok soru geçtin)' : ''}</b></div>${row('Takipçi', d.sm, v => '+' + SMF(Math.max(0, v)))}${row('İmaj', d.imaj)}${row('Taraftar', d.taraftar)}${row('Hoca', d.hoca)}${row('Takım', d.takim)}${row('İlişki', d.partner)}
        ${S.soz && S.soz.y === S.year ? `<small style="color:var(--dim);margin-top:6px">Sözün var: ${SOZ[S.soz.tip]}.</small>` : ''}${R0.yalan === rpWi() ? '<small style="color:var(--red);margin-top:6px">Doğruyu söylemedin. Ortaya çıkarsa manşet olursun.</small>' : ''}${C.not ? `<small style="color:var(--dim)">${C.not.slice(3)}</small>` : ''}</div>
      <button class="btn" data-a="rpbit">Tamam</button>`; }
  return h + '</div>'; }

// ---------- TRANSFER İSTEKLERİ ----------
// İstediğin ülkenin istediği liginden en çok 3 kulübü hedef listene alırsın. Menajerin (ya da bir aracı) kulüple görüşür.
// Kulübün ilgisi; yeteneğin, yıldızın, formun, yaşın ve kulübün gücüne göre değişir. Cevap bir hafta sonra gelir;
// transfer dönemi kapalıysa (yaz: 1–3. hafta, ocak: 9–11. hafta) kulüp dönem açılınca döner.
const TWMAX = 3;
const TW = () => S.tw || (S.tw = { list: [], q: [], u: S.u, t: S.tier });
const twWi = () => S.year * 18 + S.week;
const twOpen = (w) => { w = w == null ? S.week : w; return w <= 3 || (w >= 9 && w <= 11); };
const twNextOpen = () => twOpen() ? twWi() : S.week < 9 ? S.year * 18 + 9 : (S.year + 1) * 18 + 1;
const twPencere = () => twOpen() ? (S.week <= 3 ? 'Yaz transfer dönemi açık' : 'Ocak transfer dönemi açık') : S.week < 9 ? `Dönem kapalı · Ocak dönemi ${9 - S.week} hafta sonra` : `Dönem kapalı · Yaz dönemi sezon bitince`;
// Kulüp gücü, bulunduğu lige göre (ligler her sezon değişir)
const twPow = i => { const lc = locate(i); return POW(CLUBS[i], lc[1]); };
// Oyuncunun piyasadaki değeri ile kulübün seviyesini karşılaştır: 0..1 olasılık
function twP(i, mode) { return twP2(i, mode); }
const twEt = p => p >= 0.6 ? ['Gerçekçi', 'var(--acct)'] : p >= 0.3 ? ['Mümkün', '#3a78d8'] : p >= 0.1 ? ['Zor', '#e08a00'] : ['Hayal', 'var(--red)'];
const twZam = i => { const d = twPow(i) - POW(club(), S.tier), lc = locate(i); return clamp(1.25 + d / 60 + (PAYX[lc[0]] - PAYX[S.u]) * 0.4, 1.1, 2.2); };
const twAraci = () => Math.round(1000 * TIERX[S.tier] * PAYX[S.u] / 100) * 100;
const twQ = i => TW().q.find(x => x.c === i && x.y === S.year);
// Haftalık: cevabı gelen görüşme var mı?
function twDue() { const T = TW(), wi = twWi(); return T.q.find(x => !x.done && x.due <= wi && twOpen()); }
function twEv() { const T = TW(), x = twDue(); if (!x) return null; x.done = true; const nc = CLUBS[x.c], lc = locate(x.c);
  if (x.c === S.club) return null;
  if (Math.random() < x.p) { x.ok = true; const z = twZam(x.c);
    return { t: `${nc.ad} menajerinle anlaştı ve seni kadrosuna katmak istiyor (${COUNTRY[lc[0]].ad} · ${COUNTRY[lc[0]].ligs[lc[1]]}). Maaşı, süreyi ve şartları masada konuşacaksınız.`, o: [['Masaya otur', {}], [`${club().ad}'da kal`, { takim: 4, taraftar: 4 }]], tr: nc.i, trx: z, tw: true }; }
  x.ok = false; return { t: `${nc.ad} şimdilik ilgilenmiyor. Menajerin: "${x.p < 0.15 ? 'Henüz o seviyede görmüyorlar, biraz daha gelişmen lazım.' : 'Kadroları dolu, ilerde tekrar deneriz.'}"`, o: [['Anladım', {}]], twNo: true }; }
// Kulübün kendi teklifleri hedef listedeki kulüplere kayar
function twPrefer(def) { const T = TW(); const ok = T.list.filter(i => i !== S.club).map(i => [i, twP(i)]).filter(([, p]) => p >= 0.25).sort((a, b) => b[1] - a[1]);
  for (const [i, p] of ok) if (Math.random() < p * 0.6) return i; return def; }
function twAsk(i, mode) { const T = TW(), wi = twWi();
  if (i === S.club) return 'Zaten bu kulüptesin';
  if (twQ(i)) return 'Bu kulüple bu sezon zaten görüştün';
  if (T.q.some(x => !x.done)) return 'Menajerin önce süren görüşmeyi bitirsin';
  const fee = S.staff.menajer > 0 ? 0 : twAraci(); if (S.money < fee) return 'Aracı ücreti için paran yetmiyor';
  S.money -= fee; const p = twP(i, mode), due = Math.max(wi + 1, twNextOpen());
  T.q.push({ c: i, y: S.year, p, due, mode, done: false });
  if (mode === 'sizdir') { S.rel.taraftar = clamp(S.rel.taraftar - 6, 0, 100); S.rel.hoca = clamp(S.rel.hoca - 5, 0, 100); haber(`${S.p.ad} ${S.p.soyad}, ${CLUBS[i].ad} ile görüşüyor`, -2); }
  return ''; }
function twNote() { if (S.masa) return `<div class="card row" style="padding:12px 14px;outline:1.5px solid var(--acco)">${badge(CLUBS[S.masa.c], 36)}<div style="flex:1"><div class="mic">Sözleşme masası</div><b>${CLUBS[S.masa.c].ad} seni bekliyor</b></div><button class="btn sm" data-a="go" data-v="masa">Masaya dön</button></div>`; if (!twOpen()) return ''; const T = TW(), x = T.q.find(q => !q.done);
  return `<div class="card row" style="padding:12px 14px">${ic('transfer', 36)}<div style="flex:1"><div class="mic">${twPencere()}</div><b>${x ? CLUBS[x.c].ad + ' ile görüşülüyor' : T.list.length ? 'Hedef listende ' + T.list.length + ' kulüp var' : 'Gitmek istediğin kulübü seç'}</b></div><button class="btn sm ${x ? 'ghost' : ''}" data-a="go" data-v="transfer">Transfer</button></div>`; }
function twView() { const T = TW(), wi = twWi(), cur = T.q.find(x => !x.done);
  if (T.u == null) { T.u = S.u; T.t = S.tier; }
  const chip = (p) => { const [n, c] = twEt(p); return `<span style="font-size:11px;font-weight:800;color:${c};white-space:nowrap">${n} · %${Math.round(p * 100)}</span>`; };
  const lgAd = i => { const lc = locate(i); return `${COUNTRY[lc[0]].ad} · ${COUNTRY[lc[0]].ligs[lc[1]]}`; };
  let h = `<div class="scr">${head('Transfer', twPencere(), 'transfer')}
    <div class="card col" style="gap:6px"><div class="row">${badge(club(), 44)}<div style="flex:1"><div class="mic">Şu anki kulübün</div><b>${club().ad}</b><br><small style="color:var(--dim)">${lig()} · güç ${POW(club(), S.tier)}</small></div><div style="text-align:right"><div class="mic">Senin gücün</div><b style="font-size:20px">${overall()}</b></div></div>
      <small style="color:var(--dim)">${S.staff.menajer > 0 ? 'Menajerin görüşmeleri ücretsiz yapar ve kulüplerin ilgisini artırır.' : `Menajerin yok: her görüşme için aracı ücreti ${TL(twAraci())}. Menajer tutarsan ilgi artar.`} Bir kulüple sezonda bir kez görüşebilirsin.</small></div>${twFakH()}
    <div class="row"><h2>Hedef kulüplerim</h2><div class="sp"></div><span class="mic">${T.list.length}/${TWMAX}</span></div>`;
  if (!T.list.length) h += `<div class="card row" style="padding:12px 14px">${ic('transfer', 34)}<small style="color:var(--dim);flex:1">Aşağıdan ülke ve lig seç, gitmek istediğin kulübü ☆ ile listene ekle.</small></div>`;
  T.list.forEach(i => { const c = CLUBS[i], q = twQ(i), p = twP(i);
    const st = q ? (q.done ? (q.ok ? 'Teklif geldi' : 'Bu sezon reddetti') : `Görüşülüyor · cevap ${q.due - wi <= 1 ? 'bu hafta' : (q.due - wi) + ' hafta sonra'}`) : '';
    h += `<div class="card col" style="gap:10px"><div class="row">${badge(c, 46)}<div style="flex:1;min-width:0"><b style="font-size:16px">${c.ad}</b><br><small style="color:var(--dim)">${lgAd(i)} · güç ${twPow(i)}</small></div><div style="text-align:right">${chip(p)}<br><small style="color:var(--dim)">ücret +%${Math.round((twZam(i) - 1) * 100)}</small></div></div>
      ${st ? `<small style="font-weight:700;color:${q.done && !q.ok ? 'var(--red)' : 'var(--acct)'}">${st}</small>` : ''}
      <div class="row" style="gap:8px"><button class="btn ghost sm" style="flex:none" data-a="twdel" data-v="${i}">Çıkar</button>${q ? '' : `<button class="btn ghost sm" style="flex:1" data-a="twask" data-v="${i}" data-k="sizdir" ${cur ? 'disabled' : ''}>Basına sızdır</button><button class="btn sm" style="flex:1.2" data-a="twask" data-v="${i}" data-k="gizli" ${cur ? 'disabled' : ''}>Görüştür</button>`}</div></div>`; });
  if (T.list.length) h += `<small style="color:var(--dim)">Görüştür: sessizce, menajer aracılığıyla. Basına sızdır: kulübün ilgisi artar ama hocan ve taraftarın kırılır.${cur ? ' Süren görüşme bitmeden yenisine başlanmaz.' : ''}</small>`;
  h += `<div class="row"><h2>Kulüpler</h2></div><div class="chips">${COUNTRY.map((k, u) => `<div class="chip ${T.u === u ? 'on' : ''}" data-a="twu" data-v="${u}">${k.ad}</div>`).join('')}</div>
    <div class="tabs">${COUNTRY[T.u].ligs.map((n, t) => `<div class="${T.t === t ? 'on' : ''}" data-a="twt" data-v="${t}">${n}</div>`).join('')}</div>`;
  const ids = S.lg[T.u][T.t].slice().sort((a, b) => CLUBS[b].guc - CLUBS[a].guc);
  h += `<div class="card" style="padding:4px 12px">${ids.map(i => { const c = CLUBS[i], me = i === S.club, on = T.list.includes(i), p = twP(i);
    return `<div class="row" style="padding:9px 0;border-top:1px solid var(--line)">${badge(c, 32)}<div style="flex:1;min-width:0"><b style="font-size:14px">${c.ad}</b><br><small style="color:var(--dim)">güç ${twPow(i)}</small></div>${me ? '<span class="mic">Kulübün</span>' : `${chip(p)}<button class="btn ${on ? '' : 'ghost'} sm" style="flex:none;width:44px;padding:0;font-size:18px" data-a="twadd" data-v="${i}" aria-label="${on ? 'Listeden çıkar' : 'Listeye ekle'}">${on ? '★' : '☆'}</button>`}</div>`; }).join('')}</div>`;
  const past = T.q.filter(x => x.done).slice(-4).reverse();
  if (past.length) h += `<div class="mic">Son görüşmeler</div>` + past.map(x => `<div class="card row" style="padding:10px 14px">${badge(CLUBS[x.c], 28)}<b style="flex:1;font-size:13px">${CLUBS[x.c].ad}</b><small style="color:${x.ok ? 'var(--acct)' : 'var(--red)'};font-weight:700">${x.ok ? 'Teklif geldi' : 'Reddetti'} · ${x.y}. sezon</small></div>`).join('');
  return h + '</div>'; }

// ---------- KULÜPLERİN GÖZÜNDEN SEN ve SÖZLEŞME MASASI ----------
// Kulüpler seni yeteneğine, formuna, sezon istatistiklerine, yıldızına, imajına, disiplinine, yaşına, kadrodaki yerine
// ve sözleşmenin ne kadar sürdüğüne bakarak değerlendirir. Güçlü kulüp daha fazlasını ister.
const KON = () => S.kon || (S.kon = { bit: S.year + 1 });
function twFak() { const f = [], add = (ad, v, d) => f.push({ ad, v: Math.round(v * 10) / 10, d });
  add('Yetenek', overall(), `Genel ${overall()}`);
  const avg = rpForm(); if (avg) add('Form', (avg - 6.5) * 6, `Son maç ortalaman ${avg.toFixed(1)}`);
  const ex = { Forvet: 0.5, Kanat: 0.35, 'Orta saha': 0.25 }[S.p.mevki] || 0.35, m = S.st.mac;
  if (m >= 3) { const r = (S.st.gol + S.st.asist * 0.7) / m; add('Bu sezonki sayıların', clamp((r / ex - 1) * 6, -6, 9), `${S.st.gol} gol, ${S.st.asist} asist / ${m} maç`); }
  add('Yıldız', S.star * 4, `${S.star} yıldız`);
  if (S.imaj !== 50) add('İmaj', (S.imaj - 50) / 10, `Kamuoyu imajın ${S.imaj}`);
  let dis = 0; const dt = [];
  if (S.cy) { dis -= S.cy * 1.5; dt.push(`${S.cy} sarı kart`); }
  if (S.kd > 0) { dis -= 6; dt.push('kadro dışı'); }
  if (S.sabika) { dis -= 15; dt.push('şike sicili'); }
  if (S.kzF && S.year * 18 + S.week - S.kzF < 18) { dis -= 5; dt.push('kumar haberleri'); }
  if ((S.alk || 0) > 50) { dis -= 3; dt.push('gece hayatı'); }
  if (S.rel.hoca >= 70) { dis += 2; dt.push('hocanın güveni'); }
  if (S.rel.takim >= 70) { dis += 1; dt.push('soyunma odasında sevilen'); }
  if (dis) add('Davranışların', dis, dt.join(', '));
  if (S.age <= 21) add('Yaş', 4, `${S.age} yaşında, gelecek vaat ediyorsun`); else if (S.age >= 31) add('Yaş', -(S.age - 30) * 3, `${S.age} yaşındasın`);
  if (S.kadro >= 3) add('Kadrodaki yerin', 3, KADRO[S.kadro]); else if (S.kadro <= 1) add('Kadrodaki yerin', -3, KADRO[S.kadro]);
  const kal = KON().bit - S.year; if (kal >= 1) add('Sözleşmen', -4 * kal, `${kal} sezon daha sürüyor, kulübün bonservis ister`);
  return f; }
const twMe = () => twFak().reduce((a, x) => a + x.v, 0);
// p hesabı artık bu dökümden gelir (eski twP'nin yerine)
function twP2(i, mode) { const lc = locate(i), P = twPow(i); let p = 0.5 + (twMe() - P) / 28;
  if (lc[0] !== S.u && S.star < 3) p -= 0.1;
  if (S.staff.menajer > 0) p += 0.1;
  if (mode === 'sizdir') p += 0.12;
  return clamp(p, 0.02, 0.92); }
function twFakH() { const f = twFak(); return `<div class="card col" style="gap:6px"><div class="mic">Kulüpler seni nasıl görüyor</div>${f.map(x => `<div class="row" style="gap:8px"><div style="flex:1;min-width:0"><b style="font-size:13px">${x.ad}</b><br><small style="color:var(--dim)">${esc(x.d)}</small></div><b style="font-size:14px;color:${x.v > 0 ? 'var(--acct)' : x.v < 0 ? 'var(--red)' : 'var(--dim)'}">${x.v > 0 ? '+' : ''}${x.v.toLocaleString('tr-TR')}</b></div>`).join('')}
  <div class="kv"><span>Toplam değerin</span><b>${Math.round(twMe())}</b></div><small style="color:var(--dim)">Kulübün gücü bu sayıya ne kadar yakınsa ilgisi o kadar yüksek. Disiplinsizlik, şike, kumar ve kadro dışı kalmak değerini düşürür.</small></div>`; }

// ----- Sözleşme masası -----
const MROL = ['Kulübün kararı', 'İlk 11 garantisi'], MIMZA = [0, 5, 15], MSURE = [1, 2, 3, 4];
function masaAc(e) { const i = e.tr, lc = locate(i), P = twPow(i), p = twP2(i), me = twMe(), z0 = e.trx || twZam(i);
  const rol = me >= P + 6 ? 2 : me >= P - 4 ? 1 : 0, men = S.staff.menajer > 0;
  S.masa = { c: i, u: lc[0], t: lc[1], ocak: !!e.ocak, tw: !!e.tw,
    z0: Math.round(z0 * 100) / 100, zmax: Math.round(z0 * (1.12 + p * 0.38 + (men ? 0.05 : 0)) * 100) / 100, rol, p,
    sure0: S.age >= 30 ? 2 : 3, sabir: men ? 120 : 100, tur: 0,
    d: { z: Math.round(z0 * 100) / 100, sure: S.age >= 30 ? 2 : 3, rol: 0, imza: 0, prim: 0 }, msg: '', karsi: null };
  view = 'masa'; }
const mWage = (z, rol) => { const M = S.masa; return Math.round(S.ucret * z * TIERX[M.t] * PAYX[M.u] * KDX[rol] * (S.staff.menajer > 0 ? 1.2 : 1)); };
const mRol = d => d.rol ? Math.max(2, S.masa.rol) : S.masa.rol;
// Kulübün gözünde talebinin bedeli: 1'in altı kabul, biraz üstü karşı teklif, çok üstü sabrı tüketir
function mCost(d) { const M = S.masa; let c = (d.z - 1) / Math.max(0.05, M.zmax - 1);
  if (d.rol && M.rol < 2) c += M.rol === 1 ? 0.18 : 0.4;
  c += [0, 0.08, 0.22][d.imza] || 0;
  if (d.prim) c += 0.1;
  if (S.age <= 24 && d.sure <= 1) c += 0.12; if (S.age >= 30 && d.sure >= 4) c += 0.2; if (S.age >= 30 && d.sure === 3) c += 0.08;
  return c; }
function mSun() { const M = S.masa, d = M.d, c = mCost(d), C = CLUBS[M.c]; M.tur++;
  if (c <= 1) { M.ok = true; M.msg = `${C.ad}: "Anlaştık. Kalemler masada."`; return; }
  const over = c - 1; M.sabir -= 22 + over * 120;
  if (M.sabir <= 0) { M.yok = true; M.msg = `${C.ad} masadan kalktı: "Bu şartlarla olmaz."`; return; }
  if (over <= 0.35) { // maaşı kısıp gerisini kabul eden karşı teklif
    const rest = c - (d.z - 1) / Math.max(0.05, M.zmax - 1), zz = Math.max(M.z0, 1 + (M.zmax - 1) * Math.max(0, 1 - rest));
    M.karsi = Object.assign({}, d, { z: Math.round(zz * 100) / 100 });
    M.msg = `${C.ad}: "Diğer şartların olur ama maaşta bu kadar çıkamayız. Maç başı ${TL(mWage(M.karsi.z, mRol(M.karsi)))} verebiliriz."`;
    if (mCost(M.karsi) > 1) { M.karsi = Object.assign({}, d, { z: M.z0, rol: 0, imza: 0, prim: 0 }); M.msg = `${C.ad}: "İlk teklifimizin arkasındayız: maç başı ${TL(mWage(M.z0, M.rol))}, ek şart yok."`; }
    return; }
  M.karsi = null; M.msg = `${C.ad}: "Bu talepler çok yüksek. Yeniden düşün."`; }
function mImza() { const M = S.masa, d = M.ok ? M.d : M.karsi || { z: M.z0, sure: M.sure0, rol: 0, imza: 0, prim: 0 };
  const i = M.c; histPush(S.week > 1 ? 'Sezon ortasında ayrıldı' : '');
  S.club = i; { const lc = locate(S.club); if (lc[0] !== S.u || lc[1] !== S.tier) { S.u = lc[0]; S.tier = lc[1]; S.table = newTable(S.lg, S.u, S.tier); S.cup = { alive: true, r: 0, w: 0 }; S.kar.tepe = Math.max(S.kar.tepe, S.tier); S.gk = {}; } }
  S.sp = null; S.clubMac = 0; S.kadro = mRol(d); S.ucret = Math.round(S.ucret * d.z); if (d.prim) S.gol = Math.round(S.gol * 1.5);
  const imza = Math.round(S.ucret * MIMZA[d.imza] * TIERX[S.tier] * PAYX[S.u]); S.money += imza;
  S.kon = { bit: S.year + d.sure - 1 }; setSeasonGoal(); S.rel.hoca = d.rol ? 35 : 40; S.rel.takim = 35; S.rol = 'Yeni transfer';
  pickNext(); nextSpecial(); const T = TW(); T.list = T.list.filter(x => x !== S.club); T.q = T.q.slice(-20); T.u = S.u; T.t = S.tier;
  haber(`${S.p.ad} ${S.p.soyad} ${club().ad} ile ${d.sure} yıllık sözleşme imzaladı`, 2);
  S.masa = null; return imza; }
function masaView() { const M = S.masa; if (!M) return V.hub(); const C = CLUBS[M.c], d = M.d, men = S.staff.menajer > 0;
  const ch = (k, arr, lbl) => `<div class="row" style="gap:6px">${arr.map((x, j) => `<button class="btn sm ${d[k] === (k === 'sure' ? x : j) ? '' : 'ghost'}" style="flex:1;padding:0 4px;font-size:12px" data-a="mset" data-k="${k}" data-v="${k === 'sure' ? x : j}">${lbl(x, j)}</button>`).join('')}</div>`;
  const cur = wage(), w = mWage(d.z, mRol(d)), done = M.ok || M.yok;
  let h = `<div class="scr"><div class="row"><span class="mic">${M.ocak ? 'Ocak transfer dönemi' : 'Transfer'} · Sözleşme masası</span></div>
    <div class="card col" style="gap:8px"><div class="row">${badge(C, 54)}<div style="flex:1"><b style="font-size:18px">${C.ad}</b><br><small style="color:var(--dim)">${COUNTRY[M.u].ad} · ${COUNTRY[M.u].ligs[M.t]} · güç ${POW(C, M.t)}</small></div>${kit(C, 48)}</div>
      <div class="mic" style="margin-top:4px">Kulübün ilk teklifi</div>
      <div class="kv"><span>Maç başı</span><b>${TL(mWage(M.z0, M.rol))} <small style="color:var(--dim)">(şu an ${TL(cur)})</small></b></div><div class="kv"><span>Süre</span><b>${M.sure0} sezon</b></div><div class="kv"><span>Rolün</span><b>${KADRO[M.rol]}</b></div><div class="kv"><span>İmza parası</span><b>Yok</b></div></div>
    <div class="card col" style="gap:6px"><div class="row"><span class="mic" style="flex:1">Kulübün sabrı</span><small style="color:var(--dim)">${men ? 'Menajerin masada' : 'Menajerin yok, tek başınasın'}</small></div>${bar(clamp(M.sabir, 0, 100), M.sabir > 40)}
      ${M.msg ? `<p style="color:var(--txt);font-weight:600;margin-top:4px">${esc(M.msg)}</p>` : `<small style="color:var(--dim)">Talebini hazırla. Çok yüklenirsen kulübün sabrı tükenir ve masadan kalkar.</small>`}</div>`;
  if (!done) h += `<div class="row"><h2>Taleplerin</h2></div>
    <div class="card col" style="gap:10px"><div class="mic">Maaş beklentin</div>
      <div class="row"><button class="btn ghost sm" style="flex:none;width:52px" data-a="mz" data-v="-5">−</button><div style="flex:1;text-align:center"><b style="font-size:22px">${TL(w)}</b><br><small style="color:var(--dim)">maç başı · şu ankinden %${Math.round((w / cur - 1) * 100)} ${w >= cur ? 'fazla' : 'az'}</small></div><button class="btn ghost sm" style="flex:none;width:52px" data-a="mz" data-v="5">+</button></div>
      <div class="mic">Sözleşme süresi</div>${ch('sure', MSURE, x => x + ' sezon')}
      <div class="mic">Rol</div>${ch('rol', MROL, x => x)}
      <div class="mic">İmza parası</div>${ch('imza', MIMZA, (x, j) => ['Yok', 'Az · ' + NUM(Math.round(S.ucret * d.z * x * TIERX[M.t] * PAYX[M.u])), 'Çok · ' + NUM(Math.round(S.ucret * d.z * x * TIERX[M.t] * PAYX[M.u]))][j])}
      <div class="mic">Gol primi</div>${ch('prim', ['Normal', 'Yüksek (+%50)'], x => x)}</div>
    ${M.karsi ? `<button class="btn" data-a="mkarsi">Karşı teklifi kabul et · ${TL(mWage(M.karsi.z, mRol(M.karsi)))}</button>` : ''}
    <button class="btn ${M.karsi ? 'ghost' : ''}" data-a="msun">Talebini sun</button>
    <div class="row" style="gap:8px"><button class="btn ghost sm" style="flex:1" data-a="milk">İlk teklifi imzala</button><button class="btn ghost sm" style="flex:1" data-a="mkalk">Masadan kalk</button></div>`;
  else if (M.ok) h += `<div class="card col" style="gap:2px"><div class="mic">Anlaşma</div><div class="kv"><span>Maç başı</span><b>${TL(w)}</b></div><div class="kv"><span>Süre</span><b>${d.sure} sezon</b></div><div class="kv"><span>Rol</span><b>${KADRO[mRol(d)]}</b></div><div class="kv"><span>İmza parası</span><b>${d.imza ? TL(Math.round(S.ucret * d.z * MIMZA[d.imza] * TIERX[M.t] * PAYX[M.u])) : 'Yok'}</b></div><div class="kv"><span>Gol primi</span><b>${d.prim ? 'Yüksek' : 'Normal'}</b></div></div><button class="btn" data-a="mimza">İmzala</button>`;
  else h += `<button class="btn" data-a="mson">${club().ad}'da devam</button>`;
  return h + '</div>'; }

// ---------- ÇEVRİMDIŞI OYUN ve KAYIT TAŞIMA ----------
// Oyun internet sitesinden (Ana Ekran simgesiyle) açıldığında bütün dosyalar telefona iner; sonra internetsiz açılır.
// Claude içindeki önizleme servis çalışanına izin vermez; orada nasıl yapılacağı yazılır ve kayıt kodla taşınır.
const OFFURL = 'https://burakyai.github.io/-lk-Onbir/';
const OFF = { st: 'bak', i: 0, n: 0, m: '' };
const inFrame = (() => { try { return window.self !== window.top; } catch (e) { return true; } })();
const isIOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const standalone = !!(window.navigator.standalone || (window.matchMedia && matchMedia('(display-mode: standalone)').matches));
function offDraw() { const el = document.getElementById('offc'); if (el) el.outerHTML = offCard(); }
function offInit() {
  if (isApp()) { OFF.st = 'app'; return; }
  if (inFrame || !('serviceWorker' in navigator) || !window.isSecureContext) { OFF.st = 'yok'; return; }
  try {
    navigator.serviceWorker.addEventListener('message', e => { const d = e.data || {};
      if (d.t === 'p') { OFF.st = d.i >= d.n ? 'hazir' : 'iner'; OFF.i = d.i; OFF.n = d.n; }
      else if (d.t === 'ok') { OFF.st = 'hazir'; OFF.n = d.n; }
      else if (d.t === 'err') { OFF.st = 'hata'; OFF.m = d.m; }
      offDraw(); });
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(() => navigator.serviceWorker.ready).then(r => { if (r.active) r.active.postMessage({ t: 'durum' }); })
      .catch(e => { OFF.st = 'yok'; offDraw(); });
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  } catch (e) { OFF.st = 'yok'; }
}
function offCard() { if (isApp()) return ''; let b = '';
  if (OFF.st === 'yok') b = inFrame
    ? `<small style="color:var(--dim)">Claude içindeki önizleme internetsiz çalışamaz. Uçakta oynamak için oyunu Safari'de şu adresten aç: <b style="color:var(--txt);user-select:all">${OFFURL}</b>, Paylaş → Ana Ekrana Ekle, sonra simgeden bir kez açıp indirmenin bitmesini bekle. Kariyerini aşağıdaki "Kaydını taşı" ile götür.</small><a class="btn sm ghost" style="text-decoration:none;display:flex;align-items:center;justify-content:center" href="${OFFURL}" target="_blank" rel="noopener">Oyunun sitesini aç</a>`
    : `<small style="color:var(--dim)">Bu tarayıcı internetsiz oyunu desteklemiyor.</small>`;
  else if (OFF.st === 'bak') b = `<small style="color:var(--dim)">Telefondaki kopya kontrol ediliyor…</small>`;
  else if (OFF.st === 'iner') { const k = OFF.n ? Math.round(OFF.i / OFF.n * 100) : 0; b = `<b>Oyun telefona iniyor · %${k}</b>${bar(k, true)}<small style="color:var(--dim)">${OFF.i}/${OFF.n} dosya. İnternet varken bu ekranda bekle.</small>`; }
  else if (OFF.st === 'hazir') b = `<b style="color:var(--acct)">✓ İnternetsiz oynamaya hazır</b><small style="color:var(--dim)">Bütün görseller, sesler ve oyun telefonda (${OFF.n || ''} dosya). Uçak modunda da simgeden açılır.${isIOS && !standalone ? ' <b style="color:var(--txt)">Önemli:</b> iPhone\'da Ana Ekran simgesi ayrı bir kopya tutar. Paylaş → Ana Ekrana Ekle, sonra simgeden açıp burada "hazır" yazısını bir kez daha gör.' : ''}</small>`;
  else if (OFF.st === 'hata') b = `<b style="color:var(--red)">İndirme yarım kaldı</b><small style="color:var(--dim)">${esc(OFF.m)} inemedi. İnternete bağlıyken yeniden dene.</small><button class="btn sm" data-a="offretry">Yeniden dene</button>`;
  return `<div class="card col" id="offc" style="gap:8px;padding:12px"><div class="mic">İnternetsiz oyna</div>${b}</div>`; }
// Kayıt kodu: bu cihazdaki bütün İlk Onbir kayıtları (5 kariyer yuvası, rekor, tema) tek satırda
const KAYITK = () => { const o = {}; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.startsWith('onbir_')) o[k] = localStorage.getItem(k); } } catch (e) { /* yok */ } return o; };
const kayitKod = () => 'ONBIR1:' + btoa(unescape(encodeURIComponent(JSON.stringify(KAYITK()))));
function kayitCoz(t) { t = String(t || '').trim().replace(/\s+/g, ''); if (!t.startsWith('ONBIR1:')) return null; try { const o = JSON.parse(decodeURIComponent(escape(atob(t.slice(7))))); return o && typeof o === 'object' && Object.keys(o).every(k => k.startsWith('onbir_') && typeof o[k] === 'string') ? o : null; } catch (e) { return null; } }
const KT = { ac: '', kod: '', yeni: null };
function kayitCard() { const n = Object.keys(KAYITK()).filter(k => k.startsWith('onbir_save')).length;
  let b = `<small style="color:var(--dim)">Kariyerini başka bir yere (oyunun sitesine ya da Ana Ekran simgesine) götürmek için kodu kopyala, orada yapıştır. Bu cihazda ${n} kariyer kaydı var.</small>
    <div class="row" style="gap:8px"><button class="btn sm" style="flex:1" data-a="kkop" ${n ? '' : 'disabled'}>Kaydı kopyala</button><button class="btn sm ghost" style="flex:1" data-a="kyap">Kayıt yapıştır</button></div>`;
  if (KT.ac === 'kop') b += `<small style="color:var(--dim)">${KT.ok ? 'Kopyalandı. ' : 'Otomatik kopyalanamadı, kutudaki kodu tümüyle seçip kopyala. '}Kod ${Math.round(KT.kod.length / 1024)} KB.</small><textarea id="kkod" readonly rows="3" style="width:100%;font-size:11px;border-radius:12px;padding:8px;background:var(--card2);color:var(--txt);border:1px solid var(--line)">${esc(KT.kod)}</textarea>`;
  if (KT.ac === 'yap') b += KT.yeni ? `<b style="color:var(--red)">Bu cihazdaki kayıtların yerine geçecek.</b><small style="color:var(--dim)">Koddaki ${Object.keys(KT.yeni).filter(k => k.startsWith('onbir_save')).length} kariyer kaydı yüklenecek.</small><div class="row" style="gap:8px"><button class="btn sm ghost" style="flex:1" data-a="kvaz">Vazgeç</button><button class="btn sm" style="flex:1" data-a="kyukle">Evet, yükle</button></div>`
    : `<textarea id="kgir" rows="3" placeholder="ONBIR1: ile başlayan kodu buraya yapıştır" style="width:100%;font-size:16px;border-radius:12px;padding:8px;background:var(--card2);color:var(--txt);border:1px solid var(--line)"></textarea><button class="btn sm" data-a="kkontrol">Kodu kontrol et</button>`;
  return `<div class="card col" id="kayc" style="gap:8px;padding:12px"><div class="mic">Kaydını taşı</div>${b}</div>`; }

// Yeteneğin maçta ne değiştirdiği: sayılar maç motorunun kendi formüllerinden (game.js SKFX)
function skEtki(k) { const F = window.SKFX; if (!F) return ''; const x = eff(k) / 100, b = eff(k) !== S.skills[k] ? ` <span style="color:var(--acct)">(kramponla ${eff(k)})</span>` : '', n = (v, d) => v.toLocaleString('tr-TR', { minimumFractionDigits: d, maximumFractionDigits: d });
  return ({ hiz: `Topla koşu ${n(F.kos(x), 1)} m/sn · ikili mücadelede kaçış`, guc: `En sert şut ${Math.round(F.sut(x) * 3.6)} km/sa · kaleci zor yetişir`, teknik: `25 m'de sapma ±${n(25 * F.sap(x), 1)} m · falso ×${n(F.falso(x), 1)} · çalım`,
    gorus: `Pas yardımı %${Math.round(F.yardim(x) * 100)} · nişan yolu %${Math.round(F.cizgi(x) * 100)} görünür · top alma ${n(F.al(x), 1)} m`, duran: `Frikik ve kornerde sapma ±${n(22 * F.sap(x), 1)} m · falso ×${n(F.falso(x), 1)}` })[k] + b; }
// ---------- MAÇI / SEZONU SİMÜLE ET (gerçek parayla, App Store) ----------
// Bir sezon 18 lig maçı (10 takım, çift devre); araya kupa, Avrupa ve milli maçlar girer.
// Simülasyon maçı senin yerine oynar: sonuç yeteneğine, formuna, enerjine, kadrodaki yerine ve rakibin gücüne göre çıkar;
// elle oynadığın maç kadar iyi değildir. Ödeme iPhone uygulamasında App Store üzerinden alınır.
// Sezon simülasyonu o sezonun geri kalanını kapsar: transfer ya da sözleşme kararı için durursa kalan maçlar yine ücretsizdir.
const IAPID = { mac: 'com.burakyoruk.ilkonbir.sim.mac', sezon: 'com.burakyoruk.ilkonbir.sim.sezon' };
const IAPFB = { mac: '₺19,99', sezon: '₺99,99' };   // App Store'dan gerçek fiyat gelene kadar
const isApp = () => { try { return !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()); } catch (e) { return false; } };
const NPP = () => window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.NativePurchases;
const IAP_PRICE = {}; let iapReady = false, IAP_ENV = null, simMesgul = false;
async function iapInit() { if (!isApp() || !NPP()) return;
  try { const r = await NPP().getAppTransaction(); IAP_ENV = (r && r.appTransaction && r.appTransaction.environment) || null; } catch (e) { /* eski iOS */ }
  try { const r = await NPP().getProducts({ productIdentifiers: Object.values(IAPID), productType: 'inapp' }); (r.products || []).forEach(p => { IAP_PRICE[p.identifier] = p.priceString; }); iapReady = true; if (view === 'vs') render(); } catch (e) { console.warn('iap', e); } }
async function iapBuy(id) { const np = NPP(); if (!np) { toast('Satın alma şu an kullanılamıyor'); return null; }
  if (!iapReady || !IAP_PRICE[id]) { try { await iapInit(); } catch (e) { /* aşağıda */ } if (!IAP_PRICE[id]) { toast(IAP_ENV && IAP_ENV !== 'Production' ? 'Ürün App Store Connect\'te tanımlı değil' : 'Mağazaya ulaşılamadı, sonra tekrar dene'); return null; } }
  try { toast('App Store açılıyor…'); const t = await np.purchaseProduct({ productIdentifier: id, productType: 'inapp', quantity: 1, isConsumable: true }); return t || {}; }
  catch (e) { if (!/cancel/i.test(String(e && (e.message || e) || ''))) toast('Satın alma tamamlanmadı'); return null; } }
const simFiyat = k => IAP_PRICE[IAPID[k]] || IAPFB[k];
const simPass = () => S.simPass === S.year;
function iapKayit(k) { try { const h = JSON.parse(localStorage.getItem('onbir_iap') || '[]'); h.push({ k, t: Date.now(), y: S.year, w: S.week, f: simFiyat(k), app: isApp() }); localStorage.setItem('onbir_iap', JSON.stringify(h.slice(-200))); } catch (e) { /* yok */ } }
// Ödeme: uygulamada App Store; web önizlemesinde ödeme alınamaz, deneme olarak ücretsiz çalışır
async function odeme(k) { if (k === 'mac' && simPass()) return true; if (isApp()) { const t = await iapBuy(IAPID[k]); if (!t) return false; iapKayit(k); return true; }
  toast(`Web önizleme: ödeme alınmadı. iPhone uygulamasında ${simFiyat(k)}`); iapKayit(k + '-web'); return true; }
let simOzet = null;
function simSonuc(f) {
  const ovr = overall(), pos = { Forvet: 1, Kanat: 0.72, 'Orta saha': 0.45 }[S.p.mevki] || 0.7, D = f.diff || 1, en = S.energy / 100, play = benchNow(f) ? 0.5 : 1;
  const pois = l => { let k = 0, p = Math.exp(-l), s = p; const u = Math.random(); while (u > s && k < 8) { k++; p *= l / k; s += p; } return k; };
  const nz = () => (Math.random() + Math.random() + Math.random() - 1.5) / 0.5;
  let mg = pois(Math.min(0.85, 0.7 * pos * Math.pow(ovr / 55, 1.4) / Math.sqrt(D)) * play * (0.6 + 0.4 * en)), ma = pois(Math.min(0.45, 0.3 * Math.pow(ovr / 55, 1.2) / Math.sqrt(D)) * play);
  let a = pois(1.3 / D), b = pois(1.25 * D); a = Math.max(a, mg + ma); ma = Math.min(ma, a - mg);
  const rt = clamp(Math.round((6.05 + (ovr - 45) / 90 + mg * 0.6 + ma * 0.35 + (a > b ? 0.25 : a < b ? -0.3 : 0) + nz() * 0.45) * 10) / 10, 3.5, 9.6);
  return { score: [a, b], pens: null, rating: rt, stats: { firsat: mg + RI(0, 2), gol: mg, asist: ma, pas: ma + RI(1, 4) }, energy: clamp(en - 0.22 - (S.efor === 2 ? 0.06 : 0), 0.05, 1),
    cards: { y: Math.random() < 0.08 ? 1 : 0, r: 0 }, inj: Math.random() < 0.012 ? RI(1, 3) : 0, off: '', sim: true }; }
function simBir(f) { S.snap = snapNow(); halfObj = null; const r = simSonuc(f); (f.tip === 'lig' ? endMatch : endSpecial)(r); return r; }
async function simMac() { if (simMesgul) return; simMesgul = true; try { const pas = simPass(); if (!(await odeme('mac'))) return;
  const f = fixture(); simBir(f); if (S.rep) S.rep.sim = pas ? 'sezon' : 'mac'; save(); if (view === 'rapor') render(); } finally { simMesgul = false; } }
const KARAR = e => e && (e.tr != null || e.neg || e.sor || e.santaj || e.rus || e.twNo);
async function simSezon() { if (simMesgul) return; simMesgul = true; try {
  if (!simPass()) { if (!(await odeme('sezon'))) return; S.simPass = S.year; save(); }
  const y0 = S.year, m0 = S.money, o = { mac: 0, gol: 0, asist: 0, w: 0, d: 0, l: 0, rt: 0, sak: 0, dur: '' }; let n = 0; S.lastSE = '';
  while (S.year === y0 && !S.done && n++ < 45) {
    const f = fixture();
    if (S.inj > 0 || ((S.ban > 0 || S.kd > 0) && f.tip !== 'milli')) { o.sak++; skipMatch(); }
    else { const r = simBir(f); o.mac++; o.gol += r.stats.gol; o.asist += r.stats.asist; o.rt += r.rating; if (r.score[0] > r.score[1]) o.w++; else if (r.score[0] < r.score[1]) o.l++; else o.d++; }
    if (S.done || S.year !== y0) break;
    if (KARAR(ev) || S.masa) { o.dur = S.masa ? 'Sözleşme masası seni bekliyor' : ev.tr != null ? 'Transfer teklifi geldi' : ev.neg ? 'Sözleşme görüşmesi var' : 'Etik Kurul ya da şüpheli bir teklif var'; break; }
    ev = null; }
  const ms = /Sezon bitti: (\d+)\. sıra/.exec(S.lastSE || '');
  simOzet = Object.assign(o, { y: y0, bitti: S.year !== y0, sira: S.year === y0 ? ranked().map(x => x.i).indexOf(S.club) + 1 : ms ? +ms[1] : null, net: S.money - m0, son: S.year !== y0 ? S.lastSE : '' });
  save(); view = S.done ? 'emekli' : 'simsonuc'; render(); } finally { simMesgul = false; } }
function simView() { const o = simOzet; if (!o) return V.hub(); const ort = o.mac ? (o.rt / o.mac).toFixed(1) : '–';
  return `<div class="scr"><div class="mic">${o.y}. sezon · simülasyon</div><h1>${o.bitti ? 'Sezon bitti' : 'Simülasyon durdu'}</h1>
    ${o.dur ? `<div class="card row" style="outline:1.5px solid var(--acco)">${ic('transfer', 40)}<div><b>${o.dur}</b><br><small style="color:var(--dim)">Kararını ver. Sezon simülasyonun bu sezon boyunca geçerli: kalan ${simKalan()} haftayı yeniden ödemeden simüle edebilirsin.</small></div></div>` : ''}
    <div class="card col" style="gap:2px">${[['Simüle edilen maç', o.mac], ['Galibiyet · beraberlik · mağlubiyet', `${o.w} · ${o.d} · ${o.l}`], ['Gol', o.gol], ['Asist', o.asist], ['Ortalama puan', ort], ...(o.sak ? [['Sakat ya da cezalı kaçırdığın', o.sak]] : []), ...(o.sira ? [[o.bitti ? 'Sezonu bitirdiğin sıra' : 'Ligdeki sıran', o.sira + '.']] : []), ['Kazandığın oyun parası', (o.net >= 0 ? '+' : '−') + NUM(Math.abs(o.net))]].map(([k, v]) => `<div class="kv"><span>${k}</span><b>${v}</b></div>`).join('')}</div>
    ${o.son ? `<div class="card col"><div class="mic">Sezon sonu</div><small style="line-height:1.5">${o.son}</small></div>` : ''}
    ${S.gp > 0 ? `<div class="card row">${ic('artis', 36)}<div style="flex:1"><b>${S.gp} gelişim puanın bekliyor</b><br><small style="color:var(--dim)">Simülasyon yeteneğine puan dağıtmaz; Antrenman'dan harca.</small></div><button class="btn sm" data-a="go" data-v="yetenek">Harca</button></div>` : ''}
    <button class="btn" data-a="simok">Devam</button></div>`; }
const simKalan = () => Math.max(1, 19 - S.week);
function simKart(f) { const pas = simPass(), web = !isApp();
  return `<div class="card col" style="gap:8px;padding:12px"><div class="row"><span class="mic" style="flex:1">Oynamadan geç</span><small style="color:var(--dim)">Sezonda 18 lig maçı + kupa, Avrupa, milli</small></div>
    ${pas ? `<div class="row" style="gap:8px"><button class="btn sm" style="flex:1" data-a="simmac">Maçı simüle et</button><button class="btn sm" style="flex:1" data-a="simsez">Kalan sezonu simüle et</button></div><small style="color:var(--acct);font-weight:700">Bu sezon simülasyon hakkın var: kalan ${simKalan()} hafta ücretsiz.</small>`
      : `<div class="row" style="gap:8px"><button class="btn ghost sm" style="flex:1" data-a="simmac">Maçı simüle et · ${simFiyat('mac')}</button><button class="btn ghost sm" style="flex:1" data-a="simsez">Sezonu simüle et · ${simFiyat('sezon')}</button></div>`}
    <small style="color:var(--dim)">Sonuç yeteneğine, formuna, enerjine ve rakibe göre çıkar; elle oynadığın kadar parlamazsın. Sezon simülasyonu bu sezonun kalanını kapsar; transfer ya da sözleşme gibi bir karar gelirse durur, sonra ücretsiz devam edersin.${web ? ' <b style="color:var(--txt)">Ödeme iPhone uygulamasında App Store ile alınır; bu web önizlemesinde deneme olarak ücretsiz.</b>' : ''}</small></div>`; }
// ---------- ekranlar ----------
const head = (t, mic, i) => `<div class="row"><button class="btn ghost sm" data-a="go" data-v="hub">Geri</button><div class="sp"></div><span class="mic">${mic || ''}</span></div><div class="row">${i ? ic(i, 40) : ''}<h1>${t}</h1></div>`;
const wallet = () => `<div class="row"><div class="card row" style="flex:1;padding:10px 12px">${ic('para', 34)}<div><div class="mic">Para</div><b style="font-size:18px">${NUM(S.money)}</b></div></div><div class="card row" style="flex:1;padding:10px 12px">${ic('enerji', 34)}<div><div class="mic">Enerji</div><b style="font-size:18px">%${S.energy}</b></div></div></div>`;
const V = {
  title() {
    return `<div class="scr"><div class="hero"><div class="ring"></div><div class="ln"></div>
      <img alt="" src="img/logo.webp?v=${window.__V || 0}" style="position:relative;width:132px;height:132px;filter:drop-shadow(0 10px 24px #000a)"><div class="mic" style="position:relative">Futbolcu kariyer oyunu</div><img alt="İlk Onbir" src="img/${document.documentElement.classList.contains('lt') ? 'word_lt' : 'word'}.webp?v=${window.__V || 0}" style="position:relative;width:250px;height:61px;mix-blend-mode:${document.documentElement.classList.contains('lt') ? 'normal' : 'screen'}">
      <p style="position:relative;text-align:center;max-width:250px">On altı yaşında, alt ligde başla. Maçta top sende, saha dışında hayat sende.</p></div>
      <div class="col"><div class="mic">Kariyerler · ${SLOTS} kayıt yuvası</div>${Array.from({ length: SLOTS }, (_, i) => { const j = raw(i); if (!j || !j.p) return `<div class="card row" data-a="new" data-v="${i}" style="padding:12px 14px;border:1px dashed var(--line)">${icb('formano', 44)}<div style="flex:1"><b>Boş yuva ${i + 1}</b><br><small style="color:var(--dim)">Yeni kariyer başlat</small></div><b style="color:var(--acct);font-size:22px">+</b></div>`;
        const c = CM2(j); return `<div class="card row" style="padding:12px 14px;${i === slot ? 'outline:1.5px solid var(--acco)' : ''}"><div class="row" data-a="slot" data-v="${i}" style="flex:1;min-width:0">${c ? badge(c, 44) : icb('formano', 44)}<div style="min-width:0"><b>${esc(j.p.ad)} ${esc(j.p.soyad)}</b><br><small style="color:var(--dim)">${j.done ? 'Emekli' : (c ? c.ad : '') + ' · ' + j.age + ' yaş'} · ${j.year}. sezon</small></div></div><button class="btn ghost sm" data-a="delslot" data-v="${i}" style="padding:0 12px;${delAsk === i ? 'color:var(--red)' : ''}">${delAsk === i ? 'Emin misin?' : 'Sil'}</button></div>`; }).join('')}
      ${(() => { const b = rekor(); return b ? `<div class="card row" style="padding:10px 14px">${ic('stat', 30)}<div style="flex:1"><div class="mic">Kariyer rekoru</div><b>${NUM(b.p)} puan</b></div><small style="color:var(--dim)">${esc(b.ad)} · ${b.s} sezon</small></div>` : ''; })()}
      <button class="btn ghost" data-a="quick">Hızlı maç</button>${sesCard()}${temaCard()}${offCard()}${kayitCard()}<p id="sesr" style="font-size:12px;text-align:center;min-height:30px"></p></div>
      <p style="text-align:center;font-size:11px">Erken sürüm · ${window.__V || ""}</p></div>`;
  },
  create() {
    const d = draft, st = STIL.find(x => x.id === d.stil);
    const hd = `<div class="row"><button class="btn ghost sm" data-a="back">Geri</button><div class="sp"></div><span class="mic">${step + 1} / 4</span></div><div class="steps">${[0, 1, 2, 3].map(i => `<i class="${i <= step ? 'on' : ''}"></i>`).join('')}</div>`;
    if (step === 0) return `<div class="scr">${hd}<h1>Oyuncunu oluştur</h1><p>Forman bu isimle basılacak.</p>
      <label class="f">Adın<input id="ad" maxlength="14" autocomplete="off" value="${esc(d.ad)}" placeholder="Ad"></label>
      <label class="f">Soyadın<input id="soyad" maxlength="16" autocomplete="off" value="${esc(d.soyad)}" placeholder="Soyad"></label>
      <div class="mic">Kariyerine hangi ülkede başlayacaksın?</div><div class="chips">${COUNTRY.map((c, i) => `<div class="chip ${+d.ulke === i ? 'on' : ''}" data-a="set" data-k="ulke" data-v="${i}">${c.ad}</div>`).join('')}</div>
      <label class="f">Uyruk<select id="uyruk">${UYRUK.map(u => `<option ${u === d.uyruk ? 'selected' : ''}>${u}</option>`).join('')}</select></label>
      <label class="f">Memleket<select id="sehir">${SEHIR.map(u => `<option ${u === d.sehir ? 'selected' : ''}>${u}</option>`).join('')}</select></label>
      <div class="mic">Ten</div><div class="chips">${TEN.map((c, i) => `<div class="chip ${+d.ten === i ? 'on' : ''}" data-a="set" data-k="ten" data-v="${i}" style="padding:6px 10px"><i style="display:block;width:26px;height:26px;border-radius:50%;background:${c}"></i></div>`).join('')}</div>
      <div class="mic">Saç</div><div class="chips">${SAC.map((c, i) => `<div class="chip ${+d.sac === i ? 'on' : ''}" data-a="set" data-k="sac" data-v="${i}" style="padding:6px 10px"><i style="display:block;width:26px;height:26px;border-radius:50%;background:${c}"></i></div>`).join('')}</div>
      <label class="f">Forma numarası<input id="no" inputmode="numeric" maxlength="2" autocomplete="off" value="${esc(String(d.no))}" placeholder="9"></label>
      <div class="card row"><div><div class="mic">Yaş</div><div class="big">16</div></div><div class="sp"></div><p style="max-width:210px;text-align:right">Herkes buradan başlar. Önünde uzun bir kariyer var.</p></div>
      <div class="sp"></div><button class="btn" data-a="next">Devam</button></div>`;
    if (step === 1) return `<div class="scr">${hd}<h1>Nasıl bir oyuncusun?</h1>
      <div class="mic">Mevki</div><div class="chips">${MEVKI.map(m => `<div class="chip ${m === d.mevki ? 'on' : ''}" data-a="set" data-k="mevki" data-v="${m}">${m}</div>`).join('')}</div>
      <div class="mic">Güçlü ayak</div><div class="chips">${['Sağ', 'Sol'].map(m => `<div class="chip ${m === d.ayak ? 'on' : ''}" data-a="set" data-k="ayak" data-v="${m}">${m}</div>`).join('')}</div>
      <div class="mic">Oyun tarzı</div>${STIL.map(x => `<div class="opt ${x.id === d.stil ? 'on' : ''}" data-a="set" data-k="stil" data-v="${x.id}"><div class="row">${icb(STI[x.id])}<div><b>${x.ad}</b><small>${x.acik}</small></div></div></div>`).join('')}
      <div class="card col"><div class="mic">Başlangıç yeteneklerin</div>${SK.map(([k, n]) => `<div class="stat">${lbl(SKI[k], n)}${bar(st.s[k], st.s[k] >= 42)}<b>${st.s[k]}</b></div>`).join('')}</div>
      <button class="btn" data-a="next">Devam</button></div>`;
    if (step === 2) { const T = d.trial, names = ['Pas', 'Şut', 'Top sürme'], done = T.length >= 3, stars = T.filter(Boolean).length;
      return `<div class="scr">${hd}<h1>Deneme antrenmanı</h1><p>Kulüplerin gözlemcileri kenarda. Üç görevde kendini göster; ne kadar başarılı olursan o kadar iyi teklif alırsın.</p>
      ${names.map((n, i) => `<div class="opt ${i === T.length ? 'on' : ''}"><div class="row">${ic(['pas', 'sut', 'surme'][i], 34)}<b>${i + 1}. ${n}</b><div class="sp"></div><span class="mic" style="color:${T[i] ? 'var(--acct)' : 'var(--dim)'}">${i < T.length ? (T[i] ? 'Başarılı' : 'Olmadı') : i === T.length ? 'Sırada' : 'Bekliyor'}</span></div><small>${['Koşan arkadaşına isabetli pas at', 'Kaleciyi geç, golü at', 'Halkalardan süre dolmadan geç'][i]} · 2 hak</small></div>`).join('')}
      <div class="sp"></div>${done ? `<div class="card"><b>${stars} / 3 görev tamam</b><p style="margin-top:4px">${stars >= 3 ? 'Üç kulüp de seni istiyor.' : stars === 2 ? 'İki kulüp ilgileniyor.' : 'Yalnızca bir kulüp şans veriyor.'}</p></div><button class="btn" data-a="next">Teklifleri gör</button>` : `<button class="btn" data-a="trial">${T.length ? 'Sıradaki görev' : 'Antrenmana başla'}</button><button class="btn ghost" data-a="skiptrial">Denemeyi atla</button>`}</div>`; }
    return `<div class="scr">${hd}<h1>İlk sözleşmen</h1><p>Seni isteyen kulüpler. Birini seç.</p>
      ${d.offers.map((o, i) => { const c = CLUBS[o.club]; return `<div class="opt ${d.pick === i ? 'on' : ''}" data-a="offer" data-v="${i}"><div class="row">${badge(c, 52)}<div><b>${c.ad}</b><small>${COUNTRY[c.u].ligs[0]} · ${o.rol}</small></div><div class="sp"></div>${kit(c, 52)}</div>
        <div class="kv" style="margin-top:10px"><span>Maç başı</span><b>${TL(o.ucret)}</b></div><div class="kv"><span>Gol / asist primi</span><b>${TL(o.gol)} / ${TL(o.asist)}</b></div><div class="kv"><span>Hocanın güveni</span><b>${o.guven}</b></div></div>`; }).join('')}
      <div class="sp"></div><button class="btn" data-a="sign" ${d.pick == null ? 'disabled' : ''}>İmzala</button></div>`;
  },
  hub() {
    regen(); const c = club(), fx = fixture(), ov = overall(), mutlu = Math.round((S.rel.hoca + S.rel.takim + S.rel.taraftar) / 3), ys = yasam();
    if (!S.sh) setSeasonGoal();
    const mv = mvalue(), wr = worldRank(), vh = S.vh || [], v0 = vh.length > 1 ? vh[vh.length - 2] : mv, avg = S.st.mac ? (S.st.rt || 0) / S.st.mac : 0;
    const body = tab === 'durum' ? `${lvlCard()}
      <div class="row" style="gap:8px;align-items:stretch"><div class="card col" style="flex:1;padding:12px;gap:6px"><div class="mic">Piyasa değeri</div><div class="row" style="gap:6px">${ic('para', 22)}<b style="font-size:19px">${MNF(mv)}</b>${arrow(mv - v0)}</div>${spark(vh.slice(-12), 140, 30)}</div>
        <div class="card col" style="flex:1;padding:12px;gap:6px"><div class="mic">Dünya sıralaması</div><b style="font-size:19px">#${NUM(wr)}</b><small style="color:var(--dim)">${wr <= 10 ? 'Dünyanın en iyileri arasındasın' : wr <= 100 ? 'İlk 100\'desin' : 'İlk 100 için ' + Math.max(1, Math.ceil(Math.log(wr / 100) * 7.5)) + ' puan daha'}</small></div></div>
      <div class="card col"><div class="row">${ic(S.kadro === 4 ? 'pazubant' : 'formano', 40)}<div style="flex:1"><div class="mic">Kadrodaki yerin</div><b style="font-size:17px">${KADRO[S.kadro]}</b></div><div class="row" style="gap:4px">${KADRO.map((k, i) => `<i style="width:10px;height:10px;border-radius:3px;background:${i <= S.kadro ? 'var(--acc)' : 'var(--card2)'}"></i>`).join('')}</div></div>
        <small style="color:var(--dim)">${S.kadro === 0 ? 'Maçlara yedek başlıyorsun. İyi oyna, hocanın gözüne gir.' : S.kadro === 1 ? 'Bazı maçlarda yedeksin. Formunu koru, ilk 11\'e yerleş.' : S.kadro === 2 ? 'İlk 11\'desin. Yıldız olmak için formun yüksek kalmalı.' : S.kadro === 3 ? 'Takımın yıldızısın, maaşın %8 fazla. Takım arkadaşlarınla ilişkin 75\'i geçerse kaptanlık kapıda.' : 'Kaptansın: maaşın %15 fazla.'}</small>
        <div class="row" style="gap:5px"><span class="mic" style="margin-right:4px">Form</span>${S.form.length ? S.form.map(fchip).join('') : '<small style="color:var(--dim)">Henüz maç yok</small>'}</div></div>
      <div class="card col"><div class="row">${ic('sozlesme', 40)}<div style="flex:1"><div class="mic">Hocanın sezon hedefi</div><b>${S.sh.gol} gol · ortalama ${S.sh.puan.toLocaleString('tr-TR')} puan</b></div></div>
        <div class="stat" style="grid-template-columns:64px 1fr 52px"><span>Gol</span>${bar(S.st.gol / S.sh.gol * 100, S.st.gol >= S.sh.gol)}<b>${S.st.gol}/${S.sh.gol}</b></div>
        <div class="stat" style="grid-template-columns:64px 1fr 52px"><span>Puan</span>${bar(avg / S.sh.puan * 100, avg >= S.sh.puan)}<b>${S.st.mac ? avg.toFixed(1) : '–'}</b></div><small style="color:var(--dim)">Tutarsan sezon sonunda 3 maçlık prim ve +3 gelişim puanı.</small></div>
      <div class="card col"><div class="stat">${lbl('madalya', 'Yetenek')}${bar(ov)}<b>${ov}</b></div><div class="stat">${lbl('mutlu', 'Mutluluk')}${bar(mutlu)}<b>${mutlu}</b></div><div class="stat">${lbl('elmas', 'Yaşam')}${bar(ys)}<b>${ys}</b></div><div class="stat">${lbl('sari', 'Sarı kart')}${bar(S.cy * 25)}<b>${S.cy}/4</b></div></div>
      <div class="tiles"><div class="tile" data-a="go" data-v="ekip">${ic('canta', 40)}<div class="mic">Ekip</div><div><b>${S.staff.menajer > 0 ? 'Menajer · ' + S.staff.menajer + ' maç' : 'Menajer yok'}</b><br><small>${S.staff.antrenor > 0 ? 'Antrenör · ' + S.staff.antrenor + ' maç' : 'Antrenör yok'}</small></div></div>
        <div class="tile" data-a="shop" data-v="krampon">${ic('kr' + S.boots, 44)}<div class="mic">Krampon</div><div><b>${BOOTS[S.boots].ad}</b><br><small>${BOOTS[S.boots].d90 && !S.d90.inf ? 'Kalan ' + S.d90.left + ' maç' : bootTxt(BOOTS[S.boots])}</small></div></div>
        <div class="tile" data-a="shop" data-v="icecek">${ic('kutu3', 42)}<div class="mic">Enerji içeceği</div><div><b>${S.cans} kutu</b><br><small>${S.tcans ? 'Turbo: ' + S.tcans + ' kutu' : 'Kutu başına +%25'}</small></div></div>
        <div class="tile" data-a="drink" style="${(S.cans && S.energy < 100) || S.tcans ? 'outline:1.5px solid var(--acco)' : 'opacity:.55'}">${ic(S.cans && S.energy < 100 || !S.tcans ? 'kutu1' : 'tkutu1', 42)}<div class="mic">Şimdi iç</div><div><b>${S.cans && S.energy < 100 ? 'Bir kutu aç' : S.tcans ? 'Turbo aç' : S.cans ? 'Bir kutu aç' : 'Kutun kalmadı'}</b><br><small>${S.energy >= 100 ? 'Enerjin dolu' : 'Enerji: %' + S.energy}</small></div></div></div>`
      : tab === 'sozlesme' ? `<div class="card"><div class="row">${badge(c, 56)}<div><b style="font-size:16px">${c.ad}</b><br><small style="color:var(--dim)">${lig()} · ${S.rol}</small></div><div class="sp"></div>${kit(c, 56)}</div>
        <div class="kv" style="margin-top:12px"><span>Maç başı</span><b>${TL(wage())}</b></div><div class="kv"><span>Gol primi</span><b>${TL(S.gol * TIERX[S.tier])}</b></div><div class="kv"><span>Asist primi</span><b>${TL(S.asist * TIERX[S.tier])}</b></div>
        <div class="kv"><span>Teknik direktör</span><b>${hocaAd()}</b></div><div class="kv"><span>${baskanRol()}</span><b>${baskanAd()}</b></div><div class="kv"><span>Sözleşme</span><b>${KON().bit - S.year + 1} sezon kaldı (${KON().bit}. sezon sonu)</b></div><div class="kv"><span>Bu sezon</span><b>${S.st.mac} maç · ${S.st.gol} gol · ${S.st.asist} asist</b></div></div>
        <div class="card row" style="padding:12px 14px">${ic('transfer', 40)}<div style="flex:1"><div class="mic">${twPencere()}</div><b>Transfer olmak istediğin kulübü seç</b><br><small style="color:var(--dim)">Her ülke, her lig · ${TW().list.length}/${TWMAX} hedef</small></div><button class="btn sm" data-a="go" data-v="transfer">Seç</button></div>`
      : tab === 'kupalar' ? cabinet() + histSec()
      : tab === 'hedef' ? hedefList()
      : S.sponsor ? `<div class="card"><div class="row">${icb('el')}<div><div class="mic">Sponsorun</div><b style="font-size:16px">${S.sponsor.ad}</b></div></div><div class="kv" style="margin-top:10px"><span>Maç başı ödeme</span><b>${TL(S.sponsor.f)}</b></div></div>`
        : `<div class="card"><div class="row" style="margin-bottom:4px">${ic('el', 34)}<b>Henüz sponsorun yok</b></div><p style="margin-top:6px">Yıldız seviyen 2'ye, yaşam puanın 10'a ulaşınca markalar kapını çalar. Şu an: yıldız ${S.star}, yaşam ${ys}.</p></div>`;
    return `<div class="scr">
      <div class="row">${badge(c, 50)}<div><div class="mic">${c.ad} · ${S.p.mevki}</div><h1 style="font-size:24px">${esc(S.p.ad)} ${esc(S.p.soyad)} <span style="color:var(--acct);font-size:16px">#${S.p.no}</span></h1></div><div class="sp"></div><div style="text-align:right"><div class="mic">Yaş</div><b style="font-size:20px">${S.age}</b></div><button class="btn ghost sm" data-a="title" style="padding:0 12px">Menü</button></div>
      <div class="row"><div class="card" style="flex:1;padding:14px"><div class="mic">Yıldız</div><div class="row" style="margin-top:6px">${ic('yildiz', 28)}<span class="big" style="font-size:26px">${S.star}</span>${bar(S.xp % 100, true)}</div></div>
        <div class="card" style="flex:1;padding:14px"><div class="mic">Para</div><div class="row" style="margin-top:6px;gap:8px">${ic('para', 30)}<div class="big" style="font-size:24px">${NUM(S.money)}</div></div></div></div>
      <div class="card" style="padding:14px"><div class="row" style="gap:6px">${ic('enerji', 22)}<span class="mic">Enerji</span><div class="sp"></div><b style="font-size:13px">%${S.energy}</b></div><div style="margin-top:8px">${bar(S.energy, true)}</div>${S.energy < 100 ? '<p style="font-size:11px;margin-top:6px">Kendiliğinden doluyor: 6 dakikada %1</p>' : ''}</div>
      ${rpNote()}${twNote()}
      <div class="tabs">${[['durum', 'Durum', 'madalya'], ['hedef', 'Hedef', 'artis'], ['kupalar', 'Kupa', 'kupa2'], ['sozlesme', 'Kontrat', 'sozlesme'], ['sponsor', 'Sponsor', 'el']].map(([k, n, i]) => `<div class="${tab === k ? 'on' : ''}" data-a="tab" data-v="${k}" style="flex-direction:column;gap:2px;font-size:11px;padding:7px 0">${ic(i, 20)}${n}</div>`).join('')}</div>
      ${body}
      ${S.inj > 0 ? `<div class="card col" style="outline:1px solid var(--line)"><div class="row">${icb('saglik', 48)}<div><b>Sakatsın · ${S.inj} hafta</b><br><small style="color:var(--dim)">Antrenman yok, maçlar sensiz oynanır. Yarı ücret alırsın.</small></div></div><button class="btn ghost sm" data-a="heal">Özel tedavi · 1 hafta kısalt · ${TL(1500 * TIERX[S.tier])}</button></div>` : S.ban > 0 ? `<div class="card row" style="outline:1px solid var(--line)">${icb('kirmizi', 48)}<div><b>Cezalısın · ${S.ban} maç</b><br><small style="color:var(--dim)">Lig ve kupa maçları sensiz oynanır, ücret alamazsın.</small></div></div>` : ''}
      <div class="card row" style="padding:14px">${ic(fx.ikon, 34)}<div><div class="mic">${fx.ust} · Yıl ${S.year}</div><b style="font-size:15px">${fx.meK} – ${fx.oppK}</b></div><div class="sp"></div>${fx.c ? badge(fx.c, 30) + badge(fx.o, 30) : ''}</div>
    </div>${nav('hub')}`;
  },
  lig() {
    const rows = ranked();
    return `<div class="scr"><div class="mic">${COUNTRY[S.u].ad} · Yıl ${S.year} · ${S.tier < 2 ? 'ilk iki çıkar' : 'lider şampiyon'}${S.tier > 0 ? ' · son iki düşer' : ''}</div><div class="row">${ic('kupa', 40)}<h1>${lig()}</h1></div><div class="card" style="padding:8px 12px"><table><tr><th>#</th><th style="text-align:left">Takım</th><th>O</th><th>G</th><th>B</th><th>M</th><th>AV</th><th>P</th></tr>
      ${rows.map((r, n) => `<tr class="${r.i === S.club ? 'me' : ''}"><td>${n + 1}</td><td><span class="row" style="gap:8px">${badge(CLUBS[r.i], 22)}${CLUBS[r.i].ad}</span></td><td>${r.t.w + r.t.d + r.t.l}</td><td>${r.t.w}</td><td>${r.t.d}</td><td>${r.t.l}</td><td>${r.t.gf - r.t.ga}</td><td><b>${r.t.p}</b></td></tr>`).join('')}</table></div>
      <div class="card row">${icb('kupa2', 48)}<div><div class="mic">Kupa</div><b>${S.cup.won ? 'Bu sezon kupayı kazandınız' : S.cup.alive ? CUPR[S.cup.r] + ' · ' + CUPW[S.cup.r] + '. hafta' : 'Elendiniz'}</b><br><small style="color:var(--dim)">Kariyerinde ${S.kar.kupa} kupa</small></div></div>
      <div class="card row">${icb('kupa', 48)}<div><div class="mic">Avrupa Kupası</div><b>${S.eu.won ? 'Bu sezon Avrupa şampiyonu oldunuz' : S.eu.in ? (S.eu.alive ? CUPR[S.eu.r] + ' · ' + EUW[S.eu.r] + '. hafta' : 'Elendiniz') : 'Bu sezon katılmıyorsunuz'}</b><br><small style="color:var(--dim)">${S.eu.in ? 'Rakipler diğer ülkelerin üst lig takımları' : 'Üst ligi ilk üçte bitiren takım ertesi sezon katılır'}${S.kar.avrupa ? ' · ' + S.kar.avrupa + ' Avrupa kupası' : ''}</small></div></div>
      <div class="card row">${icb('milli', 48)}<div><div class="mic">Milli takım</div><b>${S.nat.in ? S.nat.caps + ' maç · ' + S.nat.gol + ' gol' : 'Henüz çağrılmadın'}</b><br><small style="color:var(--dim)">${S.nat.in ? (S.tur && S.tur.alive ? 'Milletler Kupası: ' + TURR[S.tur.r] : 'Milli maçlar: ' + NATW.join('. ve ') + '. hafta · iki sezonda bir Milletler Kupası') + (S.nat.kupa ? ' · ' + S.nat.kupa + ' kupa' : '') : '3 yıldıza ulaşınca çağrılırsın'}</small></div></div>
      <div class="card col" style="gap:8px"><div class="row">${ic('kr_altin', 34)}<b>Gol krallığı</b></div>${(() => { const ts = topScorers(), mi = ts.findIndex(x => x.me); return ts.slice(0, 5).concat(mi >= 5 ? [ts[mi]] : []).map((x, n) => `<div class="row" style="gap:10px;${x.me ? 'color:var(--acct)' : ''}"><b style="width:22px">${x.me ? mi + 1 : n + 1}</b>${badge(CLUBS[x.c], 22)}<span style="flex:1">${esc(x.ad)}</span><b>${x.g}</b></div>`).join(''); })()}</div>
      ${(S.news || []).length ? `<div class="card col" style="gap:8px"><div class="row">${ic('gazete', 34)}<b>Lig gündemi</b></div>${S.news.slice(0, 5).map(n => `<div><small>${esc(n.t)}</small><br><span class="mic" style="font-size:9px">${n.w}</span></div>`).join('')}</div>` : ''}
      ${S.last ? `<div class="card"><div class="mic">Son maç</div><b style="font-size:16px">${S.last}</b></div>` : ''}</div>${nav('lig')}`;
  },
  yetenek() {
    regen(); const cost = trainCost();
    return `<div class="scr"><div class="mic">${S.p.mevki} · ${S.p.ayak} ayak</div><h1>Antrenman</h1>${wallet()}
      ${lvlCard().replace('<button class="btn sm" style="width:100%" data-a="go" data-v="yetenek">Gelişim puanlarını harca</button>', '')}
      <div class="card col"><div class="mic">Gelişim puanını yeteneğe çevir</div><small style="color:var(--dim)">Maçlarda, antrenmanda ve hedeflerde tecrübe puanı (TP) kazanırsın; her seviyede +3 gelişim puanı. Yetenek yükseldikçe bir puan daha pahalı olur.</small>
        ${SK.map(([k, nm]) => { const v = S.skills[k], c = gpCost(v); return `<div class="row" style="gap:10px">${ic(SKI[k], 28)}<div style="flex:1;min-width:0"><div class="stat" style="grid-template-columns:70px 1fr 30px"><span>${nm}</span>${bar(v, true)}<b>${v}</b></div><small style="color:var(--dim);display:block;margin-top:2px">${skEtki(k)}</small></div><button class="btn sm ${S.gp >= c && v < 99 ? '' : 'ghost'}" style="padding:0 12px;min-width:68px" data-a="spend" data-v="${k}">+1 · ${c} GP</button></div>`; }).join('')}</div>
      <p>Her antrenman 5 top. 3 isabet seviyeyi geçer ve yeteneği +3 artırır, ayrıca tecrübe puanı kazandırır. Enerji: %${cost}.</p>
      ${DRILL.map(d => { const v = eff(d.sk), nm = SK.find(x => x[0] === d.sk)[1]; return `<div class="card col"><div class="row">${icb(DRI[d.k])}<div><b style="font-size:16px">${d.ad}</b><br><small style="color:var(--dim)">${d.acik}</small><br><small style="color:var(--acct)">${SKX[d.sk]}</small></div><div class="sp"></div><div style="text-align:right"><div class="mic">Seviye</div><b style="font-size:20px">${S.lv[d.k]}</b></div></div>
        <div class="stat">${lbl(SKI[d.sk], nm)}${bar(v, true)}<b>${v}</b></div><button class="btn ${S.energy < cost ? 'ghost' : ''} sm" style="width:100%" data-a="train" data-v="${d.k}">${S.energy < cost ? 'Enerjin yetmiyor' : 'Çalış'}</button></div>`; }).join('')}</div>${nav('yetenek')}`;
  },
  hayat() {
    regen(); const r = S.rel, ys = yasam(), P = S.partner, gd = gider();
    const act = (k, n, alt) => `<div class="card col"><div class="row">${icb(RLI[k], 48)}<div class="stat" style="flex:1;grid-template-columns:64px 1fr 28px"><span>${n}</span>${bar(r[k])}<b>${r[k]}</b></div></div><button class="btn ghost sm" style="width:100%" data-a="hang" data-v="${k}">${alt}</button></div>`;
    const sw = (k, arr) => arr.map((c, i) => `<div class="chip ${S.p[k] === i ? 'on' : ''}" data-a="look" data-k="${k}" data-v="${i}" style="padding:5px 8px"><i style="display:block;width:24px;height:24px;border-radius:50%;background:${c}"></i></div>`).join('');
    const buy = (a, v, f, lbl) => `<button class="btn sm ${S.money < f ? 'ghost' : ''}" data-a="${a}" data-v="${v}">${lbl || TL(f)}</button>`;
    const tabs = `<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:5px">${[['ben', 'Ben', 'madalya'], ['ev', 'Ev', 'home' + S.home], ['garaj', 'Garaj', 'garaj'], ['alis', 'Alışveriş', 'avm'], ['ozel', 'Özel', 'kalp'], ['sosyal', 'Sosyal', 'gazete'], ['sans', 'Şans', 'altin']].map(([k, n, i]) => `<div class="card col" data-a="life" data-v="${k}" style="padding:8px 0;gap:4px;align-items:center;border-radius:14px;${lifeTab === k ? 'outline:2px solid var(--acco)' : ''}">${ic(i, 30)}<b style="font-size:10px;color:${lifeTab === k ? 'var(--txt)' : 'var(--dim)'}">${n}</b></div>`).join('')}</div>`;
    const hero = (img, ust, ad, alt) => `<div class="card col" style="align-items:center;gap:6px;padding:16px 14px;background:radial-gradient(120% 90% at 50% 0%,var(--hero) 0%,var(--card) 70%)">${ic(img, 168)}<div class="mic">${ust}</div><b style="font-size:20px">${ad}</b><small style="color:var(--dim);text-align:center">${alt}</small></div>`;
    let body = '';
    if (lifeTab === 'ben') body = `<div class="card col"><div class="row">${icb('berber', 48)}<div><b>Görünüm</b><br><small style="color:var(--dim)">Maçta ve antrenmanda oyuncun böyle görünür</small></div><div class="sp"></div><button class="btn ghost sm" data-a="no" data-v="-1">−</button><b style="min-width:38px;text-align:center;color:var(--acct)">#${S.p.no}</b><button class="btn ghost sm" data-a="no" data-v="1">+</button></div>
        <div class="mic">Saç</div><div class="chips">${sw('sac', SAC)}</div></div>
      ${act('hoca', `Hoca · ${hocaAd()}`, 'Ekstra idmana kal · enerji −10')}${act('takim', 'Takım', `Takım yemeği · enerji −10, ${TL(200)}`)}${act('taraftar', 'Taraftar', 'İmza günü · enerji −10')}
      <div class="row"><h2>Yatırımlar</h2><div class="sp"></div><span class="mic">Haftalık gelir ${NUM(bizInc())}</span></div>
      ${BIZ.map(b => { const own = S.biz.includes(b.id); return `<div class="card row">${ic(b.id, 72)}<div style="flex:1"><b>${b.ad}</b><br><small style="color:var(--dim)">${b.d}<br>Haftada ${NUM(bg(b))}</small></div>${own ? '<span class="mic" style="color:var(--acct)">Senin</span>' : buy('buybiz', b.id, bf(b))}</div>`; }).join('')}
      <div class="card col"><div class="row">${icb('bagis', 48)}<div><b>Hayır işleri</b><br><small style="color:var(--dim)">Haftada bir bağış · taraftar +6</small></div></div><button class="btn ghost sm" style="width:100%" data-a="bagis">Bağış yap · ${TL(5000)}</button></div>`;
    else if (lifeTab === 'ev') { const h = HOMES[S.home];
      body = hero('home' + S.home, 'Oturduğun ev', h.ad, `${h.d}<br>Yaşam +${h.y} · maç sonrası dinlenme +%${Math.round(h.rest * homeK())}${h.f ? ' · haftalık gider ' + NUM(Math.round(hf(S.home) * 0.0008)) : ''}`) + (S.home ? `<div class="card col"><div class="stat" style="grid-template-columns:84px 1fr 40px"><span>Yıpranma</span>${bar(S.hw || 0, false)}<b>%${Math.round(S.hw || 0)}</b></div><small style="color:var(--dim)">${(S.hw || 0) >= 60 ? 'Ev bakımsız kaldı: dinlenme bonusu yarıya indi.' : 'Ev zamanla yıpranır; %60\'ı geçerse dinlenme bonusu yarıya iner.'}</small>${(S.hw || 0) >= 5 ? `<button class="btn ghost sm" style="width:100%" data-a="homefix">Tamir ettir · ${NUM(homeFixCost())}</button>` : ''}</div>` : '') +
        HOMES.map((x, i) => i <= S.home ? '' : `<div class="card col" style="gap:10px"><div class="row">${ic('home' + i, 96)}<div><b style="font-size:16px">${x.ad}</b><br><small style="color:var(--dim)">${x.d}<br>Yaşam +${x.y} · dinlenme +%${x.rest}</small></div></div><button class="btn sm ${S.money < homeCost(i) ? 'ghost' : ''}" style="width:100%" data-a="buyhome" data-v="${i}"><span class="row" style="justify-content:center;gap:6px">Taşın · ${TL(homeCost(i))}</span></button></div>`).join('') +
        `<p style="text-align:center">${COUNTRY[S.u].ad} fiyatları${COST[S.u] > 1 ? ': Türkiye\'nin ' + COST[S.u].toLocaleString('tr-TR') + ' katı' : ''}.${S.home ? ' Taşınırken şimdiki evinin %70\'i fiyattan düşülür.' : ''}</p>` + (S.home === HOMES.length - 1 ? `<p style="text-align:center">En iyi evde oturuyorsun.</p>` : ''); }
    else if (lifeTab === 'garaj') { const cur = myCar(S.car), cap = GARCAP[S.home], full = S.cars.length >= cap;
      const sub = `<div class="tabs">${[['benim', 'Garajım'], ['sifir', 'Showroom'], ['ilan', 'İkinci el']].map(([k, n]) => `<div class="${garTab === k ? 'on' : ''}" data-a="gar" data-v="${k}">${n}</div>`).join('')}</div>`;
      const info = o => `${o.y} · ${NUM(o.km)} km${o.col ? ' · ' + colAd(o.col) : ''}`;
      if (garTab === 'benim') body = sub + (cur ? `<div class="card col" style="align-items:center;gap:6px;padding:16px 14px;background:radial-gradient(120% 90% at 50% 0%,var(--hero) 0%,var(--card) 70%)">${carPic(CM(cur.mid), cur.col, 250)}<div class="mic">Kullandığın araç · garaj ${S.cars.length}/${cap}</div><b style="font-size:20px">${CM(cur.mid).n}</b><small style="color:var(--dim);text-align:center">${info(cur)}<br>Garajın yaşam puanı +${carY()}</small></div>` : `<div class="card row">${ic('garaj', 76)}<div><b>Garajın boş · 0/${cap}</b><br><small style="color:var(--dim)">Antrenmana otobüsle gidiyorsun. Showroom'dan sıfır, ikinci elden ilanla araba alabilirsin.</small></div></div>`) +
        S.cars.map(o => { const m = CM(o.mid), bk = Math.round(o.val * 0.0008 * (100 - o.cond) / 100) * 100; return `<div class="card col" style="gap:8px"><div class="row">${carPic(m, o.col, 112)}<div style="flex:1"><div class="mic">${CLS[m.c]}</div><b>${m.n}</b><br><small style="color:var(--dim)">${info(o)}</small></div>${S.car === o.uid ? '<span class="mic" style="color:var(--acct)">Kullanıyorsun</span>' : `<button class="btn ghost sm" data-a="drive" data-v="${o.uid}">Kullan</button>`}</div>
          <div class="stat" style="grid-template-columns:64px 1fr 34px"><span>Durum</span>${bar(o.cond, o.cond >= 80)}<b>%${o.cond}</b></div><div class="kv"><span>Piyasa değeri</span><b>${NUM(carVal(o))}</b></div>
          <div class="row" style="gap:8px">${o.cond < 100 ? `<button class="btn ghost sm" style="flex:1" data-a="bakim" data-v="${o.uid}">Bakım · ${NUM(bk)}</button>` : ''}<button class="btn ghost sm" style="flex:1" data-a="sellcar" data-v="${o.uid}">Galeriye sat · ${NUM(Math.round(carVal(o) * 0.92 / 100) * 100)}</button></div></div>`; }).join('') +
        crewCard('sofor') + `<p style="text-align:center">Garaj kapasiten evine bağlı: ${HOMES[S.home].ad} ${cap} araç alır.</p>`;
      else if (garTab === 'sifir') body = sub + `<div class="chips">${Object.entries(CLS).map(([k, n]) => `<div class="chip ${carCls === k ? 'on' : ''}" data-a="cls" data-v="${k}">${n}</div>`).join('')}</div>` +
        CARCAT.filter(m => m.c === carCls).map(m => { const col = selCol[m.id] || 'siyah', klasik = m.c === 'klasik'; return `<div class="card col" style="gap:8px"><div class="row">${carPic(m, col, 132)}<div style="flex:1"><div class="mic">${m.b || CLS[m.c]}</div><b style="font-size:16px">${m.m}</b><br><small style="color:var(--dim)">Yaşam +${m.k * 4}${klasik ? ' · ' + m.y + ' model, yalnız ilanla bulunur' : ''}</small></div></div>
          ${klasik ? '' : `<div class="row" style="gap:7px;justify-content:center">${CCOL.map(c => `<i data-a="col" data-k="${m.id}" data-v="${c[0]}" style="width:26px;height:26px;border-radius:50%;background:${c[2]};outline:${col === c[0] ? '2px solid var(--acco)' : '1px solid #fff3'};outline-offset:2px"></i>`).join('')}</div>`}
          ${klasik ? '' : `<button class="btn sm ${S.money < cp(m) || full ? 'ghost' : ''}" style="width:100%" data-a="buynew" data-v="${m.id}"><span class="row" style="justify-content:center;gap:6px">Sıfır al · ${TL(cp(m))}</span></button>`}</div>`; }).join('');
      else body = sub + `<p>İlanlar üç haftada bir yenilenir. Acil satılıklar ucuzdur ama kusurlu çıkabilir; ekspertiz gerçeği gösterir.</p>` +
        cMarket().map(l => { const m = CM(l.mid); return `<div class="card col" style="gap:8px"><div class="row">${carPic(m, l.col, 112)}<div style="flex:1"><div class="mic">${l.who}</div><b>${m.n}</b><br><small style="color:var(--dim)">${info(l)}</small></div></div>
          ${l.eks ? `<div class="kv"><span>Ekspertiz</span><b style="color:${l.kus ? 'var(--red)' : 'var(--acct)'}">${KUS[l.kus]}</b></div>` : ''}
          <div class="row" style="gap:8px">${l.eks ? '' : `<button class="btn ghost sm" style="flex:1" data-a="eks" data-v="${l.lid}">Ekspertiz · ${NUM(eksCost(l))}</button>`}<button class="btn sm ${S.money < l.price || full ? 'ghost' : ''}" style="flex:1.3" data-a="buyused" data-v="${l.lid}"><span class="row" style="justify-content:center;gap:6px">Al · ${TL(l.price)}</span></button></div></div>`; }).join(''); }
    else if (lifeTab === 'alis') body = watchSec() + ['Giyim', 'Aksesuar', 'Teknoloji'].map(k => `<div class="row"><h2>${k}</h2></div>` + ITEMS.filter(it => it.kat === k).map(it => { const own = S.items.includes(it.id); return `<div class="card row">${icb(it.id)}<div><b>${it.ad}</b><br><small style="color:var(--dim)">Yaşam +${it.y}${it.rest ? ' · dinlenme +%' + it.rest : ''}</small></div><div class="sp"></div>${own ? '<span class="mic" style="color:var(--acct)">Senin</span>' : buy('buyitem', it.id, it.f)}</div>`; }).join('')).join('');
    else { const dog = ITEMS.find(x => x.id === 'kopek'), hasDog = S.items.includes('kopek');
      const next = !P ? '' : P.st === 0 ? (P.v >= 60 ? `<button class="btn sm" style="width:100%" data-a="rel">Sevgili olmayı teklif et</button>` : `<small style="color:var(--dim)">İlişki 60 olunca sevgili olabilirsiniz.</small>`)
        : P.st === 1 ? (P.v >= 80 ? `<button class="btn sm ${S.money < YUZUK ? 'ghost' : ''}" style="width:100%" data-a="rel"><span class="row" style="justify-content:center;gap:8px">${ic('yuzuk', 22)}Evlenme teklif et · ${TL(YUZUK)}</span></button>` : `<small style="color:var(--dim)">İlişki 80 olunca yüzük alıp teklif edebilirsin.</small>`)
        : P.st === 2 ? (P.v >= 85 && S.home >= 2 ? `<button class="btn sm ${S.money < DUGUN ? 'ghost' : ''}" style="width:100%" data-a="rel"><span class="row" style="justify-content:center;gap:8px">${ic('dugun', 22)}Düğün yap · ${TL(DUGUN)}</span></button>` : `<small style="color:var(--dim)">Düğün için ilişki 85 ve en az Şehir dairesi gerek.</small>`)
        : `<small style="color:var(--dim)">Evlisiniz: ilişki daha yavaş yıpranır, dinlenme +%4, yaşam +10.${S.kids ? ' Çocuk: ' + S.kids + '.' : S.home >= 2 ? '' : ' Çocuk için en az Şehir dairesi gerek.'}</small>`;
      const dt = (v, n, i) => `<button class="btn ghost sm" data-a="date" data-v="${v}" style="padding:10px 4px;height:auto;border-radius:16px"><span class="col" style="align-items:center;gap:4px">${ic(i, 30)}<span style="font-size:11px;line-height:1.25">${n}</span></span></button>`;
      body = (P ? `<div class="card col"><div class="row">${icb(P.st === 3 ? 'dugun' : P.st === 2 ? 'yuzuk' : 'kalp', 48)}<div style="flex:1"><div class="mic">${PST[P.st]}</div><b style="font-size:17px">${esc(P.ad)}</b></div><b style="color:var(--acct)">${P.v}</b></div>${bar(P.v, true)}
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px">${dt('bulus', 'Buluş<br>' + NUM(300), 'kalp')}${dt('yemek', 'Yemek<br>' + NUM(1500), 'yemek')}${dt('hediye', 'Hediye<br>' + NUM(5000), 'hediye')}${dt('tatil', 'Tatil<br>' + NUM(20000), 'tatil')}</div>${next}</div>`
        : `<div class="card"><div class="row" style="margin-bottom:4px">${ic('kalp', 30)}<b>İlişki</b></div><p style="margin-top:6px">Yaşam puanın 12'ye ulaşınca biriyle tanışma şansın doğar. Şu an: ${ys}.</p></div>`) +
        (S.kids ? `<div class="card row">${icb('bebek', 48)}<div><b>${S.kids} çocuk</b><br><small style="color:var(--dim)">Haftalık gider ${NUM(S.kids * 600)}</small></div></div>` : '') +
        `<div class="card row">${ic('aileev', 76)}<div><b>Ailene ev al</b><br><small style="color:var(--dim)">Yaşam +15 · taraftar +8</small></div><div class="sp"></div>${S.fam.ev ? '<span class="mic" style="color:var(--acct)">Alındı</span>' : buy('famev', 1, AILEEV)}</div>
        <div class="card row">${ic('kopek', 76)}<div><b>${hasDog ? 'Köpeğin' : dog.ad}</b><br><small style="color:var(--dim)">Yaşam +${dog.y} · dinlenme +%${dog.rest}</small></div><div class="sp"></div>${hasDog ? '<span class="mic" style="color:var(--acct)">Senin</span>' : buy('buyitem', 'kopek', dog.f)}</div>`; }
    if (lifeTab === 'sans') body = sansTab();
    if (lifeTab === 'sosyal') { const left = outLeft(), f = Math.min(1.6, 0.6 + 0.15 * S.star);
      body = rpSec() + `<div class="card col"><div class="row">${ic('gazete', 64)}<div style="flex:1"><div class="mic">Kamuoyu imajın</div><b style="font-size:20px;color:${S.imaj >= 60 ? 'var(--acct)' : S.imaj < 35 ? 'var(--red)' : 'var(--txt)'}">${S.imaj}</b></div><small style="color:var(--dim);text-align:right">Sponsor geliri<br>x${imajX().toFixed(2)}</small></div>${bar(S.imaj, S.imaj >= 60)}${S.kd > 0 ? `<div class="row">${icb('kadro', 44)}<b style="color:var(--red)">Kadro dışısın · ${S.kd} maç</b></div>` : ''}${S.alk > 0 ? `<div class="stat" style="grid-template-columns:64px 1fr 34px"><span>İçki</span>${bar(S.alk)}<b>${S.alk}</b></div><small style="color:var(--dim)">100'e ulaşırsa idmanda fark edilir, kadro dışı kalırsın. Haftada 25 düşer.</small>` : ''}</div>
        <div class="card col"><div class="row">${ic('sosyal', 64)}<div style="flex:1"><div class="mic">Sosyal medya</div><b style="font-size:20px">${SMF(S.sm.t)} takipçi</b></div><small style="color:var(--dim);text-align:right">Reklam paylaşımı<br>${NUM(Math.round(S.sm.t * 0.05 / 100) * 100)}</small></div>
          <small style="color:var(--dim)">Gol attıkça, yıldızın ve imajın yükseldikçe büyür. Haftada bir paylaşım yapabilirsin; reklam paylaşımı üç haftada bir.</small>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><button class="btn ghost sm" data-a="post" data-v="mac">Maç karesi</button><button class="btn ghost sm" data-a="post" data-v="luks">Araba ve ev</button><button class="btn ghost sm" data-a="post" data-v="aile">Aile ve sevgili</button><button class="btn sm ${S.sm.t < 20000 ? 'ghost' : ''}" data-a="post" data-v="reklam">Reklam paylaş</button></div></div>
        <div class="row"><h2>Gezmeye çık</h2><div class="sp"></div><span class="mic">Bu hafta ${Math.max(0, left)} hak</span></div>
        ${Object.entries(GEZ).map(([k, g]) => `<div class="card row">${ic(g[2], 64)}<div style="flex:1"><b>${g[0]}</b><br><small style="color:var(--dim)">${g[3]}${k === 'sahil' && !S.car ? ' Araban yok.' : ''}</small></div><button class="btn sm ${S.money < g[1] || left <= 0 || (k === 'sahil' && !S.car) ? 'ghost' : ''}" data-a="gez" data-v="${k}">${TL(g[1])}</button></div>`).join('')}
        <div class="row"><h2>Gece kulübü</h2></div>
        <div class="card col">${ic('gece', 72)}<small style="color:var(--dim)">Takımla kaynaşırsın. Ne kadar içersen yakalanma ve kadro dışı kalma riskin o kadar artar; tanındıkça paparazziler peşini bırakmaz.${S.car ? (S.crew.sofor ? ' Dönüşte direksiyonda şoförün var.' : ' Şoförün yok: içkiliyken arabayı sen kullanırsın, çevirmeye yakalanabilirsin.') : ''}</small>
          ${Object.entries(GECE).map(([k, g]) => `<button class="btn ghost sm" style="width:100%" data-a="gece" data-v="${k}">${g[0]} · enerji −${g[2]} · ${NUM(g[1])} · yakalanma %${Math.round(g[5] * f * 100)}</button>`).join('')}</div>
        ${crewCard('asistan')}
        <div class="row"><h2>Magazin</h2></div>
        ${S.mag.length ? S.mag.map(h => `<div class="card row" style="padding:10px 14px"><i style="width:8px;height:8px;border-radius:50%;flex:none;background:${h.d > 0 ? 'var(--acc)' : h.d < 0 ? 'var(--red)' : 'var(--dim)'}"></i><div style="flex:1"><b style="font-size:13px">${esc(h.t)}</b><br><small style="color:var(--dim)">${h.w}</small></div><b style="color:${h.d > 0 ? 'var(--acct)' : h.d < 0 ? 'var(--red)' : 'var(--dim)'}">${h.d > 0 ? '+' : ''}${h.d}</b></div>`).join('') : '<p>Henüz hakkında haber çıkmadı.</p>'}`; }
    return `<div class="scr"><div class="mic">Saha dışı</div><h1>Hayat</h1>${wallet()}
      <div class="card row" style="padding:10px 14px">${ic('elmas', 30)}<div><div class="mic">Yaşam puanı</div><b style="font-size:18px">${ys}</b></div><div class="sp"></div><div style="text-align:right"><div class="mic">Haftalık gider</div><b style="font-size:16px">${NUM(gd)}</b></div></div>
      ${tabs}${body}</div>${nav('hayat')}`;
  },
  rapor() {
    const R = S.rep; if (!R) { view = 'hub'; return V.hub(); } const need0 = lvNeed(R.lvl0), need = lvNeed(R.lvl), up = R.lvl - R.lvl0;
    const from = up ? 0 : R.lxp0 / need0 * 100, to = R.lxp / need * 100;
    setTimeout(() => { const b = document.getElementById('xpb'); if (b) b.style.width = to + '%'; }, 120);
    return `<div class="scr"><div class="mic">Maç sonu raporu${R.derbi ? ' · DERBİ' : ''}${R.sim ? ' · simüle edildi' : ''}</div><h1 style="font-size:24px">${esc((R.score || '').split(' · ')[0])}</h1>
      <div class="card row" style="gap:14px"><div style="text-align:center;min-width:70px"><div class="mic">Puanın</div><b style="font-size:34px;color:${R.rating >= 7.5 ? 'var(--acct)' : R.rating < 5.5 ? 'var(--red)' : 'var(--txt)'}">${R.rating.toFixed(1)}</b></div><div style="flex:1"><div class="mic">Form</div><div class="row" style="gap:5px;flex-wrap:wrap">${S.form.map(fchip).join('')}</div></div></div>
      <div class="card col" style="${up ? 'outline:2px solid var(--acco)' : ''}"><div class="row">${ic('artis', 40)}<div style="flex:1"><div class="mic">Tecrübe</div><b style="font-size:18px">+${R.xp} TP</b></div><div style="text-align:right"><div class="mic">Seviye</div><b style="font-size:22px">${R.lvl}</b></div></div>
        <div class="bar acc"><i id="xpb" style="width:${from}%;transition:width 1.1s cubic-bezier(.2,.8,.2,1)"></i></div><small style="color:var(--dim)">${R.lxp} / ${need} TP</small>
        ${up ? `<div class="row" style="gap:10px;padding:10px 12px;border-radius:12px;background:var(--accbg)">${ic('yildiz', 30)}<div style="flex:1"><b style="color:var(--acct)">SEVİYE ATLADIN! ${R.lvl0} → ${R.lvl}</b><br><small>+${R.gp} gelişim puanın var, Antrenman ekranında yeteneklerine dağıt.</small></div></div>` : R.gp > 0 ? `<small style="color:var(--acct)">+${R.gp} gelişim puanı kazandın</small>` : ''}</div>
      <div class="row" style="gap:8px;align-items:stretch"><div class="card col" style="flex:1;padding:12px;gap:4px"><div class="mic">Piyasa değeri</div><div class="row" style="gap:6px">${ic('para', 22)}<b style="font-size:18px">${MNF(R.val)}</b>${arrow(R.val - R.val0)}</div><small style="color:var(--dim)">${R.val === R.val0 ? 'değişmedi' : (R.val > R.val0 ? '+' : '−') + MNF(Math.abs(R.val - R.val0))}</small></div>
        <div class="card col" style="flex:1;padding:12px;gap:4px"><div class="mic">Dünya sıralaması</div><div class="row" style="gap:6px"><b style="font-size:18px">#${NUM(R.rank)}</b>${arrow(R.rank - R.rank0, true)}</div><small style="color:var(--dim)">${R.rank === R.rank0 ? 'değişmedi' : (R.rank < R.rank0 ? NUM(R.rank0 - R.rank) + ' basamak yükseldin' : NUM(R.rank - R.rank0) + ' basamak düştün')}</small></div></div>
      ${R.kd ? `<div class="card row">${ic(S.kadro === 4 ? 'pazubant' : 'formano', 40)}<div><div class="mic">Kadro</div><b>${R.kd}</b></div></div>` : ''}
      ${R.hd.map(h => `<div class="card row" style="outline:1.5px solid var(--acco)">${ic('madalya', 40)}<div><div class="mic" style="color:var(--acct)">Hedef tamamlandı</div><b>${h.ad}</b><br><small style="color:var(--dim)">${h.para ? NUM(h.para) + ' para · ' : ''}+${h.gp} gelişim puanı</small></div></div>`).join('')}
      <div class="card"><small>${R.msg}</small></div>
      <button class="btn" data-a="repok">Devam</button></div>`;
  },
  dukkan() {
    regen(); const tabs = `<div class="tabs">${[['icecek', 'İçecek', 'kutu1'], ['krampon', 'Krampon', 'kr0'], ['top', 'Top', 'kafatop']].map(([k, n, i]) => `<div class="${shopTab === k ? 'on' : ''}" data-a="shop" data-v="${k}">${ic(i, 18)}${n}</div>`).join('')}</div>`;
    const body = shopTab === 'top' ? `<p>Antrenman topu antrenmanlarda kazandığın tecrübeyi artırır. Bir kez alınır, eskimez.</p>` + TOPS.map((tp, i) => `<div class="card row">${icb('kafatop', 64)}<div style="flex:1"><b>${tp.ad}</b><br><small style="color:var(--dim)">${tp.d}</small></div>${(S.top || 0) >= i ? `<span class="mic" style="color:var(--acct)">${(S.top || 0) === i ? 'Kullanıyorsun' : 'Var'}</span>` : `<button class="btn sm ${S.money < tp.f ? 'ghost' : ''}" data-a="buytop" data-v="${i}">${TL(tp.f)}</button>`}</div>`).join('')
      : shopTab === 'icecek' ? `<div class="row">${ic('kutu1', 26)}<h2>Enerji içeceği</h2><div class="sp"></div><span class="mic">Oyun parasıyla</span></div>
        <div class="card row">${icb('kutu1')}<div><div class="mic">Elinde</div><b style="font-size:22px">${S.cans} kutu</b><br><small style="color:var(--dim)">Enerji +%25</small></div><div class="sp"></div><button class="btn sm ${S.cans && S.energy < 100 ? '' : 'ghost'}" data-a="drink" data-v="n">İç</button></div>
        ${NPACK.map((p, i) => `<div class="card row">${icb(['kutu1', 'kutu3', 'kutu10'][i])}<div><b style="font-size:16px">${p.n} kutu</b><br><small style="color:var(--dim)">${p.n * 25}% enerji</small></div><div class="sp"></div><button class="btn sm ${S.money < p.f ? 'ghost' : ''}" data-a="buypack" data-v="n${i}">${TL(p.f)}</button></div>`).join('')}
        <div class="row" style="margin-top:8px">${ic('tkutu1', 26)}<h2>Turbo</h2><div class="sp"></div><span class="mic" style="color:var(--acct)">Özel içecek</span></div>
        <div class="card col" style="outline:1px solid var(--line)"><div class="row">${icb('tkutu1')}<div><div class="mic">Elinde</div><b style="font-size:22px">${S.tcans} kutu</b></div><div class="sp"></div><button class="btn sm ${S.tcans ? '' : 'ghost'}" data-a="drink" data-v="t">İç</button></div>
          <div class="row">${ic('artis', 30)}<p style="font-size:12px">Her kutu: enerji +%50 ve rastgele iki yeteneğin kalıcı olarak +1 artar.</p></div></div>
        ${TPACK.map((p, i) => `<div class="card row">${icb(['tkutu3', 'tkutu10', 'tkutu10'][i])}<div><b style="font-size:16px">${p.n} kutu Turbo</b><br><small style="color:var(--dim)">${p.n * 50}% enerji · ${p.n * 2} yetenek puanı</small></div><div class="sp"></div><button class="btn sm" data-a="buypack" data-v="t${i}">${p.f}</button></div>`).join('')}
        <p style="font-size:12px">Test sürümü: Turbo için gerçek ödeme alınmıyor, kutular doğrudan ekleniyor.</p>`
      : BORDER.map(i => { const b = BOOTS[i], own = b.d90 ? S.d90.own && (S.d90.inf || S.d90.left > 0) : S.own.includes(i), on = S.boots === i;
        const right = on ? '<span class="mic" style="color:var(--acct)">Ayağında</span>' : own ? `<button class="btn sm ghost" data-a="buyboot" data-v="${i}">Giy</button>` : b.d90 ? '' : `<button class="btn sm ${!b.prm && S.money < b.f ? 'ghost' : ''}" data-a="buyboot" data-v="${i}">${b.prm ? b.fp : b.f ? TL(b.f) : 'Giy'}</button>`;
        const d9 = !b.d90 ? '' : `<div class="row">${ic('doksan', 44)}<p style="font-size:12px">Kaleyi bulan her vuruş üst köşeye gider; kaleci neredeyse hiç kurtaramaz. ${S.d90.inf ? '<b style="color:var(--acct)">Sınırsız senin.</b>' : S.d90.own ? `<b style="color:var(--acct)">Bu sezon kalan: ${S.d90.left} maç.</b> Her sezon ${D90.sezon} maç hakkın yenilenir.` : `Sezonda ${D90.sezon} maç giyebilirsin ya da sınırsız alırsın.`}</p></div>${S.d90.inf ? '' : `<div class="col">${S.d90.own ? '' : `<button class="btn sm" data-a="buy90" data-v="10">Sezonda ${D90.sezon} maç · ${D90.f10}</button>`}<button class="btn sm ${S.d90.own ? '' : 'ghost'}" data-a="buy90" data-v="inf"><span class="row" style="justify-content:center;gap:6px">${ic('sonsuz', 18)}Sınırsız · ${D90.finf}</span></button></div>`}`;
        const wr = i && !b.prm && !b.d90 && own ? `<div class="stat" style="grid-template-columns:76px 1fr 40px"><span>Yıpranma</span>${bar(bootWear(i), false)}<b>%${bootWear(i)}</b></div>${bootWear(i) >= 5 ? `<button class="btn ghost sm" style="width:100%" data-a="bootfix" data-v="${i}">Bakım · ${NUM(bootFixCost(i))}${bootK(i) < 1 ? ' · etki şu an %' + Math.round(bootK(i) * 100) : ''}</button>` : ''}` : '';
        return `<div class="card col" style="${b.prm ? 'outline:1px solid var(--line)' : ''}"><div class="row">${icb('kr' + i, 84)}<div>${b.prm ? '<div class="mic" style="color:var(--acct)">Özel krampon</div>' : ''}<b style="font-size:16px">${b.ad}</b><br><small style="color:var(--dim)">${bootTxt(b)}</small></div><div class="sp"></div>${right}</div>${wr}${d9}</div>`; }).join('') + '<p style="font-size:12px">Kramponlar her maçta biraz yıpranır; %70\'i geçince etkisi yarıya iner, %100\'de biter. Özel kramponlar yıpranmaz. Test sürümü: özel kramponlar için gerçek ödeme alınmıyor.</p>';
    return `<div class="scr">${head('Dükkân', '', 'dukkan')}${wallet()}${tabs}${body}</div>`;
  },
  ekip() {
    const row = (k, ad, acik, f) => `<div class="card col"><div class="row">${icb(k === 'menajer' ? 'canta' : 'pano')}<div><b style="font-size:16px">${ad}</b><br><small style="color:var(--dim)">${acik}</small></div><div class="sp"></div>${S.staff[k] > 0 ? `<span class="mic" style="color:var(--acct)">${S.staff[k]} maç kaldı</span>` : ''}</div><button class="btn sm ${S.money < f ? 'ghost' : ''}" style="width:100%" data-a="hire" data-v="${k}">${S.staff[k] > 0 ? 'Süreyi uzat' : 'Anlaş'} · 15 maç · ${TL(f)}</button></div>`;
    return `<div class="scr">${head('Ekip', '', 'el')}${wallet()}${row('menajer', 'Menajer', 'Maç başı ücretin %20 artar', 3000)}${row('antrenor', 'Kişisel antrenör', 'Antrenman %10 enerji harcar, maç sonrası +%5 dinlenme', 2500)}${crewCard('sofor')}${crewCard('asistan')}</div>`;
  },
  olay() {
    return `<div class="scr"><div class="mic">Hafta ${S.week} · olay</div><div class="hero" style="min-height:200px"><div class="ring"></div><div class="ln"></div><div style="position:relative;margin-bottom:10px">${ic(ev.basin ? 'mikrofon' : ev.rus ? 'kese' : ev.sor ? 'ceza' : ev.santaj ? 'tel' : ev.sp ? 'el' : ev.pt ? 'kalp' : ev.tr != null || ev.twNo ? 'transfer' : ev.dil ? 'kadro' : ev.k && ev.k[0] === 'e' ? EVI[+ev.k.slice(1)] || 'mikrofon' : EVI[EVENTS.indexOf(ev)] || 'mikrofon', 84)}</div>${ev.basin ? '<div class="mic" style="position:relative">Basın toplantısı</div>' : ev.sor ? '<div class="mic" style="position:relative;color:var(--red)">Etik Kurul</div>' : ev.dil ? '<div class="mic" style="position:relative">İkilem</div>' : ''}<h2 style="position:relative;text-align:center;line-height:1.35;max-width:310px">${adla(ev.t)}</h2></div>
      ${ev.o.map((o, i) => `<button class="btn ${i ? 'ghost' : ''}" style="height:auto;padding:13px 18px;line-height:1.3" data-a="choose" data-v="${i}">${o[0]}<br><span style="font-weight:600;font-size:12px;opacity:.7">${ev.neg || ev.twNo ? '' : ev.basin ? (o[3] ? 'Söz verirsin' : Object.entries(o[1]).some(([k2, x]) => k2 !== 'para' && effV(x) <= -4) || (o[1].para && effV(o[1].para) < 0) ? 'Riskli cevap' : 'Ölçülü cevap') : ev.rus ? ['Yakalanırsan bir sezon men ve sözleşme feshi', 'Hiçbir şey olmaz', 'İmaj +6 · hoca +4 · taraftar +4'][i] : ev.sor ? ['Ceza bir kademe hafifler', 'Ceza bir kademe hafifler, dürüstlüğün takdir edilir', 'Delil zayıfsa temize çıkarsın; değilse ceza ağırlaşır'][i] : ev.santaj ? ['Susar ama yine isteyebilir', 'Konuşursa soruşturma açılır'][i] : effTxt(o[1]) || 'Bir şey değişmez'}</span></button>`).join('')}</div>`;
  },
  emekli() {
    const yeniRekor = rekorGuncelle(), kp = kariyerPuani(), rk = rekor();
    const k = S.kar, c = club(), row = (i, n, v) => `<div class="card row" style="padding:12px 14px">${ic(i, 30)}<span>${n}</span><div class="sp"></div><b style="font-size:18px">${v}</b></div>`;
    return `<div class="scr"><div class="hero" style="min-height:230px"><div class="ring"></div><div class="ln"></div><div style="position:relative">${ic('emekli', 96)}</div>
      <div class="mic" style="position:relative">Kariyer sona erdi · ${S.age} yaş</div><h1 style="position:relative;text-align:center">${esc(S.p.ad)} ${esc(S.p.soyad)}</h1><p style="position:relative;text-align:center">Son kulübü ${c.ad} · ${k.sezon} sezon · en yüksek ${COUNTRY[S.u].ligs[k.tepe]}</p></div>
      ${S.omurBoyu ? `<div class="card row" style="outline:1.5px solid var(--red)">${ic('ceza', 48)}<div><b style="color:var(--red)">Futboldan ömür boyu men edildin</b><br><small style="color:var(--dim)">İkinci şike suçu kariyerini bitirdi.</small></div></div>` : ''}
      <div class="card row" style="${yeniRekor ? 'outline:2px solid var(--acco)' : ''}">${ic('stat', 48)}<div style="flex:1"><div class="mic">Kariyer puanı</div><b style="font-size:28px">${NUM(kp)}</b></div><small style="text-align:right;color:${yeniRekor ? 'var(--acct)' : 'var(--dim)'}">${yeniRekor ? 'YENİ REKOR!' : rk ? 'Rekor ' + NUM(rk.p) + '<br>' + esc(rk.ad) : ''}</small></div>
      ${row('stat', 'Maç', k.mac)}${row('sut', 'Gol', k.gol)}${row('pas', 'Asist', k.asist)}${row('kupa2', 'Kupa', k.kupa)}${row('kupa', 'Lig şampiyonluğu', k.samp)}${row('milli', 'Milli maç / gol', S.nat.caps + ' / ' + S.nat.gol)}${row('yildiz', 'Yıldız', S.star)}${row('para', 'Toplam kazanç', NUM(k.kazanc))}
      <div class="row"><h2>Futboldan sonra</h2></div>
      ${S.sonra ? `<div class="card row">${ic(S.sonra === 'antrenor' ? 'hoca' : 'yorumcu', 72)}<div><b>${S.sonra === 'antrenor' ? (S.biz.includes('okul') ? 'Kendi futbol okulunun başına geçtin' : c.ad + ' altyapısında antrenörlüğe başladın') : (S.imaj >= 60 || S.sm.t >= 500000 ? 'Ulusal kanalda maç yorumcusu oldun' : 'Yerel bir kanalda yorumculuğa başladın')}</b><br><small style="color:var(--dim)">${S.sonra === 'antrenor' ? 'Yeni nesle bildiklerini aktarıyorsun.' : 'Ekranlarda artık maçları sen anlatıyorsun.'}${bizInc() ? ' İşletmelerin haftada ' + NUM(bizInc()) + ' getirmeye devam ediyor.' : ''}</small></div></div>`
        : `<div class="card row" data-a="sonra" data-v="antrenor">${ic('hoca', 64)}<div><b>Antrenör ol</b><br><small style="color:var(--dim)">Sahada kal, gençleri yetiştir</small></div></div><div class="card row" data-a="sonra" data-v="yorumcu">${ic('yorumcu', 64)}<div><b>Yorumcu ol</b><br><small style="color:var(--dim)">Mikrofonun başına geç</small></div></div>`}
      <button class="btn" data-a="new">Yeni kariyer</button><button class="btn ghost" data-a="title">Ana menü</button></div>`;
  },
  vs() {
    const f = fixture(), bench = benchNow(f), out = S.inj > 0 ? 'sakat' : (S.ban > 0 || S.kd > 0) && f.tip !== 'milli' ? (S.kd > 0 ? 'kadro' : 'ceza') : '';
    const side = (cl, ad, col) => `<div class="col" style="align-items:center">${cl ? badge(cl, 104) : `<div style="width:104px;height:104px;border-radius:26px;display:grid;place-items:center;background:${col[0]};outline:4px solid ${col[1]}">${ic('milli', 70)}</div>`}<b>${ad}</b>${kit({ c: col }, 64)}</div>`;
    const top = `<div class="scr"><div class="row"><button class="btn ghost sm" data-a="go" data-v="hub">Geri</button><div class="sp"></div><span class="mic">${f.ust}</span></div>
      <div class="hero" style="gap:18px"><div class="ring"></div><div class="ln"></div><div class="row" style="position:relative;gap:26px">
        ${side(f.c, f.meAd, f.kol[0])}<span class="mic">–</span>${side(f.o, f.oppAd, f.kol[1])}</div></div>`;
    if (f.derbi) f.z.et = f.z.et.includes('Derbi') ? f.z.et : f.z.et.concat(['Derbi']);
    const zc = f.z.D < 0.9 ? 'var(--acc)' : f.z.D < 1.05 ? 'var(--txt)' : f.z.D < 1.2 ? '#ffb020' : 'var(--red)';
    const zor = `<div class="card col" style="padding:12px 14px"><div class="row"><span class="mic">Zorluk</span><div class="sp"></div><b style="color:${zc}">${f.z.ad}</b></div><div class="row" style="gap:6px;flex-wrap:wrap">${f.z.et.map(e => `<span class="badge2" style="padding:4px 10px;border-radius:999px;background:var(--card2);font-size:12px">${e}</span>`).join('')}</div><div class="kv"><span>Rakip gücü</span><b>${f.z.opp}</b></div><div class="kv"><span>Senin gücün</span><b>${f.z.ben}</b></div></div>`;
    if (out) return top + `<div class="card row">${icb(out === 'sakat' ? 'saglik' : out === 'kadro' ? 'kadro' : 'kirmizi', 48)}<div><b>${out === 'sakat' ? 'Sakatsın · ' + S.inj + ' hafta' : out === 'kadro' ? 'Kadro dışısın · ' + S.kd + ' maç' : 'Cezalısın · ' + S.ban + ' maç'}</b><br><small style="color:var(--dim)">Bu maç sensiz oynanacak.</small></div></div><div class="sp"></div><button class="btn" data-a="kickoff">Maçı sensiz oynat</button></div>`;
    return top + zor + planCard(f) + `
      <div class="card col"><div class="row" style="gap:6px">${ic('enerji', 22)}<span class="mic">Enerjin</span><div class="sp"></div><b style="font-size:13px">%${S.energy}</b></div>${bar(S.energy, true)}
        <p>${bench ? (S.kadro <= 1 ? `Kadrodaki yerin: ${KADRO[S.kadro]}. Bu maça yedek başlıyorsun, ikinci yarıda oyuna girersin.` : 'Hoca sana güvenmiyor: yedek başlıyorsun, ikinci yarıda oyuna girersin.') : S.energy < 40 ? 'Yorgunsun: daha az pozisyon bulur, daha isabetsiz vurursun.' : 'İlk 11\'desin.'}</p>
        ${S.cans && S.energy < 100 ? `<button class="btn ghost sm" style="width:100%" data-a="drink"><span class="row" style="justify-content:center;gap:8px">${ic('kutu1', 22)}Enerji içeceği iç · ${S.cans} kutu</span></button>` : ''}${S.tcans ? `<button class="btn ghost sm" style="width:100%" data-a="drink" data-v="t"><span class="row" style="justify-content:center;gap:8px">${ic('tkutu1', 22)}Turbo iç · ${S.tcans} kutu</span></button>` : ''}</div>
      <div class="card row" style="padding:12px 14px">${icb('kr' + S.boots, 48)}<div><div class="mic">Krampon</div><b>${BOOTS[S.boots].ad}</b><br><small style="color:var(--dim)">${BOOTS[S.boots].d90 && !S.d90.inf ? 'Bu maçla kalan ' + (S.d90.left - 1) + ' olur' : bootTxt(BOOTS[S.boots])}${bootK(S.boots) < 1 ? ` · <span style="color:var(--red)">yıpranmış, etki %${Math.round(bootK(S.boots) * 100)}</span>` : ''}</small></div><div class="sp"></div><button class="btn ghost sm" data-a="shop" data-v="krampon">Değiştir</button></div>
      <button class="btn" data-a="kickoff">Maça çık</button>${simKart(f)}</div>`;
  }
};
const ICON = { lig: '<path d="M7 4h10v5a5 5 0 0 1-10 0V4zM9 20h6M12 14v6M7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3"/>', yetenek: '<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.3 6-5.4-3.1-5.4 3.1 1.3-6L3.4 9.3l6-.7z"/>', hayat: '<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.500-7 10-7 10z"/>', go: '<path d="M5 12h13M13 6l6 6-6 6"/>' };
const NAVI = { lig: 'kupa', yetenek: 'surme', hayat: 'kalp' };
function watchSec() { const brands = [...new Set(WATCHES.map(w => w.b))], wimg = (id, z) => `<img alt="" src="img/w/${id}.webp?v=${window.__V || 0}" style="width:${z}px;height:${z}px;object-fit:contain;flex:none">`;
  return `<div class="row"><h2>Saat koleksiyonu</h2><div class="sp"></div><span class="mic">${S.watches.length} saat · yaşam +${watchY()}</span></div>` +
    S.watches.map((o, i) => { const w = WT(o.id), v = wVal(o); return `<div class="card col" style="gap:8px"><div class="row">${wimg(o.id, 72)}<div style="flex:1"><div class="mic">${w.b}</div><b>${w.m}</b><br><small style="color:var(--dim)">Değeri ${NUM(v)} <span style="color:${v >= o.buy ? 'var(--acct)' : 'var(--red)'}">(${v >= o.buy ? '+' : ''}${NUM(v - o.buy)})</span></small></div></div><button class="btn ghost sm" style="width:100%" data-a="sellw" data-v="${i}">Sat · ${NUM(Math.round(v * 0.9 / 100) * 100)}</button></div>`; }).join('') +
    `<div class="tabs">${brands.map(b => `<div class="${wBrand === b ? 'on' : ''}" data-a="wb" data-v="${b}" style="font-size:12px">${b}</div>`).join('')}</div>` +
    WATCHES.filter(w => w.b === wBrand && !S.watches.some(o => o.id === w.id)).map(w => `<div class="card row">${wimg(w.id, 72)}<div style="flex:1"><div class="mic">${WTIP[w.tip]}</div><b>${w.m}</b><br><small style="color:var(--dim)">Yaşam +${w.y}${w.tip === 'komp' || w.tip === 'altin' ? ' · değer kazanır' : ''}</small></div><button class="btn sm ${S.money < w.f ? 'ghost' : ''}" data-a="buyw" data-v="${w.id}">${TL(w.f)}</button></div>`).join(''); }
const CM2 = j => (typeof j.club === 'number' && CLUBS[j.club] && j.lg) ? CLUBS[j.club] : null;   // kayıt özetindeki kulüp (eski biçim kayıtlarda yok)
function hedefList() { const all = HEDEF.map(h => { const [a, b] = h[2](); return { h, a, b, ok: !!S.hed[h[0]] }; }), done = all.filter(x => x.ok).length;
  const next = all.filter(x => !x.ok).sort((x, y) => y.a / y.b - x.a / x.b);
  return `<div class="card col"><div class="row">${ic('artis', 40)}<div style="flex:1"><b>Kariyer hedefleri</b><br><small style="color:var(--dim)">${done} / ${HEDEF.length} tamamlandı · her biri para ve gelişim puanı kazandırır</small></div></div>${bar(done / HEDEF.length * 100, true)}</div>
    ${next.map(({ h, a, b }) => `<div class="card col" style="padding:12px 14px;gap:6px"><div class="row">${ic(h[5], 34)}<div style="flex:1"><b style="font-size:14px">${h[1]}</b><br><small style="color:var(--dim)">${h[3] ? NUM(Math.round(h[3] * PAYX[S.u])) + ' para · ' : ''}+${h[4]} gelişim puanı</small></div><small style="color:var(--dim)">${b > 1000 ? MNF(Math.min(a, b)) + ' / ' + MNF(b) : b > 1 ? Math.min(a, b) + ' / ' + b : ''}</small></div>${b > 1 ? bar(Math.min(100, a / b * 100)) : ''}</div>`).join('')}
    ${done ? `<div class="mic">Tamamlananlar</div>` + all.filter(x => x.ok).map(({ h }) => `<div class="card row" style="padding:10px 14px;opacity:.75">${ic(h[5], 28)}<b style="flex:1;font-size:13px">${h[1]}</b><span class="mic" style="color:var(--acct)">${S.hed[h[0]]}. sezon</span></div>`).join('') : ''}`; }
// Tema: aydınlık (varsayılan), karanlık ya da telefonun ayarı
const TEMAS = [['acik', 'Aydınlık'], ['koyu', 'Karanlık'], ['sistem', 'Telefona göre']];
const temaNow = () => { try { return localStorage.getItem('onbir_tema') || 'acik'; } catch (e) { return 'acik'; } };
function temaSet(t) { try { localStorage.setItem('onbir_tema', t); } catch (e) { /* yok say */ }
  const lt = t === 'acik' || (t === 'sistem' && window.matchMedia && matchMedia('(prefers-color-scheme: light)').matches);
  document.documentElement.classList.toggle('lt', lt); const m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = lt ? '#f2f4f7' : '#0b0c0f'; }
try { matchMedia('(prefers-color-scheme: light)').addEventListener('change', () => { if (temaNow() === 'sistem') temaSet('sistem'); }); } catch (e) { /* eski tarayıcı */ }
function temaCard() { const m = temaNow(); return `<div class="card col" style="gap:8px;padding:12px"><div class="mic">Görünüm</div><div class="row" style="gap:6px">${TEMAS.map(([k, n]) => `<button class="btn sm ${k === m ? '' : 'ghost'}" style="flex:1;padding:0 4px;font-size:12px" data-a="tema" data-v="${k}">${n}</button>`).join('')}</div></div>`; }
// Ses ayarı: video izlerken ya da müzik dinlerken oyunun onları durdurmaması için
const SESM = [['karis', 'Diğer seslerle', 'Video ve müzik durmaz; telefon sessizdeyse oyun da sessiz'], ['oncelik', 'Oyun öncelikli', 'Sessiz tuşunda bile çalar; videoyu, müziği durdurur'], ['kapali', 'Kapalı', 'Oyunda hiç ses yok']];
function sesCard() { const m = (window.__sfx && window.__sfx.mode) || 'karis', d = SESM.find(x => x[0] === m) || SESM[0];
  return `<div class="card col" style="gap:8px;padding:12px"><div class="mic">Ses</div><div class="row" style="gap:6px">${SESM.map(([k, n]) => `<button class="btn sm ${k === m ? '' : 'ghost'}" style="flex:1;padding:0 4px;font-size:12px" data-a="sesmod" data-v="${k}">${n}</button>`).join('')}</div>
    <small style="color:var(--dim)">${d[2]}</small>${m !== 'kapali' ? '<button class="btn ghost sm" data-a="sestest">Ses testi</button>' : ''}</div>`; }
function crewCard(k) { const c = CREW[k], on = S.crew[k]; return `<div class="card col"><div class="row">${ic(k, 64)}<div><b style="font-size:16px">${c.ad}</b><br><small style="color:var(--dim)">${c.d}</small></div></div><button class="btn sm ${on ? 'ghost' : ''}" style="width:100%" data-a="crew" data-v="${k}">${on ? 'İşten çıkar' : 'İşe al'} · haftalık ${NUM(c.f)}</button></div>`; }
function nav(cur) {
  const it = (k, n) => `<div data-a="go" data-v="${cur === k ? 'hub' : k}" style="${cur === k ? 'outline:1.5px solid var(--txt)' : ''}">${ic(NAVI[k], 26)}${cur === k ? 'Ana sayfa' : n}</div>`;
  return `<div class="nav">${it('lig', 'Lig')}${it('yetenek', 'Antrenman')}${it('hayat', 'Hayat')}<div class="go" data-a="go" data-v="vs">${ic('stat', 28)}Oyna</div></div>`;
}
V.rpt = rpView; V.simsonuc = simView; V.transfer = twView; V.masa = masaView;
function render() { document.body.classList.remove('match'); $.innerHTML = (V[view] || V.title)(); const s = $.querySelector('.scr'); if (s) s.scrollTop = 0; if (S && view !== 'title' && S.cel && S.cel.length) showCel(); }

// ---------- kariyer mantığı ----------
function allOffers() {
  const u = +draft.ulke || 0, ids = CLUBS.filter(c => c.u === u && c.t === 0).sort(() => Math.random() - 0.5), a = ids.find(c => c.guc <= 4).i, b = ids.find(c => c.guc >= 5 && c.guc <= 7).i, c = ids.find(c => c.guc >= 8).i;
  return [{ club: a, ucret: 750, gol: 400, asist: 250, rol: 'İlk 11 garantisi', guven: 'Yüksek', hoca: 60 }, { club: b, ucret: 1200, gol: 500, asist: 300, rol: 'Rotasyon oyuncusu', guven: 'Orta', hoca: 45 }, { club: c, ucret: 1700, gol: 650, asist: 400, rol: 'Şampiyonluk adayı, yerini kapman gerek', guven: 'Düşük', hoca: 30 }];
}
function startCareer() {
  const d = draft, o = d.offers[d.pick], st = STIL.find(x => x.id === d.stil);
  S = fix({ v: 1, p: { ad: d.ad.trim(), soyad: d.soyad.trim(), uyruk: d.uyruk, sehir: d.sehir, mevki: d.mevki, ayak: d.ayak, stil: d.stil, ten: +d.ten || 0, sac: +d.sac || 0, no: clamp(parseInt(d.no, 10) || 9, 1, 99) }, skills: Object.assign({}, st.s), age: 16,
    club: o.club, ucret: o.ucret, gol: o.gol, asist: o.asist, rol: o.rol, money: 500, energy: 100, cans: 3, star: 1, xp: 0,
    rel: { hoca: o.hoca, takim: 40, taraftar: 30 }, week: 1, year: 1, st: { mac: 0, gol: 0, asist: 0, rt: 0 }, last: '', lvl: 1, lxp: 0, gp: 3, form: [], vh: [], hed: {}, gk: {}, news: [], clubMac: 0, efor: 1, yon: 'denge', cs: { mac: 0, gol: 0, asist: 0, rt: 0 }, hist: [], bw: {}, hw: 0, top: 0, kup: [], iz: 0, izL: 0, seen: [], res: {}, sabika: 0, atlar: [], kadro: /İlk 11/.test(o.rol) ? 2 : 1,
    u: CLUBS[o.club].u, tier: 0, lg: newLg(), table: newTable(newLg(), CLUBS[o.club].u, 0) });
  pickNext(); nextSpecial(); setSeasonGoal(); S.vh = [mvalue()]; save(); tab = 'durum'; view = 'hub'; render(); toast(`${CLUBS[S.club].ad} ile imzaladın`);
}
function ranked() { return league().map(i => ({ t: S.table[i] || (S.table[i] = zeroRow()), i })).sort((a, b) => (b.t.p - a.t.p) || ((b.t.gf - b.t.ga) - (a.t.gf - a.t.ga)) || (b.t.gf - a.t.gf)); }
function pickNext() { S.next = pick(league().filter(i => i !== S.club)); }
function addRes(a, b, ga, gb) { S.res = S.res || {}; S.res[a + '-' + b] = [ga, gb]; for (const [t, g] of [[a, ga], [b, gb]]) if (t !== S.club) { let n = 0; for (let k = 0; k < g; k++) if (Math.random() < 0.4) n++; S.gk[t] = (S.gk[t] || 0) + n; }
  const A = S.table[a], B = S.table[b]; A.gf += ga; A.ga += gb; B.gf += gb; B.ga += ga; if (ga > gb) { A.w++; A.p += 3; B.l++; } else if (ga < gb) { B.w++; B.p += 3; A.l++; } else { A.d++; B.d++; A.p++; B.p++; } }
function simOthers() { const W = S.wfx && S.wfx.key === `${wkKey()}-${S.club}-${S.next}-${S.u}-${S.tier}` ? S.wfx : null, rest = W ? W.ll.flat() : league().filter(i => i !== S.club && i !== S.next).sort(() => Math.random() - 0.5); for (let i = 0; i + 1 < rest.length; i += 2) { const a = rest[i], b = rest[i + 1], g = t => { let n = 0; for (let k = 0; k < 6; k++) if (Math.random() < 0.12 + CLUBS[t].guc * 0.018) n++; return n; }; addRes(a, b, g(a), g(b)); } }
function hue(hex) { const n = parseInt(hex.slice(1), 16), r = (n >> 16) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn; if (d < 0.12) return { grey: true, l: (mx + mn) / 2 }; const h = mx === r ? ((g - b) / d + (g < b ? 6 : 0)) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; return { h: h * 60, l: (mx + mn) / 2 }; }
function clash(a, b) { const A = hue(a), B = hue(b); if (A.grey || B.grey) return A.grey && B.grey && Math.abs(A.l - B.l) < 0.3; let d = Math.abs(A.h - B.h); if (d > 180) d = 360 - d; return d < 40; }
function kits(c, o) { const me = c.c[0]; let opp = o.c[0]; if (clash(me, opp)) opp = clash(me, o.c[1]) ? '#f2f4f7' : o.c[1]; return [me, opp]; }
const natOf = () => NATIONS.find(x => x.ad === S.p.uyruk) || { ad: 'Milli Takım', k: 'MİLLİ', c: ['#e0362b', '#f2f4f7'] };
function kits2(a, b) { let o = b; if (clash(a[0], b[0])) o = clash(a[0], b[1]) ? ['#f2f4f7', b[0]] : [b[1], b[0]]; return [a, o]; }
function nextSpecial() {
  S.sp = null; const yab = NATIONS.filter(x => x.ad !== natOf().ad);
  if (S.tur && S.tur.alive) S.sp = { tip: 'milli', turnuva: true, tur: S.tur.r, opp: pick(yab).ad, ev: null };       // Milletler Kupası sezon başında art arda oynanır
  else if (S.eu.in && S.eu.alive && EUW.includes(S.week) && S.eu.w !== S.week) { const r = S.eu.r, pool = [0, 1, 2, 3].filter(u => u !== S.u).flatMap(u => S.lg[u][2]).filter(i => CLUBS[i].guc >= Math.min(8, 4 + r * 2)); S.sp = { tip: 'avrupa', tur: r, opp: pick(pool), ev: r === 3 ? null : Math.random() < 0.5 }; }
  else if (S.cup.alive && CUPW.includes(S.week) && S.cup.w !== S.week) { const n = pick(S.lg[S.u].flat().filter(i => i !== S.club)); S.sp = { tip: 'kupa', tur: S.cup.r, opp: n, ev: S.cup.r === 3 ? null : Math.random() < 0.5 }; }
  else if (S.nat.in && NATW.includes(S.week) && S.nat.w !== S.week) S.sp = { tip: 'milli', opp: pick(NATIONS.filter(x => x.ad !== natOf().ad)).ad, ev: Math.random() < 0.5 };
}
// Zorluk: rakibin gücü (lig seviyesi + lig içi yeri) ile senin gücünün (yeteneklerin + kulübün) farkı; üstüne maçın şartları biner.
function zorluk(oppPow, ctx) {
  const ben = Math.round(overall() * 0.65 + POW(club(), S.tier) * 0.35); let D = 1 + (oppPow - ben) / 100 * 0.9; const et = [];
  if (ctx.ev === true) { D *= 0.95; et.push('Evinde'); } else if (ctx.ev === false) { D *= 1.07; et.push('Deplasman'); } else et.push('Tarafsız saha');
  if (ctx.kupa != null) { D *= 1.03 + 0.04 * ctx.kupa; et.push(ctx.kupa === 3 ? 'Kupa finali' : 'Kupa maçı'); }
  if (ctx.sampiyonluk) { D *= 1.1; et.push('Şampiyonluk maçı'); }
  if (ctx.milli) { D *= 1.08; et.push('Milli maç'); }
  if (ctx.avrupa) { D *= 1.05; et.push('Avrupa maçı'); }
  if (ctx.derbi) { D *= 1.06; et.push('Derbi'); }
  D = clamp(D, 0.72, 1.45);
  return { D, ben, opp: oppPow, et, ad: D < 0.9 ? 'Kolay' : D < 1.05 ? 'Dengeli' : D < 1.2 ? 'Zor' : 'Çok zor' };
}
function fixture() {
  const sp = S.sp, c = club();
  if (sp && sp.tip === 'milli') { const my = natOf(), o = NATIONS.find(x => x.ad === sp.opp), z = zorluk(clamp(60 + S.tier * 10 + (sp.turnuva ? sp.tur * 3 : 0), 55, 92), { ev: sp.ev, milli: true, kupa: sp.turnuva && sp.tur >= 3 ? sp.tur - 2 : null }); return { tip: 'milli', ust: sp.turnuva ? `Milletler Kupası · ${TURR[sp.tur]}` : 'Milli maç', meAd: my.ad, oppAd: o.ad, meK: my.k.slice(0, 3), oppK: o.k.slice(0, 3), kol: kits2(my.c, o.c), diff: z.D, z, ikon: 'milli' }; }
  const o = CLUBS[sp ? sp.opp : S.next], ot = sp ? locate(o.i)[1] : S.tier;
  let ctx;
  if (sp) ctx = { ev: sp.ev, kupa: sp.tur, avrupa: sp.tip === 'avrupa' };
  else { const r = ranked().map(x => x.i), top = i => r.indexOf(i) < 3; ctx = { ev: (S.week + S.club + (S.week > 9 ? 1 : 0)) % 2 === 0, sampiyonluk: S.week >= 15 && top(S.club) && top(o.i), derbi: isDerby(c, o) }; }
  const z = zorluk(POW(o, ot), ctx);
  return { tip: sp ? sp.tip : 'lig', ust: sp ? `${sp.tip === 'avrupa' ? 'Avrupa Kupası' : 'Kupa'} · ${CUPR[sp.tur]}` : `${lig()} · Hafta ${S.week}`, c, o, meAd: c.ad, oppAd: o.ad, meK: c.s, oppK: o.s, kol: kits2(c.c, o.c), diff: z.D, z, ikon: sp ? 'kupa' : 'takvim', derbi: !!ctx.derbi };
}
function useBoot() { if (BOOTS[S.boots].d90 && !S.d90.inf) { S.d90.left--; if (S.d90.left <= 0) { S.d90.left = 0; S.boots = S.prev || 0; return ' · Doksan hakkın bu sezon bitti'; } } return ''; }
function discipline(r) {
  let t = '';
  if (r.cards) { S.cy += r.cards.y; if (r.cards.r) { const n = r.cards.r === 2 ? 2 : 1; if (r.cards.r === 1) S.cy = Math.max(0, S.cy - 2); S.ban += n; t += ` · Kırmızı kart: ${n} maç cezalısın`; } if (S.cy >= 4) { S.cy -= 4; S.ban += 1; t += ' · 4 sarı kart: 1 maç cezalısın'; } }
  if (r.inj) { S.inj = r.inj; t += ` · Sakatlandın: ${r.inj} hafta yoksun`; }
  return t;
}
function restAfter(e) { const rest = 20 + (S.staff.antrenor > 0 ? 5 : 0) + restBonus(); S.energy = clamp(Math.round(e * 100) + rest, 5, 100); S.eTs = Date.now(); }
function cupResult(win, f) { S.cup.w = S.week; if (!win) { S.cup.alive = false; return `Kupa: ${f.oppAd} karşısında elendiniz`; } S.cup.r++; if (S.cup.r >= CUPR.length) { S.cup.alive = false; S.cup.won = true; S.kar.kupa++; trophy(`kupa_${S.u}`, club().ad); S.money += 8000 * TIERX[S.tier]; S.xp += 60; S.star = 1 + Math.floor(S.xp / 100); S.rel.taraftar = clamp(S.rel.taraftar + 12, 0, 100); return `Kupayı kazandınız! Prim ${TL(8000 * TIERX[S.tier])}`; } return `Kupa: turu geçtiniz, sırada ${CUPR[S.cup.r]}`; }
function euResult(win, f) { const x = TIERX[S.tier]; S.eu.w = S.week; if (!win) { S.eu.alive = false; return `Avrupa Kupası: ${f.oppAd} karşısında elendiniz`; } S.eu.r++; S.money += 5000 * x;
  if (S.eu.r >= CUPR.length) { S.eu.alive = false; S.eu.won = true; S.kar.avrupa = (S.kar.avrupa || 0) + 1; trophy('avrupa', club().ad); S.money += 50000 * x; S.xp += 100; S.star = 1 + Math.floor(S.xp / 100); S.rel.taraftar = clamp(S.rel.taraftar + 15, 0, 100); haber(`${club().ad} Avrupa şampiyonu! ${S.p.ad} ${S.p.soyad} kupayı kaldırdı`, 8); return `Avrupa Kupası sizin! Prim ${TL(50000 * x)}`; } return `Avrupa Kupası: turu geçtiniz, sırada ${CUPR[S.eu.r]}`; }
const spResult = (win, f) => f.tip === 'avrupa' ? euResult(win, f) : cupResult(win, f);
// Milletler Kupası: 3 grup maçı (en az 4 puanla çıkılır), sonra çeyrek final, yarı final, final.
function turResult(a, b, rating, pens) { const T = S.tur, x = TIERX[S.tier], my = natOf().ad; let msg;
  if (T.r < 3) { T.pts += a > b ? 3 : a === b ? 1 : 0; T.r++; msg = `Grup: ${T.pts} puan`; if (T.r === 3) { if (T.pts < 4) { T.alive = false; msg = `${my} gruptan çıkamadı (${T.pts} puan)`; haber(`${my} Milletler Kupası'na gruplarda veda etti`, -3); } else msg = `${my} gruptan çıktı! Sırada çeyrek final`; } }
  else { let win = a > b, pen = ''; if (a === b) { win = pens ? pens[0] > pens[1] : Math.random() < clamp(0.5 + ((rating || 6) - 6) * 0.08, 0.2, 0.8); pen = pens ? ` (penaltılar ${pens[0]}–${pens[1]})` : ' (penaltılarla)'; }
    if (!win) { T.alive = false; msg = `Milletler Kupası: ${TURR[T.r]} turunda elendiniz` + pen; } else { T.r++; if (T.r >= TURR.length) { T.alive = false; S.nat.kupa = (S.nat.kupa || 0) + 1; trophy('milli', natOf().ad); S.money += 40000 * x; S.xp += 120; S.star = 1 + Math.floor(S.xp / 100); S.rel.taraftar = clamp(S.rel.taraftar + 20, 0, 100); haber(`${my} Milletler Kupası şampiyonu! ${S.p.ad} ${S.p.soyad} tarihe geçti`, 10); msg = `${my} şampiyon! Prim ${TL(40000 * x)}`; } else msg = `Tur atladınız${pen}, sırada ${TURR[T.r]}`; } }
  return msg; }
function endSpecial(r) {
  const f = fixture(), x = TIERX[S.tier]; let msg, pay = 0;
  S.kar.mac++; S.kar.gol += r.stats.gol; S.kar.asist += r.stats.asist;
  if (f.tip === 'kupa' || f.tip === 'avrupa') { pay = wage() + r.stats.gol * S.gol * x + r.stats.asist * S.asist * x; let win = r.score[0] > r.score[1], pen = ''; if (r.score[0] === r.score[1]) { win = r.pens ? r.pens[0] > r.pens[1] : Math.random() < clamp(0.5 + (r.rating - 6) * 0.08, 0.2, 0.8); pen = r.pens ? ` (penaltılar ${r.pens[0]}–${r.pens[1]})` : ' (penaltılarla)'; } msg = spResult(win, f) + pen; }
  else { pay = 1000 * x; S.nat.caps++; S.nat.gol += r.stats.gol; S.nat.w = S.week; S.rel.taraftar = clamp(S.rel.taraftar + 3 + r.stats.gol * 2, 0, 100); S.xp += Math.max(0, Math.round((r.rating - 5) * 8)); S.star = 1 + Math.floor(S.xp / 100); msg = `${f.meAd} ${r.score[0]} – ${r.score[1]} ${f.oppAd} · ${S.nat.caps}. milli maçın`; if (S.sp && S.sp.turnuva) msg = `${f.meAd} ${r.score[0]} – ${r.score[1]} ${f.oppAd} · ` + turResult(r.score[0], r.score[1], r.rating, r.pens); }
  S.money += pay; S.kar.kazanc += pay; if (f.tip !== 'milli') csAdd(r); msg += ` · ${TL(pay)}` + useBoot() + wearBoot() + discipline(r) + sozCheck(r) + halfNote; halfNote = ''; restAfter(r.energy);
  S.last = `${f.meK} ${r.score[0]} – ${r.score[1]} ${f.oppK} · puanın ${r.rating.toFixed(1)}`;
  nextSpecial(); ev = S.sor ? sorEv() : S.santaj ? santajEv() : Math.random() < 0.35 ? basinEv(r, club(), f.o, false) : null; afterMatch(r, msg, true, false);
}
function skipMatch() {
  const f = fixture(), g = k => { let n = 0; for (let i = 0; i < 6; i++) if (Math.random() < k) n++; return n; }, a = g(0.2 / f.diff), b = g(0.2 * f.diff), sakat = S.inj > 0; let msg;
  if (f.tip === 'lig') { S.res = {}; addRes(S.club, S.next, a, b); simOthers(); const iddia = iddiaSonuc(); if (sakat) { S.inj--; S.money += Math.round(wage() / 2); } else if (S.kd > 0) S.kd--; else S.ban--; weekTick(null); S.week++; msg = `Sensiz oynandı: ${f.meK} ${a} – ${b} ${f.oppK}` + iddia + (S.wkNote || ''); S.wkNote = ''; if (S.rusvet && S.rusvet.opp === f.o.i) S.rusvet = null; if (S.week > 18) msg = seasonEnd(); pickNext(); }
  else if (f.tip === 'kupa' || f.tip === 'avrupa') { if (!sakat) { if (S.kd > 0) S.kd--; else S.ban--; } msg = 'Sensiz oynandı. ' + spResult(a > b || (a === b && Math.random() < 0.5), f); }
  else { S.nat.w = S.week; if (sakat && S.sp && S.sp.turnuva) S.inj--; msg = `Milli maçı kaçırdın: ${f.meAd} ${a} – ${b} ${f.oppAd}` + (S.sp && S.sp.turnuva ? ' · ' + turResult(a, b, 6) : ''); }
  S.last = `${f.meK} ${a} – ${b} ${f.oppK} · oynamadın`; addEnergy(25); nextSpecial(); if (S.sor) ev = sorEv(); else if (S.santaj) ev = santajEv(); save(); tab = 'durum'; view = S.done ? 'emekli' : ev ? 'olay' : 'hub'; render(); toast(msg);
}
const engSkill = () => ({ teknik: eff('teknik') / 100, guc: eff('guc') / 100, hiz: eff('hiz') / 100, gorus: eff('gorus') / 100, duran: eff('duran') / 100 });
const engPerk = match => ({ after: !!BOOTS[S.boots].after, d90: !!(match && BOOTS[S.boots].d90) });
function kickoff() {
  if (S.inj > 0 || ((S.ban > 0 || S.kd > 0) && (!S.sp || S.sp.tip !== 'milli'))) { skipMatch(); return; }
  const f = fixture(); document.body.classList.add('match'); S.snap = snapNow();
  window.Match.start({ names: kadroAd(), me: f.meK, opp: f.oppK, meAd: f.meAd, oppAd: f.oppAd, no: S.p.no, lig: f.ust.toLocaleUpperCase('tr-TR'), colMe: f.kol[0][0], colMe2: f.kol[0][1], colOpp: f.kol[1][0], colOpp2: f.kol[1][1], look: { ten: TEN[S.p.ten], sac: SAC[S.p.sac] }, diff: f.diff, energy: S.energy / 100, bench: benchNow(f), skill: engSkill(), perk: engPerk(true), onHalf: halfTime, efor: S.efor, yon: S.yon, hava: havaOf(f), captain: S.kadro === 4 && f.tip !== 'milli' || (f.tip === 'milli' && S.nat.caps >= 40 && S.kadro >= 3), shootout: f.tip === 'kupa' || f.tip === 'avrupa' || !!(S.sp && S.sp.turnuva && S.sp.tur >= 3), onEnd: r => { halfEval(r); (f.tip === 'lig' ? endMatch : endSpecial)(r); }, _x: f.tip === 'lig' ? endMatch : endSpecial });
}
// ---------- devre arası: soyunma odası ----------
let halfNote = '', halfObj = null;
function halfEval(r) { const h = halfObj; halfObj = null; halfNote = ''; if (!h) return; const ok = h.tip === 'puan' ? r.rating >= 7.5 : (r.stats[h.tip] || 0) > h.base;
  if (ok) { const p = Math.round(wage() / 2); S.money += p; S.rel.hoca = clamp(S.rel.hoca + 5, 0, 100); halfNote = ` · Hocanın isteğini yerine getirdin: prim ${NUM(p)}`; } else { S.rel.hoca = clamp(S.rel.hoca - 2, 0, 100); halfNote = ' · Hocanın isteği yerine gelmedi'; } }
function halfTime(h, resume) {
  const f = fixture(), d = h.score[0] - h.score[1], P = { tavir: null, can: false, turbo: false, efor: S.efor };
  const hoca = (d > 0 ? 'Hoca sakin: "İyi gidiyoruz, aynı ciddiyetle devam."' : d === 0 ? 'Hoca tahtanın başında: "Bu maç alınır. Biraz daha cesaret istiyorum."' : 'Hoca öfkeli: "Bu oyunla hiçbir yere varamayız! Uyanın artık!"') + (h.rating >= 7.5 ? ' Sana dönüyor: "Sen böyle devam et."' : h.rating < 5 ? ' Sana dönüyor: "Senden çok daha fazlasını bekliyorum."' : '');
  const g = (h.stats.gol || 0) === 0 ? { tip: 'gol', t: 'İkinci yarıda gol at' } : (h.stats.asist || 0) === 0 ? { tip: 'asist', t: 'İkinci yarıda asist yap' } : { tip: 'puan', t: 'Maçı 7,5 ve üstü puanla bitir' };
  halfObj = { tip: g.tip, base: h.stats[g.tip] || 0 };
  const TV = [['dinle', 'Hocayı dinle', 'Talimata uy, takım düzenine gir', 'pano'], ['atesle', 'Takımı ateşle', 'Ayağa kalk, arkadaşlarını gazla', 'megafon'], ['dinlen', 'Sessizce dinlen', 'Nefeslen, bacaklarını dinlendir', 'kalp']].concat(d < 0 && h.rating >= 7 ? [['bencil', 'Topu bana verin', 'Maçı sırtlamak istediğini söyle', 'yildiz']] : []);
  const el = document.createElement('div'); el.id = 'half'; el.className = 'dk'; el.style.cssText = 'position:fixed;inset:0;z-index:6;overflow:auto;-webkit-overflow-scrolling:touch;background:#0b0c0f url(img/half.jpg?v=' + (window.__V || 0) + ') center top/cover no-repeat';
  const draw = () => { const en = clamp(Math.round(h.energy * 100) + (P.can ? 25 : 0) + (P.turbo ? 50 : 0) + (P.tavir === 'dinlen' ? 12 : 0), 0, 100);
    el.innerHTML = `<div style="min-height:100%;display:flex;flex-direction:column;gap:12px;padding:max(18px,env(safe-area-inset-top)) 16px 26px;background:linear-gradient(180deg,rgba(11,12,15,.35) 0%,rgba(11,12,15,.82) 34%,rgba(11,12,15,.96) 100%)">
      <div style="height:118px"></div><div class="mic">Devre arası · soyunma odası</div>
      <div class="card row" style="justify-content:center;gap:18px;padding:14px"><b style="font-size:17px">${f.meK}</b><b style="font-size:34px;color:var(--acct)">${h.score[0]} – ${h.score[1]}</b><b style="font-size:17px;color:var(--dim)">${f.oppK}</b></div>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px">${[['Puan', h.rating.toFixed(1)], ['Pozisyon', h.stats.firsat || 0], ['Gol', h.stats.gol || 0], ['Asist', h.stats.asist || 0]].map(x => `<div class="card col" style="padding:10px 4px;gap:2px;align-items:center"><b style="font-size:19px">${x[1]}</b><span class="mic" style="font-size:9px">${x[0]}</span></div>`).join('')}</div>
      <div class="card row">${ic('duduk', 44)}<div><div class="mic">Hoca · ${hocaAd()}</div><small>${hoca}</small></div></div>
      <div class="card row" style="outline:1.5px solid var(--acco)">${ic('sozlesme', 44)}<div><div class="mic">Hocanın senden isteği</div><b>${g.t}</b><br><small style="color:var(--dim)">Başarırsan yarım maç primi ve hocanın güveni</small></div></div>
      <div class="mic">İkinci yarı eforun</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px">${EFOR.map((e, i) => `<button class="btn sm ${P.efor === i ? '' : 'ghost'}" style="padding:0 4px;font-size:12px" data-h="efor" data-v="${i}">${e[0]}</button>`).join('')}</div>
      <div class="mic">Soyunma odasında ne yapıyorsun?</div>
      ${TV.map(t => `<div class="card row" data-h="tavir" data-v="${t[0]}" style="${P.tavir === t[0] ? 'outline:2px solid var(--acco)' : ''}">${ic(t[3], 44)}<div><b>${t[1]}</b><br><small style="color:var(--dim)">${t[2]}</small></div></div>`).join('')}
      <div class="card col"><div class="stat" style="grid-template-columns:64px 1fr 40px"><span>Enerji</span>${bar(en, en >= 50)}<b>%${en}</b></div>
        <div class="row" style="gap:8px"><button class="btn ghost sm" style="flex:1;${P.can ? 'outline:1.5px solid var(--acco)' : ''}" data-h="can">${P.can ? 'İçecek açıldı' : S.cans ? 'İçecek aç · ' + S.cans + ' kutu' : 'İçeceğin yok'}</button><button class="btn ghost sm" style="flex:1;${P.turbo ? 'outline:1.5px solid var(--acco)' : ''}" data-h="turbo">${P.turbo ? 'Turbo açıldı' : S.tcans ? 'Turbo aç · ' + S.tcans + ' kutu' : 'Turbon yok'}</button></div></div>
      <button class="btn ${P.tavir ? '' : 'ghost'}" data-h="git">${P.tavir ? 'İkinci yarıya çık' : 'Önce bir tavır seç'}</button></div>`; };
  el.addEventListener('click', e => { const t = e.target.closest('[data-h]'); if (!t) return; const a = t.dataset.h;
    if (a === 'tavir') P.tavir = t.dataset.v; else if (a === 'efor') P.efor = +t.dataset.v; else if (a === 'can') { if (S.cans > 0 || P.can) P.can = !P.can; } else if (a === 'turbo') { if (S.tcans > 0 || P.turbo) P.turbo = !P.turbo; }
    else if (a === 'git') { if (!P.tavir) return; const o = { energy: (P.can ? 0.25 : 0) + (P.turbo ? 0.5 : 0), efor: P.efor }; S.efor = P.efor; let m = '';
      if (P.can) S.cans--; if (P.turbo) S.tcans--;
      if (P.tavir === 'dinle') { o.diff = 0.93; S.rel.hoca = clamp(S.rel.hoca + 2, 0, 100); m = 'Takım düzeni oturdu'; }
      else if (P.tavir === 'atesle') { if (h.rating < 5.5 && Math.random() < 0.35) { S.rel.takim = clamp(S.rel.takim - 3, 0, 100); m = 'Arkadaşların "önce kendi oyununa bak" dedi'; } else { o.moments = 1; S.rel.takim = clamp(S.rel.takim + 3, 0, 100); m = 'Takım ayağa kalktı'; } }
      else if (P.tavir === 'dinlen') { o.energy += 0.12; m = 'Nefeslendin'; }
      else { o.moments = 2; S.rel.hoca = clamp(S.rel.hoca - 3, 0, 100); S.rel.takim = clamp(S.rel.takim - 2, 0, 100); m = 'Toplar artık sana gelecek'; }
      save(); el.remove(); resume(o); toast(m); return; }
    draw(); });
  draw(); document.body.appendChild(el);
}
// ---------- maç sonu raporu: her maçtan sonra ilerleyişin görünür ----------
function afterMatch(r, msg, special, derbi) {
  const b = S.snap || snapNow(); S.snap = null; S.form = S.form.concat([Math.round(r.rating * 10) / 10]).slice(-5);
  const xp = Math.round(matchXP(r, special) * (derbi ? 1.5 : 1)); gainXP(xp);
  const kd = special ? '' : kadroTick(); const hd = hedefTick(); const val = mvalue(); S.vh = (S.vh || []).concat([val]).slice(-40);
  if (!special) weekNews();
  S.rep = { msg, score: S.last, rating: r.rating, xp, lvl0: b.lvl, lxp0: b.lxp, lvl: S.lvl, lxp: S.lxp, gp: S.gp - b.gp, val0: b.val, val, rank0: b.rank, rank: worldRank(), kd, hd, derbi };
  save(); tab = 'durum'; view = S.done ? 'emekli' : 'rapor'; render();
}
function rusvetSonuc(r, o) { const z = S.rusvet; if (!z) return ''; if (z.opp !== o.i) { if (z.y !== S.year || S.week > z.w + 1) S.rusvet = null; return ''; } S.rusvet = null; const lost = r.score[0] < r.score[1], ad = `${S.p.ad} ${S.p.soyad}`; let m;
  if (lost) { S.money += z.para; S.iz = (S.iz || 0) + 80; S.izL = 4; m = ` · Takım kaybetti, zarf geldi: ${NUM(z.para)}`; } else { S.iz = (S.iz || 0) + 30; S.izL = 4; m = ' · Kaybetmediniz; şüpheli adam parayı vermedi, telefonla tehdit etti'; }
  if (z.sting) { S.sor = { lvl: 4, kanit: 200, w: wkKey() }; haber(`Gazete tuzağı: ${ad} şike teklifini kabul ederken kameraya yakalandı`, -20); m += ' · Teklif bir gazetenin tuzağıymış, görüntüler yayınlandı!'; }
  return m; }
function endMatch(r) {
  S.res = {}; const c = club(), o = CLUBS[S.next], d = Math.round((r.rating - 6) * 2.5), x = TIERX[S.tier], pay = wage() + r.stats.gol * S.gol * x + r.stats.asist * S.asist * x + (S.sponsor ? Math.round(S.sponsor.f * imajX()) : 0), star0 = S.star;
  addRes(S.club, S.next, r.score[0], r.score[1]); simOthers();
  const b90 = useBoot() + wearBoot() + discipline(r) + sozCheck(r) + iddiaSonuc() + rusvetSonuc(r, o);
  const efx = S.efor === 2 ? 2 : S.efor === 0 ? (r.rating < 6 ? -5 : -3) : 0; if (efx) S.rel.hoca = clamp(S.rel.hoca + efx, 0, 100); csAdd(r);
  const gd = gider(); S.money = Math.max(0, S.money + pay - gd); S.st.mac++; S.st.gol += r.stats.gol; S.st.asist += r.stats.asist; S.st.rt = (S.st.rt || 0) + r.rating; S.clubMac++; if (isDerby(c, o) && r.score[0] > r.score[1]) { S.rel.taraftar = clamp(S.rel.taraftar + 8, 0, 100); haber(`Derbi ${c.ad}'ın! ${S.p.ad} ${S.p.soyad} sahnedeydi`, 3); } S.kar.mac++; S.kar.gol += r.stats.gol; S.kar.asist += r.stats.asist; S.kar.kazanc += pay;
  S.rel.hoca = clamp(S.rel.hoca + d, 0, 100); S.rel.takim = clamp(S.rel.takim + d + r.stats.asist * 2, 0, 100); S.rel.taraftar = clamp(S.rel.taraftar + d + r.stats.gol * 3 + (r.score[0] > r.score[1] ? 2 : 0), 0, 100);
  let split = ''; if (S.partner) { S.partner.v = clamp(S.partner.v - Math.max(0, (evli() ? 1 : 3) - (S.crew.asistan ? 1 : 0)), 0, 100); if (S.partner.v <= 0) { if (evli()) { const k = Math.round(S.money * 0.25); S.money -= k; haber(`${S.p.ad} ${S.p.soyad} ve ${S.partner.ad} boşandı`, -8); split = ` · ${S.partner.ad} ile boşandınız, ${NUM(k)} ödedin`; } else split = ` · ${S.partner.ad} ile yollarınız ayrıldı`; S.partner = null; } }
  S.xp += Math.max(0, Math.round((r.rating - 5) * 12)); S.star = 1 + Math.floor(S.xp / 100);
  if (r.rating >= 7.5) S.skills.teknik = clamp(S.skills.teknik + 1, 0, 99);
  for (const k of ['menajer', 'antrenor']) if (S.staff[k] > 0) S.staff[k]--;
  const rest = 20 + (S.staff.antrenor > 0 ? 5 : 0) + restBonus();
  S.energy = clamp(Math.round(r.energy * 100) + rest, 5, 100); S.eTs = Date.now();
  S.last = `${c.s} ${r.score[0]} – ${r.score[1]} ${o.s} · puanın ${r.rating.toFixed(1)}`;
  weekTick(r);
  S.week++; let msg = `Maç kazancın ${TL(pay)}` + (gd ? ` · gider ${TL(gd)}` : '') + (efx > 0 ? ' · Tam gaz oynadın, hoca memnun' : efx < 0 ? ' · Az eforun hocanın gözünden kaçmadı' : '') + (S.wkNote || ''); S.wkNote = '';
  if (S.week === 10 && S.ocakY !== S.year && S.askMove == null) { S.ocakY = S.year; if (S.star >= 2 && S.age < 33 && S.rel.hoca >= 20 && Math.random() < 0.5) { const u2 = S.star >= 4 && Math.random() < 0.4 ? pick([0, 1, 2, 3].filter(x => x !== S.u)) : S.u, t2 = clamp(S.tier + 1, 0, 2), cand = S.lg[u2][t2].filter(i => i !== S.club); if (cand.length) { S.askMove = twPrefer(pick(cand)); S.askOcak = true; } } }
  msg += split + b90 + halfNote; halfNote = ''; if (S.week > 18) msg = seasonEnd();
  pickNext(); nextSpecial();
  // olaylar: sponsor, tanışma, transfer ya da rastgele ikilem
  ev = null; const ys = yasam();
  if (S.done) { save(); view = 'emekli'; render(); toast(msg); return; }
  if (S.sor) ev = sorEv();
  else if (S.santaj) ev = santajEv();
  else if (S.askNeg && !S.askRet) { S.askNeg = false; const p25 = clamp(0.35 + S.star * 0.1 + (S.rel.hoca - 50) / 200, 0.1, 0.9); ev = { t: `Sezon bitti, ${club().ad} sözleşmeni yenilemek istiyor. Menajerin masada: maç başı ücretin şu an ${NUM(wage())}.`, o: [['Teklifi imzala · %10 zam', {}], [`%25 zam iste · şans %${Math.round(p25 * 100)}`, {}], [`%50 zam iste · şans %${Math.round(clamp(p25 - 0.35, 0.03, 0.6) * 100)}`, {}]], neg: p25 }; }
  else if (S.askRet) { S.askRet = false; ev = { t: `${S.age} yaşındasın. Bacakların eskisi gibi değil. Futbolu bırakmayı düşünüyor musun?`, o: [['Bir sezon daha', { taraftar: 3 }], ['Futbolu bırak', {}]], ret: true }; }
  else if (twDue()) { ev = twEv(); }
  else if (S.askMove != null) { const nc = CLUBS[S.askMove], lc = locate(nc.i); S.askMove = null; const ocak = S.askOcak; S.askOcak = false; ev = { t: `${ocak ? 'Ocak transfer dönemi' : 'Transfer dönemi'}: ${nc.ad} seni kadrosuna katmak istiyor (${COUNTRY[lc[0]].ad} · ${COUNTRY[lc[0]].ligs[lc[1]]}). Maaşı ve şartları masada konuşacaksınız.`, o: [['Masaya otur', {}], [`${club().ad}'da kal`, { takim: 5, taraftar: 5 }]], tr: nc.i, ocak }; }
  else if (!S.nat.in && S.star >= 3 && !(S.natBan && S.year <= S.natBan)) { S.nat.in = true; ev = { t: `${natOf().ad} milli takımına çağrıldın! Sezonda iki milli maça çıkacaksın.`, o: [['Bu formayı gururla giyerim', { taraftar: 5 }]], nt: true }; }
  else if (!S.sponsor && S.star >= 2 && ys >= 10) ev = { t: 'Bir spor içeceği markası seni reklam yüzü yapmak istiyor.', o: [['Anlaşmayı imzala', { taraftar: 2 }], ['Şimdilik bekle', {}]], sp: { ad: 'Kıvılcım Enerji', f: Math.round(300 * S.star * x * (1 + ys / 100)) } };
  else if (S.sponsor && !S.sponsor.up && ys >= 60 && S.star >= 3) ev = { t: 'Yaşam tarzın dikkat çekiyor: bir lüks saat markası seni marka elçisi yapmak istiyor. Mevcut sponsorunun yerini alır.', o: [['Anlaşmayı imzala', { taraftar: 3 }], ['Mevcut sponsorda kal', {}]], sp: { ad: 'Zamanmatik Saat', f: Math.round(900 * S.star * x * (1 + ys / 150)), up: true } };
  else if (S.sponsor && S.imaj < 22) { ev = { t: `${S.sponsor.ad} imajın yüzünden sözleşmeyi feshetti. Magazinde adın fazla çıkıyor.`, o: [['Kabullen', {}]] }; S.sponsor = null; }
  else if (evli() && S.home >= 2 && S.kids < 3 && Math.random() < 0.12) ev = { t: `${S.partner.ad} güzel bir haber verdi: bir bebeğiniz olacak!`, o: [['Harika haber!', { taraftar: 3, partner: 10 }]], kid: true };
  else if (S.partner && Math.random() < 0.15) ev = { t: `${S.partner.ad} bu hafta sonu seninle vakit geçirmek istiyor ama hoca ekstra idman koydu.`, o: [['Onunla vakit geçir', { partner: 10, hoca: -4 }], ['İdmana kal', { partner: -8, hoca: 4 }]] };
  else if (!S.partner && ys >= 12 && Math.random() < 0.5) ev = { t: 'Bir arkadaş ortamında biriyle tanıştın. Numarasını istemek ister misin?', o: [['Numarasını iste', {}], ['Futbola odaklan', { hoca: 2 }]], pt: true };
  else if (S.star > star0 && S.rel.hoca >= 35 && S.trY !== S.year) { const big = league().map(i => CLUBS[i]).filter(z => z.guc >= club().guc && z.i !== S.club); if (big.length) { const nc = pick(big); S.trY = S.year; ev = { t: `${nc.ad} seni transfer etmek istiyor. Maaşı ve şartları masada konuşacaksınız.`, o: [['Masaya otur', {}], [`${club().ad}'da kal`, { takim: 5, taraftar: 5 }]], tr: nc.i }; } }
  else if (S.tier >= 1 && !S.rusvet && S.week <= 17 && Math.random() < 0.05) ev = rusvetEv();
  else if (Math.random() < 0.42) ev = basinEv(r, c, o, true);
  else if (Math.random() < 0.5) ev = pickEvent();
  afterMatch(r, msg, false, isDerby(c, o));
}
function weekTick(r) {
  if (S.home) S.hw = Math.min(100, (S.hw || 0) + 0.8);
  try { rpTick(r); } catch (e) { console.error(e); }
  izTick(); if (S.parN && !S.santaj && !S.sor && Math.random() < 0.04 * S.parN) S.santaj = true;
  const wi = S.year * 18 + S.week; if (S.kz && S.kz.w === wkKey() && (S.kz.s > Math.max(wage() * 8, 40000) || (S.kzNet || 0) < -wage() * 40) && (!S.kzF || wi - S.kzF >= 6)) { S.kzF = wi; S.rel.hoca = clamp(S.rel.hoca - 8, 0, 100); S.rel.taraftar = clamp(S.rel.taraftar - 5, 0, 100); if (S.partner) S.partner.v = clamp(S.partner.v - 10, 0, 100); haber(`Manşet: "${S.p.ad} ${S.p.soyad} kumar bağımlısı mı?"`, -10); S.wkNote = ' · Kumar alışkanlığın manşetlerde: hoca −8, taraftar −5'; }
  const o = myCar(S.car); if (o) { o.km += RI(200, 700); if (!S.crew.sofor) o.cond = Math.max(40, o.cond - RI(0, 2)); }
  if (S.crew.sofor) S.cars.forEach(c => { c.cond = 100; });
  S.alk = Math.max(0, S.alk - 25); S.imaj += S.imaj > 50 ? -1 : S.imaj < 50 ? 1 : 0; if (S.crew.asistan) S.rel.taraftar = clamp(S.rel.taraftar + 1, 0, 100);
  S.money += bizInc(); S.sm.t = Math.round(S.sm.t * (1 + 0.004 * S.star) + 40 * S.star + (r ? r.stats.gol * 350 + r.stats.asist * 150 + Math.max(0, r.rating - 6) * 120 : 0) * (0.5 + S.tier) + (S.imaj - 50) * 6);
  if (S.sm.t < 100) S.sm.t = 100;
  if (r && r.stats.gol >= 3) haber(`${S.p.ad} ${S.p.soyad} hat-trick yaptı, tribünler ayakta`, 4);
}
function yearTick() {
  S.cars.forEach(o => { const m = CM(o.mid); o.km += RI(3, 9) * 1000; let f = m.c === 'klasik' ? 1 + RI(2, 9) / 100 : m.c === 'super' ? 1 - RI(1, 5) / 100 : 1 - RI(6, 12) / 100; if (S.crew.sofor && f < 1) f = 1 - (1 - f) * 0.6; o.val = Math.round(o.val * f / 100) * 100; });
  S.watches.forEach(o => { const w = WT(o.id); S.wm[o.id] = Math.round((S.wm[o.id] || 1) * (1 + (w.tip === 'komp' || w.tip === 'altin' ? RI(0, 9) : RI(-5, 5)) / 100) * 1000) / 1000; });
}
function seasonEnd() {
  yearTick();
  const r = ranked().map(x => x.i), pos = r.indexOf(S.club) + 1, L = S.lg[S.u], t = S.tier; let msg = `Sezon bitti: ${pos}. sıra`;
  let aw = '';   // sezon ödülleri ve hedef: lig değişmeden önce hesaplanır
  { const ts = topScorers(), avg = S.st.mac ? (S.st.rt || 0) / S.st.mac : 0, wr = worldRank(), big = (pos === 1 && t === 2) || S.eu.won || (S.tr || []).some(x => x.id === 'milli' && x.y === S.year);
    if (S.st.gol > 0 && ts[0].me) { trophy('golkrali', `${S.st.gol} gol · ${COUNTRY[S.u].ligs[t]}`); aw += ` · Gol kralı oldun (${S.st.gol} gol)`; }
    if (S.st.mac >= 10 && avg >= 7.4) trophy('sezonun', `ortalama ${avg.toFixed(2)} · ${COUNTRY[S.u].ligs[t]}`);
    if (S.age <= 21 && S.st.mac >= 10 && avg >= 7.0) trophy('genc', `${S.age} yaşında · ${COUNTRY[S.u].ligs[t]}`);
    if (wr === 1 || (wr <= 3 && big)) { trophy('altintop', `Dünya sıralaması #${wr}`); haber(`${S.p.ad} ${S.p.soyad} Altın Top'u kazandı!`, 10); }
    if (S.sh) { const okg = S.st.gol >= S.sh.gol, okp = avg >= S.sh.puan; if (okg && okp) { const pr = wage() * 3; S.money += pr; S.gp += 3; S.rel.hoca = clamp(S.rel.hoca + 10, 0, 100); aw += ` · Sezon hedefini tutturdun: prim ${NUM(pr)}, +3 gelişim puanı`; } else { S.rel.hoca = clamp(S.rel.hoca - 6, 0, 100); aw += ' · Sezon hedefi tutmadı, hoca memnun değil'; } } }
  const weak = (ids, n) => ids.slice().sort((a, b) => CLUBS[a].guc + Math.random() * 3 - CLUBS[b].guc - Math.random() * 3).slice(0, n), strong = (ids, n) => ids.slice().sort((a, b) => CLUBS[b].guc + Math.random() * 3 - CLUBS[a].guc - Math.random() * 3).slice(0, n);
  const up = t < 2 ? r.slice(0, 2) : [], upIn = t < 2 ? weak(L[t + 1], 2) : [], dn = t > 0 ? r.slice(-2) : [], dnIn = t > 0 ? strong(L[t - 1], 2) : [];
  if (t < 2) { L[t + 1] = L[t + 1].filter(i => !upIn.includes(i)).concat(up); }
  if (t > 0) { L[t - 1] = L[t - 1].filter(i => !dnIn.includes(i)).concat(dn); }
  L[t] = L[t].filter(i => !up.includes(i) && !dn.includes(i)).concat(upIn, dnIn);
  histPush(pos === 1 ? 'Şampiyon' : '');
  S.eu = t === 2 && pos <= 3 ? { in: true, alive: true, r: 0, w: 0 } : { in: false };
  S.tur = S.nat.in && S.year % 2 === 0 ? { alive: true, r: 0, pts: 0 } : null;
  if (up.includes(S.club)) { S.tier++; msg = `Sezon bitti: ${pos}. sıra. ${lig()}'e çıktınız!`; S.money += 5000 * TIERX[S.tier]; }
  else if (dn.includes(S.club)) { S.tier--; msg = `Sezon bitti: ${pos}. sıra. ${lig()}'e düştünüz`; }
  else if (pos === 1) { msg = `Şampiyon oldunuz! ${lig()}`; S.money += 12000 * TIERX[S.tier]; }
  if (S.star >= 2 && S.age < 33 && Math.random() < 0.6) { const u2 = S.star >= 3 && Math.random() < 0.5 ? pick([0, 1, 2, 3].filter(x => x !== S.u)) : S.u, t2 = clamp(S.tier + (S.star >= 3 || u2 === S.u ? 1 : 0), 0, 2), cand = S.lg[u2][t2].filter(i => i !== S.club); S.askMove = twPrefer(pick(weak(cand, 5))); }
  if (S.eu.in) msg += ' · Avrupa Kupası bileti alındı'; if (S.tur) msg += ' · Yaz: Milletler Kupası';
  if (pos === 1) trophy(`lig_${S.u}_${t}`, CLUBS[S.club].ad);
  if (S.soz && S.soz.tip === 'sampiyon') { if (pos === 1) { S.rel.taraftar = clamp(S.rel.taraftar + 10, 0, 100); haber(`${S.p.ad} ${S.p.soyad} şampiyonluk sözünü tuttu`, 6); aw += ' · Şampiyonluk sözünü tuttun'; } else { S.rel.taraftar = clamp(S.rel.taraftar - 10, 0, 100); haber(`${S.p.ad} ${S.p.soyad} şampiyonluk sözünü tutamadı`, -6); aw += ' · Şampiyonluk sözünü tutamadın: taraftar −10'; } S.soz = null; }
  msg += aw;
  S.kar.sezon++; if (pos === 1) S.kar.samp++; S.kar.tepe = Math.max(S.kar.tepe, S.tier); S.cup = { alive: true, r: 0, w: 0 }; S.nat.w = 0; S.cy = 0;
  S.askNeg = KON().bit <= S.year;
  S.week = 1; S.year++; S.age++; setSeasonGoal(); if (S.age >= 38) S.done = true; else if (S.age >= 33) S.askRet = true; if (S.d90.own && !S.d90.inf) S.d90.left = D90.sezon; S.table = newTable(S.lg, S.u, S.tier); S.gk = {}; S.st = { mac: 0, gol: 0, asist: 0, rt: 0 };
  if (S.age >= 30) for (const k of ['hiz', 'guc']) S.skills[k] = clamp(S.skills[k] - 2, 0, 99);
  S.lastSE = msg; return msg;
}
function train(k) {
  if (S.inj > 0) { toast('Sakatsın, antrenman yapamazsın'); return; }
  const d = DRILL.find(x => x.k === k), cost = trainCost(); if (S.energy < cost) { toast('Enerjin yetmiyor. İçecek iç ya da dinlen'); return; }
  addEnergy(-cost); S.eTs = S.eTs || Date.now(); save(); document.body.classList.add('match');
  window.Match.drill({ names: kadroAd(), kind: k, level: S.lv[k], balls: 5, need: 3, col: club().c, look: { ten: TEN[S.p.ten], sac: SAC[S.p.sac] }, skill: engSkill(), perk: engPerk(false), energy: S.energy / 100, onEnd: r => {
    const tx = TOPS[S.top || 0].x, lu = gainXP(Math.round((r.passed ? 25 : r.hits * 6) * tx)); const lt = lu ? ` · SEVİYE ${S.lvl}! +${3 * lu} gelişim puanı` : '';
    if (r.passed) { const ek = S.top >= 3 ? 1 : 0; S.skills[d.sk] = clamp(S.skills[d.sk] + 3 + ek, 0, 99); S.lv[k]++; toast(`${d.ad} seviye ${S.lv[k]} · ${SK.find(x => x[0] === d.sk)[1]} +${3 + ek} · +${Math.round(25 * tx)} TP${lt}`); }
    else if (r.hits) { S.skills[d.sk] = clamp(S.skills[d.sk] + 1, 0, 99); toast(`${r.hits} isabet · ${SK.find(x => x[0] === d.sk)[1]} +1 · +${Math.round(r.hits * 6 * tx)} TP${lt}`); } else toast('İsabet yok, yetenek değişmedi');
    save(); view = 'yetenek'; render(); } });
}
function trial() {
  const i = draft.trial.length, kind = ['pas', 'sut', 'hiz'][i]; document.body.classList.add('match');
  window.Match.drill({ kind, level: 1, balls: 2, need: 1, trial: true, look: { ten: TEN[+draft.ten || 0], sac: SAC[+draft.sac || 0] }, onEnd: r => { draft.trial.push(r.passed); if (draft.trial.length >= 3) setOffers(); render(); } });
}
function setOffers() { const n = draft.trial.filter(Boolean).length; draft.offers = allOffers().slice(0, n >= 3 ? 3 : n === 2 ? 2 : 1); draft.pick = null; }

// ---------- olaylar ----------
function readForm() { if (view !== 'create' || step !== 0) return; for (const k of ['ad', 'soyad', 'uyruk', 'sehir', 'no']) { const e = document.getElementById(k); if (e) draft[k] = e.value; } }
$.addEventListener('click', e => {
  const t = e.target.closest('[data-a]'); if (!t || t.disabled) return; const a = t.dataset.a, v = t.dataset.v;
  if (a !== 'delslot') delAsk = -1;
  if (a === 'new') { const fr = v != null && v !== '' ? +v : Array.from({ length: SLOTS }, (_, i) => i).find(i => !raw(i)); if (fr == null || raw(fr)) { toast('Boş yuva yok · önce bir kariyeri sil'); return; } slot = fr; try { localStorage.setItem('onbir_slot', String(fr)); } catch (e2) { /* yok say */ } S = null; draft = { ad: '', soyad: '', uyruk: 'Türkiye', sehir: 'İstanbul', mevki: 'Forvet', ayak: 'Sağ', stil: 'bitirici', ten: 0, sac: 0, no: '9', ulke: 0, trial: [], offers: [], pick: null }; step = 0; view = 'create'; }
  else if (a === 'continue') { view = S.done ? 'emekli' : 'hub'; }
  else if (a === 'slot') { useSlot(+v); if (!S) { toast('Bu kayıt açılamadı'); } else view = S.done ? 'emekli' : 'hub'; }
  else if (a === 'delslot') { if (delAsk !== +v) { delAsk = +v; } else { try { localStorage.removeItem(slotKey(+v)); } catch (e2) { /* yok say */ } delAsk = -1; if (slot === +v) S = null; toast('Kariyer silindi'); } }
  else if (a === 'quick') { document.body.classList.add('match'); window.Match.start({ me: 'BOĞAZ', opp: 'KORDON', lig: 'HIZLI MAÇ', onEnd: () => { view = 'title'; render(); } }); return; }
  else if (a === 'back') { readForm(); if (step === 0) view = 'title'; else step--; }
  else if (a === 'next') { readForm(); if (step === 0 && (!draft.ad.trim() || !draft.soyad.trim())) { toast('Ad ve soyad gerekli'); return; } step++; }
  else if (a === 'trial') { trial(); return; }
  else if (a === 'skiptrial') { draft.trial = [true, false, false]; setOffers(); step = 3; }
  else if (a === 'set') { readForm(); draft[t.dataset.k] = v; }
  else if (a === 'offer') { draft.pick = +v; }
  else if (a === 'sign') { startCareer(); return; }
  else if (a === 'tab') { tab = v; }
  else if (a === 'twu') { TW().u = +v; TW().t = Math.min(TW().t, 2); }
  else if (a === 'twt') { TW().t = +v; }
  else if (a === 'twadd') { const T = TW(), i = +v; if (T.list.includes(i)) T.list = T.list.filter(x => x !== i); else { if (T.list.length >= TWMAX) { toast(`En çok ${TWMAX} hedef kulüp seçebilirsin`); return; } T.list.push(i); toast(`${CLUBS[i].ad} hedef listende`); } save(); }
  else if (a === 'twdel') { const T = TW(); T.list = T.list.filter(x => x !== +v); save(); }
  else if (a === 'twask') { const e2 = twAsk(+v, t.dataset.k); if (e2) { toast(e2); return; } save(); const x = TW().q[TW().q.length - 1]; toast(t.dataset.k === 'sizdir' ? 'Haber basına sızdı, kulüp masaya oturdu' : x.due > twWi() + 1 ? 'Menajerin görüştü · cevap transfer dönemi açılınca' : 'Menajerin görüştü · cevap gelecek hafta'); }
  else if (a === 'mz') { const M = S.masa; M.d.z = clamp(Math.round((M.d.z + +v / 100) * 100) / 100, 0.9, 4); M.karsi = null; }
  else if (a === 'mset') { const M = S.masa; M.d[t.dataset.k] = +v; M.karsi = null; }
  else if (a === 'msun') { mSun(); save(); }
  else if (a === 'mkarsi') { const M = S.masa; M.d = M.karsi; M.karsi = null; M.ok = true; M.msg = `${CLUBS[M.c].ad}: "Anlaştık."`; save(); }
  else if (a === 'milk') { const M = S.masa; M.d = { z: M.z0, sure: M.sure0, rol: 0, imza: 0, prim: 0 }; M.ok = true; const im = mImza(); save(); view = 'hub'; toast(`${club().ad}'a transfer oldun${im ? ' · imza parası ' + NUM(im) : ''}`); }
  else if (a === 'mimza') { const im = mImza(); save(); view = 'hub'; toast(`${club().ad}'a transfer oldun${im ? ' · imza parası ' + NUM(im) : ''}`); }
  else if (a === 'mkalk') { const M = S.masa; M.yok = true; M.msg = `Masadan kalktın. ${CLUBS[M.c].ad} başka bir oyuncuya yöneldi.`; S.rel.taraftar = clamp(S.rel.taraftar + 2, 0, 100); save(); }
  else if (a === 'mson') { S.masa = null; save(); view = 'hub'; }
  else if (a === 'offretry') { OFF.st = 'iner'; navigator.serviceWorker.ready.then(r => r.active && r.active.postMessage({ t: 'indir' })); }
  else if (a === 'kkop') { KT.ac = 'kop'; KT.kod = kayitKod(); KT.ok = false; try { navigator.clipboard.writeText(KT.kod).then(() => { KT.ok = true; toast('Kayıt kodu kopyalandı'); const el = document.getElementById('kayc'); if (el) el.outerHTML = kayitCard(); }).catch(() => {}); } catch (e) { /* elle kopyalanır */ } }
  else if (a === 'kyap') { KT.ac = KT.ac === 'yap' ? '' : 'yap'; KT.yeni = null; }
  else if (a === 'kkontrol') { const el = document.getElementById('kgir'), o = kayitCoz(el && el.value); if (!o) { toast('Kod geçersiz ya da eksik kopyalanmış'); return; } KT.yeni = o; }
  else if (a === 'kvaz') { KT.yeni = null; KT.ac = ''; }
  else if (a === 'kyukle') { const o = KT.yeni; if (!o) return; try { Object.keys(KAYITK()).forEach(k => localStorage.removeItem(k)); for (const k in o) localStorage.setItem(k, o[k]); } catch (e) { toast('Kayıt yazılamadı: telefonda yer kalmamış olabilir'); return; } toast('Kayıt yüklendi'); setTimeout(() => location.reload(), 600); return; }
  else if (a === 'tema') { temaSet(v); }
  else if (a === 'rpbak') { view = 'hayat'; lifeTab = 'sosyal'; }
  else if (a === 'rpdevam') { view = 'rpt'; }
  else if (a === 'rpkabul') { if (S.energy < 8) { toast('Röportaj için en az %8 enerji gerek'); return; } if (!rpBasla(v)) { toast('Bu teklif artık geçerli değil'); return; } addEnergy(-8); save(); view = 'rpt'; }
  else if (a === 'rpred') { const R0 = RP(), o = R0.of.find(x => x.id === v); R0.of = R0.of.filter(x => x.id !== v); save(); if (o) toast(`${o.yer} teklifini kibarca geri çevirdin`); }
  else if (a === 'rpcev') { rpCevap(+v); save(); }
  else if (a === 'rpbit') { const R0 = RP(); R0.cur = null; save(); view = 'hayat'; lifeTab = 'sosyal'; }
  else if (a === 'sesmod') { window.__sfx.setMode(v); toast(SESM.find(x => x[0] === v)[1] + (v === 'karis' ? ': video ve müzik artık durmaz' : v === 'oncelik' ? ': oyun sesi öne geçer' : ': ses kapalı')); }
  else if (a === 'sestest') { toast('Ses testi: iki bip duymalısın…'); window.__sfxTest(r => { const el = document.getElementById('sesr'); if (el) el.textContent = r; }); return; }
  else if (a === 'go') { view = v; }
  else if (a === 'title') { view = 'title'; }
  else if (a === 'shop') { shopTab = v; view = 'dukkan'; }
  else if (a === 'drink') { const t = v === 't' || (v !== 'n' && S.tcans > 0 && !(S.cans && S.energy < 100));
    if (t) { if (!S.tcans) { toast('Turbo kutun yok'); shopTab = 'icecek'; view = 'dukkan'; } else { S.tcans--; addEnergy(50); const ks = SK.map(x => x[0]).filter(k => S.skills[k] < 99).sort(() => Math.random() - 0.5).slice(0, 2); ks.forEach(k => S.skills[k]++); save(); toast(ks.length ? `Turbo: ${ks.map(k => SK.find(x => x[0] === k)[1] + ' +1').join(' · ')}` : 'Turbo: enerji +%50'); } }
    else if (!S.cans) { toast('Kutun kalmadı'); shopTab = 'icecek'; view = 'dukkan'; } else if (S.energy >= 100) { toast('Enerjin zaten dolu'); return; } else { S.cans--; addEnergy(25); save(); } }
  else if (a === 'buypack') { const t = v[0] === 't', p = (t ? TPACK : NPACK)[+v.slice(1)];
    if (t) { S.tcans += p.n; save(); toast(`${p.n} kutu Turbo eklendi (test, ödeme alınmadı)`); } else { if (S.money < p.f) { toast('Paran yetmiyor'); return; } S.money -= p.f; S.cans += p.n; save(); toast(`${p.n} kutu alındı`); } }
  else if (a === 'buyboot') { const i = +v, b = BOOTS[i];
    if (b.d90) { if (!S.d90.own || (!S.d90.inf && S.d90.left <= 0)) { toast('Bu sezonki Doksan hakkın yok'); return; } }
    else if (!S.own.includes(i)) { if (!b.prm) { if (S.money < b.f) { toast('Paran yetmiyor'); return; } S.money -= b.f; } S.own.push(i); }
    if (!BOOTS[S.boots].d90) S.prev = S.boots; S.boots = i; save(); toast(`${b.ad} ayağında`); }
  else if (a === 'buy90') { S.d90.own = true; if (v === 'inf') S.d90.inf = true; else S.d90.left = D90.sezon; if (!BOOTS[S.boots].d90) S.prev = S.boots; S.boots = BOOTS.findIndex(x => x.d90); save(); toast(v === 'inf' ? 'Doksan artık sınırsız senin' : `Doksan: bu sezon ${D90.sezon} maç`); }
  else if (a === 'buyitem') { const it = ITEMS.find(x => x.id === v); if (S.money < it.f) { toast('Paran yetmiyor'); return; } S.money -= it.f; S.items.push(it.id); save(); toast(`${it.ad} alındı · yaşam +${it.y}`); }
  else if (a === 'hire') { const f = v === 'menajer' ? 3000 : 2500; if (S.money < f) { toast('Paran yetmiyor'); return; } S.money -= f; S.staff[v] += 15; save(); toast('Anlaşma tamam · 15 maç'); }
  else if (a === 'hang') { const c = v === 'takim' ? 200 : 0; if (S.energy < 10) { toast('Enerjin yetmiyor'); return; } if (S.money < c) { toast('Paran yetmiyor'); return; } addEnergy(-10); S.money -= c; save(); hafiza(v, p => { const d = p >= 2 ? 9 : p === 1 ? 4 : -2; S.rel[v] = clamp(S.rel[v] + d, 0, 100); save(); render(); toast(`İlişki ${d > 0 ? '+' : ''}${d}`); }); return; }
  else if (a === 'life') { lifeTab = v; }
  else if (a === 'efor') { S.efor = +v; save(); } else if (a === 'yon') { S.yon = v; save(); }
  else if (a === 'bootfix') { const i = +v, c = bootFixCost(i); if (S.money < c) { toast('Paran yetmiyor'); return; } S.money -= c; S.bw[i] = 0; save(); toast(`${BOOTS[i].ad} bakımdan çıktı`); }
  else if (a === 'homefix') { const c = homeFixCost(); if (S.money < c) { toast('Paran yetmiyor'); return; } S.money -= c; S.hw = 0; save(); toast('Evin tamir edildi · dinlenme bonusu tam'); }
  else if (a === 'buytop') { const i = +v, tp = TOPS[i]; if ((S.top || 0) >= i) return; if (S.money < tp.f) { toast('Paran yetmiyor'); return; } S.money -= tp.f; S.top = i; save(); toast(`${tp.ad} alındı`); }
  else if (a === 'cz') { cz.tab = v; } else if (a === 'czo') { cz.oyun = v; } else if (a === 'czbet') { cz.bet = +v; } else if (a === 'stake') { cz.stake = +v; } else if (a === 'par') { cz.par = !cz.par; }
  else if (a === 'kimlik') { if (Math.random() < 0.45) { S.money = Math.max(0, S.money - 5000); S.rel.hoca = clamp(S.rel.hoca - 12, 0, 100); haber(`${S.p.ad} ${S.p.soyad} sahte kimlikle kumarhaneye girmeye çalışırken yakalandı`, -12); toast('Yakalandın! 5.000 para cezası.' + kadroDisi(2, 'sahte kimlikle kumarhane')); } else { S.kimlik = wkKey(); toast('İçeri girdin. Bu hafta oynayabilirsin'); } save(); }
  else if (a === 'rsel') { cz.rsel = v; } else if (a === 'rnum') { cz.rsel = 'n' + v; }
  else if (a === 'rspin') { if (!resit()) return; if (!cz.rsel) { toast('Önce bir bahis seç'); return; } if (S.money < cz.bet) { toast('Paran yetmiyor'); return; } const n = RI(0, 36), sl = cz.rsel, x = sl[0] === 'n' ? (+sl.slice(1) === n ? 36 : 0) : (RULET[sl][2](n) ? RULET[sl][1] : 0); kumarOyna(cz.bet, cz.bet * x); cz.rres = { n, t: x ? `Kazandın: +${NUM(cz.bet * x)}` : 'Kaybettin' }; const gs = gossip(); save(); if (gs) toast(gs.slice(3)); }
  else if (a === 'slotc') { if (!resit()) return; if (S.money < cz.bet) { toast('Paran yetmiyor'); return; } const rr = [pick(SLOT), pick(SLOT), pick(SLOT)], x = slotPay(rr); kumarOyna(cz.bet, cz.bet * x); cz.sres = { r: rr, x, win: cz.bet * x }; const gs = gossip(); save(); if (gs) toast(gs.slice(3)); }
  else if (a === 'bj') { if (!resit()) return; let B = cz.bj; const fin = B2 => { const pv = handV(B2.p), nat = B2.p.length === 2 && pv === 21; if (pv <= 21 && !nat) while (handV(B2.d) < 17) B2.d.push(B2.deck.pop()); const dv = handV(B2.d), dn = B2.d.length === 2 && dv === 21;
      B2.win = pv > 21 ? 0 : nat && !dn ? Math.round(B2.bet * 2.5) : dn && !nat ? 0 : dv > 21 || pv > dv ? B2.bet * 2 : pv === dv ? B2.bet : 0; B2.t = pv > 21 ? `Battın (${pv})` : nat && !dn ? 'Blackjack!' : B2.win > B2.bet ? `Kazandın: ${pv} – ${dv}` : B2.win === B2.bet ? `Berabere: ${pv}` : `Krupiye kazandı: ${dv} – ${pv}`; B2.done = true; kumarOyna(B2.bet, B2.win, true); };
    if (v === 'deal') { if (S.money < cz.bet) { toast('Paran yetmiyor'); return; } const dk = DECK(); B = cz.bj = { d: [dk.pop(), dk.pop()], p: [dk.pop(), dk.pop()], deck: dk, bet: cz.bet, done: false }; S.money -= cz.bet; if (handV(B.p) === 21 || handV(B.d) === 21) fin(B); const gs = gossip(); if (gs) toast(gs.slice(3)); }
    else if (!B || B.done) return;
    else if (v === 'hit') { B.p.push(B.deck.pop()); if (handV(B.p) >= 21) fin(B); }
    else if (v === 'double') { if (S.money < B.bet) { toast('Paran yetmiyor'); return; } S.money -= B.bet; B.bet *= 2; B.p.push(B.deck.pop()); fin(B); }
    else fin(B); save(); }
  else if (a === 'asel') { cz.asel = +v; cz.ares = null; }
  else if (a === 'atkos') { const A2 = atYaris(); if (cz.asel == null) { toast('Önce bir at seç'); return; } if (A2.kosu >= 3) return; if (S.money < cz.bet) { toast('Paran yetmiyor'); return; } let r0 = Math.random(), win = 0; for (let i = 0; i < 6; i++) { r0 -= A2.at[i].p; if (r0 <= 0) { win = i; break; } }
    const pay = win === cz.asel ? Math.round(cz.bet * A2.at[win].o) : 0; kumarOyna(cz.bet, pay); A2.kosu++; cz.ares = { win, sel: cz.asel, pay, pos: A2.at.map((h, i) => i === win ? 100 : RI(62, 97)) }; save(); }
  else if (a === 'ahir') { const c = Math.round(AHIR * COST[S.u] / 1000) * 1000; if (S.money < c) { toast('Paran yetmiyor'); return; } S.money -= c; S.ahir = true; haber(`${S.p.ad} ${S.p.soyad} yarış atı ahırı satın aldı`, 1); save(); toast('Ahır senin · artık at alabilirsin'); }
  else if (a === 'atal') { const y = +v, f = atFiyat(y); if (S.money < f) { toast('Paran yetmiyor'); return; } const used = (S.atlar || []).map(h => h.ad), ad = AT_AD.find(n => !used.includes(n)) || 'Yeni Tay ' + RI(2, 99); S.money -= f; S.atlar = (S.atlar || []).concat([{ ad, y, k: 0, b: 0, w: 0 }]); save(); toast(`${ad} ahırında`); }
  else if (a === 'atrun') { const h = S.atlar[+v]; if (h.w === wkKey()) return; h.w = wkKey(); h.k++; const r0 = Math.random(), place = r0 < 0.2 ? 1 : r0 < 0.38 ? 2 : r0 < 0.53 ? 3 : RI(4, 6), pr = place <= 3 ? Math.round(atFiyat(h.y) * [0.12, 0.05, 0.02][place - 1] / 100) * 100 : 0; if (place === 1) h.b++; S.money += pr; save(); toast(`${h.ad} ${place}. oldu` + (pr ? ` · ödül ${NUM(pr)}` : '')); }
  else if (a === 'atup') { const h = S.atlar[+v], c = Math.round((atFiyat(h.y + 1) - atFiyat(h.y)) * 0.8); if (S.money < c) { toast('Paran yetmiyor'); return; } S.money -= c; h.y++; save(); toast(`${h.ad} artık ${h.y} yıldız`); }
  else if (a === 'atsat') { const h = S.atlar[+v]; S.money += Math.round(atFiyat(h.y) / 2); S.atlar.splice(+v, 1); save(); toast(`${h.ad} satıldı`); }
  else if (a === 'leg') { const [id, sl] = v.split('|'), W = wfx(), m = W.ms.find(x => x.id === id), j = ['1', 'X', '2'].indexOf(sl), ex = cz.kp.findIndex(l => l.id === id);
    if (ex >= 0 && cz.kp[ex].sel === sl) cz.kp.splice(ex, 1); else { if (ex >= 0) cz.kp.splice(ex, 1); else if (cz.kp.length >= 4) { toast('Kupona en fazla 4 maç'); return; } cz.kp.push({ id, sel: sl, odd: m.o[j] }); } }
  else if (a === 'kupon') { const W = wfx(); if (!cz.kp.length) { toast('Kupona maç ekle'); return; } if ((S.kup || []).filter(k => k.w === W.w).length >= 3) { toast('Bu hafta en fazla 3 kupon'); return; } if (S.money < cz.stake) { toast('Paran yetmiyor'); return; }
    const odd = Math.round(cz.kp.reduce((x, l) => x * l.odd, 1) * 100) / 100, suc = Math.max(...cz.kp.map(legSuc)); S.money -= cz.stake; S.kup = (S.kup || []).concat([{ w: W.w, legs: cz.kp.slice(), stake: cz.stake, odd, par: cz.par }]); kzWeek(cz.stake);
    S.iz = Math.round(((S.iz || 0) + IZB[suc] * (1 + cz.stake / (wage() * 3)) * (cz.par ? 0.45 : 1)) * 10) / 10; S.izL = Math.max(S.izL || 0, suc); if (cz.par) S.parN = (S.parN || 0) + 1; cz.kp = []; save(); toast('Kupon yatırıldı' + (suc >= 3 ? ' · Bu kuponun izi ağır' : '')); }
  else if (a === 'spend') { const c = gpCost(S.skills[v]); if (S.skills[v] >= 99) return; if (S.gp < c) { toast(`${c} gelişim puanı gerekiyor`); return; } S.gp -= c; S.skills[v]++; save(); toast(`${SK.find(x => x[0] === v)[1]} ${S.skills[v]}`); }
  else if (a === 'repok') { S.rep = null; view = ev ? 'olay' : 'hub'; }
  else if (a === 'buybiz') { const b = BIZ.find(x => x.id === v), f = bf(b); if (S.money < f) { toast('Paran yetmiyor'); return; } S.money -= f; S.biz.push(v); if (v === 'okul') S.rel.taraftar = clamp(S.rel.taraftar + 10, 0, 100); haber(`${S.p.ad} ${S.p.soyad} iş dünyasına girdi: ${b.ad.toLocaleLowerCase('tr-TR')} açtı`, v === 'okul' ? 4 : 1); save(); toast(`${b.ad} artık senin · haftada ${NUM(bg(b))}`); }
  else if (a === 'post') { const wk = S.year * 100 + S.week, t0 = S.sm.t;
    if (v === 'reklam') { if (S.sm.t < 20000) { toast('Reklam için en az 20 B takipçi gerek'); return; } if (wk - S.sm.sk < 3 && S.sm.sk) { toast('Yeni reklam için birkaç hafta bekle'); return; } const p = Math.round(S.sm.t * 0.05 / 100) * 100; S.sm.sk = wk; S.money += p; S.sm.t = Math.round(S.sm.t * 0.99); S.imaj = clamp(S.imaj - 1, 0, 100); save(); toast(`Reklam paylaşıldı · ${NUM(p)} kazandın, imaj −1`); }
    else { if (S.sm.k === wk) { toast('Bu hafta paylaşım yaptın'); return; } S.sm.k = wk; let m;
      if (v === 'mac') { S.sm.t = Math.round(S.sm.t * 1.03 + 150 * S.star); m = 'Maç karesi beğeni topladı'; }
      else if (v === 'luks') { const k = Math.max(0, ...S.cars.map(o => CM(o.mid).k)) + S.home * 2; if (k < 6) { S.sm.t = Math.round(S.sm.t * 1.005); m = 'Gösterecek pek bir şey yoktu, ilgi görmedi'; } else { S.sm.t = Math.round(S.sm.t * (1.03 + k * 0.004) + 300); S.imaj = clamp(S.imaj - 1, 0, 100); m = 'Lüks hayat ilgi çekti ama gösteriş diyenler oldu · imaj −1'; } }
      else { if (!S.partner && !S.fam.ev && !S.kids) { S.sm.t = Math.round(S.sm.t * 1.01); m = 'Sade bir aile fotoğrafı paylaştın'; } else { S.sm.t = Math.round(S.sm.t * 1.025 + 200); S.imaj = clamp(S.imaj + 1, 0, 100); if (S.partner) S.partner.v = clamp(S.partner.v + 3, 0, 100); m = 'Sıcak bir kare, herkes sevdi · imaj +1'; } }
      save(); toast(`${m} · +${SMF(Math.max(0, S.sm.t - t0))} takipçi`); } }
  else if (a === 'sonra') { S.sonra = v; save(); }
  else if (a === 'gar') { garTab = v; } else if (a === 'cls') { carCls = v; } else if (a === 'wb') { wBrand = v; } else if (a === 'col') { selCol[t.dataset.k] = v; }
  else if (a === 'crew') { S.crew[v] = !S.crew[v]; save(); toast(S.crew[v] ? `${CREW[v].ad} işe başladı` : `${CREW[v].ad} ile yollar ayrıldı`); }
  else if (a === 'buynew' || a === 'buyused') { const l = a === 'buyused' ? cMarket().find(x => x.lid === v) : null, m = CM(l ? l.mid : v), f = l ? l.price : cp(m);
    if (S.cars.length >= GARCAP[S.home]) { toast('Garajında yer yok · daha büyük bir eve taşın ya da araba sat'); return; } if (S.money < f) { toast('Paran yetmiyor'); return; }
    const o = l ? { uid: 'c' + RI(0, 9999999), mid: m.id, y: l.y, km: l.km, col: l.col, val: Math.round(l.fair * (1 - l.kus * 0.08) / 100) * 100, cond: clamp((m.c === 'klasik' ? 88 : 100 - (gYear() - l.y) * 2) - l.kus * 12, 40, 100) } : { uid: 'c' + RI(0, 9999999), mid: m.id, y: gYear(), km: 0, col: selCol[m.id] || 'siyah', val: Math.round(cp(m) * 0.9), cond: 100 };
    S.money -= f; S.cars.push(o); S.car = o.uid; if (l) S.cm.items = S.cm.items.filter(x => x !== l); if (m.p >= 500000) haber(`${S.p.ad} ${S.p.soyad} yeni ${m.n} arabasıyla görüldü`, 2); save(); garTab = 'benim';
    toast(l && l.kus && !l.eks ? `${m.n} alındı ama kusurlu çıktı: ${KUS[l.kus]}` : `${m.n} garajında`); }
  else if (a === 'eks') { const l = cMarket().find(x => x.lid === v), c = eksCost(l); if (S.money < c) { toast('Paran yetmiyor'); return; } S.money -= c; l.eks = true; save(); toast(`Ekspertiz: ${KUS[l.kus]}`); }
  else if (a === 'sellcar') { const o = myCar(v), f = Math.round(carVal(o) * 0.92 / 100) * 100; S.cars = S.cars.filter(x => x !== o); S.money += f; if (S.car === v) S.car = (S.cars.slice().sort((p, q) => q.val - p.val)[0] || {}).uid || null; save(); toast(`${CM(o.mid).n} satıldı · ${NUM(f)}`); }
  else if (a === 'bakim') { const o = myCar(v), c = Math.round(o.val * 0.0008 * (100 - o.cond) / 100) * 100; if (S.money < c) { toast('Paran yetmiyor'); return; } S.money -= c; o.cond = 100; save(); toast('Bakım yapıldı · durum %100'); }
  else if (a === 'drive') { S.car = v; save(); }
  else if (a === 'buyw') { const w = WT(v); if (S.money < w.f) { toast('Paran yetmiyor'); return; } S.money -= w.f; S.watches.push({ id: v, buy: w.f }); if (w.f >= 1000000) haber(`${S.p.ad} ${S.p.soyad} bileğinde servet taşıyor: ${w.b} ${w.m}`, 1); save(); toast(`${w.b} ${w.m} koleksiyonunda`); }
  else if (a === 'sellw') { const o = S.watches[+v], f = Math.round(wVal(o) * 0.9 / 100) * 100; S.watches.splice(+v, 1); S.money += f; save(); toast(`Saat satıldı · ${NUM(f)}`); }
  else if (a === 'gez') { const g = GEZ[v], c = myCar(S.car), P = S.partner; if (outLeft() <= 0) { toast('Bu hafta gezme hakkın kalmadı'); return; } if (v === 'sahil' && !c) { toast('Araban yok'); return; } if (S.money < g[1]) { toast('Paran yetmiyor'); return; }
    S.money -= g[1]; if (S.out.k !== outKey()) S.out = { k: outKey(), n: 0 }; S.out.n++; let m = '';
    if (v === 'sahil') { addEnergy(6); c.km += RI(40, 120); if (P) P.v = clamp(P.v + 5, 0, 100); m = 'Kafan dağıldı · enerji +6'; if (CM(c.mid).k >= 9 && Math.random() < 0.5) { haber(`${S.p.ad} ${S.p.soyad} ${CM(c.mid).n} ile sahilde görüldü`, 1); m += ' · objektiflere yakalandın'; } }
    else if (v === 'avm') { addEnergy(-4); S.rel.taraftar = clamp(S.rel.taraftar + 2, 0, 100); m = 'Hayranlarla fotoğraf çekildin · taraftar +2'; }
    else if (v === 'restoran') { if (P) P.v = clamp(P.v + 8, 0, 100); else S.rel.takim = clamp(S.rel.takim + 3, 0, 100); m = P ? 'Güzel bir akşamdı · ilişki +8' : 'Arkadaşlarınla yedin · takım +3'; if (Math.random() < 0.3) haber(`${S.p.ad} ${S.p.soyad} ${P ? P.ad + ' ile' : 'arkadaşlarıyla'} şık bir restoranda`, 1); }
    else { addEnergy(18); if (P) P.v = clamp(P.v + 12, 0, 100); m = 'Dinlenmiş döndün · enerji +18' + (P ? ', ilişki +12' : ''); }
    save(); toast(m); }
  else if (a === 'gece') { const g = GECE[v], P = S.partner, f = Math.min(1.6, 0.6 + 0.15 * S.star), ad = `${S.p.ad} ${S.p.soyad}`; if (S.energy < g[2] || S.money < g[1]) { toast(S.energy < g[2] ? 'Enerjin yetmiyor' : 'Paran yetmiyor'); return; }
    addEnergy(-g[2]); S.money -= g[1]; S.rel.takim = clamp(S.rel.takim + g[3], 0, 100); S.alk += g[4]; let m = `Gece güzel geçti · takım +${g[3]}`;
    if (Math.random() < g[5] * f) { const ic = v !== 'sakin';
      if (ic) { haber(v === 'sabah' ? `${ad} sabaha karşı gece kulübünden çıkarken görüntülendi` : `${ad} maç haftasında gece kulübünde`, v === 'sabah' ? -14 : -8); S.rel.hoca = clamp(S.rel.hoca - (v === 'sabah' ? 15 : 8), 0, 100); S.rel.taraftar = clamp(S.rel.taraftar - (v === 'sabah' ? 6 : 3), 0, 100); if (P) P.v = clamp(P.v - (v === 'sabah' ? 18 : 10), 0, 100); m = 'Paparazzilere yakalandın.'; if (Math.random() < (v === 'sabah' ? 0.6 : 0.25)) m += kadroDisi(v === 'sabah' ? RI(1, 2) : 1, 'gece hayatı'); }
      else { haber(`${ad} arkadaşlarıyla gece kulübünde görüldü`, -1); m = 'Objektiflere yakalandın ama elinde içki yoktu.'; } }
    else if (v === 'sabah' && Math.random() < 0.35) m = 'Sabah idmanına geç kaldın.' + kadroDisi(1, 'idmana geç kaldı');
    if (v !== 'sakin' && S.car && !S.crew.sofor && Math.random() < 0.12) { S.money = Math.max(0, S.money - 10000); haber(`${ad} alkollü araç kullanırken çevirmeye takıldı`, -15); m += ' Dönüşte çevirmeye takıldın: 10.000 ceza.' + kadroDisi(2, 'alkollü araç kullandı'); }
    if (S.alk >= 100) { S.alk = 60; m += ' Hoca idmanda içki kokusunu aldı.' + kadroDisi(1, 'idmana içkili geldi'); }
    save(); toast(m); }
  else if (a === 'buyhome') { const f = homeCost(+v); if (S.money < f) { toast('Paran yetmiyor'); return; } S.money -= f; S.home = +v; if (S.home >= 4) haber(`${S.p.ad} ${S.p.soyad} ${HOMES[S.home].ad.toLocaleLowerCase('tr-TR')} aldı`, 1); save(); toast(`${HOMES[S.home].ad}: taşındın`); }
  else if (a === 'famev') { if (S.money < AILEEV) { toast('Paran yetmiyor'); return; } S.money -= AILEEV; S.fam.ev = true; haber(`${S.p.ad} ${S.p.soyad} ailesine ev aldı`, 4); S.rel.taraftar = clamp(S.rel.taraftar + 8, 0, 100); save(); toast('Ailene ev aldın · taraftar +8'); }
  else if (a === 'bagis') { if (S.bagisW === S.year * 100 + S.week) { toast('Bu hafta bağış yaptın'); return; } if (S.money < 5000) { toast('Paran yetmiyor'); return; } S.money -= 5000; S.bagisW = S.year * 100 + S.week; haber(`${S.p.ad} ${S.p.soyad} çocuklar için bağış yaptı`, 3); S.rel.taraftar = clamp(S.rel.taraftar + 6, 0, 100); save(); toast('Bağış yapıldı · taraftar +6'); }
  else if (a === 'rel') { const P = S.partner; if (!P) return;
    if (P.st === 0 && P.v >= 60) { P.st = 1; toast(`${P.ad} ile sevgilisiniz`); }
    else if (P.st === 1 && P.v >= 80) { if (S.money < YUZUK) { toast('Yüzük için paran yetmiyor'); return; } S.money -= YUZUK; P.st = 2; P.v = clamp(P.v + 5, 0, 100); haber(`${S.p.ad} ${S.p.soyad} ve ${P.ad} nişanlandı`, 3); toast(`${P.ad} evet dedi!`); }
    else if (P.st === 2 && P.v >= 85 && S.home >= 2) { if (S.money < DUGUN) { toast('Düğün için paran yetmiyor'); return; } S.money -= DUGUN; P.st = 3; P.v = 100; haber(`Yılın düğünü: ${S.p.ad} ${S.p.soyad} ve ${P.ad} evlendi`, 5); S.rel.taraftar = clamp(S.rel.taraftar + 5, 0, 100); toast(`${P.ad} ile evlendiniz`); }
    save(); }
  else if (a === 'date') { const D = { bulus: [300, 10, 8, 0], yemek: [1500, 10, 14, 0], hediye: [5000, 0, 20, 0], tatil: [20000, 0, 30, 30] }[v] || [300, 10, 8, 0];
    if (!S.partner) return; if (S.energy < D[1] || S.money < D[0]) { toast(S.energy < D[1] ? 'Enerjin yetmiyor' : 'Paran yetmiyor'); return; }
    if (v === 'tatil') { if (S.tatilY === S.year) { toast('Bu sezon tatile çıktınız'); return; } S.tatilY = S.year; }
    addEnergy(D[3] - D[1]); S.money -= D[0]; S.partner.v = clamp(S.partner.v + D[2], 0, 100); save(); toast(`İlişki +${D[2]}` + (D[3] ? ` · enerji +${D[3]}` : '')); }
  else if (a === 'train') { train(v); return; }
  else if (a === 'choose' && (ev.basin || ev.rus || ev.sor || ev.santaj)) { const o = ev.o[+v], ad = `${S.p.ad} ${S.p.soyad}`; let m = '';
    if (ev.basin) { m = apply2(o[1]); const e = o[1], d = e.imaj || (e.taraftar > 0 ? 2 : e.taraftar < 0 ? -2 : e.takim < 0 ? -1 : 0); haber(o[2], d); if (o[3]) S.soz = { tip: o[3], y: S.year }; m = (effTxt(o[1]) || 'Sakin geçti') + m + (o[3] ? ` · Söz verdin: ${SOZ[o[3]]}` : ''); }
    else if (ev.rus) { if (+v === 0) { S.rusvet = ev.rus; m = 'Anlaştınız. Takımın kaybederse para gelecek.'; } else if (+v === 2) { apply2(o[1]); haber(`${ad} şike teklifini federasyona bildirdi`, 6); m = 'Teklifi bildirdin · imaj +6, hoca +4, taraftar +4'; } else m = 'Teklifi geri çevirdin'; }
    else if (ev.sor) { const L = S.sor.lvl; let lv = L;
      if (+v === 0) { const c = wage() * 8; if (S.money >= c) { S.money -= c; lv = L === 1 ? (Math.random() < 0.5 ? 0 : 1) : L - 1; } else m = 'Avukata paran yetmedi. '; }
      else if (+v === 1) { lv = Math.max(1, L - 1); if (lv >= 1) S.imaj = clamp(S.imaj + 3, 0, 100); }
      else { if (S.sor.kanit < 60 && Math.random() < 0.55) lv = 0; else { lv = Math.min(4, L + 1); m = 'Yalan beyan cezayı ağırlaştırdı. '; } }
      m += ceza(lv); S.sor = null; S.iz = 0; S.izL = 0; S.parN = 0; }
    else { if (+v === 0) { const c = wage() * 6; if (S.money >= c) { S.money -= c; S.parN = Math.max(0, (S.parN || 0) - 1); m = 'Kuzenin şimdilik sustu'; } else { S.sor = { lvl: Math.max(2, S.izL || 2), kanit: 90, w: wkKey() }; m = 'Ödeyecek paran yoktu, kuzenin her şeyi anlattı'; } } else if (Math.random() < 0.55) { S.sor = { lvl: Math.max(2, S.izL || 2), kanit: 90, w: wkKey() }; m = 'Kuzenin federasyona gitti'; } else m = 'Blöf yapıyormuş, ses çıkmadı'; S.santaj = false; }
    const sor2 = !!S.sor && !ev.sor; ev = sor2 ? sorEv() : null; save(); view = S.done ? 'emekli' : ev ? 'olay' : 'hub'; if (m) toast(m); }
  else if (a === 'choose') { const o = ev.o[+v], nt = apply2(o[1]); if (nt) toast(nt.slice(3));
    if (+v === 0 && ev.sp) { S.sponsor = ev.sp; toast(`Sponsor: maç başı ${TL(ev.sp.f)}`); }
    else if (+v === 0 && ev.pt) { S.partner = { ad: pick(SCNK[S.u] || SCNK[0]), v: 40, st: 0 }; toast(`${S.partner.ad} ile görüşmeye başladın`); }
    else if (+v === 0 && ev.tr != null) { masaAc(ev); }
    if (ev.neg) { S.kon = { bit: S.year + 1 }; const p = +v === 0 ? 1 : +v === 1 ? ev.neg : clamp(ev.neg - 0.35, 0.03, 0.6), z = [1.1, 1.25, 1.5][+v]; if (Math.random() < p) { S.ucret = Math.round(S.ucret * z); toast(`Sözleşme imzalandı · %${Math.round((z - 1) * 100)} zam`); } else { S.ucret = Math.round(S.ucret * 1.04); S.rel.hoca = clamp(S.rel.hoca - 4, 0, 100); toast('Kulüp reddetti: %4 zamla imzaladın, yönetim kırgın'); } }
    if (ev.kid) { S.kids++; haber(`${S.p.ad} ${S.p.soyad} baba oldu`, 3); toast('Aileniz büyüyor'); }
    const ret = +v === 1 && ev.ret; if (ret) S.done = true;
    ev = null; save(); view = ret ? 'emekli' : S.masa ? 'masa' : 'hub'; }
  else if (a === 'kickoff') { kickoff(); return; }
  else if (a === 'simmac') { simMac(); return; }
  else if (a === 'simsez') { simSezon(); return; }
  else if (a === 'simok') { simOzet = null; view = S.masa ? 'masa' : ev ? 'olay' : 'hub'; }
  else if (a === 'look') { S.p[t.dataset.k] = +v; save(); }
  else if (a === 'no') { S.p.no = clamp(S.p.no + +v, 1, 99); save(); }
  else if (a === 'heal') { const f = 1500 * TIERX[S.tier]; if (S.money < f) { toast('Paran yetmiyor'); return; } S.money -= f; S.inj = Math.max(0, S.inj - 1); save(); toast(S.inj ? `Tedavi oldun · ${S.inj} hafta kaldı` : 'Tedavi oldun · sahaya dönebilirsin'); }
  const keepers = ['offretry', 'kkop', 'kyap', 'kkontrol', 'kvaz', 'mz', 'mset', 'twu', 'twt', 'twadd', 'twdel', 'twask', 'tema', 'rpred', 'set', 'offer', 'tab', 'drink', 'buypack', 'buyboot', 'buy90', 'buyitem', 'heal', 'look', 'no', 'hire', 'hang', 'date', 'shop', 'life', 'buyhome', 'buycar', 'sellcar', 'drive', 'famev', 'gece', 'bagis', 'rel', 'gar', 'cls', 'wb', 'col', 'crew', 'buynew', 'buyused', 'eks', 'bakim', 'buyw', 'sellw', 'gez', 'buybiz', 'post', 'sonra', 'spend', 'repok', 'sesmod', 'efor', 'yon', 'bootfix', 'homefix', 'buytop', 'cz', 'czo', 'czbet', 'stake', 'par', 'kimlik', 'rsel', 'rnum', 'rspin', 'slotc', 'bj', 'asel', 'atkos', 'ahir', 'atal', 'atrun', 'atup', 'atsat', 'leg', 'kupon'], keep = keepers.includes(a) ? ($.querySelector('.scr') || {}).scrollTop : 0;
  render(); if (keep) $.querySelector('.scr').scrollTop = keep; if (view === 'rpt' && a === 'rpcev') { const sc = $.querySelector('.scr'); if (sc) { const ld = sc.querySelector('.col:last-child') ; sc.scrollTop = sc.scrollHeight; } }
});
window.__app = { simMac, simSezon, simSonuc, simFiyat, simPass, isApp, IAPID, get simOzet() { return simOzet; }, hocaAd, baskanAd, baskanRol, kadroAd, adla, kisi, OFF, offInit, kayitKod, kayitCoz, masaAc, mSun, mCost, mImza, twFak, twMe, KON, twP, twAsk, twDue, twEv, twPrefer, twOpen, TW, rpTick, rpBasla, rpCevap, RQ, RPTT, temaSet, get S() { return S; }, set S(x) { S = x; }, render, go(v) { view = v; render(); }, CLUBS, isDerby, worldRank, mvalue, get haf() { return haf; }, get cz() { return cz; }, get ev() { return ev; }, set ev(x) { ev = x; }, basinEv, pickEvent, rusvetEv, havaOf, fixture, ceza, wfx, kariyerPuani, DILEM, BOOTS, eff };
try { offInit(); } catch (e) { /* servis çalışanı yok */ }
try { iapInit(); } catch (e) { /* uygulama değil */ }
render();
})();
