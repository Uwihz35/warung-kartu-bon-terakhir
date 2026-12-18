// Warung Kartu catalogue v2: 48 ingredient cards, 16 customers, 12 named combos,
// 6 night events and 3 rival tiers. Every number in the title is real content below.
// Tags are told apart by shape AND colour, never by text alone.
export const TAGS = {
  PEDAS:  { shape: '▲', color: '#e5484d', label: 'Pedas' },
  MANIS:  { shape: '●', color: '#e93d82', label: 'Manis' },
  GURIH:  { shape: '■', color: '#f5a524', label: 'Gurih' },
  SEGAR:  { shape: '◆', color: '#12a594', label: 'Segar' },
  KENYANG:{ shape: '★', color: '#46a758', label: 'Kenyang' },
};
// [name, icon, modal(cost), rasa(taste), harga(price, ribu Rp), tags, rarity, flavour]
export const CARDS = [
  ['Nasi Pulen','🍚',1,3,5,['KENYANG'],'biasa','Pulen, hangat, wajib ada.'],
  ['Ayam Goreng','🍗',2,6,12,['GURIH','KENYANG'],'biasa','Kulitnya bunyi.'],
  ['Sambal Bawang','🌶️',1,4,4,['PEDAS'],'biasa','Sedikit saja sudah keringetan.'],
  ['Telur Dadar','🍳',1,4,7,['GURIH'],'biasa','Pinggirannya kriuk.'],
  ['Es Teh Manis','🧋',1,3,5,['MANIS','SEGAR'],'biasa','Penyelamat sambal.'],
  ['Kopi Tubruk','☕',1,3,6,['SEGAR'],'biasa','Begadang terasa ringan.'],
  ['Mie Goreng','🍜',2,6,11,['GURIH','KENYANG'],'biasa','Wok hei-nya dapet.'],
  ['Bakso Sapi','🍲',2,6,12,['GURIH','KENYANG'],'biasa','Kuahnya nendang.'],
  ['Rendang Sapi','🥩',3,9,18,['GURIH','PEDAS','KENYANG'],'langka','Dimasak sejak subuh.'],
  ['Sate Ayam','🍢',2,7,14,['GURIH','MANIS'],'biasa','Bumbu kacang melimpah.'],
  ['Gado-Gado','🥗',2,5,10,['SEGAR','GURIH'],'biasa','Sayur segar, saus kacang.'],
  ['Nasi Uduk','🍛',2,6,10,['GURIH','KENYANG'],'biasa','Santan gurihnya terasa.'],
  ['Pisang Goreng','🍌',1,4,6,['MANIS'],'biasa','Cokelat keju di atasnya.'],
  ['Es Campur','🍧',2,5,9,['MANIS','SEGAR'],'biasa','Warna-warni dingin.'],
  ['Jus Alpukat','🥑',2,5,11,['MANIS','SEGAR'],'langka','Kental, cokelatnya lumer.'],
  ['Kerupuk Udang','🍘',1,2,3,['GURIH'],'biasa','Teman segala lauk.'],
  ['Tempe Mendoan','🫓',1,4,6,['GURIH'],'biasa','Setengah matang, sambal kecap.'],
  ['Tahu Isi','🧆',1,4,6,['PEDAS','GURIH'],'biasa','Rawitnya sembunyi.'],
  ['Soto Ayam','🍜',2,6,12,['SEGAR','GURIH'],'biasa','Koya kuningnya wajib.'],
  ['Rawon','🥣',3,8,16,['GURIH','KENYANG'],'langka','Kluwek hitam pekat.'],
  ['Ayam Geprek','🍗',2,7,13,['PEDAS','GURIH'],'langka','Digeprek di depan mata.'],
  ['Seblak Ceker','🍥',2,6,11,['PEDAS','GURIH'],'biasa','Kerupuk basah pedas.'],
  ['Cireng Bumbu','🥟',1,4,6,['PEDAS','GURIH'],'biasa','Kenyal di dalam.'],
  ['Martabak Manis','🥞',3,8,17,['MANIS','KENYANG'],'langka','Mentega meleleh.'],
  ['Bubur Ayam','🍚',2,5,10,['GURIH','SEGAR'],'biasa','Diaduk atau tidak?'],
  ['Lontong Sayur','🍲',2,5,10,['GURIH','KENYANG'],'biasa','Labu siam empuk.'],
  ['Nasi Padang','🍱',3,9,19,['PEDAS','GURIH','KENYANG'],'sultan','Lauknya bertumpuk.'],
  ['Ikan Bakar','🐟',3,8,17,['PEDAS','SEGAR'],'langka','Sambal dabu-dabu.'],
  ['Udang Saus Padang','🦐',3,9,20,['PEDAS','MANIS'],'sultan','Sausnya dijilat piring.'],
  ['Sop Buntut','🍖',3,9,20,['GURIH','SEGAR'],'sultan','Daging lepas dari tulang.'],
  ['Es Jeruk Peras','🍊',1,3,6,['SEGAR','MANIS'],'biasa','Asam manis segar.'],
  ['Wedang Jahe','🫖',1,3,6,['SEGAR','PEDAS'],'biasa','Hangat sampai perut.'],
  ['Klepon','🍡',1,4,6,['MANIS'],'biasa','Gula merah meletus.'],
  ['Dadar Gulung','🌯',1,4,6,['MANIS'],'biasa','Unti kelapa manis.'],
  ['Rujak Buah','🥭',2,5,9,['PEDAS','SEGAR','MANIS'],'langka','Bumbu kacang pedas.'],
  ['Nasi Kucing','🍙',1,3,4,['PEDAS','KENYANG'],'biasa','Kecil-kecil nagih.'],
  ['Ayam Betutu','🍗',3,9,19,['PEDAS','GURIH','SEGAR'],'langka','Bumbu genep dibakar daun pisang.'],
  ['Pempek Kapal Selam','🍥',2,7,14,['GURIH','SEGAR'],'langka','Cuko pedas manisnya nampol.'],
  ['Sop Iga Bakar','🍖',3,9,20,['GURIH','KENYANG'],'sultan','Iga dibakar madu, kuah rempah.'],
  ['Nasi Liwet Solo','🍚',2,6,12,['GURIH','MANIS'],'biasa','Ayam suwir + labu siam.'],
  ['Coto Makassar','🥣',2,7,14,['GURIH','PEDAS'],'langka','Kuah kacang pekat, buras pendamping.'],
  ['Es Dawet Ayu','🧋',1,4,7,['MANIS','SEGAR'],'biasa','Santan gula aren dingin.'],
  ['Kwetiau Sapi','🍜',2,7,14,['GURIH','KENYANG'],'biasa','Sapi empuk, tauge renyah.'],
  ['Bebek Madura','🦆',3,9,19,['PEDAS','GURIH'],'sultan','Bumbu hitamnya legendaris.'],
  ['Tahu Gejrot','🧆',1,4,6,['PEDAS','SEGAR','MANIS'],'biasa','Kuah gula pedas asam.'],
  ['Serabi Solo','🥞',1,4,7,['MANIS'],'biasa','Pinggiran renyah, tengah lembut.'],
  ['Ikan Woku','🐟',2,7,15,['PEDAS','SEGAR'],'langka','Kemangi dan cabai rawit utuh.'],
  ['Nasi Campur Bali','🍱',3,9,20,['PEDAS','GURIH','MANIS'],'sultan','Lawar, sate lilit, sambal matah.'],
].map((c, i) => ({ id: i, name: c[0], icon: c[1], cost: c[2], rasa: c[3], price: c[4], tags: c[5], rarity: c[6], flavour: c[7] }));

export const CUSTOMERS = [
  ['Mahasiswa Tanggal Tua','🎓',['KENYANG','PEDAS'],16,45,'Sering bon, tapi janji gajian.'],
  ['Ibu Kos Teliti','👵',['GURIH','SEGAR'],24,10,'Harga pas, rasa harus jujur.'],
  ['Ojol Buru-Buru','🛵',['KENYANG','SEGAR'],20,20,'Lima menit lagi dapat orderan.'],
  ['Anak Sultan','🕶️',['GURIH','MANIS'],45,5,'Tidak lihat harga, lihat rasa.'],
  ['Pecinta Pedas','🔥',['PEDAS','PEDAS'],26,15,'Level lima masih kurang.'],
  ['Penjaga Malam','🌙',['SEGAR','GURIH'],22,30,'Butuh melek sampai subuh.'],
  ['Keluarga Minggu Pagi','👨‍👩‍👧',['MANIS','SEGAR'],34,8,'Anak-anak minta yang manis.'],
  ['Atlet Futsal','⚽',['KENYANG','GURIH'],32,12,'Protein, protein, protein.'],
  ['Guru Honorer','📚',['GURIH','MANIS'],21,25,'Gajian masih dua minggu.'],
  ['Wisatawan Lapar','🧳',['PEDAS','SEGAR'],38,18,'Mau rasa lokal paling berani.'],
  ['Nenek Langganan','🧕',['SEGAR','MANIS'],19,3,'Bon-nya selalu lunas Jumat.'],
  ['Bos Bengkel','🔧',['KENYANG','PEDAS'],30,35,'Traktir anak buah kalau puas.'],
  ['Streamer Kuliner','📱',['PEDAS','MANIS'],40,6,'Live review: reputasi dipertaruhkan.'],
  ['Supir Truk Lintas','🚚',['KENYANG','GURIH'],26,28,'Porsi besar atau lanjut jalan.'],
  ['Pengantin Baru','💍',['MANIS','GURIH'],36,9,'Makan malam pertama sebagai suami-istri.'],
  ['Atlet Esports','🎮',['SEGAR','KENYANG'],28,22,'Fokus: segar tapi harus kenyang.'],
].map((c, i) => ({ id: i, name: c[0], icon: c[1], wants: c[2], budget: c[3], bonRisk: c[4], trait: c[5] }));

// A combo fires when every named card is in the served set (max 3 cards).
export const COMBOS = [
  ['Ayam Geprek Sultan',['Nasi Pulen','Ayam Geprek','Sambal Bawang'],14,10],
  ['Paket Begadang',['Kopi Tubruk','Pisang Goreng','Nasi Kucing'],10,8],
  ['Padang Komplet',['Nasi Padang','Es Teh Manis'],12,9],
  ['Sate + Es Jeruk',['Sate Ayam','Es Jeruk Peras','Kerupuk Udang'],11,8],
  ['Manis Berlapis',['Martabak Manis','Es Campur'],13,9],
  ['Soto Segar Pagi',['Soto Ayam','Es Jeruk Peras'],10,7],
  ['Seafood Berani',['Udang Saus Padang','Nasi Pulen','Wedang Jahe'],16,11],
  ['Warung Klasik',['Nasi Uduk','Telur Dadar','Tempe Mendoan'],10,8],
  ['Bali Berani',['Ayam Betutu','Es Jeruk Peras'],13,10],
  ['Madura Sultan',['Bebek Madura','Nasi Pulen','Sambal Bawang'],17,12],
  ['Palembang Segar',['Pempek Kapal Selam','Es Dawet Ayu'],11,8],
  ['Campur Juara',['Nasi Campur Bali','Es Campur'],14,10],
].map(c => ({ name: c[0], needs: c[1], bonusRasa: c[2], bonusPrice: c[3] }));

export const START_DECK = ['Nasi Pulen','Nasi Pulen','Ayam Goreng','Sambal Bawang','Sambal Bawang',
  'Telur Dadar','Es Teh Manis','Es Teh Manis','Kopi Tubruk','Mie Goreng','Bakso Sapi','Sate Ayam',
  'Gado-Gado','Nasi Uduk','Pisang Goreng','Kerupuk Udang','Tempe Mendoan','Ayam Geprek','Soto Ayam',
  'Es Jeruk Peras','Klepon','Nasi Kucing','Seblak Ceker','Tahu Isi'];
export const DRAFT_POOL = CARDS.filter(c => c.rarity !== 'biasa' || c.price >= 10).map(c => c.name);
export const cardByName = name => CARDS.find(c => c.name === name);

// Six night events: one fires per customer, seeded, never twice in a run.
// Each bends a real number the player must re-plan around.
export const NIGHT_EVENTS = [
  { name: 'Hujan Deras', icon: '🌧️', budget: 0, bonRisk: 8, modal: 0, rival: -2,
    text: 'Hujan: rival sepi (-2♥), tapi bon makin berisiko (+8% gagal).' },
  { name: 'Hari Gajian', icon: '💸', budget: 8, bonRisk: -10, modal: 0, rival: 0,
    text: 'Gajian: budget pelanggan +Rp8rb, bon lebih aman (-10% gagal).' },
  { name: 'Pasar Malam', icon: '🎡', budget: 4, bonRisk: 0, modal: 0, rival: 3,
    text: 'Pasar malam: budget +Rp4rb, rival ikut ramai (+3♥).' },
  { name: 'Gas Habis', icon: '🔥', budget: 0, bonRisk: 0, modal: -1, rival: 0,
    text: 'Gas menipis: modalmu -1 koin ronde ini. Masak hemat!' },
  { name: 'Viral di Medsos', icon: '📱', budget: 6, bonRisk: 5, modal: 1, rival: 2,
    text: 'Warung viral: budget +Rp6rb, modal +1, rival panas (+2♥).' },
  { name: 'Tanggal Tua', icon: '📅', budget: -5, bonRisk: 12, modal: 0, rival: -1,
    text: 'Tanggal tua: budget -Rp5rb, bon rawan (+12% gagal).' },
];
// Three rival tiers escalate across the night: the stall across the street,
// then a franchise juragan, then the kuliner sultan himself.
export const RIVAL_TIERS = [
  { name: 'Warung Sebelah', icon: '🏪', rounds: '1–3', scoreFactor: 0.76, intentCards: 3 },
  { name: 'Juragan Franchise', icon: '🏬', rounds: '4–6', scoreFactor: 0.81, intentCards: 3 },
  { name: 'Sultan Kuliner', icon: '👑', rounds: '7–8', scoreFactor: 0.86, intentCards: 3 },
];
export const rivalTierForRound = round => RIVAL_TIERS[round <= 3 ? 0 : round <= 6 ? 1 : 2];
export const CONTENT_COUNTS = { cards: 48, customers: 16, combos: 12, events: 6, rivalTiers: 3, rounds: 8 };
