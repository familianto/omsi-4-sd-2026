/* Bank soal IPA. Jawaban benar SELALU pilihan pertama (diacak saat tampil). */
const IPA = [];
function I(l, t, qi, qe, o, ei, ee, fig) {
  IPA.push({ subj: 'ipa', l, t, q: { id: qi, en: qe }, o: o.map(s => { const p = s.split(' // '); return { id: p[0], en: p[1] ?? p[0] }; }), e: { id: ei, en: ee }, fig });
}

/* ================= LEVEL 1 · MUDAH ================= */
I(1,'tumbuhan','Bagian tumbuhan yang berfungsi menyerap air dan mineral dari tanah adalah ....','Which part of a plant absorbs water and minerals from the soil?',
['akar // roots','daun // leaves','batang // stem','bunga // flower'],
'Akar memiliki rambut-rambut akar yang menyerap air dan mineral dari tanah.','Roots have tiny root hairs that absorb water and minerals from the soil.');
I(1,'tumbuhan','Fotosintesis pada tumbuhan terutama terjadi di bagian ....','In plants, photosynthesis mainly takes place in the ....',
['daun // leaves','akar // roots','bunga // flowers','biji // seeds'],
'Daun mengandung banyak klorofil (zat hijau daun) yang menangkap cahaya matahari untuk fotosintesis.','Leaves contain lots of chlorophyll, which captures sunlight for photosynthesis.');
I(1,'tumbuhan','Gas yang dihasilkan tumbuhan saat fotosintesis dan dilepaskan ke udara adalah ....','Which gas do plants release into the air during photosynthesis?',
['oksigen // oxygen','karbon dioksida // carbon dioxide','nitrogen // nitrogen','uap belerang // sulfur vapour'],
'Fotosintesis menghasilkan gula (makanan) dan oksigen. Oksigen dilepas ke udara.','Photosynthesis makes sugar (food) and oxygen. The oxygen is released into the air.');
I(1,'tumbuhan','Bahan-bahan yang dibutuhkan tumbuhan untuk fotosintesis adalah ....','What does a plant need for photosynthesis?',
['air, karbon dioksida, dan cahaya matahari // water, carbon dioxide and sunlight','oksigen, gula, dan cahaya bulan // oxygen, sugar and moonlight','garam, oksigen, dan tanah liat // salt, oxygen and clay','oksigen dan air saja // only oxygen and water'],
'Tumbuhan mengambil air dari akar, karbon dioksida dari udara, dan energi dari cahaya matahari.','The plant takes water through its roots, carbon dioxide from the air and energy from sunlight.');
I(1,'tumbuhan','Fungsi utama bunga pada tumbuhan adalah ....','What is the main job of a flower?',
['alat perkembangbiakan // to reproduce','menyerap air dari tanah // to absorb water from the soil','mengangkut makanan ke akar // to carry food to the roots','tempat bernapas utama // to be the main breathing organ'],
'Bunga memiliki benang sari dan putik. Setelah penyerbukan, bunga dapat menghasilkan buah dan biji.','Flowers have stamens and pistils. After pollination they can produce fruit and seeds.');
I(1,'tumbuhan','Tumbuhan berikut yang berkembang biak dengan umbi lapis adalah ....','Which plant reproduces using a bulb?',
['bawang merah // shallot','kentang // potato','jahe // ginger','singkong // cassava'],
'Bawang merah berlapis-lapis (umbi lapis). Kentang adalah umbi batang, jahe rimpang, dan singkong biasanya distek.','A shallot is made of layers (a bulb). Potato is a stem tuber, ginger is a rhizome, and cassava is grown from stem cuttings.');
I(1,'hewan','Hewan yang hanya memakan tumbuhan disebut ....','An animal that eats only plants is called a ....',
['herbivora // herbivore','karnivora // carnivore','omnivora // omnivore','insektivora // insectivore'],
'Herbi = tumbuhan, vora = pemakan. Contoh: sapi, kambing, kelinci.','Herbivores eat plants, for example cows, goats and rabbits.');
I(1,'hewan','Hewan berikut yang termasuk omnivora (pemakan segala) adalah ....','Which animal is an omnivore (eats both plants and animals)?',
['ayam // chicken','sapi // cow','harimau // tiger','kambing // goat'],
'Ayam memakan biji-bijian dan juga cacing atau serangga, jadi ayam adalah omnivora.','Chickens eat grains and also worms or insects, so they are omnivores.');
I(1,'hewan','Urutan metamorfosis sempurna pada kupu-kupu adalah ....','What is the correct order of a butterfly\'s complete metamorphosis?',
['telur → ulat → kepompong → kupu-kupu // egg → caterpillar → pupa → butterfly','telur → kepompong → ulat → kupu-kupu // egg → pupa → caterpillar → butterfly','ulat → telur → kepompong → kupu-kupu // caterpillar → egg → pupa → butterfly','telur → nimfa → kupu-kupu // egg → nymph → butterfly'],
'Kupu-kupu bertelur, telur menetas menjadi ulat (larva), ulat menjadi kepompong (pupa), lalu keluar kupu-kupu dewasa.','A butterfly lays eggs, eggs hatch into caterpillars (larvae), caterpillars form a pupa, then an adult butterfly comes out.');
I(1,'hewan','Hewan berikut yang mengalami metamorfosis tidak sempurna adalah ....','Which animal goes through incomplete metamorphosis?',
['belalang // grasshopper','kupu-kupu // butterfly','nyamuk // mosquito','lalat // fly'],
'Belalang: telur → nimfa → dewasa, tanpa tahap kepompong. Kupu-kupu, nyamuk, dan lalat mengalami metamorfosis sempurna.','Grasshopper: egg → nymph → adult, with no pupa stage. Butterflies, mosquitoes and flies have complete metamorphosis.');
I(1,'hewan','Punuk pada unta berguna untuk menyimpan ....','A camel\'s hump stores ....',
['lemak sebagai cadangan energi // fat as an energy reserve','air minum // drinking water','udara untuk bernapas // air for breathing','telur // eggs'],
'Punuk unta berisi lemak. Saat makanan sulit didapat di gurun, lemak ini diubah menjadi energi.','The hump is full of fat. When food is hard to find in the desert, this fat is turned into energy.');
I(1,'hewan','Bunglon dapat mengubah warna kulitnya. Salah satu kegunaannya adalah ....','A chameleon can change the colour of its skin. One reason is ....',
['menyamarkan diri dari pemangsa // to hide from predators','agar dapat berlari lebih cepat // to run faster','agar dapat bernapas di dalam air // to breathe underwater','agar dapat terbang // to be able to fly'],
'Dengan warna yang mirip lingkungannya, bunglon sulit dilihat oleh pemangsa (kamuflase).','With colours similar to its surroundings, it is hard for predators to see (camouflage).');
I(1,'ekosistem','Dalam rantai makanan, tumbuhan hijau berperan sebagai ....','In a food chain, green plants are the ....',
['produsen // producers','konsumen tingkat I // primary consumers','pengurai // decomposers','pemangsa puncak // top predators'],
'Tumbuhan hijau membuat makanannya sendiri melalui fotosintesis, sehingga disebut produsen.','Green plants make their own food by photosynthesis, so they are producers.');
I(1,'ekosistem','Contoh makhluk hidup pengurai adalah ....','Which are examples of decomposers?',
['jamur dan bakteri // fungi and bacteria','elang dan ular // eagles and snakes','rumput dan padi // grass and rice','belalang dan katak // grasshoppers and frogs'],
'Jamur dan bakteri menguraikan sisa makhluk hidup yang mati menjadi zat yang menyuburkan tanah.','Fungi and bacteria break down dead living things into substances that make soil fertile.');
I(1,'ekosistem','Perhatikan rantai makanan: padi → tikus → ular → elang. Hewan yang berperan sebagai konsumen tingkat I adalah ....','Look at this food chain: rice → rat → snake → eagle. Which animal is the primary consumer?',
['tikus // rat','ular // snake','elang // eagle','padi // rice'],
'Konsumen tingkat I adalah pemakan produsen. Tikus memakan padi.','The primary consumer eats the producer. The rat eats the rice.');
I(1,'tubuh','Indra yang kita gunakan untuk mengecap rasa manis dan asin adalah ....','Which sense organ do we use to taste sweet and salty?',
['lidah // tongue','hidung // nose','kulit // skin','telinga // ear'],
'Lidah memiliki papila (bintil) yang peka terhadap rasa.','The tongue has taste buds that sense flavours.');
I(1,'tubuh','Lubang di bagian tengah mata tempat cahaya masuk disebut ....','The hole in the middle of the eye where light enters is called the ....',
['pupil // pupil','retina // retina','lensa // lens','kelopak mata // eyelid'],
'Cahaya masuk melalui pupil. Iris di sekelilingnya mengatur besar kecilnya pupil.','Light enters through the pupil. The iris around it controls the pupil\'s size.');
I(1,'tubuh','Organ yang bertugas memompa darah ke seluruh tubuh adalah ....','Which organ pumps blood around the body?',
['jantung // heart','paru-paru // lungs','lambung // stomach','ginjal // kidneys'],
'Jantung adalah otot yang terus berdetak untuk memompa darah.','The heart is a muscle that keeps beating to pump blood.');
I(1,'zat','Es batu yang dibiarkan di meja berubah menjadi air. Peristiwa ini disebut ....','An ice cube left on a table turns into water. This is called ....',
['mencair // melting','membeku // freezing','menguap // evaporation','mengembun // condensation'],
'Perubahan wujud dari padat menjadi cair disebut mencair.','Changing from solid to liquid is called melting.');
I(1,'zat','Pada pagi hari ada titik-titik air di daun. Peristiwa ini disebut ....','In the morning there are water droplets on leaves. This is called ....',
['mengembun // condensation','menguap // evaporation','mencair // melting','menyublim // sublimation'],
'Uap air (gas) di udara yang dingin berubah menjadi titik air (cair). Gas → cair disebut mengembun.','Water vapour (gas) in cool air turns into droplets (liquid). Gas → liquid is condensation.');
I(1,'zat','Kapur barus di dalam lemari lama-kelamaan mengecil dan habis. Peristiwa ini disebut ....','Mothballs in a wardrobe slowly get smaller and disappear. This is called ....',
['menyublim // sublimation','mencair // melting','membeku // freezing','mengembun // condensation'],
'Kapur barus berubah langsung dari padat menjadi gas tanpa mencair. Itu disebut menyublim.','Mothballs change straight from solid to gas without melting. That is sublimation.');
I(1,'zat','Sifat zat cair adalah ....','Which describes a liquid?',
['bentuknya mengikuti wadah, volumenya tetap // its shape follows the container, its volume stays the same','bentuk dan volumenya tetap // its shape and volume stay the same','bentuknya tetap, volumenya berubah // its shape stays the same, its volume changes','bentuk dan volumenya selalu berubah dan memenuhi ruang // its shape and volume always change to fill the room'],
'Air yang dituang ke gelas atau botol bentuknya berubah, tetapi banyaknya (volume) tetap.','Water poured into a glass or a bottle changes shape, but its amount (volume) stays the same.');
I(1,'gaya','Gaya yang menyebabkan buah mangga jatuh ke tanah adalah ....','Which force makes a mango fall to the ground?',
['gaya gravitasi // gravity','gaya magnet // magnetic force','gaya gesek // friction','gaya pegas // spring force'],
'Bumi menarik semua benda ke arah pusatnya. Tarikan ini disebut gaya gravitasi.','The Earth pulls everything towards its centre. This pull is gravity.');
I(1,'gaya','Benda berikut yang dapat ditarik oleh magnet adalah ....','Which object is attracted by a magnet?',
['paku besi // iron nail','penghapus karet // rubber eraser','sendok kayu // wooden spoon','botol plastik // plastic bottle'],
'Magnet menarik benda dari besi, baja, nikel, dan kobalt.','Magnets attract things made of iron, steel, nickel and cobalt.');
I(1,'gaya','Jika dua kutub utara magnet didekatkan, yang terjadi adalah ....','What happens when two north poles of magnets are brought close together?',
['tolak-menolak // they push each other away','tarik-menarik // they pull together','menempel kuat // they stick together tightly','tidak terjadi apa-apa // nothing happens'],
'Kutub senama (U–U atau S–S) tolak-menolak, kutub tidak senama tarik-menarik.','Like poles (N–N or S–S) repel; unlike poles attract.');
I(1,'gaya','Ban sepeda dibuat beralur (bergerigi). Tujuannya adalah ....','Bicycle tyres have grooves. Why?',
['memperbesar gaya gesek agar tidak licin // to increase friction so they do not slip','memperkecil gaya gesek agar lebih licin // to reduce friction so they are slippery','agar ban lebih ringan // to make the tyres lighter','agar ban tidak perlu dipompa // so the tyres never need air'],
'Alur ban membuat gesekan dengan jalan lebih besar sehingga sepeda tidak mudah tergelincir.','Grooves increase friction with the road so the bike does not skid easily.');
I(1,'energi','Sumber energi terbesar bagi kehidupan di Bumi adalah ....','The biggest source of energy for life on Earth is ....',
['matahari // the Sun','bulan // the Moon','listrik PLN // electricity from power lines','baterai // batteries'],
'Matahari memberi cahaya dan panas. Tumbuhan memakai cahayanya untuk membuat makanan.','The Sun gives light and heat. Plants use its light to make food.');
I(1,'energi','Kipas angin listrik mengubah energi ....','An electric fan changes ....',
['listrik menjadi energi gerak // electrical energy into movement (kinetic) energy','gerak menjadi energi listrik // movement energy into electrical energy','cahaya menjadi energi listrik // light energy into electrical energy','panas menjadi energi listrik // heat energy into electrical energy'],
'Listrik membuat baling-baling kipas berputar (bergerak).','Electricity makes the fan blades spin (move).');
I(1,'energi','Panel surya mengubah energi ....','A solar panel changes ....',
['cahaya menjadi energi listrik // light energy into electrical energy','listrik menjadi energi cahaya // electrical energy into light energy','gerak menjadi energi panas // movement energy into heat energy','bunyi menjadi energi listrik // sound energy into electrical energy'],
'Panel surya menangkap cahaya matahari dan menghasilkan listrik.','A solar panel captures sunlight and produces electricity.');
I(1,'energi','Benda berikut yang dapat ditembus cahaya (bening) adalah ....','Which material lets light pass through (is transparent)?',
['kaca bening // clear glass','papan kayu // wooden board','tembok bata // brick wall','karton tebal // thick cardboard'],
'Kaca bening meneruskan cahaya, sehingga kita dapat melihat benda di baliknya.','Clear glass lets light through, so we can see things behind it.');
I(1,'bumi','Planet yang paling dekat dengan Matahari adalah ....','Which planet is closest to the Sun?',
['Merkurius // Mercury','Venus // Venus','Bumi // Earth','Mars // Mars'],
'Urutan dari Matahari: Merkurius, Venus, Bumi, Mars, Jupiter, Saturnus, Uranus, Neptunus.','Order from the Sun: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.');
I(1,'bumi','Terjadinya siang dan malam disebabkan oleh ....','Day and night happen because of ....',
['rotasi Bumi (Bumi berputar pada porosnya) // Earth\'s rotation (spinning on its axis)','revolusi Bulan mengelilingi Bumi // the Moon going around the Earth','gerhana Matahari // a solar eclipse','pergerakan awan // moving clouds'],
'Bumi berputar pada porosnya sekali dalam sekitar 24 jam. Bagian yang menghadap Matahari mengalami siang.','The Earth spins once about every 24 hours. The side facing the Sun has daytime.');
I(1,'bumi','Lapisan tanah yang paling subur untuk bercocok tanam adalah ....','Which soil layer is the most fertile for growing plants?',
['tanah lapisan atas yang banyak humus // topsoil, rich in humus','batuan induk // bedrock','lapisan batu kerikil // gravel layer','lapisan pasir di bawah tanah // the sand layer deep underground'],
'Tanah lapisan atas mengandung humus dari sisa makhluk hidup yang sudah terurai sehingga subur.','Topsoil contains humus from decayed living things, which makes it fertile.');
I(1,'percobaan','Alat yang digunakan untuk mengukur suhu badan adalah ....','Which tool measures body temperature?',
['termometer // thermometer','neraca // balance scale','penggaris // ruler','stopwatch // stopwatch'],
'Termometer mengukur suhu, biasanya dalam derajat Celsius (°C).','A thermometer measures temperature, usually in degrees Celsius (°C).');
I(1,'percobaan','Satuan baku untuk massa (berat benda) adalah ....','What is the standard unit of mass?',
['kilogram // kilogram','meter // metre','liter // litre','detik // second'],
'Massa diukur dalam kilogram (kg) atau gram (g). Meter untuk panjang, liter untuk volume, detik untuk waktu.','Mass is measured in kilograms (kg) or grams (g). Metres measure length, litres volume, seconds time.');
I(1,'energi','Bunyi merambat paling cepat melalui ....','Sound travels fastest through ....',
['zat padat // solids','zat cair // liquids','gas (udara) // gases (air)','ruang hampa // empty space (vacuum)'],
'Partikel zat padat paling rapat, sehingga getaran bunyi diteruskan paling cepat. Di ruang hampa bunyi tidak dapat merambat.','Particles in solids are packed tightly, so sound vibrations pass fastest. Sound cannot travel through a vacuum.');
I(1,'tubuh','Alat pernapasan utama pada manusia adalah ....','The main breathing organ in humans is the ....',
['paru-paru // lungs','jantung // heart','hati // liver','usus // intestines'],
'Di paru-paru, oksigen masuk ke darah dan karbon dioksida dikeluarkan.','In the lungs, oxygen enters the blood and carbon dioxide is removed.');
I(1,'hewan','Ikan bernapas menggunakan ....','Fish breathe using ....',
['insang // gills','paru-paru // lungs','kulit saja // only their skin','trakea // tracheae'],
'Insang menyaring oksigen yang terlarut di dalam air.','Gills take in oxygen that is dissolved in water.');
I(1,'zat','Air yang dimasukkan ke dalam freezer akan menjadi es. Perubahan wujud ini disebut ....','Water put into a freezer becomes ice. This change is called ....',
['membeku // freezing','mencair // melting','menguap // evaporation','menyublim // sublimation'],
'Cair menjadi padat karena didinginkan disebut membeku.','Liquid turning into solid when cooled is freezing.');

/* ================= LEVEL 2 · SEDANG ================= */
I(2,'hewan','Beruang kutub memiliki bulu tebal dan lapisan lemak yang tebal di bawah kulitnya. Adaptasi ini paling berguna untuk ....','Polar bears have thick fur and a thick layer of fat under their skin. This adaptation is most useful for ....',
['menjaga tubuh tetap hangat di lingkungan yang sangat dingin // keeping warm in a very cold environment','berlari lebih cepat saat berburu // running faster when hunting','menarik perhatian beruang lain // attracting other bears','menyimpan air untuk diminum // storing drinking water'],
'Bulu tebal dan lemak menahan panas tubuh agar tidak hilang ke udara yang dingin.','Thick fur and fat stop body heat escaping into the cold air.');
I(2,'tumbuhan','Kaktus di gurun memiliki daun berbentuk duri. Alasan yang paling tepat adalah ....','Desert cacti have leaves shaped like spines. The best reason is ....',
['mengurangi penguapan air dari tubuh tumbuhan // to reduce water loss from the plant','agar dapat menyerap air hujan lebih banyak // to absorb more rainwater','agar fotosintesis terjadi di duri // so photosynthesis happens in the spines','agar tumbuh lebih tinggi // to grow taller'],
'Daun yang kecil seperti duri memiliki permukaan sempit sehingga air tidak banyak menguap. Duri juga melindungi dari hewan.','Small spine-like leaves have little surface, so little water evaporates. Spines also protect against animals.');
I(2,'tumbuhan','Teratai memiliki daun lebar dan tangkai daun yang berongga. Ciri ini membantu teratai untuk ....','Water lilies have wide leaves and hollow stalks. This helps the plant to ....',
['mengapung di permukaan air // float on the water surface','menyimpan cadangan makanan // store food','menangkap serangga // catch insects','mengurangi penguapan // reduce evaporation'],
'Rongga udara membuat tangkai ringan, dan daun lebar dapat mengapung serta menangkap banyak cahaya.','Air spaces make the stalk light, and wide leaves float and catch lots of light.');
I(2,'bumi','Penebangan hutan secara besar-besaran dapat memperparah pemanasan global karena ....','Cutting down large areas of forest can make global warming worse because ....',
['berkurangnya tumbuhan yang menyerap karbon dioksida dari udara // there are fewer plants to absorb carbon dioxide from the air','hutan menghasilkan karbon dioksida yang sangat banyak // forests produce a lot of carbon dioxide','pohon menghalangi angin bertiup // trees stop the wind from blowing','kayu yang ditebang menjadi dingin // the cut wood becomes cold'],
'Tumbuhan menyerap karbon dioksida saat fotosintesis. Jika hutan hilang, karbon dioksida di udara bertambah dan panas lebih banyak tertahan.','Plants absorb carbon dioxide in photosynthesis. Without forests, more carbon dioxide stays in the air and traps more heat.');
I(2,'percobaan','Rina menanam kacang hijau di tiga pot. Setiap hari pot A disiram 10 mL, pot B 20 mL, dan pot C 30 mL air. Jenis tanah, tempat, dan jenis biji dibuat sama. Variabel yang sengaja diubah oleh Rina adalah ....','Rina plants mung beans in three pots. Every day pot A gets 10 mL of water, pot B 20 mL and pot C 30 mL. The soil, place and type of seed are the same. Which variable does Rina change on purpose?',
['banyaknya air siraman // the amount of water','jenis tanah // the type of soil','tinggi tanaman // the height of the plant','jenis biji // the type of seed'],
'Yang dibuat berbeda hanya banyaknya air. Itu variabel bebas (yang diubah). Tinggi tanaman adalah hasil yang diamati.','Only the amount of water is different. That is the variable she changes. Plant height is the result she measures.');
I(2,'percobaan','Dalam percobaan Rina (pot disiram 10 mL, 20 mL, dan 30 mL air), mengapa jenis tanah dan tempat pot harus dibuat sama?','In Rina\'s experiment (pots watered with 10 mL, 20 mL and 30 mL), why must the soil and the place be kept the same?',
['agar perbedaan hasil hanya disebabkan oleh banyaknya air // so any difference is caused only by the amount of water','agar tanaman tumbuh lebih cepat // so the plants grow faster','agar percobaan selesai lebih cepat // so the experiment finishes sooner','agar pot terlihat rapi // so the pots look tidy'],
'Ini disebut uji yang adil. Jika hal lain juga berbeda, kita tidak tahu apa penyebab perbedaan tinggi tanaman.','This is a fair test. If other things were different too, we would not know what caused the difference in height.');
I(2,'percobaan','Tanaman air Hydrilla dimasukkan ke dua gelas berisi air. Gelas 1 diletakkan di bawah sinar matahari, gelas 2 di ruang gelap. Gelas 1 menghasilkan banyak gelembung, gelas 2 hampir tidak ada. Kesimpulannya adalah ....','Two glasses of water each hold a Hydrilla water plant. Glass 1 is placed in sunlight and glass 2 in a dark room. Glass 1 makes many bubbles; glass 2 makes almost none. What can we conclude?',
['cahaya diperlukan untuk fotosintesis yang menghasilkan oksigen // light is needed for photosynthesis, which produces oxygen','gelembung berisi karbon dioksida dari air // the bubbles are carbon dioxide from the water','tumbuhan di tempat gelap lebih sehat // plants in the dark are healthier','air di gelas 2 lebih banyak // glass 2 has more water'],
'Gelembung yang keluar adalah oksigen hasil fotosintesis. Tanpa cahaya, fotosintesis hampir berhenti.','The bubbles are oxygen from photosynthesis. Without light, photosynthesis nearly stops.');
I(2,'ekosistem','Suatu ekosistem dengan banyak jenis makhluk hidup biasanya lebih seimbang. Alasannya adalah ....','An ecosystem with many kinds of living things is usually more stable. Why?',
['jika satu jenis makanan berkurang, hewan masih punya sumber makanan lain // if one food runs low, animals still have other foods','semua hewan memakan jenis makanan yang sama // all animals eat the same food','tidak ada hewan yang dimangsa // no animal is ever eaten','tumbuhan tidak lagi membutuhkan cahaya // plants no longer need light'],
'Dalam jaring makanan yang beragam, hewan dapat berpindah ke makanan lain sehingga populasinya tidak langsung jatuh.','In a varied food web, animals can switch to other food, so their numbers do not crash at once.');
I(2,'zat','Teh celup dimasukkan ke dalam air panas. Lama-kelamaan warna teh menyebar ke seluruh air tanpa diaduk. Peristiwa ini disebut ....','A tea bag is put into hot water. Slowly the colour spreads through all the water without stirring. This is called ....',
['difusi // diffusion','osmosis // osmosis','kondensasi // condensation','sublimasi // sublimation'],
'Difusi adalah menyebarnya zat dari tempat yang pekat ke tempat yang kurang pekat.','Diffusion is a substance spreading from where it is concentrated to where it is less concentrated.');
I(2,'zat','Sayur bayam yang layu direndam di air bersih dan menjadi segar kembali. Hal ini terjadi karena ....','Wilted spinach is soaked in clean water and becomes fresh again. This happens because ....',
['air masuk ke dalam sel-sel sayur (osmosis) // water moves into the vegetable cells (osmosis)','sayur menghasilkan air sendiri // the vegetable makes its own water','air menguap dari sayur // water evaporates from the vegetable','sayur melakukan fotosintesis di dalam air // the vegetable photosynthesises underwater'],
'Air berpindah melalui dinding sel ke dalam sel sayur yang kekurangan air, sehingga sel kembali tegang.','Water passes through cell walls into the dry vegetable cells, so the cells become firm again.');
I(2,'zat','Orang lebih mudah mengapung di air laut daripada di air kolam. Alasannya adalah ....','It is easier to float in sea water than in pool water. Why?',
['air laut mengandung garam sehingga lebih padat dan daya apungnya lebih besar // sea water contains salt, so it is denser and pushes up more strongly','air laut lebih hangat // sea water is warmer','air laut lebih dalam // sea water is deeper','di laut ada ombak yang mendorong ke atas // waves push people upwards'],
'Garam yang larut membuat air lebih padat (massa jenis lebih besar), sehingga dorongan ke atasnya lebih kuat. Sama seperti telur yang mengapung di air garam.','Dissolved salt makes water denser, so the upward push is stronger, just like an egg floating in salty water.');
I(2,'energi','Astronaut di luar angkasa berbicara menggunakan radio, bukan berteriak. Alasannya adalah ....','Astronauts in space talk using radios instead of shouting. Why?',
['bunyi tidak dapat merambat di ruang hampa // sound cannot travel through empty space','suara astronaut terlalu kecil // their voices are too quiet','helm menghalangi cahaya // helmets block light','di luar angkasa terlalu bising // space is too noisy'],
'Bunyi butuh perantara (padat, cair, gas). Di luar angkasa hampir tidak ada udara, jadi bunyi tidak merambat.','Sound needs a medium (solid, liquid or gas). Space has almost no air, so sound cannot travel.');
I(2,'energi','Bayangan sebuah tiang bendera paling pendek terjadi pada ....','The shadow of a flagpole is shortest at ....',
['tengah hari, saat Matahari tinggi di atas // midday, when the Sun is high','pagi hari // early morning','sore hari // late afternoon','saat Matahari terbenam // sunset'],
'Saat tengah hari cahaya datang hampir tegak dari atas, jadi bayangan menjadi pendek.','At midday light comes almost straight down, so the shadow is short.');
I(2,'gaya','Jalan yang terkena tumpahan oli menjadi berbahaya bagi pengendara motor. Alasannya adalah ....','A road with spilled oil is dangerous for motorcyclists. Why?',
['gaya gesek antara ban dan jalan menjadi kecil sehingga mudah tergelincir // friction between tyres and road becomes small, so they slip easily','gaya gravitasi di jalan itu bertambah // gravity on that road increases','oli membuat jalan menjadi magnet // oil turns the road into a magnet','oli membuat ban lebih kasar // oil makes the tyres rougher'],
'Oli melicinkan permukaan. Gaya gesek kecil membuat ban tidak dapat mencengkeram jalan.','Oil makes the surface slippery. Low friction means tyres cannot grip the road.');
I(2,'gaya','Sebatang paku besi digosok dengan magnet searah berulang-ulang. Paku itu akan ....','An iron nail is stroked many times in one direction with a magnet. The nail will ....',
['menjadi magnet sementara // become a temporary magnet','menjadi lebih berat // become heavier','berubah menjadi kayu // turn into wood','menolak semua benda // repel everything'],
'Menggosok searah membuat magnet-magnet kecil di dalam besi berbaris sama arah, sehingga paku bersifat magnet.','Stroking in one direction lines up the tiny magnets inside the iron, so the nail becomes magnetic.');
I(2,'energi','Dua lampu dirangkai paralel dengan baterai. Jika salah satu lampu putus, maka lampu yang lain akan ....','Two bulbs are connected in parallel to a battery. If one bulb breaks, the other bulb will ....',
['tetap menyala // stay on','ikut padam // go out too','menyala bergantian // flash on and off','meledak // explode'],
'Pada rangkaian paralel setiap lampu punya jalur sendiri. Lampu rumah dirangkai paralel karena alasan ini.','In a parallel circuit each bulb has its own path. Home lights are wired in parallel for this reason.');
I(2,'energi','Bahan berikut yang merupakan penghantar listrik (konduktor) yang baik adalah ....','Which material is a good conductor of electricity?',
['tembaga // copper','karet // rubber','plastik // plastic','kayu kering // dry wood'],
'Logam seperti tembaga mudah dialiri listrik, karena itu kabel dibuat dari tembaga dan dibungkus plastik.','Metals such as copper let electricity flow easily, so wires are made of copper and covered in plastic.');
I(2,'zat','Setelah berolahraga, keringat yang menguap dari kulit membuat tubuh terasa sejuk. Hal ini terjadi karena ....','After exercise, sweat evaporating from the skin makes the body feel cooler. This is because ....',
['keringat yang menguap mengambil panas dari tubuh // evaporating sweat takes heat away from the body','keringat menghasilkan angin // sweat creates wind','keringat mengandung es // sweat contains ice','tubuh berhenti menghasilkan panas // the body stops making heat'],
'Untuk menguap, air membutuhkan panas. Panas itu diambil dari kulit sehingga kulit menjadi sejuk.','Water needs heat to evaporate. It takes that heat from the skin, so the skin cools down.');
I(2,'bumi','Urutan siklus air yang benar adalah ....','Which is the correct order of the water cycle?',
['penguapan → pengembunan (awan) → hujan → air mengalir ke laut // evaporation → condensation (clouds) → rain → water flows to the sea','hujan → penguapan → awan → pengembunan // rain → evaporation → clouds → condensation','pengembunan → penguapan → hujan → awan // condensation → evaporation → rain → clouds','awan → laut → penguapan → hujan // clouds → sea → evaporation → rain'],
'Air laut menguap karena panas Matahari, uap mengembun menjadi awan, turun sebagai hujan, lalu mengalir kembali ke laut.','Sea water evaporates in the Sun\'s heat, the vapour condenses into clouds, falls as rain, then flows back to the sea.');
I(2,'ekosistem','Pada sebuah sawah terdapat rantai makanan padi → tikus → ular. Jika ular diburu habis, yang paling mungkin terjadi adalah ....','In a rice field the food chain is rice → rat → snake. If all the snakes are hunted, what is most likely to happen?',
['populasi tikus meningkat dan padi banyak yang rusak // rats increase and much of the rice is damaged','populasi tikus menurun // rats decrease','padi tumbuh lebih subur // rice grows better','tidak ada perubahan // nothing changes'],
'Ular adalah pemangsa tikus. Tanpa ular, tikus berkembang biak dan memakan lebih banyak padi.','Snakes eat rats. Without snakes, rats multiply and eat more rice.');
I(2,'ekosistem','Kupu-kupu mengisap nektar bunga sambil membantu penyerbukan bunga. Hubungan ini disebut ....','A butterfly drinks nectar and helps pollinate the flower. This relationship is called ....',
['simbiosis mutualisme (saling menguntungkan) // mutualism (both benefit)','simbiosis parasitisme // parasitism','simbiosis komensalisme // commensalism','persaingan // competition'],
'Kupu-kupu mendapat makanan, bunga terbantu penyerbukannya. Keduanya untung.','The butterfly gets food and the flower gets pollinated. Both benefit.');
I(2,'ekosistem','Benalu yang tumbuh di pohon mangga mengambil air dan zat makanan dari pohon itu. Hubungan ini disebut ....','A mistletoe growing on a mango tree takes water and nutrients from it. This relationship is called ....',
['parasitisme // parasitism','mutualisme // mutualism','komensalisme // commensalism','netralisme // neutralism'],
'Benalu untung, pohon mangga rugi. Hubungan yang merugikan salah satu pihak disebut parasitisme.','The mistletoe benefits and the tree is harmed. That is parasitism.');
I(2,'tubuh','Saat sedang pilek, makanan terasa kurang enak (hambar). Alasan yang paling tepat adalah ....','When you have a cold, food tastes bland. The best reason is ....',
['indra penciuman terganggu, padahal bau membantu kita merasakan makanan // your sense of smell is blocked, and smell helps us taste food','lidah berhenti bekerja // the tongue stops working','makanan menjadi dingin // the food becomes cold','telinga tersumbat // the ears are blocked'],
'Rasa makanan yang kita kenali adalah gabungan kecapan lidah dan bau dari hidung.','The flavour we notice is a mix of taste from the tongue and smell from the nose.');
I(2,'bumi','Gempa bumi tektonik terjadi karena ....','Tectonic earthquakes happen because ....',
['pergeseran lempeng-lempeng bumi // the Earth\'s plates move','angin yang sangat kencang // very strong winds','gelombang laut yang besar // big ocean waves','hujan yang sangat deras // very heavy rain'],
'Kulit bumi terdiri atas lempeng-lempeng yang bergerak. Saat lempeng bergeser tiba-tiba, terjadi getaran (gempa).','The Earth\'s crust is made of moving plates. When they shift suddenly, the ground shakes.');
I(2,'bumi','Bentuk Bulan yang terlihat dari Bumi berubah-ubah (sabit, separuh, purnama) karena ....','The Moon seems to change shape (crescent, half, full) because ....',
['bagian Bulan yang terkena sinar Matahari dan terlihat dari Bumi berubah saat Bulan mengelilingi Bumi // the sunlit part we can see changes as the Moon orbits the Earth','Bulan benar-benar berubah ukuran // the Moon really changes size','awan menutupi sebagian Bulan // clouds cover part of it','Bulan menghasilkan cahaya sendiri yang berubah-ubah // the Moon makes its own changing light'],
'Bulan tidak bercahaya sendiri, melainkan memantulkan cahaya Matahari. Posisinya berubah selama sekitar 29,5 hari.','The Moon does not make light; it reflects sunlight. Its position changes over about 29.5 days.');
I(2,'energi','Pada Pembangkit Listrik Tenaga Air (PLTA), urutan perubahan energi yang benar adalah ....','In a hydroelectric power plant, the correct order of energy changes is ....',
['energi potensial air → energi gerak turbin → energi listrik // stored energy of water → movement energy of the turbine → electrical energy','energi listrik → energi gerak → energi air // electrical → movement → water energy','energi cahaya → energi panas → energi listrik // light → heat → electrical','energi kimia → energi bunyi → energi listrik // chemical → sound → electrical'],
'Air di tempat tinggi menyimpan energi. Saat jatuh, air memutar turbin, lalu generator menghasilkan listrik.','Water up high stores energy. As it falls it spins a turbine, and a generator makes electricity.');
I(2,'energi','Kelompok sumber energi yang semuanya dapat diperbarui adalah ....','Which group contains only renewable energy sources?',
['matahari, angin, air // sun, wind, water','batu bara, matahari, angin // coal, sun, wind','minyak bumi, gas alam, air // oil, natural gas, water','batu bara, minyak bumi, gas alam // coal, oil, natural gas'],
'Matahari, angin, dan air tidak akan habis. Batu bara, minyak bumi, dan gas alam adalah bahan bakar fosil yang dapat habis.','Sun, wind and water will not run out. Coal, oil and gas are fossil fuels that can run out.');
I(2,'tumbuhan','Tanaman kecambah yang diletakkan di ruang gelap tumbuh lebih tinggi, kurus, dan berwarna pucat dibanding yang di tempat terang. Hal ini menunjukkan bahwa ....','Sprouts kept in the dark grow taller, thinner and paler than sprouts in the light. This shows that ....',
['cahaya memengaruhi pertumbuhan dan warna hijau tumbuhan // light affects plant growth and green colour','tumbuhan tidak membutuhkan cahaya // plants do not need light','ruang gelap membuat tumbuhan lebih sehat // darkness makes plants healthier','air tidak memengaruhi pertumbuhan // water does not affect growth'],
'Di tempat gelap tumbuhan memanjang mencari cahaya, dan zat hijau daun tidak terbentuk sempurna sehingga pucat.','In the dark plants stretch to look for light, and chlorophyll does not form properly, so they look pale.');
I(2,'tumbuhan','Pot tanaman diletakkan di dekat jendela. Setelah beberapa hari, batangnya membengkok ke arah jendela. Hal ini terjadi karena tumbuhan ....','A potted plant is placed by a window. After a few days its stem bends towards the window. This is because the plant ....',
['tumbuh ke arah datangnya cahaya // grows towards the light','menghindari cahaya // avoids light','mencari air di jendela // looks for water at the window','tertiup angin // is blown by the wind'],
'Tumbuhan peka terhadap cahaya dan tumbuh mendekati sumber cahaya untuk fotosintesis.','Plants sense light and grow towards it to photosynthesise.');
I(2,'bumi','Cara yang paling tepat untuk mengurangi sampah plastik di rumah adalah ....','What is the best way to reduce plastic waste at home?',
['membawa tas belanja dan botol minum sendiri // bring your own shopping bag and water bottle','membakar sampah plastik di halaman // burn plastic in the yard','membuang plastik ke sungai // throw plastic into the river','membeli lebih banyak barang berbungkus plastik // buy more plastic-wrapped goods'],
'Mengurangi pemakaian (reduce) adalah cara terbaik. Membakar plastik mencemari udara.','Using less (reduce) is best. Burning plastic pollutes the air.');
I(2,'hewan','Burung hantu dapat berburu pada malam hari. Ciri tubuh yang paling membantunya adalah ....','Owls can hunt at night. Which body feature helps them most?',
['mata besar dan pendengaran tajam // big eyes and sharp hearing','paruh yang panjang // a long beak','bulu berwarna terang // brightly coloured feathers','kaki berselaput // webbed feet'],
'Mata besar menangkap lebih banyak cahaya di tempat gelap, dan telinga tajam membantu menemukan mangsa.','Big eyes collect more light in the dark, and sharp ears help find prey.');
I(2,'zat','Sambungan rel kereta api diberi celah kecil. Tujuannya adalah ....','Railway tracks have small gaps between sections. Why?',
['memberi ruang saat besi rel memuai karena panas // to give room for the steel to expand in the heat','agar kereta lebih cepat // to make trains faster','agar air hujan cepat kering // so rain dries quickly','agar rel lebih ringan // to make the tracks lighter'],
'Logam memuai (bertambah panjang) saat panas. Tanpa celah, rel bisa melengkung.','Metal expands (gets longer) when hot. Without gaps the rails could bend.');
I(2,'zat','Gagang panci biasanya dibuat dari kayu atau plastik. Alasannya adalah ....','Pan handles are often made of wood or plastic. Why?',
['kayu dan plastik adalah penghantar panas yang buruk (isolator) // wood and plastic are poor conductors of heat (insulators)','kayu dan plastik lebih berat // wood and plastic are heavier','kayu dan plastik menghantarkan panas dengan baik // wood and plastic conduct heat well','agar panci cepat panas // so the pan heats quickly'],
'Isolator tidak mudah menghantarkan panas, sehingga tangan tidak kepanasan.','Insulators do not pass heat easily, so your hand stays cool.');
I(2,'energi','Pensil yang dimasukkan ke gelas berisi air terlihat seperti patah. Peristiwa ini disebabkan oleh ....','A pencil in a glass of water looks broken. This is caused by ....',
['pembiasan (pembelokan) cahaya // refraction (bending) of light','pemantulan cahaya // reflection of light','penyerapan bunyi // absorption of sound','gaya magnet air // the water\'s magnetism'],
'Cahaya berbelok saat berpindah dari air ke udara, sehingga bagian pensil di air tampak bergeser.','Light bends when it passes from water to air, so the part in the water seems shifted.');
I(2,'energi','Kita dapat melihat sebuah buku di dalam kamar yang terang karena ....','We can see a book in a bright room because ....',
['cahaya dipantulkan oleh buku masuk ke mata kita // light reflected by the book enters our eyes','mata kita mengeluarkan cahaya // our eyes give off light','buku menghasilkan cahaya sendiri // the book makes its own light','bunyi dari buku masuk ke telinga // sound from the book enters our ears'],
'Benda yang tidak bercahaya sendiri dapat terlihat karena memantulkan cahaya ke mata.','Objects that do not make light can be seen because they reflect light into our eyes.');

/* ================= LEVEL 3 · SULIT ================= */
I(3,'percobaan','Dina memberi pupuk dengan jumlah berbeda pada 4 tanaman sejenis selama 3 minggu. Hasilnya: 0 g → tinggi 10 cm; 5 g → 14 cm; 10 g → 18 cm; 15 g → 12 cm. Kesimpulan yang paling tepat adalah ....','Dina gives different amounts of fertiliser to 4 identical plants for 3 weeks. Results: 0 g → 10 cm tall; 5 g → 14 cm; 10 g → 18 cm; 15 g → 12 cm. What is the best conclusion?',
['pupuk membantu pertumbuhan sampai batas tertentu, terlalu banyak justru menghambat // fertiliser helps growth up to a point; too much slows it down','makin banyak pupuk, tanaman selalu makin tinggi // more fertiliser always makes plants taller','pupuk tidak berpengaruh pada tinggi tanaman // fertiliser has no effect on height','tanaman tanpa pupuk tumbuh paling tinggi // the plant with no fertiliser grew tallest'],
'Tinggi naik dari 0 g sampai 10 g, lalu turun pada 15 g. Jadi ada jumlah yang paling baik, dan berlebihan merugikan.','Height rises from 0 g to 10 g, then falls at 15 g. So there is a best amount, and too much is harmful.');
I(3,'percobaan','Pada percobaan pupuk Dina (0 g, 5 g, 10 g, 15 g), tanaman yang diberi 0 g pupuk berfungsi sebagai ....','In Dina\'s fertiliser experiment (0 g, 5 g, 10 g, 15 g), the plant given 0 g of fertiliser acts as the ....',
['kontrol (pembanding) // control (for comparison)','variabel bebas // variable being changed','hasil percobaan // result','kesimpulan // conclusion'],
'Tanaman tanpa perlakuan dipakai sebagai pembanding untuk melihat apakah pupuk benar-benar memberi pengaruh.','The untreated plant is a comparison to see whether the fertiliser really makes a difference.');
I(3,'ekosistem','Dalam sebuah jaring makanan: padi dimakan tikus dan belalang; belalang dimakan katak; katak dan tikus dimakan ular; ular dimakan elang. Jika populasi katak menurun drastis, dampak yang paling mungkin adalah ....','In a food web: rice is eaten by rats and grasshoppers; grasshoppers are eaten by frogs; frogs and rats are eaten by snakes; snakes are eaten by eagles. If the frog population falls sharply, what is most likely?',
['belalang bertambah sehingga padi berkurang, dan ular lebih banyak memangsa tikus // grasshoppers increase so rice decreases, and snakes eat more rats','belalang berkurang dan padi bertambah // grasshoppers decrease and rice increases','elang langsung punah // eagles die out at once','tikus bertambah karena katak memakan tikus // rats increase because frogs eat rats'],
'Katak memangsa belalang, jadi belalang bertambah dan memakan lebih banyak padi. Ular kehilangan satu sumber makanan sehingga lebih banyak memangsa tikus.','Frogs eat grasshoppers, so grasshoppers increase and eat more rice. Snakes lose one food, so they eat more rats.');
I(3,'ekosistem','Pada piramida makanan, energi yang tersedia paling besar terdapat pada tingkat ....','In a food pyramid, the most energy is available at the level of the ....',
['produsen (tumbuhan) // producers (plants)','konsumen tingkat I // primary consumers','konsumen tingkat II // secondary consumers','konsumen puncak // top consumers'],
'Setiap naik satu tingkat, sebagian besar energi hilang sebagai panas dan untuk bergerak. Jadi energi terbesar ada di produsen.','At each level up, most energy is lost as heat and movement. So the producers hold the most energy.');
I(3,'zat','Potongan wortel segar direndam dalam air garam yang pekat. Setelah beberapa jam wortel menjadi lembek. Penjelasan yang tepat adalah ....','Fresh carrot pieces are soaked in very salty water. After a few hours they become soft and bendy. The correct explanation is ....',
['air keluar dari sel-sel wortel menuju larutan garam yang lebih pekat (osmosis) // water leaves the carrot cells towards the saltier solution (osmosis)','garam masuk dan membuat wortel lebih keras // salt enters and makes the carrot harder','wortel menyerap banyak air dari larutan // the carrot absorbs lots of water','wortel menjadi busuk karena bakteri // the carrot rots because of bacteria'],
'Pada osmosis, air bergerak ke larutan yang lebih pekat. Sel wortel kehilangan air sehingga lembek.','In osmosis water moves towards the more concentrated solution. The carrot cells lose water and go soft.');
I(3,'zat','Madu, air, dan minyak goreng dituang ke dalam gelas dan dibiarkan. Sebuah manik plastik mengapung di air tetapi tenggelam di minyak. Di manakah manik itu akan berada?','Honey, water and cooking oil are poured into a glass and left to settle. A plastic bead floats on water but sinks in oil. Where will the bead end up?',
['di batas antara lapisan minyak dan air // at the boundary between the oil and the water','di dasar gelas, di bawah madu // at the bottom, under the honey','di atas lapisan minyak // on top of the oil','di tengah lapisan madu // in the middle of the honey'],
'Dari bawah: madu (paling padat), air, minyak (paling ringan). Manik tenggelam di minyak tetapi mengapung di air, jadi berhenti di antara keduanya.','From the bottom: honey (densest), water, oil (lightest). The bead sinks through the oil but floats on water, so it stops between them.');
I(3,'energi','Sebuah lampu dirangkai dengan satu baterai. Kemudian dipasang dua baterai yang disusun seri. Dibandingkan sebelumnya, nyala lampu menjadi ....','A bulb is connected to one battery. Then two batteries are connected in series instead. Compared with before, the bulb is ....',
['lebih terang // brighter','lebih redup // dimmer','sama saja // the same','padam // off'],
'Dua baterai seri memberi dorongan listrik (tegangan) dua kali lebih besar, sehingga lampu lebih terang.','Two batteries in series give twice the electrical push (voltage), so the bulb is brighter.');
I(3,'energi','Beberapa botol kaca yang sama diisi air dengan ketinggian berbeda lalu dipukul pelan dengan sendok. Botol yang airnya paling banyak menghasilkan bunyi yang ....','Identical glass bottles are filled with different amounts of water and tapped with a spoon. The bottle with the most water makes a sound that is ....',
['paling rendah nadanya // the lowest in pitch','paling tinggi nadanya // the highest in pitch','paling keras // the loudest','tidak berbunyi // silent'],
'Saat dipukul, botol dan airnya bergetar. Makin banyak air, getarannya makin lambat, sehingga nadanya makin rendah. (Jika ditiup, hasilnya kebalikan.)','When tapped, the bottle and water vibrate. More water means slower vibrations, so a lower pitch. (Blowing across the top gives the opposite.)');
I(3,'bumi','Pada pagi hari pukul 07.00, bayangan sebuah tiang yang tegak lurus akan mengarah ke ....','At 7 a.m., the shadow of an upright pole points towards the ....',
['barat // west','timur // east','utara saja // north only','tidak ada bayangan // there is no shadow'],
'Pagi hari Matahari berada di timur, sehingga bayangan jatuh ke arah berlawanan, yaitu barat.','In the morning the Sun is in the east, so the shadow falls the opposite way, to the west.');
I(3,'bumi','Gerhana bulan dapat terjadi ketika ....','A lunar eclipse can happen when ....',
['Bumi berada di antara Matahari dan Bulan // the Earth is between the Sun and the Moon','Bulan berada di antara Matahari dan Bumi // the Moon is between the Sun and the Earth','Matahari berada di antara Bumi dan Bulan // the Sun is between the Earth and the Moon','Bulan berada paling jauh dari Matahari // the Moon is farthest from the Sun'],
'Bayangan Bumi menutupi Bulan, sehingga Bulan tampak gelap atau kemerahan.','The Earth\'s shadow falls on the Moon, so it looks dark or reddish.');
I(3,'bumi','Indonesia hanya memiliki dua musim (kemarau dan hujan). Penyebab utamanya adalah ....','Indonesia has only two seasons (dry and rainy). The main reason is ....',
['Indonesia terletak di sekitar garis khatulistiwa sehingga mendapat panas Matahari hampir sama sepanjang tahun // Indonesia lies around the equator, so it gets similar sunshine all year','Indonesia memiliki banyak gunung berapi // Indonesia has many volcanoes','Indonesia dikelilingi laut dingin // Indonesia is surrounded by cold seas','Indonesia jauh dari Matahari // Indonesia is far from the Sun'],
'Di dekat khatulistiwa suhu hampir sama sepanjang tahun. Musim ditentukan oleh angin muson yang membawa banyak atau sedikit hujan.','Near the equator the temperature is similar all year. The seasons depend on monsoon winds bringing more or less rain.');
I(3,'hewan','Banyak ikan laut dalam dapat menghasilkan cahaya sendiri. Fungsi yang paling mungkin dari kemampuan ini adalah ....','Many deep-sea fish can make their own light. What is the most likely use of this ability?',
['menarik mangsa dan berkomunikasi di laut dalam yang gelap // to attract prey and communicate in the dark deep sea','menghangatkan air di sekitarnya // to warm the water around them','melakukan fotosintesis // to photosynthesise','membuat tubuh lebih ringan // to make their bodies lighter'],
'Cahaya Matahari tidak sampai ke laut dalam. Cahaya dari tubuh ikan dipakai untuk memancing mangsa atau memberi tanda.','Sunlight does not reach the deep sea. Light from the fish lures prey or sends signals.');
I(3,'percobaan','Empat daun yang sama diolesi vaselin: daun A tidak diolesi, daun B diolesi di permukaan atas, daun C di permukaan bawah, daun D di kedua permukaan. Setelah 2 hari, massa daun A dan B berkurang paling banyak. Kesimpulannya ....','Four identical leaves are coated with petroleum jelly: A not coated, B on the top surface, C on the bottom surface, D on both. After 2 days, leaves A and B lost the most mass. What can we conclude?',
['penguapan air paling banyak terjadi lewat permukaan bawah daun, tempat stomata banyak berada // most water evaporates through the underside, where most stomata are','penguapan paling banyak lewat permukaan atas daun // most water evaporates through the top surface','vaselin menambah massa daun // petroleum jelly adds mass to leaves','daun tidak mengeluarkan air sama sekali // leaves lose no water at all'],
'Daun A dan B masih terbuka di bagian bawah sehingga tetap kehilangan banyak air. Stomata (mulut daun) lebih banyak di permukaan bawah.','Leaves A and B still had an uncoated underside, so they lost lots of water. Stomata (leaf pores) are mostly on the underside.');
I(3,'percobaan','Sebagian daun ditutup kertas aluminium selama sehari di bawah sinar Matahari. Setelah diuji dengan larutan iodin, hanya bagian yang tidak ditutup berwarna biru kehitaman. Kesimpulannya ....','Part of a leaf is covered with foil for a day in sunlight. After testing with iodine, only the uncovered part turns blue-black. What can we conclude?',
['zat tepung (amilum) hanya terbentuk pada bagian yang terkena cahaya // starch only forms where the leaf gets light','iodin merusak bagian yang tertutup // iodine damages the covered part','aluminium menghasilkan zat tepung // foil produces starch','daun tidak membutuhkan cahaya // leaves do not need light'],
'Iodin berubah biru kehitaman jika ada amilum. Amilum dibuat melalui fotosintesis yang membutuhkan cahaya.','Iodine turns blue-black when starch is present. Starch is made by photosynthesis, which needs light.');
I(3,'bumi','Petani di lereng gunung membuat sawah bertingkat (terasering). Tujuan utamanya adalah ....','Farmers on mountain slopes build terraced fields. The main purpose is ....',
['memperlambat aliran air hujan sehingga mencegah erosi tanah // to slow rainwater and prevent soil erosion','agar sawah terlihat indah // to make the fields look nice','agar air cepat mengalir ke bawah // to make water rush downhill','agar Matahari tidak mengenai tanaman // to keep sunlight off the plants'],
'Tanah datar bertingkat menahan air, sehingga lapisan tanah atas yang subur tidak hanyut.','The flat steps hold water, so the fertile topsoil is not washed away.');
I(3,'zat','Es batu dipanaskan dan suhunya diukur. Selama es sedang mencair, suhunya tetap 0 °C walaupun terus dipanaskan. Hal ini terjadi karena ....','Ice is heated and its temperature measured. While it is melting, it stays at 0 °C even though heating continues. Why?',
['panas yang diberikan digunakan untuk mengubah wujud es menjadi air // the heat is used to change ice into water','termometernya rusak // the thermometer is broken','es tidak dapat menyerap panas // ice cannot absorb heat','air selalu bersuhu 0 °C // water is always 0 °C'],
'Selama perubahan wujud, panas dipakai untuk mengubah padat menjadi cair, bukan untuk menaikkan suhu.','During a change of state, the heat is used to turn solid into liquid, not to raise the temperature.');
I(3,'gaya','Sebuah paku dililit kabel lalu dihubungkan ke baterai (elektromagnet). Lilitan 10 kali menarik 3 klip, 20 kali menarik 6 klip, 30 kali menarik 9 klip. Kesimpulannya ....','A nail is wrapped with wire and connected to a battery (an electromagnet). 10 turns pick up 3 clips, 20 turns 6 clips, 30 turns 9 clips. What can we conclude?',
['makin banyak lilitan, makin kuat elektromagnetnya // more turns make a stronger electromagnet','jumlah lilitan tidak berpengaruh // the number of turns makes no difference','makin banyak lilitan, makin lemah magnetnya // more turns make a weaker magnet','klip membuat baterai lebih kuat // clips make the battery stronger'],
'Setiap tambahan 10 lilitan menambah 3 klip yang tertarik. Kekuatan magnet bertambah dengan jumlah lilitan.','Every extra 10 turns picks up 3 more clips. Magnet strength grows with the number of turns.');
I(3,'gaya','Sebuah balok ditarik di atas tiga permukaan: kaca, papan kayu, dan karpet. Gaya tarik yang dibutuhkan paling besar pada karpet. Hal ini menunjukkan bahwa ....','A block is pulled across three surfaces: glass, a wooden board and carpet. It takes the biggest pull on carpet. This shows that ....',
['permukaan yang kasar menghasilkan gaya gesek yang besar // rough surfaces create more friction','permukaan halus menghasilkan gaya gesek terbesar // smooth surfaces create the most friction','karpet membuat balok lebih berat // carpet makes the block heavier','gaya gesek tidak bergantung pada permukaan // friction does not depend on the surface'],
'Karpet paling kasar, kaca paling halus. Makin kasar permukaan, makin besar gesekan yang melawan gerak.','Carpet is roughest and glass smoothest. The rougher the surface, the more friction resists movement.');
I(3,'gaya','Massa seorang astronaut 60 kg. Saat berada di Bulan, ....','An astronaut has a mass of 60 kg. On the Moon, ....',
['massanya tetap 60 kg tetapi beratnya lebih kecil karena gravitasi Bulan lebih kecil // the mass is still 60 kg but the weight is less because the Moon\'s gravity is weaker','massanya menjadi lebih kecil dan beratnya tetap // the mass gets smaller but the weight stays the same','massa dan beratnya bertambah // both mass and weight increase','ia tidak punya berat sama sekali // there is no weight at all'],
'Massa adalah banyaknya zat dan tidak berubah. Berat adalah tarikan gravitasi; gravitasi Bulan sekitar 1/6 gravitasi Bumi.','Mass is the amount of matter and does not change. Weight is the pull of gravity; the Moon\'s gravity is about 1/6 of Earth\'s.');
I(3,'gaya','Tiga parasut mainan dengan beban sama dijatuhkan dari ketinggian yang sama. Parasut yang paling lama sampai di tanah adalah parasut yang ....','Three toy parachutes with the same load are dropped from the same height. The one that takes longest to land is the one with ....',
['kainnya paling lebar // the widest canopy','kainnya paling kecil // the smallest canopy','talinya paling pendek // the shortest strings','dijatuhkan paling cepat // the fastest drop'],
'Kain yang lebar menangkap lebih banyak udara, sehingga hambatan udara lebih besar dan jatuhnya lebih lambat.','A wider canopy catches more air, so air resistance is bigger and it falls more slowly.');
I(3,'zat','Pakaian basah akan paling cepat kering jika dijemur ....','Wet clothes dry fastest when hung ....',
['di tempat panas dan berangin dengan kain dibentangkan // in a hot, windy place, spread out','di tempat teduh dan lembap dengan kain dilipat // in a shady, damp place, folded','di dalam lemari tertutup // inside a closed wardrobe','di kamar mandi tanpa jendela // in a bathroom with no window'],
'Penguapan makin cepat jika suhu tinggi, ada angin, dan permukaan yang terbuka luas.','Evaporation is faster with heat, wind and a large open surface.');
I(3,'percobaan','Tiga paku diletakkan di tabung: tabung 1 berisi air biasa; tabung 2 berisi air yang sudah dididihkan lalu ditutup lapisan minyak (tanpa udara); tabung 3 kering dan tertutup rapat dengan zat pengering. Hanya paku di tabung 1 yang berkarat. Kesimpulannya ....','Three nails are put in tubes: tube 1 has ordinary water; tube 2 has boiled water covered by oil (no air); tube 3 is dry and sealed with a drying agent. Only the nail in tube 1 rusts. What can we conclude?',
['besi berkarat jika terkena air dan udara sekaligus // iron rusts when it has both water and air','besi berkarat jika terkena minyak // iron rusts when touched by oil','besi berkarat di tempat kering // iron rusts in dry places','air saja sudah cukup membuat karat // water alone is enough for rust'],
'Tabung 2 punya air tanpa udara, tabung 3 punya udara tanpa air; keduanya tidak berkarat. Jadi karat butuh air dan udara.','Tube 2 has water but no air; tube 3 has air but no water; neither rusts. So rust needs both water and air.');
I(3,'energi','Panas Matahari dapat sampai ke Bumi walaupun di luar angkasa tidak ada udara. Cara perpindahan panas ini disebut ....','The Sun\'s heat reaches Earth even though space has no air. This kind of heat transfer is called ....',
['radiasi // radiation','konduksi // conduction','konveksi // convection','difusi // diffusion'],
'Radiasi tidak membutuhkan perantara. Konduksi butuh benda yang bersentuhan, konveksi butuh aliran zat cair atau gas.','Radiation needs no medium. Conduction needs touching materials; convection needs a flowing liquid or gas.');
I(3,'energi','Saat air dipanaskan dalam panci, air di bagian bawah naik dan air dari atas turun sehingga terjadi aliran berputar. Perpindahan panas ini disebut ....','When water is heated in a pan, warm water at the bottom rises and cooler water sinks, making a circular flow. This heat transfer is called ....',
['konveksi // convection','konduksi // conduction','radiasi // radiation','isolasi // insulation'],
'Pada konveksi, panas berpindah bersama aliran zat cair atau gas.','In convection, heat moves along with a flowing liquid or gas.');
I(3,'ekosistem','Penggunaan pestisida yang berlebihan di sawah dapat merugikan petani dalam jangka panjang karena ....','Using too much pesticide in rice fields can harm farmers in the long run because ....',
['ikut membunuh hewan pemangsa hama seperti katak dan burung, sehingga keseimbangan terganggu // it also kills pest-eating animals like frogs and birds, upsetting the balance','padi menjadi kebal terhadap air // rice becomes immune to water','hama menjadi pemakan rumput // pests start eating grass','tanah menjadi lebih subur // the soil becomes more fertile'],
'Jika pemangsa alami mati, hama yang tersisa dapat berkembang biak cepat tanpa ada yang mengendalikan.','If natural predators die, surviving pests can multiply quickly with nothing to control them.');
I(3,'tumbuhan','Di Indonesia, petani vanili harus membantu penyerbukan bunga vanili dengan tangan. Alasan yang paling tepat adalah ....','In Indonesia, vanilla farmers pollinate vanilla flowers by hand. What is the best reason?',
['hewan penyerbuk alami vanili tidak ada di Indonesia sehingga bunga sulit diserbuki sendiri // vanilla\'s natural pollinators do not live in Indonesia, so the flowers rarely get pollinated','bunga vanili tidak memiliki putik // vanilla flowers have no pistil','agar bunga vanili tidak layu // so the flowers do not wilt','agar vanili tidak membutuhkan air // so vanilla needs no water'],
'Vanili berasal dari Meksiko, tempat lebah tertentu menyerbukinya. Di Indonesia lebah itu tidak ada, sehingga petani menyerbuki dengan tangan.','Vanilla comes from Mexico, where certain bees pollinate it. Those bees are not in Indonesia, so farmers pollinate by hand.');
I(3,'bumi','Penggundulan hutan di daerah hulu sungai dapat menyebabkan banjir di daerah hilir. Penjelasan yang tepat adalah ....','Clearing forests near the source of a river can cause floods downstream. The correct explanation is ....',
['air hujan tidak banyak meresap ke tanah dan langsung mengalir ke sungai // rainwater cannot soak into the ground and runs straight into the river','pohon menghasilkan air hujan // trees produce rain','tanpa pohon, hujan menjadi lebih jarang // without trees it rains less','sungai menjadi lebih dalam // the river becomes deeper'],
'Akar pohon membantu air meresap dan menahan tanah. Tanpa hutan, air mengalir deras membawa lumpur dan sungai meluap.','Tree roots help water soak in and hold the soil. Without forest, water rushes off carrying mud and the river overflows.');
I(3,'energi','Pada siang yang terik, kaus berwarna hitam terasa lebih panas daripada kaus putih. Alasannya adalah ....','On a hot sunny day, a black T-shirt feels hotter than a white one. Why?',
['warna gelap menyerap lebih banyak cahaya dan panas // dark colours absorb more light and heat','warna gelap memantulkan semua cahaya // dark colours reflect all light','kaus hitam lebih tebal // black T-shirts are thicker','warna putih menyerap lebih banyak panas // white absorbs more heat'],
'Benda gelap menyerap sebagian besar cahaya dan mengubahnya menjadi panas, sedangkan benda putih memantulkannya.','Dark objects absorb most light and turn it into heat; white objects reflect it.');
I(3,'energi','Botol termos dapat menjaga minuman tetap panas dalam waktu lama. Bagian termos yang mencegah perpindahan panas secara konduksi dan konveksi adalah ....','A vacuum flask keeps drinks hot for a long time. Which part stops heat moving by conduction and convection?',
['ruang hampa udara di antara dua dinding // the vacuum between the two walls','lapisan dinding yang mengkilap // the shiny wall coating','tutup berwarna cerah // the brightly coloured lid','pegangan dari plastik // the plastic handle'],
'Tanpa udara, panas tidak dapat merambat secara konduksi maupun konveksi. Lapisan mengkilap mengurangi radiasi.','With no air, heat cannot travel by conduction or convection. The shiny coating reduces radiation.');
I(3,'energi','Seseorang menempelkan telinga pada rel dan dapat mendengar kereta datang lebih awal dibanding orang yang mendengar lewat udara. Hal ini membuktikan bahwa ....','Someone with an ear on the rail hears a train coming earlier than someone listening through the air. This proves that ....',
['bunyi merambat lebih cepat melalui zat padat daripada melalui udara // sound travels faster through solids than through air','rel menghasilkan bunyi sendiri // rails make their own sound','bunyi hanya merambat melalui udara // sound travels only through air','telinga lebih peka saat menempel // ears are more sensitive when touching'],
'Bunyi di besi merambat jauh lebih cepat (sekitar 5.000 m/s) daripada di udara (sekitar 340 m/s).','Sound in steel travels much faster (about 5,000 m/s) than in air (about 340 m/s).');
I(3,'energi','Energi dari nasi yang kita makan digunakan tubuh untuk berlari. Perubahan energi yang terjadi adalah ....','Energy from the rice we eat is used by our body to run. The energy change is ....',
['energi kimia → energi gerak dan panas // chemical energy → movement and heat energy','energi listrik → energi cahaya // electrical → light energy','energi bunyi → energi gerak // sound → movement energy','energi gerak → energi kimia // movement → chemical energy'],
'Makanan menyimpan energi kimia. Otot mengubahnya menjadi gerak, dan sebagian menjadi panas sehingga kita berkeringat.','Food stores chemical energy. Muscles turn it into movement, and some into heat, which makes us sweat.');
I(3,'bumi','Dari bulan purnama ke bulan purnama berikutnya dibutuhkan waktu sekitar ....','From one full moon to the next takes about ....',
['29,5 hari // 29.5 days','7 hari // 7 days','365 hari // 365 days','24 jam // 24 hours'],
'Satu siklus fase Bulan sekitar 29,5 hari. Inilah dasar satu bulan pada kalender Hijriah.','One cycle of moon phases is about 29.5 days. It is the basis of a month in the Islamic (Hijri) calendar.');
I(3,'percobaan','Sebuah pegas digantungi beban. Tanpa beban panjangnya 10 cm, dengan beban 100 g panjangnya 14 cm, dan dengan 200 g panjangnya 18 cm. Jika pertambahan panjang tetap teratur, beban yang membuat panjang pegas menjadi 24 cm adalah ....','A spring hangs with loads. With no load it is 10 cm, with 100 g it is 14 cm, and with 200 g it is 18 cm. If it keeps stretching evenly, what load makes it 24 cm long?',
['350 g','300 g','400 g','250 g'],
'Setiap 100 g menambah 4 cm. Dari 10 cm ke 24 cm bertambah 14 cm. 14 : 4 = 3,5 → 3,5 × 100 g = 350 g.','Each 100 g adds 4 cm. From 10 cm to 24 cm is 14 cm more. 14 ÷ 4 = 3.5 → 3.5 × 100 g = 350 g.');
I(3,'hewan','Ulat jengkal memiliki bentuk dan warna seperti ranting kering. Keuntungan utama bentuk tubuh ini adalah ....','An inchworm looks just like a dry twig. The main advantage of this shape is ....',
['sulit dikenali burung pemangsa sehingga lebih aman // birds find it hard to spot, so it is safer','dapat memakan ranting // it can eat twigs','dapat berfotosintesis seperti tumbuhan // it can photosynthesise like a plant','dapat terbang lebih jauh // it can fly farther'],
'Menyerupai benda di sekitarnya membuat pemangsa mengira ulat itu ranting, bukan makanan.','Looking like its surroundings makes predators think it is a twig, not food.');
