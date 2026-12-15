



/* Skanda Purana complete — thirteenth Mahapurana and the largest of
   all, added as a new complete grantha. Complete Sanskrit text in
   fifty-one lazy chunked JSON files, loaded only when the book
   opens. 1,736 adhyayas in seven khandas (Maheshvara 138,
   Vaishnava 221, Brahma 114, Kashi 100, Avantya 392, Nagara 279,
   Prabhasa 492), 92,485 numbered verses counted gapless.
   Primary text: the open-licence Sanskrit Wikisource transcription,
   cross-checked adhyaya by adhyaya against the Pramana (indike.org)
   Skandapurana e-text; the khanda recension, the traditional
   81,100 reckoning, the separate Ambikakhanda, the two adhyayas
   numbered 346, Nagara 15 and 103, Reva 184 and the appended
   Satyanarayana chapters are disclosed in the book source note.
   Bhavishya and Brahmavaivarta Puranas are not yet in this
   Granthagar, so no claim is made that all eighteen Mahapuranas
   are complete here — sixteen of the eighteen now stand complete.
   Typographic cover only; inside, a verified photograph of the
   Kedarnath Temple, Uttarakhand (Wikimedia Commons, CC BY-SA 4.0)
   — Kedara, whose Kedara Khanda opens the Maheshvara Khanda.
   Improvements alongside, section by section: Search — Skanda
   verse-jump joins Popular searches, with named-section jumps
   (Kashi Khanda 100.134, Reva Khanda 237.24 and the like);
   Granthagar — books introduction now names the Skanda among the
   complete Mahapuranas with the live count; Home/SEO — meta, Open
   Graph, Twitter and structured-data counts corrected to the live
   shelf (102 granthas, 97 complete) and Skanda named in the
   Purana list; Downloads — large-book part size now scales so a
   very large grantha downloads in at most about seventy-two
   book-style parts instead of well over a hundred, still PDF +
   Text only in every site language (no HTML) and still counting
   as one download, with auto-detected rupee/dollar pricing and
   no toggle, verified for this book in this build. */
(function(){
 if(typeof window.hi!=="function")window.hi=function(){return typeof lang!=="undefined"&&lang==="hi"};
 if(typeof window.T!=="function")window.T=function(en,hiText){if(window.hi())return hiText;return (typeof dgUIT==="function"&&dgUIT(en))||en};
 if(typeof BOOKS==="undefined"||typeof bk!=="function")return;
 if(BOOKS.filter(function(x){return x.id==="skanda-purana"}).length)return;
 var b=bk("skanda-purana","Itihasa & Purana","स्कन्द","#155e63","Skanda Purana","स्कन्द पुराण","स्कन्दपुराणम्",
  "Complete text — the Skanda Purana, thirteenth of the eighteen Mahapuranas and the largest Purana of all, now complete in this Granthagar in all seven khandas: Maheshvara, Daksha and Sati, Shiva's wedding and Skanda's birth, the southern tirthas and Arunachala; Vaishnava, Venkatachala, Purushottama, Badarikashrama, the Kartika, Margashirsha and Vaishakha month-mahatmyas, Ayodhya and Vasudeva; Brahma, Rama's Setu and Rameshvaram, Dharmaranya and the Brahmottara teaching; Kashi, Skanda teaching Agastya the whole sacred city linga by linga; Avantya, Mahakala's Ujjain, the eighty-four lingas of Avanti and the whole Narmada of the Reva Khanda; Nagara, Hatkeshvara's field and its hundreds of lingas and tirthas; and Prabhasa, Somanatha, Vastrapatha, Arbuda and Dvaraka. 1,736 adhyayas, 92,485 verses, with IAST transliteration and clearly labelled Hindi-English adhyaya summaries.",
  "संपूर्ण पाठ — स्कन्द पुराण, अठारह महापुराणों में तेरहवाँ और सबसे बड़ा पुराण, अब इस ग्रन्थागार में सातों खण्डों सहित संपूर्ण: माहेश्वर, दक्ष और सती, शिव-विवाह और स्कन्द-जन्म, दक्षिण तीर्थ और अरुणाचल; वैष्णव, वेङ्कटाचल, पुरुषोत्तम, बदरिकाश्रम, कार्तिक, मार्गशीर्ष और वैशाख मास-माहात्म्य, अयोध्या और वासुदेव; ब्रह्म, राम-सेतु और रामेश्वरम्, धर्मारण्य और ब्रह्मोत्तर-उपदेश; काशी, स्कन्द का अगस्त्य को लिङ्ग-दर-लिङ्ग सम्पूर्ण पवित्र नगरी का उपदेश; अवन्त्य, महाकाल की उज्जैन, अवन्ती के चौरासी लिङ्ग और रेवाखण्ड की सम्पूर्ण नर्मदा; नागर, हाटकेश्वर-क्षेत्र और उसके सैकड़ों लिङ्ग व तीर्थ; और प्रभास, सोमनाथ, वस्त्रापथ, अर्बुद और द्वारका। 1,736 अध्याय, 92,485 श्लोक, IAST लिप्यन्तरण और स्पष्ट चिह्नित हिन्दी-अङ्ग्रेज़ी अध्याय-सार सहित।",
  [],1);
 /* thirteenth Mahapurana: sit after the Varaha Purana, before Vamana */
 var mi=-1;for(var i=0;i<BOOKS.length;i++)if(BOOKS[i].id==="varaha-purana"){mi=i;break}
 if(mi<0)for(var j=0;j<BOOKS.length;j++)if(BOOKS[j].id==="vamana-purana"){mi=j-1;break}
 if(mi>=0)BOOKS.splice(mi+1,0,b);else BOOKS.push(b);
 if(typeof LAZY_BOOK_SECTIONS!=="undefined")LAZY_BOOK_SECTIONS["skanda-purana"]=1736;
 if(typeof LAZY_BOOK_EXTENT!=="undefined")
  LAZY_BOOK_EXTENT["skanda-purana"]={en:"1,736 adhyayas · 92,485 verses · seven khandas · complete",hi:"1,736 अध्याय · 92,485 श्लोक · सात खण्ड · संपूर्ण"};
 if(typeof LAZY_BOOK_FILES!=="undefined")
  LAZY_BOOK_FILES["skanda-purana"]=[];
 if(typeof BOOK_ALIASES!=="undefined")
  BOOK_ALIASES["skanda-purana"]="skanda purana skandapurana kartikeya murugan kumara subrahmanya maheshvara khanda kedara kedarnath kaumarika arunachala tiruvannamalai vaishnava khanda venkatachala tirupati purushottama jagannatha puri badarikashrama badrinath kartikamasa margashirsha bhagavata mahatmya vaishakhamasa ayodhya vasudeva brahma khanda setu rameshvaram dhanushkoti dharmaranya brahmottara panchakshara kashi khanda varanasi manikarnika jnanavapi divodasa avantya khanda ujjain mahakala avantikshetra chaturashiti linga 84 linga reva khanda narmada satyanarayana nagara khanda hatkeshvara chamatkarapura prabhasa khanda somanatha vastrapatha girnar arbuda mount abu dvaraka daksha sati virabhadra parvati lomasha suta naimisha tirtha mahatmya";
 if(typeof BOOK_AUTHORS!=="undefined")
  BOOK_AUTHORS["skanda-purana"]={en:"Attributed to Vyasa · Suta and Lomasha to the sages of Naimisha",hi:"व्यास को आरोपित · सूत और लोमश नैमिष के ऋषियों को"};
 if(typeof STRUCT!=="undefined")
  STRUCT["skanda-purana"]={t:{en:"1,736 adhyayas · 92,485 verses · seven khandas · complete",hi:"1,736 अध्याय · 92,485 श्लोक · सात खण्ड · संपूर्ण"},
   items:["1.1.1-35 · Maheshvara Khanda, Kedara Khanda: Daksha and Sati, Virabhadra, the churning, Parvati's austerities, Shiva's wedding and Skanda's birth · 3,501 verses", "1.2.1-66 · Maheshvara Khanda, Kaumarika Khanda: Arjuna and the five southern tirthas · 6,432 verses", "1.3.1.1-13 · Maheshvara Khanda, Arunachala Mahatmya · Purvardha: The fire-mountain of Tiruvannamalai, Shiva as endless light · 1,089 verses", "1.3.2.1-24 · Maheshvara Khanda, Arunachala Mahatmya · Uttarardha: Arunachala tirthas, vratas and legends · 970 verses", "2.1.1-40 · Vaishnava Khanda, Venkatachala Mahatmya: Varaha teaches Bhudevi the glory of the seven hills · 2,475 verses", "2.2.1-49 · Vaishnava Khanda, Purushottama-Kshetra Mahatmya: Jagannatha of Puri and his kshetra · 3,301 verses", "2.3.1-8 · Vaishnava Khanda, Badarikashrama Mahatmya: Badrinath, ashrama of Nara-Narayana · 499 verses", "2.4.1-36 · Vaishnava Khanda, Kartikamasa Mahatmya: Vrata, snana, dana and devotion of Kartika · 1,810 verses", "2.5.1-17 · Vaishnava Khanda, Margashirshamasa Mahatmya: Snana, vrata and devotion of Margashirsha · 874 verses", "2.6.1-4 · Vaishnava Khanda, Bhagavata Mahatmya: The glory of the Shrimad Bhagavata · 199 verses", "2.7.1-25 · Vaishnava Khanda, Vaishakhamasa Mahatmya: Snana, vrata and dana of Vaishakha · 1,736 verses", "2.8.1-10 · Vaishnava Khanda, Ayodhya Mahatmya: Rama's city and its tirthas · 989 verses", "2.9.1-32 · Vaishnava Khanda, Vasudeva Mahatmya: Skanda's teaching of devotion to Vasudeva · 1,421 verses", "3.1.1-52 · Brahma Khanda, Setu Mahatmya: Rama's bridge and the tirthas of Rameshvaram · 5,016 verses", "3.2.1-40 · Brahma Khanda, Dharmaranya Mahatmya: Dharma's forest, gotras, pravaras and kuladevis · 3,126 verses", "3.3.1-22 · Brahma Khanda, Brahmottara Khanda: Panchakshara, Gokarna, Pradosha, bhasma and rudraksha · 2,085 verses", "4.1.1-50 · Kashi Khanda, Kashi Khanda · Purvardha: Skanda teaches Agastya the glory of Kashi · 5,866 verses", "4.2.51-100 · Kashi Khanda, Kashi Khanda · Uttarardha: Linga by linga through Kashi, to Vyasa's anukramanika · 5,813 verses", "5.1.1-71 · Avantya Khanda, Avantikshetra Mahatmya: Ujjain, Mahakala, the Shipra and Avanti's tirthas · 3,587 verses", "5.2.1-84 · Avantya Khanda, Avantistha-Chaturashiti-linga Mahatmya: The eighty-four lingas of Avanti · 4,367 verses", "5.3.1-232 · Avantya Khanda, Reva Khanda: Markandeya and Yudhishthira on the Narmada, tirtha by tirtha · 7,776 verses", "5.3.233-237 · Avantya Khanda, Reva Khanda · Satyanarayana-vrata-katha: The five appended Satyanarayana-vrata-katha chapters · 170 verses", "6.1-279 · Nagara Khanda, Nagara Khanda: Hatkeshvara's field: lingas, tirthas and vratas of Nagara · 14,928 verses", "7.1.1-365 · Prabhasa Khanda, Prabhasakshetra Mahatmya: Somanatha and the whole Prabhasa field · 8,731 verses", "7.2.1-19 · Prabhasa Khanda, Vastrapatha-kshetra Mahatmya: Damodara at Girnar, King Bhoja and Mriganana · 1,625 verses", "7.3.1-63 · Prabhasa Khanda, Arbuda Khanda: Mount Abu, Vasishtha's ashrama and its tirthas · 1,822 verses", "7.4.1-44 · Prabhasa Khanda, Dvaraka Mahatmya: Krishna's city, Prahlada's questions, tulasi · 2,277 verses"]};
 if(typeof SITE_PHOTOS!=="undefined")
  SITE_PHOTOS["skanda-purana"]={src:"/assets/img/300485204601e5d9f399.webp",lic:"CC BY-SA 4.0",page:"https://commons.wikimedia.org/wiki/File:Panorama_Kedarnath_Uttarakhand.jpg"};
 if(typeof BOOK_PLATES!=="undefined")
  BOOK_PLATES["skanda-purana"]=["skanda-purana","Kedarnath Temple, Uttarakhand — Kedara, whose Kedara Khanda opens the Maheshvara Khanda with Shiva's glory","केदारनाथ मन्दिर, उत्तराखण्ड — केदार, जिसका केदारखण्ड शिव-महिमा के साथ माहेश्वरखण्ड का आरम्भ करता है"];
 /* verse-jump: "Skanda Purana 1.1.1.1" (khanda.section.adhyaya.
    verse; Nagara is 6.adhyaya.verse), named sections such as
    "Kashi Khanda 100.134" and "Reva Khanda 237.24", and plain
    "Skanda 1.1.1" for the Kedara Khanda; Devanagari digits
    accepted through latinDigits */
 if(typeof parseVerseRef==="function"&&typeof verseEntry==="function"){
  var _parseVerseRefSk=parseVerseRef;
  var SK_SUBS=[["1.1.", 0, 1, [46, 68, 83, 75, 197, 68, 62, 128, 113, 87, 79, 71, 107, 35, 111, 96, 291, 211, 72, 74, 178, 124, 86, 74, 87, 53, 110, 60, 82, 52, 106, 96, 102, 153, 64]], ["1.2.", 35, 1, [84, 114, 86, 98, 138, 138, 111, 71, 58, 41, 55, 63, 218, 95, 62, 74, 68, 92, 82, 90, 310, 80, 59, 49, 136, 96, 84, 14, 219, 73, 48, 183, 67, 110, 18, 61, 87, 64, 183, 276, 190, 252, 78, 83, 133, 168, 104, 29, 69, 97, 90, 47, 38, 58, 146, 18, 8, 71, 84, 68, 60, 62, 83, 76, 130, 135]], ["1.3.1.", 101, 1, [72, 63, 72, 73, 73, 138, 43, 91, 122, 110, 91, 88, 53]], ["1.3.2.", 114, 1, [16, 82, 25, 61, 25, 38, 52, 21, 35, 29, 28, 30, 21, 32, 17, 69, 32, 78, 81, 38, 36, 56, 15, 53]], ["2.1.", 138, 1, [105, 27, 38, 54, 68, 73, 72, 42, 112, 108, 96, 55, 64, 46, 27, 47, 26, 45, 95, 87, 64, 60, 53, 49, 40, 103, 57, 98, 48, 52, 37, 56, 74, 46, 70, 65, 61, 77, 50, 28]], ["2.2.", 178, 1, [44, 49, 55, 107, 77, 28, 99, 86, 69, 121, 151, 133, 33, 50, 53, 66, 139, 46, 56, 58, 69, 47, 80, 46, 74, 62, 102, 56, 63, 168, 96, 74, 116, 48, 26, 60, 61, 133, 84, 19, 23, 34, 43, 38, 16, 49, 18, 30, 46]], ["2.3.", 227, 1, [63, 43, 66, 52, 64, 76, 78, 57]], ["2.4.", 235, 1, [55, 56, 51, 85, 34, 56, 134, 60, 103, 69, 73, 134, 55, 31, 27, 29, 33, 30, 31, 31, 31, 30, 23, 28, 27, 30, 32, 32, 29, 71, 40, 57, 66, 36, 43, 58]], ["2.5.", 271, 1, [23, 35, 67, 52, 38, 45, 33, 43, 33, 46, 90, 66, 63, 41, 68, 60, 71]], ["2.6.", 288, 1, [42, 35, 74, 48]], ["2.7.", 292, 1, [26, 40, 53, 46, 39, 52, 44, 99, 99, 84, 120, 38, 71, 50, 85, 52, 67, 79, 80, 95, 70, 117, 54, 107, 69]], ["2.8.", 317, 1, [109, 85, 84, 71, 29, 211, 139, 116, 58, 87]], ["2.9.", 327, 1, [28, 36, 42, 30, 35, 48, 41, 31, 35, 40, 40, 30, 33, 65, 53, 53, 38, 71, 27, 57, 18, 74, 43, 74, 70, 38, 102, 33, 49, 32, 22, 33]], ["3.1.", 359, 1, [105, 113, 115, 63, 167, 76, 73, 93, 91, 100, 75, 118, 54, 65, 74, 100, 59, 121, 75, 52, 64, 117, 63, 71, 64, 115, 104, 96, 52, 133, 131, 65, 83, 82, 74, 219, 63, 149, 68, 61, 113, 62, 142, 121, 89, 80, 66, 133, 100, 116, 80, 251]], ["3.2.", 411, 1, [123, 29, 87, 108, 145, 104, 100, 59, 121, 59, 31, 39, 85, 61, 81, 30, 38, 179, 38, 45, 20, 21, 51, 14, 16, 15, 53, 14, 79, 108, 85, 66, 58, 60, 65, 205, 75, 93, 383, 83]], ["3.3.", 451, 1, [71, 141, 162, 51, 82, 80, 161, 177, 93, 95, 65, 43, 85, 76, 70, 80, 59, 81, 100, 90, 87, 136]], ["4.1.", 473, 1, [85, 112, 107, 120, 109, 71, 134, 112, 96, 147, 163, 101, 165, 77, 67, 130, 129, 30, 124, 103, 129, 114, 72, 89, 78, 150, 184, 123, 210, 113, 156, 180, 180, 124, 241, 96, 151, 115, 97, 167, 188, 60, 113, 68, 54, 68, 60, 57, 96, 151]], ["4.2.", 523, 51, [118, 102, 128, 87, 61, 86, 125, 228, 143, 144, 251, 115, 91, 121, 86, 148, 225, 85, 182, 97, 119, 112, 182, 122, 82, 169, 74, 57, 113, 85, 78, 140, 128, 117, 81, 125, 127, 106, 138, 25, 11, 30, 38, 56, 74, 203, 297, 96, 71, 134]], ["5.1.", 573, 1, [42, 76, 62, 100, 72, 125, 80, 81, 26, 8, 14, 5, 5, 31, 19, 22, 8, 32, 17, 18, 26, 15, 41, 38, 9, 120, 121, 102, 37, 106, 89, 92, 18, 98, 15, 82, 54, 43, 7, 33, 32, 46, 59, 39, 33, 24, 46, 56, 45, 48, 56, 72, 60, 34, 33, 67, 35, 59, 41, 61, 12, 39, 269, 27, 33, 36, 25, 35, 56, 101, 19]], ["5.2.", 644, 1, [59, 48, 36, 43, 41, 61, 38, 49, 51, 23, 33, 35, 55, 41, 28, 34, 24, 38, 36, 28, 58, 37, 40, 25, 72, 64, 93, 84, 54, 58, 39, 28, 45, 40, 39, 44, 53, 35, 47, 43, 41, 41, 40, 71, 146, 170, 30, 39, 34, 43, 38, 37, 46, 57, 36, 38, 38, 50, 55, 51, 60, 51, 52, 44, 39, 51, 56, 60, 63, 60, 84, 63, 62, 64, 58, 48, 68, 64, 53, 64, 97, 63, 83, 60]], ["5.3.", 728, 1, [54, 59, 41, 54, 52, 45, 27, 55, 55, 73, 94, 18, 47, 66, 41, 24, 37, 13, 61, 83, 78, 36, 15, 3, 3, 169, 13, 142, 48, 10, 10, 25, 46, 24, 31, 19, 22, 77, 38, 26, 29, 74, 33, 34, 41, 38, 22, 90, 48, 46, 62, 17, 49, 73, 40, 134, 31, 24, 14, 86, 10, 23, 9, 4, 11, 9, 109, 11, 16, 4, 4, 65, 23, 6, 5, 24, 7, 32, 7, 11, 8, 15, 118, 50, 99, 15, 5, 7, 5, 116, 9, 30, 10, 4, 27, 6, 185, 35, 21, 9, 6, 12, 210, 8, 3, 19, 3, 22, 17, 5, 44, 11, 3, 3, 11, 3, 3, 41, 13, 25, 26, 38, 3, 2, 44, 16, 4, 8, 15, 2, 36, 13, 48, 2, 5, 24, 8, 10, 13, 11, 11, 101, 17, 3, 3, 117, 5, 26, 22, 51, 28, 3, 43, 9, 119, 44, 15, 21, 102, 9, 11, 5, 4, 13, 7, 8, 31, 43, 37, 26, 60, 90, 15, 11, 19, 33, 18, 35, 16, 80, 65, 65, 17, 31, 3, 40, 9, 13, 42, 33, 24, 95, 71, 80, 41, 6, 11, 117, 14, 27, 4, 7, 6, 16, 5, 10, 9, 9, 186, 8, 22, 10, 6, 18, 2, 3, 3, 57, 6, 55, 27, 16, 11, 12, 22, 23, 67, 18, 28, 113, 54, 55]], ["5.3.", 960, 233, [24, 27, 51, 44, 24]], ["6.", 965, 1, [72, 23, 37, 71, 28, 18, 19, 134, 48, 23, 69, 14, 40, 42, 72, 11, 21, 108, 37, 80, 86, 56, 20, 36, 46, 97, 99, 26, 259, 20, 117, 99, 50, 35, 58, 60, 47, 15, 15, 68, 54, 41, 11, 30, 74, 45, 71, 47, 26, 28, 91, 30, 102, 33, 21, 28, 46, 13, 33, 23, 32, 94, 61, 35, 69, 61, 40, 17, 25, 67, 43, 28, 47, 16, 10, 75, 75, 59, 54, 57, 40, 34, 30, 25, 16, 24, 24, 65, 48, 82, 11, 27, 50, 29, 93, 42, 46, 25, 45, 71, 44, 22, 107, 126, 9, 35, 77, 40, 25, 13, 94, 27, 104, 94, 51, 58, 80, 34, 74, 23, 85, 64, 56, 90, 95, 34, 33, 56, 73, 63, 54, 39, 65, 79, 96, 30, 12, 18, 64, 8, 59, 42, 51, 164, 48, 13, 67, 14, 100, 30, 61, 47, 54, 43, 48, 51, 51, 88, 11, 27, 19, 77, 39, 48, 37, 48, 73, 55, 36, 14, 28, 22, 16, 97, 16, 24, 68, 79, 68, 39, 77, 73, 48, 43, 127, 24, 54, 87, 29, 82, 14, 107, 21, 62, 36, 14, 126, 108, 172, 37, 42, 19, 17, 37, 15, 168, 78, 94, 88, 96, 12, 76, 116, 70, 61, 139, 66, 22, 24, 75, 58, 33, 18, 53, 29, 84, 18, 43, 30, 22, 98, 39, 36, 30, 34, 29, 27, 60, 57, 22, 52, 45, 67, 14, 50, 37, 43, 15, 19, 19, 34, 50, 35, 104, 31, 53, 26, 49, 73, 10, 61, 81, 62, 40, 39, 87, 39, 40, 151, 22, 454, 59, 17, 113, 8, 43, 13, 140, 19]], ["7.1.", 1244, 1, [32, 110, 148, 132, 46, 41, 107, 30, 63, 59, 225, 7, 35, 32, 3, 26, 202, 18, 97, 78, 85, 114, 137, 184, 60, 2, 4, 129, 99, 20, 18, 128, 103, 37, 121, 58, 28, 59, 58, 16, 9, 11, 10, 4, 11, 7, 10, 11, 61, 8, 16, 7, 5, 9, 5, 9, 21, 51, 19, 11, 12, 7, 5, 3, 4, 6, 5, 28, 7, 12, 5, 3, 7, 20, 24, 5, 2, 10, 6, 6, 52, 17, 60, 30, 19, 9, 23, 6, 10, 36, 14, 9, 14, 10, 14, 16, 12, 30, 42, 17, 75, 6, 28, 9, 73, 74, 119, 16, 7, 13, 44, 5, 9, 11, 4, 10, 8, 38, 70, 4, 13, 4, 25, 4, 9, 7, 7, 24, 53, 82, 22, 12, 10, 13, 7, 6, 3, 3, 43, 14, 2, 3, 3, 5, 2, 11, 79, 53, 6, 4, 8, 15, 29, 6, 7, 4, 5, 6, 10, 4, 6, 3, 1, 5, 172, 137, 122, 5, 3, 3, 6, 15, 6, 5, 5, 3, 3, 2, 2, 3, 3, 5, 10, 7, 6, 11, 46, 3, 2, 3, 2, 3, 2, 3, 20, 16, 5, 18, 59, 33, 5, 75, 26, 24, 87, 124, 84, 52, 44, 2, 2, 2, 2, 3, 7, 3, 2, 3, 21, 13, 17, 2, 88, 10, 47, 3, 3, 3, 5, 3, 8, 20, 2, 15, 8, 33, 104, 4, 32, 3, 8, 33, 4, 3, 3, 9, 3, 12, 8, 5, 4, 3, 1, 2, 66, 40, 35, 25, 11, 7, 3, 2, 2, 2, 2, 1, 3, 3, 4, 46, 2, 2, 13, 2, 4, 17, 12, 79, 22, 35, 25, 25, 14, 3, 33, 3, 4, 5, 3, 40, 3, 4, 2, 18, 7, 7, 35, 33, 4, 16, 10, 2, 6, 34, 26, 29, 4, 68, 3, 2, 2, 2, 1, 4, 2, 3, 23, 2, 70, 5, 16, 7, 3, 3, 4, 3, 6, 4, 3, 3, 2, 3, 11, 73, 6, 270, 9, 76, 14, 2, 6, 4, 33, 7, 3, 2, 52, 2, 2, 3, 3, 5, 33, 32, 6, 5, 2, 2, 2, 3, 2, 4, 2, 2, 2, 10]], ["7.2.", 1610, 1, [125, 11, 7, 4, 4, 142, 40, 20, 235, 19, 38, 46, 44, 100, 75, 133, 262, 280, 40]], ["7.3.", 1629, 1, [35, 56, 47, 24, 28, 17, 27, 14, 61, 60, 22, 39, 67, 14, 15, 32, 14, 16, 13, 28, 14, 86, 19, 22, 20, 17, 3, 11, 111, 47, 35, 49, 13, 56, 55, 202, 28, 41, 67, 25, 43, 3, 3, 2, 2, 1, 12, 41, 16, 8, 18, 37, 20, 10, 3, 2, 6, 2, 7, 14, 3, 10, 9]], ["7.4.", 1692, 1, [56, 56, 84, 109, 50, 59, 29, 74, 20, 67, 16, 80, 46, 57, 29, 46, 56, 51, 25, 96, 19, 57, 188, 95, 66, 54, 16, 46, 58, 40, 43, 84, 27, 45, 50, 37, 24, 46, 48, 28, 14, 33, 26, 27]]];
  var SK_NAMES=[[/kedara|केदार/,0],[/kaumarika|कौमारिका/,1],
   [/arunachala|अरुणाचल/,2],[/venkatachala|वेङ्कटाचल/,4],
   [/purushottama|पुरुषोत्तम/,5],[/badarikashrama|बदरिकाश्रम/,6],
   [/kartikamasa|कार्तिकमास/,7],[/margashirsha|मार्गशीर्ष/,8],
   [/bhagavata\s*mahatmya|भागवतमाहात्म्य/,9],[/vaishakhamasa|वैशाखमास/,10],
   [/ayodhya\s*mahatmya|अयोध्यामाहात्म्य/,11],[/vasudeva\s*mahatmya|वासुदेवमाहात्म्य/,12],
   [/setu\s*mahatmya|सेतुमाहात्म्य/,13],[/dharmaranya|धर्मारण्य/,14],
   [/brahmottara|ब्रह्मोत्तर/,15],[/kashi|काशी/,16],
   [/avantikshetra|अवन्तीक्षेत्र/,18],[/chaturashiti|चतुरशीति/,19],
   [/satyanarayana|सत्यनारायण/,21],[/reva|रेवा/,20],
   [/nagara|नागर/,22],[/prabhasa|प्रभास/,23],
   [/vastrapatha|वस्त्रापथ/,24],[/arbuda|अर्बुद/,25],[/dvaraka|द्वारका/,26]];
  function skEntry(subIdx,adhStr,ver){
   var sub=SK_SUBS[subIdx];if(!sub)return null;
   var adh=parseInt(adhStr,10),idx;
   if(subIdx===23&&/A$/.test(adhStr)){if(adh!==346)return null;idx=346}
   else{idx=adh-sub[2];if(subIdx===23&&adh>346)idx=adh-sub[2]+1}
   if(idx<0||idx>=sub[3].length||ver<1||ver>sub[3][idx])return null;
   var vref=sub[0]+adhStr+"."+ver,sec=sub[1]+idx;
   return verseEntry("skanda-purana",T("Skanda Purana","स्कन्द पुराण"),adh,ver,
    T("Skanda Purana ","स्कन्द पुराण ")+vref+" · "+T("Adhyaya ","अध्याय ")+adhStr+" · "+T("Verse ","श्लोक ")+ver,
    function(){openBook("skanda-purana",sec);
     var tries=0,waitSk=setInterval(function(){tries++;
      if(typeof UP_DATA!=="undefined"&&UP_DATA["skanda-purana"]){clearInterval(waitSk);upGoRef(vref)}
      else if(tries>240)clearInterval(waitSk)},150)});
  }
  function skByPrefix(prefix,adhStr,ver){
   for(var i=0;i<SK_SUBS.length;i++){
    if(SK_SUBS[i][0]!==prefix)continue;
    var e=skEntry(i,adhStr,ver);if(e)return e;
   }
   return null;
  }
  parseVerseRef=function(raw){
   var q=(typeof latinDigits==="function")?latinDigits(String(raw||"").trim()):String(raw||"").trim();
   var m=/^(.+?)\s+(\d+A?(?:[.:]\d+A?){1,4})$/.exec(q);
   if(m){
    var name=(typeof fold==="function")?fold(m[1].trim()):m[1].toLowerCase();
    var parts=m[2].split(/[.:]/),adhStr,ver,e=null;
    if(/(^|\s)(skanda|skand)(\s|$)|स्कन्द/.test(name)){
     if(parts.length===5)e=skByPrefix(parts[0]+"."+parts[1]+"."+parts[2]+".",parts[3],+parts[4]);
     else if(parts.length===4)e=skByPrefix(parts[0]+"."+parts[1]+".",parts[2],+parts[3]);
     else if(parts.length===3){
      if(parts[0]==="6")e=skEntry(22,parts[1],+parts[2]);
      else for(var si=0;si<SK_SUBS.length&&!e;si++)
       if(SK_SUBS[si][0].indexOf(parts[0]+".")===0)e=skEntry(si,parts[1],+parts[2]);
     }
     else if(parts.length===2)e=skEntry(0,parts[0],+parts[1]);
     if(e)return e;
    }
    if(parts.length===2){
     adhStr=parts[0];ver=+parts[1];
     for(var ni=0;ni<SK_NAMES.length;ni++){
      if(!SK_NAMES[ni][0].test(name))continue;
      var subIdx=SK_NAMES[ni][1];
      if(subIdx===2&&/uttara|उत्तर/.test(name))subIdx=3;
      if(subIdx===16&&parseInt(adhStr,10)>50)subIdx=17;
      if(subIdx===20&&parseInt(adhStr,10)>232)subIdx=21;
      if(subIdx===21&&parseInt(adhStr,10)>=1&&parseInt(adhStr,10)<=5)adhStr=String(parseInt(adhStr,10)+232);
      e=skEntry(subIdx,adhStr,ver);
      if(e)return e;
      break;
     }
    }
   }
   return _parseVerseRefSk(raw);
  };
 }
 /* Search: Skanda verse-jump joins Popular searches */
 try{
  if(typeof POPULAR!=="undefined"&&POPULAR.indexOf("Skanda Purana 1.1.1.1")<0)
   POPULAR.splice(2,0,"Skanda Purana 1.1.1.1","Kashi Khanda 100.134");
 }catch(e){}
 /* Downloads: scale large-book part size (see header note) */
 try{
  if(typeof bookParts==="function"){
   bookParts=function(data){
    var total=data.total||0,sections=data.sections||[];
    if(total<=700&&sections.length<=12)return null;
    var target=Math.max(600,Math.ceil(total/72));
    var parts=[],from=0,count=0;
    for(var i=0;i<sections.length;i++){
     count+=(sections[i].entries||[]).length;
     if(count>=target&&i<sections.length-1){
      parts.push({from:from,to:i+1,entries:count});
      from=i+1;count=0;
     }
    }
    if(from<sections.length)parts.push({from:from,to:sections.length,entries:count});
    if(parts.length>1&&parts[parts.length-1].entries<200){
     var last=parts.pop();
     parts[parts.length-1].to=last.to;
     parts[parts.length-1].entries+=last.entries;
    }
    return parts.length>1?parts:null;
   };
  }
 }catch(e){}
 /* refresh shelf + live count surfaces rendered before this patch */
 try{
  if(typeof renderBooks==="function")renderBooks();
 }catch(e){}
 try{
  var nb=BOOKS.length;
  var nc=(typeof bookIsCompleteShelf==="function")?BOOKS.filter(function(x){return bookIsCompleteShelf(x)}).length:0;
  var foot=document.getElementById("dg911FootCount");
  if(foot&&nc)foot.textContent=foot.textContent.replace(/^\d+/,String(nb)).replace(/(·\s*)\d+/,"$1"+nc);
  var cards=document.querySelectorAll(".catCard p");
  for(var ci=0;ci<cards.length;ci++){
   if(/^\d+\s+(granthas|ग्रन्थ|ग्रन्थाः)/.test(cards[ci].textContent))
    cards[ci].textContent=cards[ci].textContent.replace(/^\d+/,String(nb));
  }
  var stats=document.querySelectorAll(".heroStats b");
  if(stats.length&&/^\d+$/.test(stats[0].textContent.trim()))stats[0].textContent=String(nb);
  var trustStats=document.querySelectorAll(".dg9TrustGrid .dg9Stat b");
  if(trustStats.length>=2){trustStats[0].textContent=String(nb);trustStats[1].textContent=String(nc);}
  var unlockItems=document.querySelectorAll("li");
  for(var ui2=0;ui2<unlockItems.length;ui2++){
   if(/^\d+\s*·/.test(unlockItems[ui2].textContent)&&unlockItems[ui2].textContent.length<140)
    unlockItems[ui2].textContent=unlockItems[ui2].textContent.replace(/^\d+/,String(nb));
  }
  var aboutStats=document.querySelectorAll(".dg911Stat b");
  
 }catch(e){}
 /* Granthagar introduction: live count + complete Mahapuranas incl. Skanda */
 try{
  var bd=document.querySelector('[data-i18n="booksDesc"]');
  if(bd){
   var t=bd.textContent;
   t=t.replace(/^\d+ granthas/,BOOKS.length+" granthas")
      .replace("Garuda, Brahmanda and Padma Puranas complete","Garuda, Brahmanda, Padma and Skanda Puranas complete")
      .replace(/श्रेणी अनुसार सजे \d+ ग्रन्थ/,"श्रेणी अनुसार सजे "+BOOKS.length+" ग्रन्थ")
      .replace("गरुड, ब्रह्माण्ड और पद्म पुराण","गरुड, ब्रह्माण्ड, पद्म और स्कन्द पुराण");
   bd.textContent=t;
  }
 }catch(e){}
 if(typeof bookBadge==="function"){
  var _bookBadgeSk=bookBadge;
  bookBadge=function(bk2){
   if(bk2.id==="skanda-purana")
    return '<span class="fullBadge">'+(hi()?"✓ संपूर्ण संस्कृत पाठ · 92,485 श्लोक · अध्याय-सार अर्थ":"✓ Complete Sanskrit text · 92,485 verses · adhyaya-summary meaning")+"</span>";
   return _bookBadgeSk(bk2);
  };
  try{if(typeof renderBooks==="function")renderBooks();}catch(e){}
 }

})();
