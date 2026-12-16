

function su(o){return L(o)}
var ST_CATS=[
 {id:'all',en:'All',hi:'सभी',img:'/assets/img/bc6cb92a054dba929d66.webp',g:'ॐ'},
 {id:'books',en:'Granth & Books',hi:'ग्रंथ व पुस्तकें',img:'',g:'ग्र'},
 {id:'plants',en:'Aushadhi Plants',hi:'औषधि पौधे',img:'/assets/img/bf2977ea9840d9c25a0c.webp',g:'तु'},
 {id:'essentials',en:'Ayurvedic Essentials',hi:'आयुर्वेदिक आवश्यक',img:'/assets/img/5348eb8eea17ddb26d15.webp',g:'औ'},
 {id:'yoga',en:'Yoga & Sadhana',hi:'योग व साधना',img:'/assets/img/25170a91c125bb699b2e.webp',g:'यो'},
 {id:'puja',en:'Puja & Home',hi:'पूजा व घर',img:'/assets/img/f673b74105947a74391e.webp',g:'दी'},
 {id:'art',en:'Art & Gifts',hi:'कला व उपहार',img:'/assets/img/0980edbab66973988701.webp',g:'क'},
 {id:'wish',en:'Wishlist',hi:'पसंदीदा',img:'',g:'♥'}
];
/* Store honesty (Sachait, 2026-12-15): a product is shown ONLY when it is
   genuinely available with a verified product-level partner link
   (available:true + url). The 43 products at the top have EarnKaro
   product-level links generated in Sachait's account; prices and
   images were verified on the partner product pages (16 on 2026-12-15, 27 more on 2026-12-17) and
   remain indicative (final price on partner site). All other catalogue
   entries below are unavailable samples and are never displayed. */
var DG_STORE_PARTNERS={
 flipkart:{name:'Flipkart',url:'https://fktr.in/lme5xcx'},
 kerala:{name:'Kerala Ayurveda',url:'https://bitli.in/cD1T03G'},
 puja:{name:'Art of Puja',url:'https://bitli.in/NPpJmj6'},
 soul:{name:'Soulflower',url:'https://bitli.in/KVU1iOq'}
};
function dgPartnerName(key){return (DG_STORE_PARTNERS[key]||{}).name||key||''}
function dgSellable(p){return !!(p&&p.available&&p.url)}
function P(id,cat,en,hi,price,mrp,rating,rc,img,glyph,dEn,dHi,vars,hlEn,hlHi,imgs,partner,url,available){
 return{id:id,cat:cat,en:en,hi:hi,price:price,mrp:mrp,rating:rating,rc:rc,img:img,glyph:glyph,
 partner:partner||'',url:url||'',available:available===true,
 desc:{en:dEn,hi:dHi},vars:vars,hl:{en:hlEn,hi:hlHi},imgs:(imgs||(img?[img]:[])).filter(function(v,i,a){return a.indexOf(v)===i})}}
var SIZE=['Size','आकार','S','M','L','XL','XXL'],COL=['Colour','रंग','Ivory','Forest Green','Saffron','Maroon'];
var PRODUCTS=[
P('kumkumadi-tailam-30ml','essentials','Kumkumadi Tailam — Kerala Ayurveda (30 ml)','कुमकुमादि तैलम — केरल आयुर्वेद (30 मि.ली.)',1299,1500,0,0,'/assets/img/store-kumkumadi-tailam.webp','कु','Classic Ayurvedic facial oil from Kerala Ayurveda, made for skin nourishment and an even-looking tone. 10 ml size also available on the partner site.','केरल आयुर्वेद का शास्त्रीय आयुर्वेदिक मुख-तैल, त्वचा पोषण व समान रंगत हेतु। साझेदार साइट पर 10 मि.ली. आकार भी उपलब्ध है।',null,'30 ml · Ayurvedic facial oil · Size choice on partner site','30 मि.ली. · आयुर्वेदिक मुख-तैल · आकार साझेदार साइट पर चुनें',null,'kerala','https://bitli.in/rykaHHt',true),
P('shubh-puja-thali-set','puja','Shubh Puja Thali Set — Art of Puja','शुभ पूजा थाली सेट — आर्ट ऑफ़ पूजा',2199,2346,0,0,'/assets/img/store-shubh-puja-thali.webp','थ','Complete brass puja thali combo with mini kalash, brass ghanti, katori and plate for daily puja and the home mandir.','दैनिक पूजा व घर के मंदिर हेतु मिनी कलश, पीतल घंटी, कटोरी व प्लेट सहित संपूर्ण पीतल पूजा थाली कॉम्बो।',null,'Brass thali · Mini kalash · Ghanti · Katori','पीतल थाली · मिनी कलश · घंटी · कटोरी',null,'puja','https://bitli.in/u9R29Q1',true),
P('rosemary-essential-oil-30ml','essentials','Rosemary Essential Oil — Soulflower (30 ml)','रोज़मेरी एसेंशियल ऑयल — सोलफ्लावर (30 मि.ली.)',455,650,0,0,'/assets/img/store-rosemary-oil.webp','रो','100% pure rosemary essential oil by Soulflower for hair care routines. Pack sizes also available on the partner site; follow the partner label for use.','बालों की देखभाल हेतु सोलफ्लावर का 100% शुद्ध रोज़मेरी एसेंशियल ऑयल। साझेदार साइट पर पैक आकार भी उपलब्ध हैं; उपयोग हेतु साझेदार लेबल देखें।',null,'30 ml · 100% pure essential oil · Pack choice on partner site','30 मि.ली. · 100% शुद्ध एसेंशियल ऑयल · पैक साझेदार साइट पर चुनें',null,'soul','https://bitli.in/6n047Dp',true),
P('kriwin-brass-diya-pack2','puja','KRIWIN Brass Table Diya (Pack of 2) — Flipkart','क्रिविन पीतल टेबल दीया (2 का पैक) — फ्लिपकार्ट',182,699,0,0,'/assets/img/store-kriwin-brass-diya.webp','दी','Pair of brass table diyas for daily aarti and festive lighting, sold through Flipkart.','दैनिक आरती व त्योहार की रोशनी हेतु पीतल टेबल दीयों की जोड़ी, फ्लिपकार्ट से उपलब्ध।',null,'Pack of 2 · Brass diya · Sold on Flipkart','2 का पैक · पीतल दीया · फ्लिपकार्ट पर उपलब्ध',null,'flipkart','https://fktr.in/JhSBgLi',true),
P('gita-hardcover-flipkart','books','Bhagavad Gita Hardcover — English, Hindi & Sanskrit — Flipkart','भगवद्गीता हार्डकवर — अंग्रेज़ी, हिन्दी व संस्कृत — फ्लिपकार्ट',205,205,0,0,'/assets/img/store-gita-hardcover.webp','गी','Printed hardcover Bhagavad Gita with English, Hindi and Sanskrit, sold through Flipkart for daily study and gifting.','दैनिक अध्ययन व उपहार हेतु अंग्रेज़ी, हिन्दी व संस्कृत सहित मुद्रित हार्डकवर भगवद्गीता, फ्लिपकार्ट से उपलब्ध।',null,'Hardcover · English/Hindi/Sanskrit · Sold on Flipkart','हार्डकवर · अंग्रेज़ी/हिन्दी/संस्कृत · फ्लिपकार्ट पर उपलब्ध',null,'flipkart','https://fktr.in/J5P1vRz',true),
P('ramcharitmanas-geeta-press','books','Ramcharitmanas — Geeta Press Hindi Hardcover — Flipkart','रामचरितमानस — गीता प्रेस हिन्दी हार्डकवर — फ्लिपकार्ट',411,411,0,0,'/assets/img/store-ramcharitmanas.webp','रा','Geeta Press Gorakhpur Hindi hardcover Ramcharitmanas by Tulsidas with meaning, sold through Flipkart.','तुलसीदास कृत गीता प्रेस गोरखपुर हिन्दी हार्डकवर रामचरितमानस अर्थ सहित, फ्लिपकार्ट से उपलब्ध।',null,'Geeta Press · Hindi hardcover · With meaning','गीता प्रेस · हिन्दी हार्डकवर · अर्थ सहित',null,'flipkart','https://fktr.in/YocDk4p',true),
P('boldfit-yoga-mat-6mm','yoga','BOLDFIT Yoga Mat 6mm Green — Flipkart','बोल्डफिट योग मैट 6 मिमी हरा — फ्लिपकार्ट',314,314,0,0,'/assets/img/store-yoga-mat.webp','यो','6 mm anti-skid exercise and yoga mat with carry strap, sold through Flipkart for daily asana practice.','दैनिक आसन अभ्यास हेतु कैरी स्ट्रैप सहित 6 मिमी एंटी-स्किड योग मैट, फ्लिपकार्ट से उपलब्ध।',null,'6 mm · Anti-skid · Carry strap','6 मिमी · एंटी-स्किड · कैरी स्ट्रैप',null,'flipkart','https://fktr.in/EQihwvT',true),
P('boldfit-yoga-brick','yoga','BOLDFIT Yoga Brick Purple — Flipkart','बोल्डफिट योग ब्रिक बैंगनी — फ्लिपकार्ट',314,314,0,0,'/assets/img/store-yoga-brick.webp','यो','Yoga brick/block for support and alignment in asana practice, sold through Flipkart.','आसन अभ्यास में सहारा व संरेखण हेतु योग ब्रिक/ब्लॉक, फ्लिपकार्ट से उपलब्ध।',null,'Yoga block · Alignment support','योग ब्लॉक · संरेखण सहारा',null,'flipkart','https://fktr.in/3YVmClZ',true),
P('ashwagandhadi-lehyam-500g','essentials','Ashwagandhadi Lehyam 500g — Kerala Ayurveda','अश्वगंधादि लेह्यम 500 ग्राम — केरल आयुर्वेद',330,330,0,0,'/assets/img/store-ashwagandhadi-lehyam.webp','अ','Traditional Ayurvedic lehyam preparation from Kerala Ayurveda. Educational labelling; no medical claims — follow the partner label and consult a practitioner for health use.','केरल आयुर्वेद का पारंपरिक आयुर्वेदिक लेह्यम। शैक्षणिक लेबल; कोई चिकित्सा दावा नहीं — साझेदार लेबल देखें व स्वास्थ्य-उपयोग हेतु चिकित्सक से परामर्श करें।',null,'500 g · Safety labelling · No medical claims','500 ग्राम · सुरक्षा लेबल · कोई चिकित्सा दावा नहीं',null,'kerala','https://bitli.in/2GaCIzK',true),
P('chyavanprash-500g','essentials','Chyavanprash 500g — Kerala Ayurveda','च्यवनप्राश 500 ग्राम — केरल आयुर्वेद',410,410,0,0,'/assets/img/store-chyavanprash.webp','च्य','Amla-based traditional Chyavanprash preparation from Kerala Ayurveda. No medical claims — follow the partner label and consult a practitioner for health use.','केरल आयुर्वेद का आँवला-आधारित पारंपरिक च्यवनप्राश। कोई चिकित्सा दावा नहीं — साझेदार लेबल देखें व स्वास्थ्य-उपयोग हेतु चिकित्सक से परामर्श करें।',null,'500 g · Amla based · Safety labelling','500 ग्राम · आँवला आधारित · सुरक्षा लेबल',null,'kerala','https://bitli.in/jH1Qin1',true),
P('triphala-tablets-kerala','essentials','Triphala Tablets — Kerala Ayurveda','त्रिफला टैबलेट — केरल आयुर्वेद',250,250,0,0,'/assets/img/store-triphala-tablets.webp','त्रि','Triphala tablets from Kerala Ayurveda, a classical three-fruit Ayurvedic preparation. No medical claims — follow the partner label and consult a practitioner.','केरल आयुर्वेद की त्रिफला टैबलेट, शास्त्रीय त्रि-फल आयुर्वेदिक तैयारी। कोई चिकित्सा दावा नहीं — साझेदार लेबल देखें व चिकित्सक से परामर्श करें।',null,'Classical triphala · Safety labelling','शास्त्रीय त्रिफला · सुरक्षा लेबल',null,'kerala','https://bitli.in/23b8lry',true),
P('sandalwood-incense-sticks','puja','Sandalwood Incense Sticks — Art of Puja','चंदन अगरबत्ती — आर्ट ऑफ़ पूजा',189,189,0,0,'/assets/img/store-sandalwood-incense.webp','चं','Handcrafted sandalwood incense sticks from Art of Puja for daily puja and meditation.','दैनिक पूजा व ध्यान हेतु आर्ट ऑफ़ पूजा की हस्तनिर्मित चंदन अगरबत्ती।',null,'Handcrafted · Sandalwood fragrance','हस्तनिर्मित · चंदन सुगंध',null,'puja','https://bitli.in/N5p5rfw',true),
P('mini-brass-kalash-3inch','puja','Mini Brass Kalash 3 inch — Art of Puja','मिनी पीतल कलश 3 इंच — आर्ट ऑफ़ पूजा',828,1159,0,0,'/assets/img/store-mini-brass-kalash.webp','क','Pure brass mini kalash for abhishek, rituals and gifting, from Art of Puja.','अभिषेक, अनुष्ठान व उपहार हेतु शुद्ध पीतल मिनी कलश, आर्ट ऑफ़ पूजा से।',null,'3 inch · Pure brass · Abhishek & rituals','3 इंच · शुद्ध पीतल · अभिषेक व अनुष्ठान',null,'puja','https://bitli.in/Fa7VXL7',true),
P('brass-laxmi-diya-2pcs','puja','Handcrafted Brass Laxmi Diya (2 pcs) — Art of Puja','हस्तनिर्मित पीतल लक्ष्मी दीया (2 नग) — आर्ट ऑफ़ पूजा',555,699,0,0,'/assets/img/store-brass-laxmi-diya.webp','ल','Handcrafted pure-brass Laxmi diyas made by Indian artisans, from Art of Puja, for daily aarti and festivals.','दैनिक आरती व त्योहारों हेतु भारतीय कारीगरों के हस्तनिर्मित शुद्ध-पीतल लक्ष्मी दीये, आर्ट ऑफ़ पूजा से।',null,'2 pcs · Pure brass · Indian artisans','2 नग · शुद्ध पीतल · भारतीय कारीगर',null,'puja','https://bitli.in/i4qiohp',true),
P('kesar-sandalwood-diya-oil','puja','Kesar Sandalwood Puja Diya Oil 100ml — Soulflower','केसर चंदन पूजा दीया तेल 100 मि.ली. — सोलफ्लावर',280,400,0,0,'/assets/img/store-kesar-diya-oil.webp','के','Kesar sandalwood puja lamp oil by Soulflower for lighting diyas at home. Follow the partner label for safe use.','घर में दीये जलाने हेतु सोलफ्लावर का केसर चंदन पूजा दीया तेल। सुरक्षित उपयोग हेतु साझेदार लेबल देखें।',null,'100 ml · Puja lamp oil','100 मि.ली. · पूजा दीया तेल',null,'soul','https://bitli.in/c57iTEP',true),
P('oneplant-tulsi-plant','plants','Oneplant Tulsi Plant — Flipkart','वनप्लांट तुलसी पौधा — फ्लिपकार्ट',194,194,0,0,'/assets/img/store-tulsi-plant.webp','तु','Live tulsi (holy basil) plant sapling from Oneplant, sold through Flipkart for the home courtyard or balcony.','घर के आँगन या बालकनी हेतु वनप्लांट का जीवित तुलसी पौधा, फ्लिपकार्ट से उपलब्ध।',null,'Live plant · Holy basil · Sold on Flipkart','जीवित पौधा · तुलसी · फ्लिपकार्ट पर उपलब्ध',null,'flipkart','https://fktr.in/nbt9ofl',true),
P("neelibhringadi-keram-200ml","essentials","Neelibhringadi Keram — Kerala Ayurveda (200 ml)","नीलीभृंगादि केरम — केरल आयुर्वेद (200 मि.ली.)",350,350,0,0,"/assets/img/store-neelibhringadi-keram.webp","नी","Traditional Ayurvedic preparation from Kerala Ayurveda. Please follow the label directions and take a qualified practitioner’s advice; this is not a treatment claim.","केरल आयुर्वेद की पारंपरिक आयुर्वेदिक तैयारी। लेबल के निर्देशों का पालन करें और योग्य चिकित्सक की सलाह लें; यह उपचार का दावा नहीं है।",null,"200 ml · Traditional Ayurvedic oil","200 मि.ली. · पारंपरिक आयुर्वेदिक तेल",null,"kerala","https://bitli.in/tFI5yPW",true),
P("brahmi-pearls-40","essentials","Brahmi Pearls (40 Nos) — Kerala Ayurveda","ब्राह्मी पर्ल्स (40 नग) — केरल आयुर्वेद",350,350,0,0,"/assets/img/store-brahmi-pearls.webp","ब्रा","Traditional Ayurvedic preparation from Kerala Ayurveda. Please follow the label directions and take a qualified practitioner’s advice; this is not a treatment claim.","केरल आयुर्वेद की पारंपरिक आयुर्वेदिक तैयारी। लेबल के निर्देशों का पालन करें और योग्य चिकित्सक की सलाह लें; यह उपचार का दावा नहीं है।",null,"40 nos · Traditional Ayurvedic preparation","40 नग · पारंपरिक आयुर्वेदिक तैयारी",null,"kerala","https://bitli.in/qQ8RWcv",true),
P("ksheerabala-thailam-450ml","essentials","Ksheerabala Thailam — Kerala Ayurveda (450 ml)","क्षीरबला तैलम — केरल आयुर्वेद (450 मि.ली.)",459,459,0,0,"/assets/img/store-ksheerabala-thailam.webp","क्षी","Traditional Ayurvedic preparation from Kerala Ayurveda. Please follow the label directions and take a qualified practitioner’s advice; this is not a treatment claim.","केरल आयुर्वेद की पारंपरिक आयुर्वेदिक तैयारी। लेबल के निर्देशों का पालन करें और योग्य चिकित्सक की सलाह लें; यह उपचार का दावा नहीं है।",null,"450 ml · Traditional Ayurvedic oil","450 मि.ली. · पारंपरिक आयुर्वेदिक तेल",null,"kerala","https://bitli.in/Xrjbi5A",true),
P("nalpamaradi-keram-200ml","essentials","Nalpamaradi Keram — Kerala Ayurveda (200 ml)","नाल्पामरादि केरम — केरल आयुर्वेद (200 मि.ली.)",220,220,0,0,"/assets/img/store-nalpamaradi-keram.webp","ना","Traditional Ayurvedic preparation from Kerala Ayurveda. Please follow the label directions and take a qualified practitioner’s advice; this is not a treatment claim.","केरल आयुर्वेद की पारंपरिक आयुर्वेदिक तैयारी। लेबल के निर्देशों का पालन करें और योग्य चिकित्सक की सलाह लें; यह उपचार का दावा नहीं है।",null,"200 ml · Traditional Ayurvedic oil","200 मि.ली. · पारंपरिक आयुर्वेदिक तेल",null,"kerala","https://bitli.in/nauDwZc",true),
P("mahanarayana-thailam-450ml","essentials","Mahanarayana Thailam — Kerala Ayurveda (450 ml)","महानारायण तैलम — केरल आयुर्वेद (450 मि.ली.)",594,594,0,0,"/assets/img/store-mahanarayana-thailam.webp","म","Traditional Ayurvedic preparation from Kerala Ayurveda. Please follow the label directions and take a qualified practitioner’s advice; this is not a treatment claim.","केरल आयुर्वेद की पारंपरिक आयुर्वेदिक तैयारी। लेबल के निर्देशों का पालन करें और योग्य चिकित्सक की सलाह लें; यह उपचार का दावा नहीं है।",null,"450 ml · Traditional Ayurvedic oil","450 मि.ली. · पारंपरिक आयुर्वेदिक तेल",null,"kerala","https://bitli.in/tefl4x1",true),
P("anu-thailam-10ml","essentials","Anu Thailam — Kerala Ayurveda (10 ml)","अणु तैलम — केरल आयुर्वेद (10 मि.ली.)",110,110,0,0,"/assets/img/store-anu-thailam.webp","अ","Traditional Ayurvedic preparation from Kerala Ayurveda. Please follow the label directions and take a qualified practitioner’s advice; this is not a treatment claim.","केरल आयुर्वेद की पारंपरिक आयुर्वेदिक तैयारी। लेबल के निर्देशों का पालन करें और योग्य चिकित्सक की सलाह लें; यह उपचार का दावा नहीं है।",null,"10 ml · Traditional Ayurvedic oil","10 मि.ली. · पारंपरिक आयुर्वेदिक तेल",null,"kerala","https://bitli.in/SiElt4g",true),
P("brahmi-ghritham-150ml","essentials","Brahmi Ghritham — Kerala Ayurveda (150 ml)","ब्राह्मी घृतम — केरल आयुर्वेद (150 मि.ली.)",290,290,0,0,"/assets/img/store-brahmi-ghritham.webp","ब्र","Traditional Ayurvedic preparation from Kerala Ayurveda. Please follow the label directions and take a qualified practitioner’s advice; this is not a treatment claim.","केरल आयुर्वेद की पारंपरिक आयुर्वेदिक तैयारी। लेबल के निर्देशों का पालन करें और योग्य चिकित्सक की सलाह लें; यह उपचार का दावा नहीं है।",null,"150 ml · Traditional Ayurvedic ghrita","150 मि.ली. · पारंपरिक आयुर्वेदिक घृत",null,"kerala","https://bitli.in/2jFeOuT",true),
P("eladi-keram-200ml","essentials","Eladi Keram — Kerala Ayurveda (200 ml)","एलादि केरम — केरल आयुर्वेद (200 मि.ली.)",250,250,0,0,"/assets/img/store-eladi-keram.webp","ए","Traditional Ayurvedic preparation from Kerala Ayurveda. Please follow the label directions and take a qualified practitioner’s advice; this is not a treatment claim.","केरल आयुर्वेद की पारंपरिक आयुर्वेदिक तैयारी। लेबल के निर्देशों का पालन करें और योग्य चिकित्सक की सलाह लें; यह उपचार का दावा नहीं है।",null,"200 ml · Traditional Ayurvedic oil","200 मि.ली. · पारंपरिक आयुर्वेदिक तेल",null,"kerala","https://bitli.in/w10LFJX",true),
P("kesini-oil-100ml","essentials","Kesini Oil — Kerala Ayurveda (100 ml)","केशिनी तेल — केरल आयुर्वेद (100 मि.ली.)",350,350,0,0,"/assets/img/store-kesini-oil.webp","के","Traditional Ayurvedic preparation from Kerala Ayurveda. Please follow the label directions and take a qualified practitioner’s advice; this is not a treatment claim.","केरल आयुर्वेद की पारंपरिक आयुर्वेदिक तैयारी। लेबल के निर्देशों का पालन करें और योग्य चिकित्सक की सलाह लें; यह उपचार का दावा नहीं है।",null,"100 ml · Traditional Ayurvedic oil","100 मि.ली. · पारंपरिक आयुर्वेदिक तेल",null,"kerala","https://bitli.in/DtwarN2",true),
P("myaxyl-oil-200ml","essentials","Myaxyl Oil — Kerala Ayurveda (200 ml)","मायैक्सिल तेल — केरल आयुर्वेद (200 मि.ली.)",450,450,0,0,"/assets/img/store-myaxyl-oil.webp","मा","Traditional Ayurvedic preparation from Kerala Ayurveda. Please follow the label directions and take a qualified practitioner’s advice; this is not a treatment claim.","केरल आयुर्वेद की पारंपरिक आयुर्वेदिक तैयारी। लेबल के निर्देशों का पालन करें और योग्य चिकित्सक की सलाह लें; यह उपचार का दावा नहीं है।",null,"200 ml · Traditional Ayurvedic oil","200 मि.ली. · पारंपरिक आयुर्वेदिक तेल",null,"kerala","https://bitli.in/54O91E2",true),
P("dhoop-sticks-combo-3","puja","Dhoop Sticks Combo Pack of 3 — Art of Puja","धूप स्टिक्स कॉम्बो पैक 3 — आर्ट ऑफ़ पूजा",753,753,0,0,"/assets/img/store-dhoop-sticks-combo.webp","धू","Dhoop sticks combo pack of three fragrances for daily puja and aarti.","दैनिक पूजा व आरती हेतु तीन सुगंधों का धूप स्टिक्स कॉम्बो पैक।",null,"Pack of 3 · For daily puja","3 का पैक · दैनिक पूजा हेतु",null,"puja","https://bitli.in/jN07FOM",true),
P("hanuman-ghanti-4inch","puja","Brass Hanuman Ghanti 4 Inch — Art of Puja","पीतल हनुमान घंटी 4 इंच — आर्ट ऑफ़ पूजा",1333,1333,0,0,"/assets/img/store-hanuman-ghanti.webp","ह","Handcrafted brass Hanuman ghanti, 4 inch, for the home mandir and daily aarti.","घर के मंदिर व दैनिक आरती हेतु हस्तनिर्मित पीतल हनुमान घंटी, 4 इंच।",null,"Brass · 4 inch","पीतल · 4 इंच",null,"puja","https://bitli.in/C2fTvCd",true),
P("brass-ghanti-puja","puja","Handcrafted Brass Puja Ghanti — Art of Puja","हस्तनिर्मित पीतल पूजा घंटी — आर्ट ऑफ़ पूजा",655,655,0,0,"/assets/img/store-brass-ghanti.webp","घं","Handcrafted brass puja ghanti for daily puja and aarti at home.","घर पर दैनिक पूजा व आरती हेतु हस्तनिर्मित पीतल पूजा घंटी।",null,"Brass · Handcrafted","पीतल · हस्तनिर्मित",null,"puja","https://bitli.in/67xX04V",true),
P("brass-katori-puja","puja","Pure Brass Katori (Puja Bowl) — Art of Puja","शुद्ध पीतल कटोरी (पूजा कटोरा) — आर्ट ऑफ़ पूजा",378,378,0,0,"/assets/img/store-brass-katori.webp","क","Pure brass katori for kumkum, haldi, rice, water or prasad during puja.","पूजा में कुमकुम, हल्दी, चावल, जल या प्रसाद हेतु शुद्ध पीतल कटोरी।",null,"Pure brass · Puja bowl","शुद्ध पीतल · पूजा कटोरा",null,"puja","https://bitli.in/00Vbl1i",true),
P("ghee-wicks-60","puja","Ghee Wicks 60 Pcs — Art of Puja","घी बाती 60 नग — आर्ट ऑफ़ पूजा",329,329,0,0,"/assets/img/store-ghee-wicks-60.webp","बा","Pack of 60 ghee wicks for the daily diya. Keep away from children and flammable surfaces.","दैनिक दीये हेतु 60 घी बातियों का पैक। बच्चों व ज्वलनशील सतहों से दूर रखें।",null,"60 pcs · For daily diya","60 नग · दैनिक दीये हेतु",null,"puja","https://bitli.in/77oSLFZ",true),
P("havan-samagri-800g","puja","Vedic Havan Samagri 800g — Art of Puja","वैदिक हवन सामग्री 800 ग्राम — आर्ट ऑफ़ पूजा",699,699,0,0,"/assets/img/store-havan-samagri-800g.webp","ह","Havan samagri, 800 grams, for havan and puja at home.","घर पर हवन व पूजा हेतु 800 ग्राम हवन सामग्री।",null,"800 g · Havan samagri","800 ग्राम · हवन सामग्री",null,"puja","https://bitli.in/rKLuwv1",true),
P("sambrani-havan-cups","puja","Sambrani Havan Cups — Art of Puja","साम्ब्राणी हवन कप — आर्ट ऑफ़ पूजा",349,349,0,0,"/assets/img/store-sambrani-havan-cups.webp","सा","Sambrani havan cups for puja and havan fragrance at home.","घर पर पूजा व हवन की सुगंध हेतु साम्ब्राणी हवन कप।",null,"Havan cups · Sambrani","हवन कप · साम्ब्राणी",null,"puja","https://bitli.in/MxGmqNc",true),
P("jasmine-agarbatti-combo","puja","Jasmine Agarbatti Combo — Art of Puja","चमेली अगरबत्ती कॉम्बो — आर्ट ऑफ़ पूजा",785,785,0,0,"/assets/img/store-jasmine-agarbatti-combo.webp","च","Jasmine agarbatti combo pack for daily puja and home fragrance.","दैनिक पूजा व घर की सुगंध हेतु चमेली अगरबत्ती कॉम्बो पैक।",null,"Combo pack · Jasmine","कॉम्बो पैक · चमेली",null,"puja","https://bitli.in/azwlAwD",true),
P("rainforest-agarbatti-combo","puja","Rainforest Agarbatti Combo — Art of Puja","रेनफॉरेस्ट अगरबत्ती कॉम्बो — आर्ट ऑफ़ पूजा",785,785,0,0,"/assets/img/store-rainforest-agarbatti-combo.webp","रे","Rainforest agarbatti combo pack for daily puja and home fragrance.","दैनिक पूजा व घर की सुगंध हेतु रेनफॉरेस्ट अगरबत्ती कॉम्बो पैक।",null,"Combo pack · Rainforest","कॉम्बो पैक · रेनफॉरेस्ट",null,"puja","https://bitli.in/56zO30l",true),
P("pure-brass-puja-thali-8inch","puja","Pure Brass Puja Thali 8 Inch — Art of Puja","शुद्ध पीतल पूजा थाली 8 इंच — आर्ट ऑफ़ पूजा",879,879,0,0,"/assets/img/store-brass-puja-thali.webp","थ","Pure brass puja thali, 8 inch, for aarti and daily puja.","आरती व दैनिक पूजा हेतु शुद्ध पीतल पूजा थाली, 8 इंच।",null,"Pure brass · 8 inch","शुद्ध पीतल · 8 इंच",null,"puja","https://bitli.in/Rr5DIVg",true),
P("puja-chandan","puja","Puja Chandan — Art of Puja","पूजा चंदन — आर्ट ऑफ़ पूजा",99,99,0,0,"/assets/img/store-puja-chandan.webp","चं","Chandan for tilak and daily puja.","तिलक व दैनिक पूजा हेतु चंदन।",null,"For tilak and puja","तिलक व पूजा हेतु",null,"puja","https://bitli.in/8xFbc5t",true),
P("puja-kaudi","puja","Puja Kaudi (Sacred Cowrie Shells) — Art of Puja","पूजा कौड़ी — आर्ट ऑफ़ पूजा",99,99,0,0,"/assets/img/store-puja-kaudi.webp","कौ","Kaudi (cowrie shells) for puja offerings.","पूजा अर्पण हेतु कौड़ी।",null,"Cowrie shells · Puja offering","कौड़ी · पूजा अर्पण",null,"puja","https://bitli.in/67qt0lY",true),
P("lavender-essential-oil-15ml","essentials","Lavender Essential Oil 15ml — Soulflower","लैवेंडर एसेंशियल ऑयल 15 मि.ली. — सोलफ्लावर",315,315,0,0,"/assets/img/store-lavender-essential-oil.webp","लै","Lavender essential oil, 15 ml, from Soulflower. Follow the label directions for use.","सोलफ्लावर का लैवेंडर एसेंशियल ऑयल, 15 मि.ली.। उपयोग हेतु लेबल निर्देशों का पालन करें।",null,"15 ml · Essential oil","15 मि.ली. · एसेंशियल ऑयल",null,"soul","https://bitli.in/blp9Eiw",true),
P("lavender-epsom-bath-salt","essentials","Lavender Epsom Bath Salt — Soulflower","लैवेंडर एप्सम बाथ सॉल्ट — सोलफ्लावर",315,315,0,0,"/assets/img/store-lavender-epsom-bath-salt.webp","लै","Lavender epsom bath salt from Soulflower. Follow the label directions for use.","सोलफ्लावर का लैवेंडर एप्सम बाथ सॉल्ट। उपयोग हेतु लेबल निर्देशों का पालन करें।",null,"Bath salt · Lavender","बाथ सॉल्ट · लैवेंडर",null,"soul","https://bitli.in/LG0uZJq",true),
P("rudraksha-mala-108-flipkart","puja","Rudraksha Japa Mala 108 Beads — Flipkart","रुद्राक्ष जाप माला 108 मनके — फ्लिपकार्ट",369,369,0,0,"/assets/img/store-rudraksha-mala-108.webp","रु","5 mukhi rudraksha japa mala with 108 beads and gomukhi, for japa and puja.","जप व पूजा हेतु गोमुखी सहित 108 मनकों की पंचमुखी रुद्राक्ष जाप माला।",null,"108 beads · 5 mukhi","108 मनके · पंचमुखी",null,"flipkart","https://fktr.in/jceWyem",true),
P("copper-bottle-1l-flipkart","essentials","Pure Copper Water Bottle 1 Litre — Flipkart","शुद्ध ताँबा पानी बोतल 1 लीटर — फ्लिपकार्ट",555,555,0,0,"/assets/img/store-copper-bottle-1l.webp","ताँ","Pure copper water bottle, 1 litre, for storing drinking water in the traditional way.","पारंपरिक रीति से पेयजल रखने हेतु शुद्ध ताँबे की पानी बोतल, 1 लीटर।",null,"1 litre · Pure copper","1 लीटर · शुद्ध ताँबा",null,"flipkart","https://fktr.in/9j1gEYu",true),
P("sundarkand-hanuman-chalisa-gita-press","books","Sunderkand with Shri Hanuman Chalisa — Gita Press — Flipkart","सुंदरकांड श्री हनुमान चालीसा सहित — गीता प्रेस — फ्लिपकार्ट",115,115,0,0,"/assets/img/store-sundarkand-hanuman-chalisa.webp","सु","Sunderkand with Shri Hanuman Chalisa, Gita Press Gorakhpur Hindi edition.","गीता प्रेस गोरखपुर का हिन्दी संस्करण — सुंदरकांड श्री हनुमान चालीसा सहित।",null,"Gita Press · Hindi","गीता प्रेस · हिन्दी",null,"flipkart","https://fktr.in/y9fkgoc",true),
P('gita-book','books','Bhagavad Gita — Printed Granth (Hindi-English)','भगवद्गीता — मुद्रित ग्रंथ (हिन्दी-अंग्रेज़ी)',499,799,4.8,2314,'/assets/img/5d57de8f7bfac91c82b1.webp','गी','All 18 chapters with Sanskrit, transliteration, Hindi and English meaning in a cloth-bound edition for daily study.','सभी 18 अध्याय — संस्कृत, लिप्यंतरण, हिन्दी व अंग्रेज़ी अर्थ सहित, दैनिक अध्ययन हेतु वस्त्र-जिल्द संस्करण।',null,'Cloth binding · Ribbon marker · Large readable type','वस्त्र जिल्द · रिबन चिह्न · बड़ा सुपाठ्य अक्षर'),
P('yoga-sutras-book','books','Yoga Sutras of Patanjali — Printed Book','पातंजल योग सूत्र — मुद्रित पुस्तक',349,549,4.7,1180,'/assets/img/09e20f4b699c6634b055.webp','यो','All 196 sutras in four padas with meaning and practice notes for sadhakas.','चारों पादों के सभी 196 सूत्र, अर्थ व साधना-टिप्पणी सहित।',null,'196 sutras · Practice notes · Pocket friendly','196 सूत्र · साधना-टिप्पणी · सुगम आकार'),
P('upanishads-book','books','Principal Upanishads — Printed Granth','प्रमुख उपनिषद — मुद्रित ग्रंथ',599,899,4.8,864,'/assets/img/f70818a446f6e9f753a2.webp','उ','Isha, Kena, Katha, Prashna, Mundaka, Mandukya, Taittiriya, Aitareya, Chandogya and Brihadaranyaka in one volume.','ईश, केन, कठ, प्रश्न, मुण्डक, माण्डूक्य, तैत्तिरीय, ऐतरेय, छान्दोग्य व बृहदारण्यक — एक ही ग्रंथ में।',null,'Ten principal Upanishads · Introduction to each','दस प्रमुख उपनिषद · प्रत्येक का परिचय'),
P('charaka-book','books','Charaka Samhita — Selections for Home Study','चरक संहिता — गृह-अध्ययन चयन',699,999,4.6,542,'/assets/img/cc4d8dd3aa8596303248.webp','च','Foundational Ayurveda selections on dinacharya, ritucharya, food and balance, with Hindi explanation.','दिनचर्या, ऋतुचर्या, आहार व संतुलन पर आयुर्वेद के मूल चयन, हिन्दी व्याख्या सहित।',null,'Educational selections · Not a medical manual','शैक्षणिक चयन · चिकित्सा-पुस्तिका नहीं'),
P('hanuman-chalisa-book','books','Hanuman Chalisa — Pocket Path Book','हनुमान चालीसा — जेब पाठ पुस्तक',99,149,4.9,5210,'/assets/img/8f8d83e980030623ae57.webp','ह','Complete Hanuman Chalisa with dohas, large Devanagari type and meaning summary.','दोहों सहित संपूर्ण हनुमान चालीसा, बड़े देवनागरी अक्षर व अर्थ-सार सहित।',null,'Pocket size · Large type · Daily path','जेब आकार · बड़े अक्षर · दैनिक पाठ'),
P('aarti-sangrah-book','books','Aarti Sangrah — 12 Aartis','आरती संग्रह — 12 आरतियाँ',149,249,4.8,3102,'/assets/img/f673b74105947a74391e.webp','आ','Ganesh, Vishnu, Shiv, Durga, Lakshmi, Saraswati, Krishna, Ram, Ganga, Shani and more aartis for home puja.','गणेश, विष्णु, शिव, दुर्गा, लक्ष्मी, सरस्वती, कृष्ण, राम, गंगा, शनि आदि आरतियाँ — घर की पूजा हेतु।',null,'12 aartis · Home puja ready','12 आरतियाँ · गृह-पूजा हेतु'),
P('chalisa-sangrah-book','books','Chalisa Sangrah — Hanuman, Durga, Shiv, Ganesh, Lakshmi','चालीसा संग्रह — हनुमान, दुर्गा, शिव, गणेश, लक्ष्मी',199,299,4.8,2745,'/assets/img/278f73562a6b65cb105b.webp','च','Five beloved chalisas in one sturdy volume for morning and evening path.','पाँच प्रिय चालीसाएँ एक मज़बूत जिल्द में — प्रातः व संध्या पाठ हेतु।',null,'5 chalisas · Sturdy binding','5 चालीसाएँ · मज़बूत जिल्द'),
P('stotra-sangrah-book','books','Stotra Sangrah — Tandav, Aditya Hridayam, Mahishasura Mardini','स्तोत्र संग्रह — तांडव, आदित्य हृदय, महिषासुर मर्दिनी',249,399,4.7,933,'/assets/img/915e1f2f7ac40a0f06ec.webp','स्त','Powerful Sanskrit stotras with transliteration and meaning summary.','शक्तिशाली संस्कृत स्तोत्र, लिप्यंतरण व अर्थ-सार सहित।',null,'Sanskrit + transliteration','संस्कृत + लिप्यंतरण'),
P('sundarkand-book','books','Sundarkand — Ramcharitmanas Path Book','सुंदरकांड — रामचरितमानस पाठ पुस्तक',179,279,4.9,4021,'/assets/img/a555cc95409f37322c9a.webp','सु','The Sundarkand of Tulsidas for Tuesday and Saturday path, with meaning summary.','तुलसीदास का सुंदरकांड — मंगलवार व शनिवार पाठ हेतु, अर्थ-सार सहित।',null,'Large type · Meaning summary','बड़े अक्षर · अर्थ-सार'),
P('tulsi-plant','plants','Tulsi Live Plant in Earthen Pot','तुलसी जीवित पौधा — मिट्टी के गमले में',199,299,4.7,1876,'/assets/img/bf2977ea9840d9c25a0c.webp','तु','A healthy holy basil sapling in an earthen pot for the home courtyard or balcony. Seeds packet included.','घर के आँगन या बालकनी हेतु मिट्टी के गमले में स्वस्थ तुलसी पौधा। बीज-पैकेट साथ में।',['Pot size','गमला आकार','4 inch','6 inch','8 inch'],'Live plant · Seeds included · Care card in Hindi-English','जीवित पौधा · बीज साथ में · देखभाल कार्ड हिन्दी-अंग्रेज़ी में',['/assets/img/bf2977ea9840d9c25a0c.webp','/assets/img/51c91b47cc986b7e7120.webp','/assets/img/f8599a841ee1045b4eb5.webp']),
P('ashwagandha-plant','plants','Ashwagandha Live Plant','अश्वगंधा जीवित पौधा',249,399,4.6,1104,'/assets/img/161fa1e29593c48d775a.webp','अ','Withania somnifera sapling for the home aushadhi garden, with growing guidance.','घर के औषधि-बाग हेतु अश्वगंधा पौधा, उगाने के मार्गदर्शन सहित।',['Pot size','गमला आकार','4 inch','6 inch'],'Live plant · Garden guidance card','जीवित पौधा · बाग मार्गदर्शन कार्ड',['/assets/img/161fa1e29593c48d775a.webp','/assets/img/187964aca86d363a4a9c.webp']),
P('brahmi-plant','plants','Brahmi Live Plant','ब्राह्मी जीवित पौधा',179,279,4.6,864,'/assets/img/f2fbde2e6db8bb1aad9c.webp','ब्रा','Bacopa monnieri creeper for a moist corner of the garden or a hanging pot.','बाग के नम कोने या लटकते गमले हेतु ब्राह्मी बेल।',null,'Live creeper · Easy to propagate','जीवित बेल · आसानी से बढ़ती है',['/assets/img/f2fbde2e6db8bb1aad9c.webp','/assets/img/ee018453b6989d3a195c.webp']),
P('amla-sapling','plants','Amla (Amalaki) Sapling','आँवला (आमलकी) पौधा',299,449,4.7,721,'/assets/img/e936977e0afff0116b85.webp','आँ','Indian gooseberry sapling for planting in ground or a large container.','ज़मीन या बड़े गमले में लगाने हेतु आँवला पौधा।',null,'Fruit tree sapling · Planting guide','फल-वृक्ष पौधा · रोपण मार्गदर्शन'),
P('haridra-dried','essentials','Dried Haridra (Turmeric) Roots — 250 g','सूखी हरिद्रा (हल्दी) जड़ें — 250 ग्राम',249,349,4.6,655,'/assets/img/82f2973a344cb41bcbbd.webp','ह','Whole dried turmeric roots for kitchen and traditional home use. Educational labelling; no medical claims.','रसोई व पारंपरिक गृह-उपयोग हेतु साबुत सूखी हल्दी जड़ें। शैक्षणिक लेबल; कोई चिकित्सा दावा नहीं।',null,'Whole roots · Safety labelling · Consult a practitioner for health use','साबुत जड़ें · सुरक्षा लेबल · स्वास्थ्य-उपयोग हेतु चिकित्सक से परामर्श करें'),
P('shatavari-dried','essentials','Dried Shatavari Roots — 250 g','सूखी शतावरी जड़ें — 250 ग्राम',349,499,4.5,432,'/assets/img/11da1c6deaabea1aefd0.webp','श','Dried Asparagus racemosus roots, traditionally described in Ayurveda. No medical claims; use only with practitioner guidance.','सूखी शतावरी जड़ें, आयुर्वेद में पारंपरिक वर्णन सहित। कोई चिकित्सा दावा नहीं; केवल चिकित्सक मार्गदर्शन में उपयोग करें।',null,'Safety labelling · Practitioner guidance advised','सुरक्षा लेबल · चिकित्सक मार्गदर्शन उचित'),
P('guduchi-stems','essentials','Dried Guduchi (Giloy) Stems — 250 g','सूखे गुडूची (गिलोय) तने — 250 ग्राम',279,399,4.6,518,'/assets/img/20f4e3bf8f2ad922cf20.webp','गु','Dried Tinospora cordifolia stems for traditional home preparation study. No medical claims.','पारंपरिक गृह-तैयारी अध्ययन हेतु सूखे गिलोय तने। कोई चिकित्सा दावा नहीं।',null,'Safety labelling · No dosage guidance','सुरक्षा लेबल · मात्रा-निर्देश नहीं'),
P('yashtimadhu-dried','essentials','Dried Yashtimadhu (Mulethi) Roots — 200 g','सूखी यष्टिमधु (मुलेठी) जड़ें — 200 ग्राम',299,429,4.5,389,'/assets/img/78dafaa4888c875c500d.webp','य','Dried liquorice roots, traditionally used in small quantities. Caution: avoid excess; consult a practitioner.','सूखी मुलेठी जड़ें, पारंपरिक रूप से अल्प मात्रा में प्रयुक्त। सावधानी: अधिकता से बचें; चिकित्सक से परामर्श करें।',null,'Caution labelling · Small-quantity traditional use','सावधानी लेबल · अल्प-मात्रा पारंपरिक उपयोग'),
P('yoga-mat','yoga','Yoga Mat — Cotton / Jute / Cork / Anti-Skid / Travel','योग मैट — सूती / जूट / कॉर्क / एंटी-स्किड / ट्रैवल',899,1499,4.7,3421,'/assets/img/25170a91c125bb699b2e.webp','यो','A steady, grippy mat for asana and meditation. Choose material: handloom cotton, jute, cork, anti-skid or foldable travel mat.','आसन व ध्यान हेतु स्थिर, पकड़ वाली मैट। सामग्री चुनें: हथकरघा सूती, जूट, कॉर्क, एंटी-स्किड या मुड़ने वाली ट्रैवल मैट।',['Material','सामग्री','Cotton','Jute','Cork','Anti-Skid','Travel Foldable'],'6 mm cushioning · Carry strap included · Easy to clean','6 मिमी गद्दी · कैरी स्ट्रैप साथ · साफ़ करना आसान'),
P('yoga-kurta','yoga','Yoga Kurta — Breathable Cotton','योग कुर्ता — हवादार सूती',699,1099,4.6,1240,'','कु','Loose, breathable cotton kurta cut for free movement in asana and pranayama. Flat-lay product; no model photo.','आसन व प्राणायाम में मुक्त गति हेतु ढीला, हवादार सूती कुर्ता।',SIZE,'Pure cotton · Side slits · Pre-shrunk','शुद्ध सूती · साइड स्लिट · प्री-श्रंक'),
P('dhoti','yoga','Cotton Dhoti — Traditional Weave','सूती धोती — पारंपरिक बुनाई',549,849,4.7,876,'','धो','Soft cotton dhoti with woven border for puja, path and traditional practice.','पूजा, पाठ व पारंपरिक अभ्यास हेतु बुने बॉर्डर वाली मुलायम सूती धोती।',['Length','लंबाई','4.5 m','5.5 m'],'Handloom cotton · Woven border','हथकरघा सूती · बुना बॉर्डर'),
P('yoga-pants','yoga','Yoga Pants / Leggings — Stretch Cotton','योग पैंट / लेगिंग्स — स्ट्रेच सूती',799,1299,4.6,1980,'','पैं','Stretch-cotton yoga pants with a secure waistband for daily practice.','दैनिक अभ्यास हेतु सुरक्षित कमरबंद वाली स्ट्रेच-सूती योग पैंट।',SIZE,'Stretch cotton · Squat-proof weave','स्ट्रेच सूती · मज़बूत बुनाई'),
P('meditation-shawl','yoga','Meditation Shawl — Handloom Wool-Cotton','ध्यान शॉल — हथकरघा ऊन-सूती',999,1599,4.8,764,'','शा','A warm handloom shawl to wrap around shoulders in early-morning meditation.','प्रातः ध्यान में कंधों पर ओढ़ने हेतु गर्म हथकरघा शॉल।',COL,'Handloom weave · Generous size','हथकरघा बुनाई · बड़ा आकार'),
P('angavastram','yoga','Angavastram — Temple Cotton','अंगवस्त्रम — मंदिर सूती',399,649,4.7,592,'','अं','Light cotton angavastram with traditional border for temple visits and path.','मंदिर-दर्शन व पाठ हेतु पारंपरिक बॉर्डर वाला हल्का सूती अंगवस्त्रम।',COL,'Light cotton · Traditional border','हल्का सूती · पारंपरिक बॉर्डर'),
P('yoga-belt','yoga','Yoga Belt / Strap — Cotton with Buckle','योग बेल्ट / स्ट्रैप — बकल सहित सूती',299,499,4.6,1432,'','बे','A sturdy cotton strap to deepen stretches safely and hold alignment.','खिंचाव को सुरक्षित गहरा करने व संरेखण हेतु मज़बूत सूती स्ट्रैप।',['Length','लंबाई','6 ft','8 ft','10 ft'],'Metal D-ring buckle · Washable','धातु D-रिंग बकल · धोने योग्य'),
P('yoga-blocks','yoga','Yoga Blocks — Pair (Cork / Foam)','योग ब्लॉक — जोड़ी (कॉर्क / फोम)',549,899,4.7,987,'','ब्लॉ','A pair of firm blocks for support in standing, seated and restorative asanas.','खड़े, बैठे व विश्राम आसनों में सहारे हेतु मज़बूत ब्लॉक जोड़ी।',['Material','सामग्री','Cork','Foam'],'Pair of two · Rounded edges','दो की जोड़ी · गोल किनारे'),
P('bolster-cushion','yoga','Bolster & Meditation Cushion (Zafu)','बोल्स्टर व ध्यान गद्दी (ज़ाफ़ू)',1199,1899,4.8,654,'','ग','Firm bolster and round zafu cushion for long, steady sitting in meditation.','ध्यान में लंबे, स्थिर आसन हेतु मज़बूत बोल्स्टर व गोल ज़ाफ़ू गद्दी।',['Type','प्रकार','Bolster','Zafu Cushion','Both'],'Buckwheat fill option · Removable cover','कुट्टू भराव विकल्प · हटने योग्य कवर'),
P('mala','yoga','Japa Mala — Rudraksha / Tulsi / Sandalwood','जप माला — रुद्राक्ष / तुलसी / चंदन',549,999,4.8,2210,'/assets/img/c7e6b6318bb5b9e89420.webp','म','108-bead mala for japa and meditation. Choose rudraksha, tulsi or sandalwood beads.','जप व ध्यान हेतु 108 मनकों की माला। रुद्राक्ष, तुलसी या चंदन चुनें।',['Beads','मनके','Rudraksha','Tulsi','Sandalwood'],'108+1 beads · Cotton pouch','108+1 मनके · सूती पाउच'),
P('copper-bottle','yoga','Copper Water Bottle — 1 Litre','ताँबे की पानी बोतल — 1 लीटर',899,1399,4.6,1675,'','ताँ','Pure copper bottle for storing drinking water in the traditional way.','पारंपरिक विधि से पीने का पानी रखने हेतु शुद्ध ताँबे की बोतल।',null,'Pure copper · Leak-proof cap · Care guide','शुद्ध ताँबा · रिसाव-रोधी ढक्कन · देखभाल मार्गदर्शन'),
P('mat-bag','yoga','Yoga Mat Bag / Carrier','योग मैट बैग / कैरियर',449,749,4.6,833,'','बै','Cotton canvas mat bag with pocket for towel and bottle.','तौलिया व बोतल की जेब सहित सूती कैनवास मैट बैग।',COL,'Canvas cotton · Extra pocket','कैनवास सूती · अतिरिक्त जेब'),
P('eye-pillow','yoga','Eye Pillow — Flaxseed & Lavender','आँख गद्दी — अलसी व लैवेंडर',349,549,4.7,721,'','आँ','Weighted eye pillow for shavasana and yoga nidra, filled with flaxseed and dried lavender.','शवासन व योग निद्रा हेतु अलसी व सूखे लैवेंडर से भरी भारित आँख गद्दी।',null,'Removable washable cover','हटने योग्य धोने वाला कवर'),
P('incense-holder','yoga','Incense Holder — Brass & Wood','अगरबत्ती धारक — पीतल व लकड़ी',299,499,4.7,645,'','धा','A steady holder for incense sticks and dhoop cones in the sadhana corner.','साधना-कोने में अगरबत्ती व धूप-कोन हेतु स्थिर धारक।',null,'Ash-catching tray · Sturdy base','राख-पकड़ ट्रे · मज़बूत आधार'),
P('brass-diya','puja','Brass Diya Pair — Handcrafted','पीतल दीया जोड़ी — हस्तनिर्मित',399,649,4.8,1543,'','दी','A pair of handcrafted brass diyas for morning and evening aarti.','प्रातः व संध्या आरती हेतु हस्तनिर्मित पीतल दीयों की जोड़ी।',null,'Pair of two · Easy to polish','दो की जोड़ी · चमकाना आसान'),
P('dhoop-camphor','puja','Dhoop & Camphor Combo for Puja','पूजा हेतु धूप व कपूर कॉम्बो',199,329,4.7,2104,'','धू','Natural dhoop sticks with pure camphor tablets for daily puja and aarti.','दैनिक पूजा व आरती हेतु प्राकृतिक धूप बत्तियाँ व शुद्ध कपूर टिकियाँ।',null,'Charcoal-free dhoop · Pure camphor','चारकोल-मुक्त धूप · शुद्ध कपूर'),
P('conch','puja','Shankh (Conch) for Puja','पूजा हेतु शंख',799,1299,4.7,486,'','शं','A natural conch for blowing at aarti and for jal offerings.','आरती में बजाने व जल-अर्पण हेतु प्राकृतिक शंख।',null,'Natural shell · Cleaned & ready','प्राकृतिक शंख · साफ़ व तैयार'),
P('attar','puja','Natural Attar — Sandal & Rose','प्राकृतिक इत्र — चंदन व गुलाब',349,549,4.6,598,'/assets/img/05a66e7750f61a006259.webp','इ','Alcohol-free attar in sandal and rose for puja and daily fragrance.','पूजा व दैनिक सुगंध हेतु अल्कोहल-मुक्त चंदन व गुलाब इत्र।',['Fragrance','सुगंध','Sandal','Rose','Mogra'],'Alcohol-free · Roll-on bottle','अल्कोहल-मुक्त · रोल-ऑन बोतल'),
P('ganesha-miniature','art','Ganesha Miniature Artwork — Framed','गणेश लघुचित्र प्रिंट — फ्रेम सहित',999,1599,4.8,437,'/assets/img/0980edbab66973988701.webp','ग','A framed artwork in the miniature painting tradition for the study or puja room.','अध्ययन या पूजा-कक्ष हेतु लघुचित्र परंपरा का फ्रेमयुक्त प्रिंट।',['Size','आकार','A4','A3'],'Framed · Matte finish','फ्रेम सहित · मैट फिनिश'),
P('kalamkari-gita','art','Kalamkari Gita Art — Wall Hanging','कलमकारी गीता कला — दीवार सज्जा',1499,2399,4.7,318,'/assets/img/2f0fc55257f8aaf94788.webp','क','Hand-painted kalamkari cloth art inspired by the Bhagavad Gita.','भगवद्गीता से प्रेरित हस्त-चित्रित कलमकारी वस्त्र कला।',null,'Hand-painted cloth · Ready to hang','हस्त-चित्रित वस्त्र · टाँगने हेतु तैयार'),
P('manuscript-print','art','Palm-Leaf Manuscript Artwork — Framed','ताड़पत्र पांडुलिपि प्रिंट — फ्रेम सहित',799,1299,4.7,402,'/assets/img/58f4f5433d1341d0253f.webp','पा','A framed artwork of a historic palm-leaf manuscript folio for libraries and study rooms.','पुस्तकालय व अध्ययन-कक्ष हेतु ऐतिहासिक ताड़पत्र पांडुलिपि का फ्रेमयुक्त प्रिंट।',['Size','आकार','A4','A3'],'Framed · Archival paper','फ्रेम सहित · अभिलेखीय कागज़'),
P('rangoli-art','art','Mandala Rangoli Art — Canvas','मंडला रंगोली कला — कैनवास',599,999,4.6,529,'','रं','A colourful mandala-rangoli canvas to brighten the entrance or meditation corner.','प्रवेश या ध्यान-कोने को सजाने हेतु रंगीन मंडला-रंगोली कैनवास।',['Size','आकार','12 inch','18 inch','24 inch'],'Canvas artwork · Ready to hang','कैनवास प्रिंट · टाँगने हेतु तैयार')
];
var ST={cat:'all',q:'',sort:'pop',price:'all',rating:0,cart:{},wish:{},later:{},detail:null,detailVar:'',detailQty:1,detailImg:0,detailView:'photo',yogaSub:'all'};
var ST_UI={
 storeName:{en:'Gurukul Store',hi:'गुरुकुल स्टोर'},note:{en:'Only genuinely available products are shown here, each with a verified link that opens that exact product on the partner\'s site — you will not have to search for it again. More products are being added one by one. Ordering, payment and delivery happen on the partner\'s site — the price you pay there stays the same, and we may earn a small commission at no extra cost to you.',hi:'यहाँ केवल वास्तव में उपलब्ध उत्पाद दिखाए जाते हैं, प्रत्येक सत्यापित लिंक के साथ जो साझेदार की साइट पर ठीक वही उत्पाद खोलता है — आपको वहाँ फिर से खोजना नहीं पड़ेगा। और उत्पाद एक-एक करके जोड़े जा रहे हैं। ऑर्डर, भुगतान व डिलीवरी साझेदार की साइट पर होती है — वहाँ आपका मूल्य वही रहता है, और आपको बिना किसी अतिरिक्त मूल्य के हमें छोटा कमीशन मिल सकता है।'},
 search:{en:'Search books, plants, yoga mats, clothes…',hi:'पुस्तकें, पौधे, योग मैट, कपड़े खोजें…'},
 cart:{en:'Cart',hi:'कार्ट'},deals:{en:'Available now',hi:'अभी उपलब्ध'},
 endsIn:{en:'Verified links only',hi:'केवल सत्यापित लिंक'},sample:{en:'indicative',hi:'सांकेतिक'},
 sampleTag:{en:'Indicative price — final price on partner site',hi:'सांकेतिक मूल्य — अंतिम मूल्य साझेदार साइट पर'},
 catalogueTag:{en:'Available through our partner',hi:'हमारे साझेदार से उपलब्ध'},
addCart:{en:'Add to Cart',hi:'कार्ट में डालें'},buy:{en:'Buy Now',hi:'अभी खरीदें'},viewCart:{en:'View Cart',hi:'कार्ट देखें'},addMore:{en:'Add more items',hi:'और सामान जोड़ें'},addAndOpenCart:{en:'Add & open cart list',hi:'जोड़कर कार्ट-सूची देखें'},
 added:{en:'Added to cart',hi:'कार्ट में जुड़ गया'},photoSoon:{en:'Photo coming soon',hi:'तस्वीर शीघ्र'},
 filters:{en:'Filters',hi:'फ़िल्टर'},category:{en:'Category',hi:'श्रेणी'},price:{en:'Price',hi:'मूल्य'},
 rating:{en:'Rating',hi:'रेटिंग'},andUp:{en:'& up',hi:'व अधिक'},allPrices:{en:'All prices',hi:'सभी मूल्य'},
 clear:{en:'Clear filters',hi:'फ़िल्टर साफ़ करें'},noResults:{en:'No products match. Try another search or filter.',hi:'कोई उत्पाद नहीं मिला। दूसरी खोज या फ़िल्टर आज़माएँ।'},
 highlights:{en:'Highlights',hi:'मुख्य विशेषताएँ'},specs:{en:'Specifications',hi:'विवरण'},
 qty:{en:'Quantity',hi:'मात्रा'},related:{en:'Related products',hi:'संबंधित उत्पाद'},share:{en:'Share',hi:'साझा करें'},
 copied:{en:'Copied',hi:'कॉपी हो गया'},cartListTitle:{en:'Cart',hi:'कार्ट'},
 emptyCart:{en:'Your cart is empty. Add an available product, then confirm your order on the partner\'s site at payment time.',hi:'आपकी कार्ट खाली है। कोई उपलब्ध उत्पाद जोड़ें, फिर भुगतान के समय साझेदार की साइट पर ऑर्डर की पुष्टि करें।'},
 remove:{en:'Remove',hi:'हटाएँ'},saveLater:{en:'Save for later',hi:'बाद हेतु रखें'},
 savedLater:{en:'Saved for later',hi:'बाद हेतु रखा गया'},moveCart:{en:'Move to cart',hi:'कार्ट में लाएँ'},
 priceBreak:{en:'Price details',hi:'मूल्य विवरण'},mrpTotal:{en:'Total MRP',hi:'कुल MRP'},
 discount:{en:'Discount',hi:'छूट'},subtotal:{en:'Subtotal',hi:'उप-योग'},free:{en:'FREE',hi:'मुफ़्त'},total:{en:'Total',hi:'कुल'},
 copyList:{en:'Copy cart list',hi:'कार्ट-सूची कॉपी करें'},
 copyListNote:{en:'This copies the list as text so you can find each item on the partner\'s site. Prices are indicative; the final price is on the partner\'s site.',hi:'इससे सूची टेक्स्ट के रूप में कॉपी होती है ताकि साझेदार की साइट पर प्रत्येक वस्तु मिल सके। मूल्य सांकेतिक हैं; अंतिम मूल्य साझेदार की साइट पर है।'},
 copyListBtn:{en:'Copy list',hi:'सूची कॉपी करें'},
 sortPop:{en:'Sort: Popularity',hi:'क्रम: लोकप्रियता'},sortLow:{en:'Price: Low to High',hi:'मूल्य: कम से अधिक'},
 sortHigh:{en:'Price: High to Low',hi:'मूल्य: अधिक से कम'},sortRating:{en:'Rating: High to Low',hi:'रेटिंग: अधिक से कम'},
 close:{en:'Close',hi:'बंद करें'}
};
function stT(k){return su(ST_UI[k]||{en:k,hi:k})}
function fmtRs(n){
 n=Number(n)||0;
 if(typeof dgVisitorRegion!=="function"||dgVisitorRegion()==="in")return '₹'+n.toLocaleString('en-IN');
 return '$'+Math.max(1,Math.round(n/85)).toLocaleString('en-US');
}
function fmtPriceRange(a,b){
 if(typeof dgVisitorRegion!=="function"||dgVisitorRegion()==="in")return '₹'+Number(a).toLocaleString('en-IN')+' – ₹'+Number(b).toLocaleString('en-IN');
 return '$'+Math.ceil(a/85)+' – $'+Math.floor(b/85);
}
function fmtPriceMin(a){
 if(typeof dgVisitorRegion!=="function"||dgVisitorRegion()==="in")return '₹'+Number(a).toLocaleString('en-IN')+'+';
 return '$'+Math.ceil(a/85)+'+';
}
function offPct(p){return Math.round((1-p.price/p.mrp)*100)}
function stars(r){var f=Math.round(r),s='';for(var i=1;i<=5;i++)s+=(i<=f?'★':'☆');return s}
function prodById(id){return PRODUCTS.filter(function(p){return p.id===id})[0]}
function toast(msg){var t=document.getElementById('stToast');t.textContent=msg;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove('show')},2600)}
/* Flipkart/Amazon-style flow (Sachait, 2026-12-15): Buy Now goes straight
   to the partner page where the real purchase happens; Add to Cart shows
   View Cart / Add more items; cart Buy confirms on the partner site. */
function dgHideCartToast(){var t=document.getElementById('stToast');if(t){t.classList.remove('show');clearTimeout(t._h)}}
function dgCartToast(p){var t=document.getElementById('stToast');if(!t)return;
 t.innerHTML='<span class="dgCartToastMsg">✓ '+esc(stT('added'))+': '+esc(lang==='hi'?p.hi:p.en)+' · '+esc(stT('cart'))+' ('+cartCount()+')</span>'
 +'<span class="dgCartToastBtns"><button type="button" class="dgViewCartBtn" onclick="dgViewCartFromToast()">'+esc(stT('viewCart'))+'</button>'
 +'<button type="button" class="dgAddMoreBtn" onclick="dgAddMoreFromToast()">'+esc(stT('addMore'))+'</button></span>';
 t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(dgHideCartToast,8000)}
function dgViewCartFromToast(){dgHideCartToast();closeDetail();openCart()}
function dgAddMoreFromToast(){dgHideCartToast();closeDetail();var el=document.getElementById('store');if(el)el.scrollIntoView({behavior:'smooth'})}
function downloadText(name,text){var b=new Blob([text],{type:'text/plain;charset=utf-8'});var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},400)}
function copyText(text,msg){function done(){toast(msg||stT('copied'))}
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(done,function(){fallback()})}else fallback();
 function fallback(){var ta=document.createElement('textarea');ta.value=text;document.body.appendChild(ta);ta.select();try{document.execCommand('copy')}catch(e){}ta.remove();done()}}
function shareText(title,text){if(navigator.share){navigator.share({title:title,text:text}).catch(function(){})}else copyText(text,stT('copied')+': '+title)}
function stCoverTile(p){var cols={books:'#7a3418'};return '<span class="st-coverTile" style="display:flex;background:linear-gradient(160deg,#5b3a1e,#173D2C)"><span class="g" aria-hidden="true">'+esc(p.glyph)+'</span><span class="t">'+esc(lang==='hi'?p.hi:p.en)+'</span><span class="p">THE DIVINE GURUKUL</span></span>'}
function stPhoto(p,cls){if(p.cat==='books')return stCoverTile(p);
 if(p.img)return '<img loading="lazy" decoding="async" src="'+p.img+'" alt="'+esc(p.en)+'" loading="lazy" decoding="async">';
 return '<span class="st-phTile '+(cls||'')+'"><span class="g" aria-hidden="true">'+esc(p.glyph)+'</span><small>'+esc(lang==='hi'?p.hi:p.en)+'</small></span>'}
/* Compact card (Sachait, 2026-12-16): photo, name, price only.
   Whole card opens the detail; partner/safety/notes/buttons live there. */
function stCardPhoto(p){
 if(p.img)return '<img loading="lazy" decoding="async" src="'+p.img+'" alt="'+esc(lang==='hi'?p.hi:p.en)+'">';
 return '<span class="st-phTile"><span class="g" aria-hidden="true">'+esc(p.glyph)+'</span></span>'}
function productCard(p){
 var name=lang==='hi'?p.hi:p.en;
 return '<button type="button" class="st-card st-cardBtn" onclick="openProduct(\''+p.id+'\')" aria-label="'+esc(name)+' · '+fmtRs(p.price)+'">'
 +'<span class="ph">'+stCardPhoto(p)+'</span>'
 +'<span class="st-body"><span class="st-title">'+esc(name)+'</span>'
 +'<span class="st-price">'+fmtRs(p.price)+'</span></span></button>';
}
function filteredProducts(){
 var list=PRODUCTS.filter(function(p){
  if(!dgSellable(p))return false;
  if(ST.cat==='wish'&&!ST.wish[p.id])return false;
  if(ST.cat!=='all'&&ST.cat!=='wish'&&p.cat!==ST.cat)return false;
  if(ST.q){var q=ST.q.toLowerCase();if((p.en+' '+p.hi+' '+p.desc.en+' '+p.desc.hi+' '+p.cat).toLowerCase().indexOf(q)<0)return false}
  if(ST.price!=='all'){var r=ST.price.split('-');if(p.price<+r[0]||p.price>+r[1])return false}
  if(ST.rating&&p.rating<ST.rating)return false;
  return true});
 if(ST.sort==='low')list.sort(function(a,b){return a.price-b.price});
 else if(ST.sort==='high')list.sort(function(a,b){return b.price-a.price});
 else if(ST.sort==='rating')list.sort(function(a,b){return b.rating-a.rating});
 else list.sort(function(a,b){return b.rc-a.rc});
 return list;
}
function renderStore(){
 var note=document.getElementById('storeNote');if(!note)return;
 note.textContent=stT('note');
 var search=document.getElementById('storeSearch');search.placeholder=stT('search');if(search.value!==ST.q)search.value=ST.q;
 document.getElementById('storeCartLbl').textContent=stT('cart');
 document.getElementById('dealsTitle').textContent=stT('deals');
 var sort=document.getElementById('storeSort');
 sort.innerHTML='<option value="pop">'+stT('sortPop')+'</option><option value="low">'+stT('sortLow')+'</option><option value="high">'+stT('sortHigh')+'</option><option value="rating">'+stT('sortRating')+'</option>';
 sort.value=ST.sort;
 document.getElementById('storeCats').innerHTML=ST_CATS.map(function(c){
  return '<button type="button" role="tab" aria-selected="'+(ST.cat===c.id)+'" class="st-cat'+(ST.cat===c.id?' on':'')+'" onclick="setStoreCat(\''+c.id+'\')">'
  +(c.img?'<img src="'+c.img+'" alt="" loading="lazy">':'<span class="g" aria-hidden="true">'+c.g+'</span>')
  +'<small>'+esc(su(c))+'</small></button>'}).join('');
 var deals=PRODUCTS.filter(dgSellable).slice().sort(function(a,b){return b.rc-a.rc}).slice(0,10);
 document.getElementById('storeDeals').innerHTML=deals.map(productCard).join('');
 var f=document.getElementById('storeFilters');
 var priceOpts=[['all',stT('allPrices')],['0-299',fmtPriceRange(0,299)],['300-699',fmtPriceRange(300,699)],['700-1199',fmtPriceRange(700,1199)],['1200-99999',fmtPriceMin(1200)]];
 f.innerHTML='<h4>'+stT('filters')+'</h4><h4>'+stT('category')+'</h4>'
  +ST_CATS.map(function(c){return '<label><input type="radio" name="stCatF" '+(ST.cat===c.id?'checked':'')+' onchange="setStoreCat(\''+c.id+'\')"> '+esc(su(c))+'</label>'}).join('')
  +'<h4>'+stT('price')+'</h4>'+priceOpts.map(function(o){return '<label><input type="radio" name="stPriceF" '+(ST.price===o[0]?'checked':'')+' onchange="setStorePrice(\''+o[0]+'\')"> '+o[1]+'</label>'}).join('')
  +'<h4>'+stT('rating')+'</h4>'+[0,4.5,4.7,4.8].map(function(r){return '<label><input type="radio" name="stRateF" '+(ST.rating===r?'checked':'')+' onchange="setStoreRating('+r+')"> '+(r?r+' ★ '+stT('andUp'):stT('allPrices').replace(/prices|मूल्य/i,''))+'</label>'}).join('')
  +'<p><button type="button" class="st-linkBtn" onclick="clearStoreFilters()">'+stT('clear')+'</button></p>';
 var list=filteredProducts();
 document.getElementById('storeGrid').innerHTML=list.map(productCard).join('');
 var anySellable=PRODUCTS.some(dgSellable);
 ['storeCats','storeFilters'].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display=anySellable?'':'none'});
 var dealsHead=document.querySelector('.st-dealsHead');if(dealsHead)dealsHead.style.display=anySellable?'':'none';
 var dealsRail=document.getElementById('storeDeals');if(dealsRail)dealsRail.style.display=anySellable?'':'none';
 var grid=document.getElementById('storeGrid');if(grid)grid.style.display=anySellable?'':'none';
 var empty=document.getElementById('storeEmpty');empty.hidden=!anySellable||list.length>0;empty.textContent=stT('noResults');
 updateCartBadge();tickDealTimer();
}
function setStoreCat(c){ST.cat=c;renderStore()}
function setStorePrice(v){ST.price=v;renderStore()}
function setStoreRating(r){ST.rating=r;renderStore()}
function clearStoreFilters(){ST.cat='all';ST.q='';ST.price='all';ST.rating=0;ST.sort='pop';renderStore()}
function tickDealTimer(){var el=document.getElementById('dealTimer');if(el)el.textContent=stT('endsIn');}
function toggleWish(id){ST.wish[id]=!ST.wish[id];if(!ST.wish[id])delete ST.wish[id];dgSaveCart();renderStore();if(ST.detail===id)openProduct(id,true)}
function cartCount(){var n=0;for(var k in ST.cart)n+=ST.cart[k].qty;return n}
function updateCartBadge(){var n=cartCount();
 ['storeCartBadge','bottomCartBadge'].forEach(function(id){var b=document.getElementById(id);if(b){b.textContent=n;b.hidden=n===0}})}
function cartKey(id,variant){return id+'|'+(variant||'')}
function addToCart(id,variant,qty){var p=prodById(id);if(!dgSellable(p))return;
 var v=variant||(p.vars?p.vars[2]:'');var k=cartKey(id,v);
 if(!ST.cart[k])ST.cart[k]={id:id,variant:v,qty:0,partner:p.partner,url:p.url};
 ST.cart[k].partner=p.partner;ST.cart[k].url=p.url;
 ST.cart[k].qty+=qty||1;dgSaveCart();updateCartBadge();dgCartToast(p)}
function addAndOpenCart(id){addToCart(id,'',1);openCart()}
function openProduct(id,keep){var p=prodById(id);if(!dgSellable(p))return;
 if(!keep||ST.detail!==id){ST.detailVar=p.vars?p.vars[2]:'';ST.detailQty=1;ST.detailImg=0;ST.detailView='photo'}
 ST.detail=id;
 var img=p.imgs[ST.detailImg]||p.img;
 var related=PRODUCTS.filter(function(x){return dgSellable(x)&&x.cat===p.cat&&x.id!==p.id}).slice(0,4);
 var catObj=ST_CATS.filter(function(c){return c.id===p.cat})[0];
 var name=lang==='hi'?p.hi:p.en, otherName=lang==='hi'?p.en:p.hi;
 var safety=p.cat==='essentials'?(lang==='hi'?'सुरक्षा लेबल · चिकित्सा दावा नहीं':'Safety labelling · no medical claims')
  :p.cat==='plants'?(lang==='hi'?'जीवित पौधा':'Living plant')
  :p.cat==='books'?(lang==='hi'?'मुद्रित ग्रन्थ':'Printed granth'):'';
 /* Main viewer content first (Sachait, 2026-12-16): large photo, name,
    price, Buy Now + Add to Cart. Everything else sits below. */
 var html='<button class="closeX" onclick="closeDetail()" aria-label="'+stT('close')+'">✕</button>'
 +'<div class="st-detailGrid"><div>'
 +(img?'<img loading="lazy" decoding="async" class="st-mainImg" src="'+img+'" alt="'+esc(name)+'">'
      :'<div style="height:340px;border-radius:16px;overflow:hidden"><span class="st-phTile" style="height:340px"><span class="g">'+esc(p.glyph)+'</span></span></div>')
 +'</div><div>'
 +'<h3 style="font-family:Cormorant Garamond,serif;font-size:2rem;line-height:1.2;margin:2px 0 6px">'+esc(name)+'</h3>'
 +'<p class="st-priceRow" style="margin:0 0 14px"><span class="st-price" style="font-size:1.9rem">'+fmtRs(p.price)+'</span></p>'
 +(p.vars?'<b>'+esc(lang==='hi'?p.vars[1]:p.vars[0])+'</b><div class="st-varRow">'+p.vars.slice(2).map(function(o){return '<button type="button" class="st-var'+(ST.detailVar===o?' on':'')+'" onclick="setDetailVar(\''+esc(o)+'\')">'+esc(o)+'</button>'}).join('')+'</div>':'')
 +'<div class="st-actions st-detailActions"><a class="st-buy" href="'+esc(p.url)+'" target="_blank" rel="sponsored nofollow noopener">'+stT('buy')+' · '+esc(dgPartnerName(p.partner))+' ↗</a>'
 +'<button type="button" class="st-add" onclick="addToCart(\''+p.id+'\',ST.detailVar,ST.detailQty)">'+stT('addCart')+'</button></div>'
 +'<p style="margin:14px 0 0"><b>'+stT('qty')+':</b> <span class="st-qty"><button type="button" onclick="setDetailQty(-1)" aria-label="Less">−</button><b>'+ST.detailQty+'</b><button type="button" onclick="setDetailQty(1)" aria-label="More">+</button></span>'
 +' <button type="button" class="tab" onclick="toggleWish(\''+p.id+'\')" aria-label="Wishlist">'+(ST.wish[p.id]?'♥':'♡')+'</button>'
 +' <button type="button" class="tab" onclick="shareProduct(\''+p.id+'\')">'+stT('share')+'</button></p>'
 +'</div></div>'
 +'<div class="st-detailMore">'
 +'<p class="st-hi" style="font-size:1rem;margin:0 0 8px">'+esc(otherName)+'</p>'
 +'<p class="dg45Badges"><span class="dg45Badge">'+esc(dgPartnerName(p.partner))+'</span>'
 +(safety?'<span class="dg45Badge'+(p.cat==='essentials'?' warn':'')+'">'+esc(safety)+'</span>':'')
 +'<span class="dg45Badge">'+esc(su(catObj))+'</span></p>'
 +'<p>'+esc(su(p.desc))+'</p>'
 +'<h4>'+stT('highlights')+'</h4><p>'+esc(su(p.hl))+'</p>'
 +'<p class="st-del">'+stT('sampleTag')+' · '+stT('catalogueTag')+'</p>'
 +'<p class="dgFkDisc">'+esc(dgPartnerDisclosure(dgPartnerName(p.partner)))+'</p>'
 +'</div>'
+'<div class="st-stickyBar"><button type="button" class="st-add" onclick="addToCart(\''+p.id+'\',ST.detailVar,ST.detailQty)">'+stT('addCart')+' · '+fmtRs(p.price)+'</button><a class="st-buy" href="'+esc(p.url)+'" target="_blank" rel="sponsored nofollow noopener">'+stT('buy')+' · '+esc(dgPartnerName(p.partner))+' ↗</a></div>'
 +(related.length?'<h3 style="font-family:Cormorant Garamond,serif;font-size:1.6rem;margin:26px 0 4px">'+stT('related')+'</h3><div class="st-related">'+related.map(productCard).join('')+'</div>':'');
 document.getElementById('stDetailSheet').innerHTML=html;
 document.getElementById('stDetail').classList.add('open');
 document.getElementById('stDetail').scrollTop=0;
}
function setDetailVar(v){ST.detailVar=v;openProduct(ST.detail,true)}
function setDetailQty(d){ST.detailQty=Math.max(1,Math.min(20,ST.detailQty+d));openProduct(ST.detail,true)}
function setDetailImg(i){ST.detailImg=i;openProduct(ST.detail,true)}
function setDetailView(v){ST.detailView=v;openProduct(ST.detail,true)}
function addDetailAndOpenCart(){addToCart(ST.detail,ST.detailVar,ST.detailQty);closeDetail();openCart()}
function shareProduct(id){var p=prodById(id);shareText(p.en,p.en+' · '+p.hi+' · '+fmtRs(p.price)+' — Divine Gurukul Store: '+p.url)}
function closeDetail(){document.getElementById('stDetail').classList.remove('open');ST.detail=null}
/* Cart: persisted on this device; grouped by partner. At payment time
   each group is confirmed on that partner's own site — no payment or
   order confirmation happens on the Gurukul (ChatGPT advice, 2026-12-15). */
var DG_CART_KEY='dgStoreCartV1';
function dgSaveCart(){try{localStorage.setItem(DG_CART_KEY,JSON.stringify({cart:ST.cart,wish:ST.wish,later:ST.later}))}catch(e){}}
function dgLoadCart(){try{
 var raw=localStorage.getItem(DG_CART_KEY);if(!raw)return;
 var data=JSON.parse(raw)||{};
 ['cart','later'].forEach(function(bucket){
  var src=data[bucket]||{};ST[bucket]={};
  Object.keys(src).forEach(function(k){var line=src[k];
   if(line&&prodById(line.id)&&line.qty>0)ST[bucket][k]={id:line.id,variant:line.variant||'',qty:Math.min(20,line.qty),partner:line.partner||'',url:line.url||''}});});
 ST.wish={};Object.keys(data.wish||{}).forEach(function(id){if(prodById(id))ST.wish[id]=true});
}catch(e){}}
dgLoadCart();
function cartTotals(){var mrp=0,sub=0;for(var k in ST.cart){var p=prodById(ST.cart[k].id);if(!p)continue;mrp+=p.mrp*ST.cart[k].qty;sub+=p.price*ST.cart[k].qty}
 return{mrp:mrp,sub:sub,discount:mrp-sub,total:sub}}
function dgLinePartner(line){var p=prodById(line.id);return line.partner||(p?p.partner:'')||''}
function dgLineUrl(line){var p=prodById(line.id);return line.url||(p?p.url:'')||''}
function dgCartGroups(){var groups={},order=[];
 Object.keys(ST.cart).forEach(function(k){var key=dgLinePartner(ST.cart[k])||'partner';
  if(!groups[key]){groups[key]=[];order.push(key)}groups[key].push(k)});
 return order.map(function(key){return{key:key,keys:groups[key]}})}
function cartLineHTML(k,line,later){var p=prodById(line.id);if(!p)return '';
 return '<div class="st-line">'+(p.cat!=='books'&&p.img?'<img loading="lazy" decoding="async" src="'+p.img+'" alt="'+esc(lang==='hi'?p.hi:p.en)+'">':'<span class="g">'+esc(p.glyph)+'</span>')
 +'<div style="flex:1"><b>'+esc(lang==='hi'?p.hi:p.en)+'</b><br><span class="st-hi">'+esc(lang==='hi'?p.en:p.hi)+(line.variant?' · '+esc(line.variant):'')+'</span>'
 +'<br><span class="st-price" style="font-size:1.05rem">'+fmtRs(p.price*line.qty)+'</span> <span class="st-del">'+stT('sampleTag')+'</span>'
 +(later?'<br><button type="button" class="st-linkBtn" onclick="moveToCart(\''+k+'\')">'+stT('moveCart')+'</button> <button type="button" class="st-linkBtn" onclick="removeLater(\''+k+'\')">'+stT('remove')+'</button>'
 :'<br><span class="st-qty"><button type="button" onclick="changeQty(\''+k+'\',-1)" aria-label="Less">−</button><b>'+line.qty+'</b><button type="button" onclick="changeQty(\''+k+'\',1)" aria-label="More">+</button></span> '
 +'<button type="button" class="st-linkBtn" onclick="saveForLater(\''+k+'\')">'+stT('saveLater')+'</button>'
 +'<button type="button" class="st-linkBtn" onclick="removeLine(\''+k+'\')">'+stT('remove')+'</button>'
 +(dgLineUrl(line)?'<br><a class="st-buy dgLineBuyBtn" style="display:inline-block;margin-top:6px;padding:7px 16px" href="'+esc(dgLineUrl(line))+'" target="_blank" rel="sponsored nofollow noopener">'
   +(lang==='hi'?dgPartnerName(dgLinePartner(line))+' पर यह खरीदें ↗':'Buy this on '+dgPartnerName(dgLinePartner(line))+' ↗')+'</a>':''))
 +'</div></div>'}
function dgPartnerDisclosure(name){
 return lang==='hi'
  ? 'ऑर्डर, भुगतान व डिलीवरी '+name+' की साइट पर पुष्ट होगी। यहाँ का मूल्य सांकेतिक है; अंतिम मूल्य वहीं देखें। यह एफिलिएट लिंक है — आपको बिना किसी अतिरिक्त मूल्य के हमें छोटा कमीशन मिल सकता है, आपका मूल्य वही रहता है।'
  : 'Your order, payment and delivery are confirmed on '+name+'. Prices here are indicative; please check the final price there. This is an affiliate link — we may earn a small commission at no extra cost to you, and the price you pay stays the same.'}
function renderCart(){var d=document.getElementById('stCartDrawer');var keys=Object.keys(ST.cart);var laterKeys=Object.keys(ST.later);
 var html='<button class="closeX" onclick="closeCart()" aria-label="'+stT('close')+'">✕</button>'
 +'<h3 style="font-family:Cormorant Garamond,serif;font-size:1.9rem;margin:4px 0 10px">🛒 '+stT('cartListTitle')+' ('+cartCount()+')</h3>';
 if(!keys.length)html+='<p>'+stT('emptyCart')+'</p>';
 else{
  dgCartGroups().forEach(function(g){
   var name=dgPartnerName(g.key);
   var sub=g.keys.reduce(function(sum,k){var p=prodById(ST.cart[k].id);return sum+(p?p.price*ST.cart[k].qty:0)},0);
   html+='<div class="dgCartGroup" data-partner="'+esc(g.key)+'"><h4 style="margin:18px 0 4px">'
    +(lang==='hi'?'यहाँ से ऑर्डर: ':'Order from: ')+esc(name)+'</h4>'
    +g.keys.map(function(k){return cartLineHTML(k,ST.cart[k],false)}).join('')
    +'<div class="st-break"><div class="tot"><span>'+(lang==='hi'?'उप-योग (सांकेतिक)':'Subtotal (indicative)')+'</span><span>'+fmtRs(sub)+'</span></div></div>'
    +'<p class="dgFkDisc">'+(lang==='hi'?'हर वस्तु के "यह खरीदें" बटन से उसी वस्तु का पृष्ठ खुलेगा — '+name+' पर फिर से खोजना नहीं पड़ेगा।':'Each item\'s "Buy this" button opens that exact product page — you will not have to search for it again on '+name+'.')+'</p>'
    +'<p><button type="button" class="st-linkBtn" onclick="copyPartnerList(\''+esc(g.key)+'\')">'+(lang==='hi'?'इस साझेदार की सूची कॉपी करें':'Copy list for this partner')+'</button></p>'
    +'<p class="dgFkDisc">'+esc(dgPartnerDisclosure(name))+'</p></div>';
  });
  html+='<p style="text-align:center;margin:16px 0 4px"><button type="button" class="st-add dgAddMoreCartBtn" style="padding:10px 22px" onclick="closeCart();dgAddMoreFromToast()">'+esc(stT('addMore'))+'</button></p>'
  +'<div id="stCartList"></div>';
 }
 if(laterKeys.length)html+='<h4 style="margin:22px 0 4px">'+stT('savedLater')+'</h4>'+laterKeys.map(function(k){return cartLineHTML(k,ST.later[k],true)}).join('');
 d.innerHTML=html;updateCartBadge();
}
function openCart(){dgHideCartToast();renderCart();document.getElementById('stCartWrap').classList.add('open')}
function closeCart(){document.getElementById('stCartWrap').classList.remove('open')}
function changeQty(k,d){if(!ST.cart[k])return;ST.cart[k].qty+=d;if(ST.cart[k].qty<1)delete ST.cart[k];dgSaveCart();renderCart()}
function removeLine(k){delete ST.cart[k];dgSaveCart();renderCart()}
function saveForLater(k){ST.later[k]=ST.cart[k];delete ST.cart[k];dgSaveCart();renderCart();toast(stT('savedLater'))}
function moveToCart(k){ST.cart[k]=ST.later[k];delete ST.later[k];dgSaveCart();renderCart()}
function removeLater(k){delete ST.later[k];dgSaveCart();renderCart()}
function cartListText(partnerKey){var lines=['Divine Gurukul — Cart / कार्ट',''];var sub=0;var i=0;
 Object.keys(ST.cart).forEach(function(k){var line=ST.cart[k],p=prodById(line.id);if(!p)return;
  if(partnerKey&&dgLinePartner(line)!==partnerKey)return;
  i++;sub+=p.price*line.qty;
  lines.push(i+'. '+p.en+' ('+p.hi+')'+(line.variant?' — '+line.variant:'')+' × '+line.qty+' = '+fmtRs(p.price*line.qty)
   +(dgLinePartner(line)?' ['+dgPartnerName(dgLinePartner(line))+']':'')
   +(dgLineUrl(line)?'\n   '+dgLineUrl(line):''))});
 lines.push('',(lang==='hi'?'उप-योग (सांकेतिक): ':'Subtotal (indicative): ')+fmtRs(sub),
 'Order, payment and delivery are confirmed on the partner site; final price there. / ऑर्डर, भुगतान व डिलीवरी साझेदार साइट पर पुष्ट होगी; अंतिम मूल्य वहीं।');
 return lines.join('\n')}
function copyPartnerList(key){copyText(cartListText(key),stT('copied'))}
function showCartList(){var box=document.getElementById('stCartList');if(!box)return;
 box.innerHTML='<div class="st-note">'+stT('copyListNote')+'</div>'
 +'<textarea class="st-cartListText" id="stCartListText" readonly>'+esc(cartListText())+'</textarea>'
 +'<p><button type="button" class="cta" onclick="copyText(document.getElementById(\'stCartListText\').value)">'+stT('copyListBtn')+'</button></p>';
 box.scrollIntoView({behavior:'smooth',block:'nearest'})}
document.addEventListener('DOMContentLoaded',function(){
 var search=document.getElementById('storeSearch'),sug=document.getElementById('storeSuggest');
 if(search){search.addEventListener('input',function(){ST.q=search.value.trim();
   if(ST.q.length<2){sug.hidden=true;renderStore();return}
   var q=ST.q.toLowerCase();
   var hits=PRODUCTS.filter(function(p){return dgSellable(p)&&(p.en+' '+p.hi).toLowerCase().indexOf(q)>=0}).slice(0,6);
   sug.innerHTML=hits.map(function(p){return '<button type="button" onclick="openProduct(\''+p.id+'\');document.getElementById(\'storeSuggest\').hidden=true">'
    +(p.cat!=='books'&&p.img?'<img loading="lazy" decoding="async" src="'+p.img+'" alt="'+esc(lang==='hi'?p.hi:p.en)+'">':'<span style="width:40px;text-align:center">'+esc(p.glyph)+'</span>')
    +'<span>'+esc(lang==='hi'?p.hi:p.en)+'<br><small>'+esc(lang==='hi'?p.en:p.hi)+' · '+fmtRs(p.price)+' · '+esc(dgPartnerName(p.partner))+'</small></span></button>'}).join('');
   sug.hidden=!hits.length;renderStore();});
  search.addEventListener('blur',function(){setTimeout(function(){sug.hidden=true},250)});}
 var sort=document.getElementById('storeSort');
 if(sort)sort.addEventListener('change',function(){ST.sort=sort.value;renderStore()});
 var wrap=document.getElementById('stCartWrap');
 if(wrap)wrap.addEventListener('click',function(e){if(e.target===wrap)closeCart()});
 var det=document.getElementById('stDetail');
 if(det)det.addEventListener('click',function(e){if(e.target===det)closeDetail()});
 document.addEventListener('keydown',function(e){if(e.key==='Escape'){closeCart();closeDetail()}});
 updateCartBadge();
});

function buildCredits(){
 var seen={},items=[];
 function push(subject,p){if(!p||!p.lic||!/^CC BY/.test(p.lic))return;
  var key=p.page+'|'+p.lic;if(seen[key])return;seen[key]=1;
  items.push({subject:subject,lic:p.lic,page:p.page})}
 if(typeof HERB_PHOTOS!=='undefined')for(var h in HERB_PHOTOS)HERB_PHOTOS[h].forEach(function(p){push(h,p)});
 if(typeof HERB_VIDEOS!=='undefined')for(var v in HERB_VIDEOS)push(v+' (video)',HERB_VIDEOS[v]);
 if(typeof SITE_PHOTOS!=='undefined')for(var k in SITE_PHOTOS)push(k.replace(/-/g,' '),SITE_PHOTOS[k]);
 items.sort(function(a,b){return a.subject<b.subject?-1:1});
 var ul=document.getElementById('creditsList');if(!ul)return;
 ul.innerHTML=items.map(function(x){return '<li><b>'+esc(x.subject)+'</b> — '+esc(x.lic)
  +' · <a href="'+esc(x.page)+'" target="_blank" rel="noopener">Wikimedia Commons source</a></li>'}).join('');
}
function toggleCredits(){var s=document.getElementById('photoCredits');if(!s)return;
 s.hidden=!s.hidden;if(!s.hidden)s.scrollIntoView({behavior:'smooth'})}

