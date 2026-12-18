/* قاعدة أكل للسجل اليومي — القيم لكل ١٠٠ جم (تقديرية) */
window.FOODCAT = {
  chicken_breast:'protein', chicken_thigh:'protein', beef_kofta:'protein', beef_steak:'protein',
  liver:'protein', fish_grill:'protein', tuna_can:'protein', sardine:'protein', shrimp:'protein',
  eggs:'protein', cottage:'protein', white_cheese:'protein', romy:'protein', milk:'protein',
  yogurt:'protein', lentils:'protein', fava:'protein', chickpeas:'protein', beans_white:'protein',
  liver_chicken:'protein', basterma:'protein', sausage:'protein', hamam:'protein', hamam_big:'protein', molokhia_chicken:'protein',
  protein_shake:'protein',
  baladi:'carb', fino:'carb', toast:'carb', rice:'carb', pasta:'carb', potato:'carb',
  oats:'carb', cornflakes:'carb', koshary:'carb', feteer:'carb', baladi_cheese_sand:'carb',
  falafel:'carb', shawarma:'carb', burger:'carb', pizza:'carb', biscuit:'carb', honey:'carb',
  tomato:'veg', cucumber:'veg', lettuce:'veg', carrot:'veg', okra:'veg', green_beans:'veg',
  eggplant:'veg', zucchini:'veg', cabbage:'veg', peas:'veg', salad_green:'veg',
  banana:'fruit', apple:'fruit', orange:'fruit', mango:'fruit', grapes:'fruit',
  watermelon:'fruit', dates:'fruit', strawberry:'fruit', guava:'fruit',
  olives:'fat', pumpkin_seeds:'fat', oil:'fat', olive_oil:'fat', butter:'fat', ghee:'fat', peanuts:'fat', almond:'fat', cashew:'fat', seeds:'fat',
  juice_orange:'drink', soda:'drink', tea_milk:'drink', coffee_milk:'drink',
  egg_fried:'protein', omelette:'protein', halawa:'fat', lobia:'carb', bessela:'veg',
  tagen_la7m:'protein', panee:'protein', bat:'protein', bolti:'protein', bouri:'protein',
  denis:'protein', ringa:'protein', fesha:'protein', rice_noodles:'carb', pasta_sauce:'carb',
  chicken_soup:'drink', veg_soup:'drink', balah_elsham:'carb', zalabya:'carb', lo2met_elkady:'carb',
  mahalabeya:'carb', rice_pudding:'carb', custard:'carb', sugarcane:'drink', tamarhindi:'drink',
  karkade:'drink', sobeya:'drink', fries:'carb', tahini:'fat', jam:'carb',
  hawawshi:'carb', fatta:'carb', molokhia:'veg', bamia:'veg', raqaq:'carb', sambousak:'carb',
  kebda_iskandarani:'protein', sogo2:'protein', mombar:'protein', kaware3:'protein',
  basbousa:'carb', om_ali:'carb', konafa:'carb', basbousa_cream:'carb', beftik:'protein',
  shakshouka:'protein', tagen_batates:'carb', mesa2a3a:'veg', fasolia:'veg', lesan_asfour:'carb',
  shorba_3ads:'carb', macarona_bechamel:'carb', kofta:'protein', roz_m3ammar:'carb',
  freekeh:'carb', mahshi_cabbage:'carb', warak_enab:'carb', mahshi_zucchini:'carb', mahshi_eggplant:'carb', mahshi_pepper:'carb'
};

window.FOODDB = [
  // بروتين
  ['chicken_breast','صدور فراخ مشوية','Grilled chicken breast',31,0,3.6,'صدر',150],
  ['chicken_thigh','وراك فراخ','Chicken thigh',26,0,8,'ورك',120],
  ['beef_kofta','كفتة لحمة','Beef kofta',26,0,10,'سيخ',80],
  ['beef_steak','لحمة مشوية','Grilled beef',28,0,8,'قطعة',150],
  ['liver','كبدة','Liver',20,4,4,'طبق صغير',120],
  ['fish_grill','سمك مشوي','Grilled fish',23,0,4,'فيليه',150],
  ['tuna_can','تونة في الماء','Tuna in water',23,1,1,'علبة',80],
  ['sardine','سردين','Sardines',24,0,11,'علبة',100],
  ['shrimp','جمبري','Shrimp',20,1,1,'طبق',120],
  ['eggs','بيض','Eggs',13,1,11,'بيضة',50],
  ['cottage','جبنة قريش','Cottage cheese',11,3.4,4,'كوباية',150],
  ['white_cheese','جبنة بيضاء','White cheese',17,2,22,'قطعة',30],
  ['romy','جبنة رومي','Roumi cheese',25,1,29,'شريحة',25],
  ['milk','لبن','Milk',3.3,4.8,3.5,'كوباية',200],
  ['yogurt','زبادي','Yogurt',5,5,3,'علبة',105],
  ['lentils','عدس مطبوخ','Cooked lentils',9,20,0.4,'كوباية',200],
  ['fava','فول مدمس','Fava beans',7.6,19,0.5,'طبق',200],
  ['chickpeas','حمص','Chickpeas',8,27,2.6,'كوباية',150],
  ['beans_white','فاصوليا بيضاء','White beans',8,22,0.6,'طبق',200],
  ['liver_chicken','قوانص/كبدة فراخ','Chicken liver',19,1,6,'طبق',120],
  ['basterma','بسطرمة','Basterma',30,1,10,'شرايح',40],
  ['sausage','سجق','Sausage',15,3,25,'سيخ',60],
  ['hamam','حمام','Pigeon',23.9,0,13,'فردة',100],
  ['hamam_big','فردة حمام كبيرة (١٧٠ جم لحمة)','Large pigeon - edible meat',23.9,0,13,'فردة كبيرة',170],
  ['molokhia_chicken','ملوخية بفراخ','Molokhia with chicken',12,4,4,'طبق',300],
  // كارب
  ['baladi','عيش بلدي','Baladi bread',8.5,50,1.5,'رغيف',90],
  ['fino','عيش فينو','Fino bread',9,52,3,'رغيف',60],
  ['toast','توست','Toast bread',9,48,3,'شريحة',25],
  ['rice','رز مطبوخ','Cooked rice',2.7,28,0.3,'كوباية',150],
  ['pasta','مكرونة مطبوخة','Cooked pasta',5,30,1,'طبق',200],
  ['potato','بطاطس مسلوقة','Boiled potato',2,17,0.1,'حبة',150],
  ['potato_fry','بطاطس مقلية','French fries',3.4,41,15,'طبق صغير',120],
  ['oats','شوفان','Oats',13,60,7,'كوباية',60],
  ['cornflakes','كورن فليكس','Corn flakes',7,84,1,'كوباية',40],
  ['koshary','كشري','Koshary',6,30,3,'طبق',350],
  ['feteer','فطير مشلتت','Feteer meshaltet',7,45,18,'قطعة',120],
  ['baladi_cheese_sand','ساندوتش جبنة','Cheese sandwich',10,42,8,'ساندوتش',150],
  ['falafel','فلافل/طعمية','Falafel',13,32,18,'قرص',35],
  ['shawarma','شاورما فراخ','Chicken shawarma',18,22,8,'ساندوتش',200],
  ['burger','برجر','Burger',17,25,14,'ساندوتش',200],
  ['pizza','بيتزا','Pizza',11,28,10,'قطعة',100],
  ['biscuit','بسكوت','Biscuits',7,70,18,'قطعة',12],
  ['honey','عسل','Honey',0.3,82,0,'ملعقة',21],
  // خضار
  ['tomato','طماطم','Tomato',0.9,3.9,0.2,'حبة',120],
  ['cucumber','خيار','Cucumber',0.7,3.6,0.1,'حبة',100],
  ['lettuce','خس','Lettuce',1.4,2.9,0.2,'طبق',80],
  ['carrot','جزر','Carrot',0.9,10,0.2,'حبة',80],
  ['okra','بامية','Okra',1.9,7,0.2,'طبق',150],
  ['green_beans','فاصوليا خضرا','Green beans',1.8,7,0.2,'طبق',150],
  ['eggplant','باذنجان','Eggplant',1,6,0.2,'طبق',150],
  ['zucchini','كوسة','Zucchini',1.2,3,0.3,'طبق',150],
  ['cabbage','كرنب','Cabbage',1.3,6,0.1,'طبق',100],
  ['peas','بسلة','Peas',5,14,0.4,'طبق',150],
  ['salad_green','سلطة خضرا','Green salad',1.2,3,0.3,'طبق',150],
  // فواكه
  ['banana','موز','Banana',1,23,0.3,'حبة',120],
  ['apple','تفاح','Apple',0.3,14,0.2,'حبة',180],
  ['orange','برتقان','Orange',0.9,12,0.1,'حبة',140],
  ['mango','مانجو','Mango',0.8,15,0.4,'حبة',200],
  ['grapes','عنب','Grapes',0.7,18,0.2,'كوباية',150],
  ['watermelon','بطيخ','Watermelon',0.6,8,0.2,'شريحة',250],
  ['dates','تمر','Dates',2.5,75,0.4,'حبة',10],
  ['strawberry','فراولة','Strawberry',0.7,8,0.3,'كوباية',150],
  ['guava','جوافة','Guava',2.6,14,1,'حبة',100],
  // دهون ومكسرات
  ['oil','زيت نباتي','Vegetable oil',0,0,100,'ملعقة',10],
  ['olive_oil','زيت زيتون','Olive oil',0,0,100,'ملعقة',10],
  ['butter','زبدة','Butter',0.9,0.1,81,'ملعقة',10],
  ['ghee','سمنة','Ghee',0,0,100,'ملعقة',10],
  ['peanuts','فول سوداني','Peanuts',26,16,49,'حفنة',30],
  ['almond','لوز','Almonds',21,22,49,'حفنة',30],
  ['cashew','كاجو','Cashew',18,30,44,'حفنة',30],
  ['seeds','بذور (كتان/شيا)','Seeds',17,30,42,'ملعقة',10],
  ['olives','زيتون','Olives',0.8,6,11,'حبة',15],
  ['pumpkin_seeds','لب أبيض','Pumpkin seeds',30,11,49,'ملعقة',15],
  // مشروبات
  ['juice_orange','عصير برتقان','Orange juice',0.7,10,0.2,'كوباية',250],
  ['soda','بيبسي/كولا','Soda',0,11,0,'علبة',330],
  ['tea_milk','شاي بلبن','Tea with milk',1.5,6,1.6,'كوباية',200],
  ['coffee_milk','قهوة بلبن','Coffee with milk',1.5,5,1.6,'كوباية',200],
  ['protein_shake','مخفوق بروتين','Protein shake',24,3,1.5,'سكوب',30],
  // أكل مصري (القيم لكل ١٠٠ جم مطبوخ)
  ['freekeh','فريك','Freekeh (cooked)',4.5,23,1.2,'طبق',200],
  ['mahshi_cabbage','محشي كرنب','Stuffed cabbage',6,17,5.5,'لفة',120],
  ['warak_enab','ورق عنب','Stuffed vine leaves',3.5,21,9,'٥ حبات',120],
  ['mahshi_zucchini','محشي كوسة','Stuffed zucchini',5,12,4,'حبة',150],
  ['mahshi_eggplant','محشي باذنجان','Stuffed eggplant',4,14,8,'حبة',150],
  ['mahshi_pepper','محشي فلفل','Stuffed pepper',5,13,5,'حبة',150],
  // أكل مصري شائع (قيم لكل ١٠٠ جم مطبوخ — وصفة بيتي عادية)
  ['hawawshi','حواوشي','Hawawshi',13,26,11,'رغيف صغير',150],
  ['fatta','فتة (لحمة وخلطة)','Fatta with meat',9,18,8,'طبق',250],
  ['molokhia','ملوخية','Molokhia',2.5,5,3.5,'طبق',250],
  ['bamia','بامية','Okra stew',2,6,3,'طبق',200],
  ['raqaq','رقاق باللحمة','Raqaq with meat',10,22,9,'قطعة',150],
  ['sambousak','سمبوسك','Sambousak',7,25,12,'قطعة',40],
  ['kebda_iskandarani','كبدة إسكندراني','Alexandrian liver',18,4,10,'طبق',150],
  ['sogo2','سجق','Beef sausage',15,3,25,'طبق',120],
  ['mombar','ممبار','Mombar (stuffed intestine)',12,20,12,'قطعة',100],
  ['kaware3','كوارع','Kaware (trotters)',20,1,14,'طبق',200],
  ['basbousa','بسبوسة','Basbousa',4,55,12,'قطعة',60],
  ['om_ali','أم علي','Om Ali',4,28,9,'طبق',200],
  ['konafa','كنافة','Konafa',5,50,15,'قطعة',80],
  ['basbousa_cream','بسبوسة بالقشطة','Basbousa with cream',4.5,45,16,'قطعة',80],
  ['beftik','بفتيك','Befteek (beef cutlets)',22,6,12,'قطعة',100],
  ['shakshouka','شكشوكة','Shakshouka',7,7,8,'طبق',200],
  ['tagen_batates','طاجن بطاطس','Potato tagine',4,18,6,'طبق',250],
  ['mesa2a3a','مسقعة','Moussaka (Egyptian)',5,12,9,'طبق',200],
  ['fasolia','فاصوليا بيضاء (طبيخ)','White bean stew',5,15,5,'طبق',200],
  ['lesan_asfour','لسان عصفور','Orzo pasta',4,28,1,'طبق',200],
  ['shorba_3ads','شوربة عدس','Lentil soup',4.5,12,1.5,'طبق',250],
  ['macarona_bechamel','مكرونة بشاميل','Pasta bechamel',7,20,9,'طبق',250],
  ['kofta','كفتة','Kofta',15,4,18,'سيخ',100],
  ['roz_m3ammar','رز معمر','Roz meammar',6,28,7,'طبق',250],
  // توسعة: فطار ومصري يومي (قيم لكل ١٠٠ جم — نسخة بيتي عادية)
  ['egg_fried','بيض مقلي','Fried eggs',13.6,0.8,15,'بيضتين',100],
  ['omelette','أومليت','Omelette',11,1,14,'طبق',120],
  ['halawa','حلاوة طحينية','Halva (tahini)',12,50,30,'قطعة',40],
  ['lobia','لوبيا','Black-eyed peas stew',7.5,15,3.5,'طبق',200],
  ['bessela','بسلة بالجزر','Peas with carrots',5,12,3,'طبق',200],
  ['tagen_la7m','طاجن لحم','Meat tagine',16,6,12,'طبق',250],
  ['panee','بانيه','Breaded chicken fillet',20,12,12,'قطعة',120],
  ['bat','بط مشوي','Roast duck',19,0,28,'طبق',150],
  ['bolti','سمك بلطي','Tilapia',20,0,4,'سمكة',200],
  ['bouri','سمك بوري','Mullet',19,0,6,'سمكة',200],
  ['denis','سمك دنيس','Sea bream',20,0,5,'سمكة',200],
  ['ringa','رنجة','Smoked herring',22,0,12,'قطعة',100],
  ['fesha','فشة','Fesha (offal)',18,2,10,'طبق',150],
  ['rice_noodles','رز بالشعرية','Rice with vermicelli',4.5,28,2.5,'طبق',200],
  ['pasta_sauce','مكرونة بالصلصة','Pasta with tomato sauce',5,25,3,'طبق',250],
  ['chicken_soup','شوربة فراخ','Chicken soup',4,4,2,'طبق',250],
  ['veg_soup','شوربة خضار','Vegetable soup',2,7,1.5,'طبق',250],
  ['balah_elsham','بلح الشام','Balah el sham',5,45,20,'قطعة',30],
  ['zalabya','زلابية','Zalabya',3,50,22,'قطعة',30],
  ['lo2met_elkady','لقمة القاضي','Lokmet el kady',4,45,18,'قطعة',25],
  ['mahalabeya','مهلبية','Mahalabeya',3,18,4,'طبق',150],
  ['rice_pudding','رز بلبن','Rice pudding',3.5,20,4,'طبق',180],
  ['custard','كاسترد','Custard',3,17,3.5,'طبق',150],
  ['sugarcane','عصير قصب','Sugarcane juice',0,12,0,'كوباية',250],
  ['tamarhindi','تمر هندي','Tamarind drink',0.2,13,0,'كوباية',250],
  ['karkade','كركديه','Hibiscus drink',0,10,0,'كوباية',250],
  ['sobeya','سوبيا','Sobia drink',1.5,12,1.5,'كوباية',250],
  ['fries','بطاطس مقلية','French fries',3.5,35,15,'طبق',150],
  ['tahini','طحينة','Tahini paste',17,21,53,'ملعقة',20],
  ['jam','مربى','Jam',0.4,65,0.1,'ملعقة',20],
];
window.FOODDB_VER = 'v2026-12-18f';
window.FOODDBIDX = {};
window.FOODDB.forEach(function (r, i) {
  var cat = (window.FOODCAT && window.FOODCAT[r[0]]) || 'carb';
  var cap = cat === 'fruit' ? Math.round(r[7] * 1.5)
          : cat === 'fat' ? Math.round(r[7] * 2)
          : cat === 'protein' ? Math.round(r[7] * 2)
          : cat === 'carb' ? Math.round(r[7] * 2.5)
          : 300;
  window.FOODDBIDX[r[0]] = { k: r[0], ar: r[1], en: r[2], p: r[3], c: r[4], f: r[5], por: r[6], porG: r[7], max: cap, i: i };
});
window.FOOD_HIDDEN = window.FOOD_HIDDEN || ['molokhia_chicken','beans_white','milk','tea_milk','coffee_milk','honey','almond','cashew','pistachio','hazelnut',
  'feteer','koshary','shawarma','burger','pizza','baladi_cheese_sand','biscuit','cornflakes','sausage'];
window.FOOD_VISIBLE = window.FOOD_VISIBLE || function (f) {
  var k = f && (f.k || f[0]);
  return window.FOOD_HIDDEN.indexOf(k) < 0;
};
/* تطبيع عربي: تشكيل/تطويل، أ إ آ ٱ → ا، ة → ه، ى → ي، ؤ → و، ئ → ي، مسافات */
window.arNorm = function (t) {
  return String(t == null ? '' : t)
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '')   // تشكيل وتطويل
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/[ىي]/g, 'ي')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .replace(/گ/g, 'ك')
    .replace(/[\u200C-\u200F]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
};

window.foodSearch = function (q, lang) {
  var raw = String(q || '').trim();
  var nq = window.arNorm(raw);
  var all = window.FOODDBIDX;
  /* البحث بيشمل كل المكتبة (حتى اللي مش في الخطة) — البحث أداة بحث مش توصية */
  var keys = Object.keys(all);
  if (!nq) return keys.slice(0, 40).map(function (k) { return all[k]; });
  var exact = [], starts = [], word = [], has = [];
  var toks = nq.split(' ').filter(Boolean);
  keys.forEach(function (k) {
    var f = all[k];
    var a = window.arNorm(f.ar), e = String(f.en || '').toLowerCase();
    var aWords = a.split(' '), eWords = e.split(' ');
    if (a === nq || e === nq) exact.push(f);
    else if (a.indexOf(nq) === 0 || e.indexOf(nq) === 0) starts.push(f);
    else if (aWords.some(function (w) { return w.indexOf(nq) === 0; }) || eWords.some(function (w) { return w.indexOf(nq) === 0; })) word.push(f);
    else if (toks.every(function (t) { return a.indexOf(t) >= 0 || e.indexOf(t) >= 0; })) has.push(f);
  });
  var all2 = exact.concat(starts, word, has);
  var vis = all2.filter(function (f) { return window.FOOD_VISIBLE(f); });
  var hid = all2.filter(function (f) { return !window.FOOD_VISIBLE(f); });
  return vis.concat(hid).slice(0, 40);
};

/* حاجات مش عايزينها في الاختيار (تفضيلات يوسف) */
window.FOOD_HIDDEN = ['molokhia_chicken','beans_white','milk','tea_milk','coffee_milk','honey','almond','cashew','pistachio','hazelnut',
  'feteer','koshary','shawarma','burger','pizza','baladi_cheese_sand','biscuit','cornflakes','sausage'];
window.FOOD_VISIBLE = function (f) {
  var k = f && (f.k || f[0]);
  return window.FOOD_HIDDEN.indexOf(k) < 0;
};
