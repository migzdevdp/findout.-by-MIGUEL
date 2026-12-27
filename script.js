const LEVELS = [
  {
    level: 1,
    theme: "Sa Hapag-kainan",
    grid: [
      "K", "U", "T", "S",
      "A", "N", "I", "A",
      "B", "N", "K", "R",
      "A", "S", "O", "A"
    ],
    words: ["KUTSARA", "BASO", "KANIN"],
    trivia: "Noong sinaunang panahon bago dumating ang mga Espanyol, karaniwang nagkakamay ang mga Pilipino sa pagkain at gumagamit ng bao ng niyog bilang baso."
  },
  {
    level: 2,
    theme: "Sa Palengke",
    grid: [
      "I", "S", "D", "A",
      "K", "A", "R", "N",
      "G", "U", "L", "E",
      "Y", "A", "N", "I"
    ],
    words: ["ISDA", "KARNE", "GULAY"],
    trivia: "Ang salitang 'palengke' ay nagmula sa salitang Espanyol na 'palenque' na ang ibig sabihin ay bakod na lugar kung saan nagtitipon ang mga nagtitinda."
  },
  {
    level: 3,
    theme: "Mga Prutas",
    grid: [
      "M", "A", "N", "G",
      "S", "A", "G", "G",
      "P", "I", "N", "A",
      "A", "K", "W", "Y"
    ],
    words: ["MANGGA", "SAGING", "PAKWAN", "PINYA"],
    trivia: "Ang Carabao Mango ng Pilipinas ay kinilala ng Guinness World Records bilang isa sa pinakamatamis na mangga sa buong mundo."
  },
  {
    level: 4,
    theme: "Sa Paaralan",
    grid: [
      "L", "A", "P", "I",
      "P", "A", "P", "S",
      "L", "I", "B", "E",
      "O", "R", "O", "L"
    ],
    words: ["LAPIS", "PAPEL", "LIBRO"],
    trivia: "Ang 'Doctrina Christiana' na inilimbag noong 1593 ang itinuturing na pinakaunang libro na nalathala sa Pilipinas."
  },
  {
    level: 5,
    theme: "Almusal ng Pinoy",
    grid: [
      "K", "A", "P", "E",
      "T", "I", "N", "D",
      "Y", "A", "P", "E",
      "L", "A", "S", "A"
    ],
    words: ["KAPE", "TINAPAY", "PANDESAL"],
    trivia: "Ang salitang 'pandesal' ay galing sa Espanyol na 'pan de sal' na nangangahulugang 'tinapay ng asin' dahil sa kurot ng asin na sangkap nito."
  },
  {
    level: 6,
    theme: "Mga Hayop",
    grid: [
      "P", "U", "S", "A",
      "L", "K", "A", "O",
      "N", "M", "B", "Y",
      "G", "I", "A", "E"
    ],
    words: ["ASO", "PUSA", "KABAYO", "KAMBING"],
    trivia: "Ang 'Aspin' ay pinaikling 'Asong Pinoy' na opisyal na ipinalit sa dating tawag na 'askal' upang bigyang-dangal ang ating katutubong aso."
  },
  {
    level: 7,
    theme: "Mga Kulay",
    grid: [
      "P", "U", "L", "A",
      "D", "I", "L", "W",
      "A", "S", "U", "E",
      "B", "E", "R", "D"
    ],
    words: ["PULA", "ASUL", "DILAW", "BERDE"],
    trivia: "Sa watawat ng Pilipinas, kapag nasa itaas ang kulay pula sa halip na asul, ibig sabihin ay nasa estado ng digmaan ang bansa."
  },
  {
    level: 8,
    theme: "Bahagi ng Katawan",
    grid: [
      "M", "A", "T", "A",
      "I", "L", "O", "N",
      "B", "B", "I", "G",
      "U", "L", "O", "K"
    ],
    words: ["MATA", "ILONG", "BIBIG", "ULO"],
    trivia: "Ang salitang 'balintataw' ang malalim na katumbas sa Tagalog ng 'pupil' o ang itim na gitna ng ating mata."
  },
  {
    level: 9,
    theme: "Sa Loob ng Bahay",
    grid: [
      "L", "A", "M", "E",
      "K", "U", "S", "A",
      "P", "I", "N", "A",
      "X", "T", "O", "Y"
    ],
    words: ["LAMESA", "PINTO", "KUSINA"],
    trivia: "Sa tradisyonal na Bahay Kubo, ang 'batalan' ang bahaging nagsisilbing hugasan at paliguan sa likod ng kusina."
  },
  {
    level: 10,
    theme: "Transportasyon",
    grid: [
      "D", "Y", "I", "P",
      "B", "A", "N", "G",
      "U", "S", "A", "K",
      "S", "E", "T", "O"
    ],
    words: ["DYIP", "BUS", "BANGKA", "KOTSE"],
    trivia: "Ang mga unang dyip sa Pilipinas ay binuo mula sa mga naiwang military jeeps ng mga Amerikano pagkatapos ng World War II."
  },
  {
    level: 11,
    theme: "Panahon",
    grid: [
      "U", "L", "A", "N",
      "P", "A", "R", "W",
      "H", "A", "N", "G",
      "X", "N", "I", "Y"
    ],
    words: ["ULAN", "ARAW", "HANGIN", "ULAP"],
    trivia: "Dahil nasa tropikal na rehiyon ang Pilipinas, dalawa lang ang pangunahing panahon natin: ang Tag-init (Tag-araw) at Tag-ulan."
  },
  {
    level: 12,
    theme: "Emosyon",
    grid: [
      "S", "A", "Y", "A",
      "L", "U", "N", "G",
      "G", "A", "K", "O",
      "T", "L", "I", "T"
    ],
    words: ["SAYA", "LUNGKOT", "GALIT", "TAKOT"],
    trivia: "Ang salitang 'kilig' ay kabilang sa mga salitang Pilipino na opisyal nang idinagdag sa Oxford English Dictionary dahil walang eksaktong katumbas ito sa Ingles."
  },
  {
    level: 13,
    theme: "Handaan ng Pista",
    grid: [
      "L", "E", "T", "S",
      "P", "A", "N", "O",
      "P", "X", "S", "I",
      "U", "T", "O", "T"
    ],
    words: ["LETSON", "PANSIT", "PUTO"],
    trivia: "Pinaniniwalaan sa kulturang Pilipino na ang paghahanda ng pansit tuwing kaarawan o pista ay nagdadala ng mahabang buhay at magandang kalusugan."
  },
  {
    level: 14,
    theme: "Kalikasan",
    grid: [
      "B", "U", "N", "D",
      "I", "L", "O", "K",
      "D", "A", "G", "X",
      "Y", "N", "A", "T"
    ],
    words: ["BUNDOK", "ILOG", "DAGAT", "ULAN"],
    trivia: "Ang Bundok Apo sa Mindanao ang pinakamataas na bundok sa buong Pilipinas na may taas na 2,954 metro mula sa pantay-dagat."
  },
  {
    level: 15,
    theme: "Pamilya",
    grid: [
      "N", "A", "N", "A",
      "T", "A", "T", "Y",
      "K", "U", "Y", "A",
      "X", "E", "T", "W"
    ],
    words: ["NANAY", "TATAY", "ATE", "KUYA"],
    trivia: "Ang mga tawag na 'Ate' at 'Kuya' ay nagmula sa wikang Hokkien ng mga Tsino—ang 'a-chi' (nakatatandang babae) at 'ko-a' (nakatatandang lalaki)."
  },
  {
    level: 16,
    theme: "Mga Puno",
    grid: [
      "N", "A", "R", "R",
      "A", "K", "A", "A",
      "N", "I", "S", "Y",
      "G", "O", "Y", "A"
    ],
    words: ["NARRA", "NIYOG", "AKASYA"],
    trivia: "Tinaguriang 'Tree of Life' ang puno ng niyog dahil mula ugat, katawan, dahon, hanggang bunga nito ay napapakinabangan sa pang-araw-araw."
  },
  {
    level: 17,
    theme: "Sa Kusina",
    grid: [
      "K", "A", "L", "A",
      "S", "A", "N", "D",
      "P", "L", "O", "K",
      "M", "A", "T", "O"
    ],
    words: ["KALAN", "SANDOK", "PLATO", "SALA"],
    trivia: "Noong wala pang modernong gas stove, uling at kahoy ang gamit sa tradisyonal na kalan na gawa sa luwad o putik."
  },
  {
    level: 18,
    theme: "Kasuotan",
    grid: [
      "B", "A", "R", "O",
      "S", "A", "Y", "A",
      "P", "A", "N", "T",
      "N", "O", "L", "A"
    ],
    words: ["BARO", "SAYA", "PANTALON"],
    trivia: "Ang tradisyonal na Baro't Saya ay hinahabi mula sa pinong hibla ng pinya at abaka na matibay ngunit presko sa mainit na klima."
  },
  {
    level: 19,
    theme: "Sa Bukid",
    grid: [
      "P", "A", "L", "A",
      "K", "A", "B", "Y",
      "U", "B", "O", "W",
      "A", "R", "A", "R"
    ],
    words: ["PALAY", "KALABAW", "ARARO", "KUBO"],
    trivia: "Ang kalabaw ang kinikilalang pambansang hayop ng Pilipinas dahil sa sipag at mahalagang papel nito sa pagsasaka sa bukid."
  },
  {
    level: 20,
    theme: "Laro ng Lahi",
    grid: [
      "P", "A", "T", "I",
      "S", "I", "N", "T",
      "L", "K", "R", "E",
      "O", "U", "S", "O"
    ],
    words: ["PATINTERO", "SIPA", "LUKSO", "PIKO"],
    trivia: "Ang salitang 'Patintero' ay nagmula sa Espanyol na 'tinte' (tinta) dahil gumuguhit noon ng linya sa lupa gamit ang uling o tubig."
  },
  {
    level: 21,
    theme: "Mga Bulaklak",
    grid: [
      "G", "U", "M", "A",
      "R", "O", "L", "M",
      "S", "A", "E", "I",
      "S", "G", "N", "L"
    ],
    words: ["ROSAS", "GUMAMELA", "ILANG"],
    trivia: "Ang Sampaguita ang pambansang bulaklak ng Pilipinas; ang pangalan nito ay galing sa mga salitang 'sumpa kita' na nangangahulugang pangako ng pagmamahal."
  },
  {
    level: 22,
    theme: "Instrumento",
    grid: [
      "M", "U", "T", "A",
      "B", "A", "R", "T",
      "L", "O", "I", "A",
      "P", "P", "N", "G"
    ],
    words: ["GITARA", "PIANO", "PLAUTA", "TAMBOL"],
    trivia: "Ang Las Piñas Bamboo Organ ay isang natatanging instrumento sa Pilipinas na binuo noong 1824 gamit ang mahigit 900 piraso ng kawayan."
  },
  {
    level: 23,
    theme: "Sa Baryo",
    grid: [
      "A", "D", "I", "T",
      "P", "Y", "N", "K",
      "O", "A", "B", "U",
      "S", "N", "L", "T"
    ],
    words: ["NAYON", "BUKID", "TULAY", "SAPA"],
    trivia: "Ang diwa ng 'Bayanihan' sa baryo ay nagmula sa sama-samang pagbubuhat ng mga kapitbahay sa isang buong Bahay Kubo upang ilipat ito sa bagong lugar."
  },
  {
    level: 24,
    theme: "Mga Insekto",
    grid: [
      "L", "A", "A", "L",
      "N", "M", "G", "P",
      "O", "G", "A", "I",
      "L", "K", "T", "W"
    ],
    words: ["LANGGAM", "LAMOK", "LANGAW", "TIPAKLONG"],
    trivia: "Sa Hiligaynon at Cebuano, ang salitang 'langgam' ay nangangahulugang 'ibon' sa halip na maliit na insektong gumagapang sa lupa."
  },
  {
    level: 25,
    theme: "Meryenda ng Pinoy",
    grid: [
      "U", "M", "A", "T",
      "A", "S", "U", "R",
      "K", "N", "O", "Y",
      "O", "I", "B", "A"
    ],
    words: ["SUMAN", "BIKO", "TURON", "MARUYA"],
    trivia: "Ang saging na Saba ang pangunahing ginagamit sa paggawa ng turon at maruya dahil nananatili itong matamis at malambot kahit iprito."
  },
  {
    level: 26,
    theme: "Mga Ulam",
    grid: [
      "S", "I", "A", "D",
      "O", "N", "O", "B",
      "I", "G", "L", "O",
      "T", "A", "N", "G"
    ],
    words: ["ADOBO", "SINIGANG", "TINOLA"],
    trivia: "Ang salitang 'adobo' ay galing sa Espanyol na 'adobar' (pagbababad), ngunit ang paraan ng pagluluto nito gamit ang suka at bawang ay katutubo na sa Pilipinas."
  },
  {
    level: 27,
    theme: "Sa Dagat",
    grid: [
      "L", "O", "E", "R",
      "N", "A", "P", "L",
      "K", "I", "A", "P",
      "T", "W", "S", "U"
    ],
    words: ["ALON", "PERLAS", "PUSIT", "PAWIKAN"],
    trivia: "Lima sa pitong uri ng pawikan sa buong mundo ay matatagpuan sa karagatan ng Pilipinas, kaya mahalaga ang pangangalaga sa mga dalampasigan."
  },
  {
    level: 28,
    theme: "Mga Ibon",
    grid: [
      "G", "O", "I", "T",
      "G", "A", "P", "A",
      "W", "I", "L", "Y",
      "U", "K", "A", "M"
    ],
    words: ["AGILA", "MAYA", "KUWAGO", "KALAPATI"],
    trivia: "Ang Philippine Eagle o Haribon (Haring Ibon) ang pambansang ibon ng Pilipinas at isa sa pinakamalaki at pinakapambihirang agila sa mundo."
  },
  {
    level: 29,
    theme: "Sa Ospital",
    grid: [
      "D", "O", "K", "N",
      "M", "A", "T", "A",
      "G", "S", "R", "O",
      "K", "A", "M", "A"
    ],
    words: ["DOKTOR", "NARS", "GAMOT", "KAMA"],
    trivia: "Ang Pilipinas ang isa sa pinakamalaking pinagmumulan ng mga propesyonal na nars na naglilingkod sa iba't ibang ospital sa buong mundo."
  },
  {
    level: 30,
    theme: "Pasko sa Pinas",
    grid: [
      "P", "B", "N", "A",
      "E", "A", "G", "I",
      "R", "L", "N", "N",
      "O", "D", "E", "O"
    ],
    words: ["PAROL", "NINONG", "BELEN", "AGINALDO"],
    trivia: "Ang Pilipinas ang may pinakamahabang pagdiriwang ng Pasko sa buong mundo na nagsisimula pagpasok pa lang ng 'Ber' months sa Setyembre."
  },
  {
    level: 31,
    theme: "Sa Tindahan",
    grid: [
      "K", "L", "K", "U",
      "B", "I", "A", "S",
      "A", "Y", "I", "D",
      "R", "T", "N", "A"
    ],
    words: ["TINDA", "SUKLI", "BAYAD", "BARYA"],
    trivia: "Ang sari-sari store ay bahagi na ng bawat barangay sa Pilipinas; ang salitang 'sari-sari' ay nangangahulugang iba't iba o halo-halong paninda."
  },
  {
    level: 32,
    theme: "Mga Trabaho",
    grid: [
      "G", "O", "L", "N",
      "R", "U", "I", "A",
      "P", "E", "S", "R",
      "B", "M", "O", "B"
    ],
    words: ["GURO", "PULIS", "BOMBERO", "NARS"],
    trivia: "Ang salitang 'guro' ay nagmula sa sinaunang wikang Sanskrit na ang ibig sabihin ay tagapagturo o tagapagbigay ng liwanag sa isipan."
  },
  {
    level: 33,
    theme: "Sa Langit",
    grid: [
      "A", "L", "P", "B",
      "U", "I", "A", "I",
      "A", "N", "U", "T",
      "K", "W", "B", "P"
    ],
    words: ["BITUIN", "BUWAN", "ULAP", "TALA"],
    trivia: "Sa sinaunang paniniwala ng mga Tagalog, si Tala ang diyosa ng mga bituin sa umaga at gabi na gumagabay sa mga manlalakbay."
  },
  {
    level: 34,
    theme: "Mga Gulay",
    grid: [
      "S", "I", "E", "P",
      "T", "C", "G", "N",
      "H", "A", "L", "O",
      "W", "Y", "R", "K"
    ],
    words: ["TALONG", "SITAW", "OKRA", "PECHAY"],
    trivia: "Ang kantang pambata na 'Bahay Kubo' ay naglilista ng 18 iba't ibang gulay at pananim na karaniwang makikita sa bakuran ng mga Pilipino."
  },
  {
    level: 35,
    theme: "Sa Simbahan",
    grid: [
      "D", "S", "U", "R",
      "A", "A", "K", "K",
      "L", "N", "L", "P",
      "D", "I", "R", "A"
    ],
    words: ["PARI", "KANDILA", "KRUS", "DASAL"],
    trivia: "Ang Simbahan ng San Agustin sa Intramuros, Maynila ang pinakamatandang simbahang bato sa Pilipinas na itinayo noong 1607."
  },
  {
    level: 36,
    theme: "Sinusuot sa Paa",
    grid: [
      "T", "S", "I", "N",
      "B", "O", "L", "E",
      "S", "A", "T", "A",
      "P", "A", "O", "S"
    ],
    words: ["TSINELAS", "SAPATOS", "BOTA"],
    trivia: "Ang Lungsod ng Marikina ay kinikilalang 'Shoe Capital of the Philippines' dahil sa matibay at pulidong paggawa ng sapatos mula pa noong 1887."
  },
  {
    level: 37,
    theme: "Sa Opisina",
    grid: [
      "M", "E", "P", "I",
      "S", "A", "L", "S",
      "A", "Y", "P", "I",
      "N", "B", "L", "A"
    ],
    words: ["MESA", "PAPEL", "LAPIS", "SILYA"],
    trivia: "Ang salitang 'silya' ay hango sa salitang Espanyol na 'silla' na nangangahulugang upuan."
  },
  {
    level: 38,
    theme: "Mga Kagamitan",
    grid: [
      "T", "L", "Y", "O",
      "R", "I", "B", "K",
      "E", "A", "A", "L",
      "M", "N", "G", "P"
    ],
    words: ["MARTILYO", "LAGARI", "PAKO", "BARENA"],
    trivia: "Ang 'balangay' ay sinaunang bangkang kahoy ng mga Pilipino na binuo gamit lang ang mga tradisyonal na kasangkapan at pasak na kahoy sa halip na pako."
  },
  {
    level: 39,
    theme: "Sa Kalsada",
    grid: [
      "D", "L", "T", "I",
      "A", "W", "U", "L",
      "Y", "A", "A", "K",
      "N", "E", "Y", "L"
    ],
    words: ["ILAW", "TULAY", "KALYE", "DAAN"],
    trivia: "Ang San Juanico Bridge na nagdurugtong sa Samar at Leyte ay may habang 2.16 kilometro at isa sa pinakamahabang tulay sa Pilipinas."
  },
  {
    level: 40,
    theme: "Pista ng Bayan",
    grid: [
      "W", "P", "Y", "K",
      "B", "A", "A", "I",
      "A", "D", "R", "S",
      "N", "E", "U", "M"
    ],
    words: ["BANDERA", "MUSIKA", "PARADA", "SAYAW"],
    trivia: "Halos bawat bayan at barangay sa Pilipinas ay may taunang pista na ipinagdiriwang sa pamamagitan ng makukulay na banderitas, parada, at salu-salo."
  },
  {
    level: 41,
    theme: "Mga Kakanin",
    grid: [
      "B", "K", "S", "O",
      "O", "I", "U", "T",
      "N", "A", "S", "P",
      "T", "N", "I", "A"
    ],
    words: ["PUTO", "BIKO", "SAPIN", "KUTSINTA"],
    trivia: "Ang Sapin-sapin ay gawa sa malagkit na bigas at gata na may iba't ibang kulay at patong na sumisimbolo sa pagkakaisa."
  },
  {
    level: 42,
    theme: "Mga Bayani",
    grid: [
      "I", "I", "B", "A",
      "N", "U", "S", "M",
      "G", "N", "L", "I",
      "N", "A", "Z", "R"
    ],
    words: ["RIZAL", "LUNA", "SILANG", "MABINI"],
    trivia: "Si Dr. Jose Rizal ay marunong magsalita ng mahigit 20 iba't ibang wika, kabilang ang Espanyol, Pranses, Aleman, at Hapon."
  },
  {
    level: 43,
    theme: "Sikat na Pasyalan",
    grid: [
      "L", "H", "R", "B",
      "O", "Y", "O", "A",
      "N", "P", "A", "C",
      "A", "W", "A", "L"
    ],
    words: ["BORACAY", "BOHOL", "PALAWAN"],
    trivia: "Ang Puerto Princesa Subterranean River sa Palawan ay kinilala bilang isa sa New 7 Wonders of Nature noong 2012."
  },
  {
    level: 44,
    theme: "Sa Eskwela",
    grid: [
      "E", "S", "A", "G",
      "O", "I", "U", "L",
      "S", "R", "P", "K",
      "A", "B", "A", "G"
    ],
    words: ["GURO", "KLASE", "PISARA", "BAG"],
    trivia: "Ang Unibersidad ng Santo Tomas (UST) na itinatag noong 1611 ang pinakamatandang unibersidad sa buong Asya."
  },
  {
    level: 45,
    theme: "Gamit sa Bahay",
    grid: [
      "I", "G", "B", "A",
      "S", "S", "I", "N",
      "U", "L", "A", "L",
      "K", "N", "Y", "W"
    ],
    words: ["WALIS", "SUKLAY", "BANIG", "UNAN"],
    trivia: "Ang tradisyonal na banig sa Pilipinas ay hinahabi mula sa pinatuyong dahon ng pandan, buri, o tikog."
  },
  {
    level: 46,
    theme: "Sa Kainan",
    grid: [
      "W", "B", "A", "S",
      "A", "R", "I", "K",
      "M", "N", "O", "D",
      "T", "I", "G", "K"
    ],
    words: ["TINIDOR", "MANGKOK", "SABAW"],
    trivia: "Ang 'boodle fight' ay isang tradisyong Pilipino ng sabay-sabay na pagkain nang nakakamay sa mahabang dahon ng saging."
  },
  {
    level: 47,
    theme: "Hayop sa Tubig",
    grid: [
      "A", "E", "M", "P",
      "Y", "I", "N", "A",
      "L", "O", "N", "T",
      "A", "B", "G", "I"
    ],
    words: ["BALYENA", "PATING", "ALIMANGO"],
    trivia: "Ang Butanding (Whale Shark) na madalas makita sa Donsol, Sorsogon ang pinakamalaking uri ng isda sa buong mundo."
  },
  {
    level: 48,
    theme: "Hugis at Kulay",
    grid: [
      "G", "O", "B", "I",
      "O", "U", "L", "T",
      "L", "K", "S", "A",
      "P", "U", "T", "I"
    ],
    words: ["BILOG", "TATSULOK", "PUTI"],
    trivia: "Ang watawat ng Pilipinas ay may puting tatsulok sa kaliwa na sumisimbolo sa pagkakapantay-pantay at kapatiran."
  },
  {
    level: 49,
    theme: "Sayaw at Musika",
    grid: [
      "T", "I", "N", "I",
      "G", "N", "L", "K",
      "A", "I", "R", "A",
      "K", "N", "T", "A"
    ],
    words: ["GITARA", "TINIKLING", "KANTA"],
    trivia: "Ang sayaw na Tinikling ay hango sa galaw ng ibong tikling habang umiiwas sa mga patibong na kawayan sa palayan."
  },
  {
    level: 50,
    theme: "Wika at Bansa",
    grid: [
      "N", "S", "N", "W",
      "Y", "A", "I", "A",
      "A", "I", "P", "K",
      "P", "B", "L", "I"
    ],
    words: ["PILIPINAS", "WIKA", "BAYAN"],
    trivia: "Mayroong mahigit 170 na iba't ibang katutubong wika at diyalekto na ginagamit sa buong kapuluan ng Pilipinas."
  }
];
const BONUS_DICTIONARY = new Set([
  "Suka", "Tasa", "Kain", "Asin", "Sari", "Gala", "Kana", "Sana",
  "Saging", "Pina", "Gabi", "Pala", "Labi", "Pila", "Sila", "Bila",
  "Tapa", "Pita", "Kina", "Sina", "Laro", "Bato", "Pato", "Talo",
  "Bago", "Lago", "Sako", "Pako", "Baka", "Kaya", "Saya", "Taya",
  "Laya", "Bayan", "Alay", "Palay", "Kamay", "Bahay", "Buhay", "Tulog",
  "Luto", "Puto", "Gusto", "Boto", "Kuto", "Suso", "Puso", "Uso",
  "Aso", "Baso", "Kaso", "Laso", "Paso", "Taso", "Tao", "Bao",
  "Daing", "Sining", "Galing", "Dingding", "Hangin", "Kanin", "Amin", "Atin",
  "Alin", "Bitin", "Pansin", "Asin", "Lihim", "Dilim", "Tanim", "Anim",
  "Itim", "Lalim", "Talim", "Saging", "Gising", "Singsing", "Dinggin", "Tingin",
  "Ulan", "Daan", "Buwan", "Laman", "Yaman", "Tiyan", "Pinggan", "Hagdan",
  "Kalan", "Bayan", "Tahanan", "Larawan", "Katawan", "Kawayan", "Sasakyan", "Simbahan",
  "Paaralan", "Tindahan", "Ospital", "Palengke", "Kusina", "Bintana", "Pinto", "Bubong",
  "Dingding", "Sahig", "Hagdan", "Lamesa", "Upuan", "Kama", "Unan", "Kumot",
  "Pinggan", "Kutsara", "Tinidor", "Baso", "Tasa", "Kaldero", "Kawali", "Sandok",
  "Isda", "Karne", "Manok", "Baboy", "Baka", "Itlog", "Gatas", "Kape",
  "Tubig", "Sabaw", "Kanin", "Ulam", "Tinapay", "Asukal", "Asin", "Suka",
  "Toyo", "Bawang", "Sibuyas", "Kamatis", "Luya", "Sili", "Talong", "Sitaw",
  "Okra", "Kalabasa", "Ampalaya", "Repolyo", "Pechay", "Kangkong", "Malunggay", "Sayote",
  "Mangga", "Saging", "Pinya", "Pakwan", "Papaya", "Bayabas", "Santol", "Rambutan",
  "Lansones", "Durian", "Niyog", "Kalamansi", "Suha", "Atis", "Chico", "Duhat",
  "Pula", "Asul", "Dilaw", "Berde", "Itim", "Puti", "Abuhin", "Kayumanggi",
  "Mata", "Ilong", "Bibig", "Tainga", "Buhok", "Noo", "Pisngi", "Baba",
  "Leeg", "Balikat", "Braso", "Kamay", "Daliri", "Dibdib", "Tiyan", "Likod",
  "Baywang", "Hita", "Tuhod", "Binti", "Paa", "Sakong", "Kuko", "Balat",
  "Nanay", "Tatay", "Ate", "Kuya", "Bunso", "Lolo", "Lola", "Tito",
  "Tita", "Pinsan", "Pamangkin", "Ninong", "Ninang", "Inaanak", "Asawa", "Anak",
  "Araw", "Buwan", "Bituin", "Ulap", "Langit", "Ulan", "Hangin", "Kidlat",
  "Kulog", "Bagyo", "Baha", "Lindol", "Sunog", "Usok", "Apoy", "Tubig",
  "Lupa", "Bato", "Buhangin", "Putik", "Bundok", "Burol", "Lambak", "Kapatagan",
  "Ilog", "Dagat", "Lawa", "Sapa", "Talon", "Bukal", "Pulo", "Baybayin",
  "Puno", "Dahon", "Sanga", "Ugat", "Bulaklak", "Bunga", "Buto", "Damo",
  "Narra", "Niyog", "Kawayan", "Akasya", "Molave", "Mahogany", "Mangga", "Saging",
  "Rosas", "Sampaguita", "Gumamela", "Santan", "Orchid", "Ilang", "Dama", "Liryo",
  "Langgam", "Lamok", "Langaw", "Ipis", "Paruparo", "Bubuyog", "Tipaklong", "Tutubi",
  "Alitaptap", "Gagamba", "Uod", "Suso", "Bulati", "Palaka", "Butiki", "Ahas",
  "Agila", "Maya", "Kalapati", "Kuwago", "Uwaks", "Manok", "Bibe", "Pato",
  "Pabo", "Loro", "Tagak", "Lawin", "Pugo", "Pipit", "Tariktik", "Kalaw",
  "Guro", "Pulis", "Bombero", "Nars", "Doktor", "Dentista", "Abogado", "Inhinyero",
  "Magsasaka", "Mangingisda", "Karpintero", "Tubero", "Mekaniko", "Tsuper", "Tindera", "Panadero",
  "Sapatos", "Tsinelas", "Bota", "Medyas", "Damit", "Baro", "Saya", "Pantalan",
  "Pantalon", "Kamiseta", "Polo", "Palda", "Bestida", "Sumbrero", "Panyo", "Sinturon",
  "Lapis", "Papel", "Libro", "Kwader", "Kwaderno", "Pambura", "Pantasa", "Gunting",
  "Pandikit", "Bag", "Pisara", "Yeso", "Mesa", "Silya", "Orasan", "Mapa",
  "Dyip", "Bus", "Kotse", "Traysikel", "Bisikleta", "Motorsiklo", "Bangka", "Barko",
  "Eroplano", "Tren", "Kalesa", "Kariton", "Pedikab", "Van", "Trak", "Taksi"
].map(function(w) { return w.toUpperCase(); }));
const SETTINGS_KEY = "findout_miguel_settings";

function loadSettings() {
  try {
    const saved = localStorage.getItem(SETTINGS_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        muted: Boolean(parsed.muted),
        theme: ["system", "light", "dark"].includes(parsed.theme) ? parsed.theme : "system"
      };
    }
  } catch (e) {}
  return { muted: false, theme: "system" };
}

function saveSettings(settings) {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch (e) {}
}

let appSettings = loadSettings();

function applyTheme(theme) {
  appSettings.theme = theme;
  document.documentElement.setAttribute("data-theme", theme);
  saveSettings(appSettings);

  document.querySelectorAll(".theme-opt-btn").forEach(function(btn) {
    if (btn.dataset.theme === theme) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });
}

applyTheme(appSettings.theme);

const SoundEngine = (function() {
  let audioCtx = null;
  let bgmStarted = false;
  let bgmStep = 0;

  function init() {
    if (appSettings.muted) return;
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }
    if (!bgmStarted) {
      bgmStarted = true;
      startChillBGM();
    }
  }

  function setMuted(muteState) {
    appSettings.muted = muteState;
    saveSettings(appSettings);

    const iconOn = document.getElementById("icon-sound-on");
    const iconOff = document.getElementById("icon-sound-off");
    if (iconOn && iconOff) {
      iconOn.style.display = muteState ? "none" : "block";
      iconOff.style.display = muteState ? "block" : "none";
    }

    if (audioCtx) {
      if (muteState && audioCtx.state === "running") {
        audioCtx.suspend();
      } else if (!muteState && audioCtx.state === "suspended") {
        audioCtx.resume();
      }
    } else if (!muteState) {
      init();
    }
  }

  function playDragPop(stepIndex) {
    if (appSettings.muted) return;
    init();
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    const scale = [392.00, 440.00, 493.88, 587.33, 659.25, 783.99, 880.00, 987.77, 1174.66];
    const freq = scale[Math.min(stepIndex, scale.length - 1)];

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq * 0.96, now);
    osc.frequency.exponentialRampToValueAtTime(freq, now + 0.05);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    osc.stop(now + 0.15);
  }

  function playWordSuccess() {
    if (appSettings.muted) return;
    init();
    const now = audioCtx.currentTime;
    const chord = [523.25, 659.25, 783.99, 1046.50];

    chord.forEach(function(freq, i) {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      const startTime = now + i * 0.055;

      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, startTime);

      gain.gain.setValueAtTime(0.001, startTime);
      gain.gain.linearRampToValueAtTime(0.09, startTime + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.55);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start(startTime);
      osc.stop(startTime + 0.56);
    });
  }

  function playBonusWord() {
    if (appSettings.muted) return;
    init();
    const now = audioCtx.currentTime;
    const notes = [659.25, 880.00, 1174.66];

    notes.forEach(function(freq, i) {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      const startTime = now + i * 0.045;

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, startTime);

      gain.gain.setValueAtTime(0.001, startTime);
      gain.gain.linearRampToValueAtTime(0.08, startTime + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.35);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start(startTime);
      osc.stop(startTime + 0.36);
    });
  }

  function playWrongShake() {
    if (appSettings.muted) return;
    init();
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(160, now);
    osc.frequency.linearRampToValueAtTime(125, now + 0.16);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.05, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    osc.stop(now + 0.19);
  }

  function playLevelWin() {
    if (appSettings.muted) return;
    init();
    const now = audioCtx.currentTime;
    const notes = [523.25, 659.25, 783.99, 987.77, 1046.50];

    notes.forEach(function(freq, i) {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      const startTime = now + i * 0.09;

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, startTime);

      gain.gain.setValueAtTime(0.001, startTime);
      gain.gain.linearRampToValueAtTime(0.11, startTime + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.75);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start(startTime);
      osc.stop(startTime + 0.76);
    });
  }

  function startChillBGM() {
    const progressions = [
      [174.61, 220.00, 261.63, 329.63],
      [164.81, 196.00, 246.94, 293.66],
      [146.83, 174.61, 220.00, 261.63],
      [130.81, 196.00, 246.94, 329.63]
    ];

    function playPadChord() {
      if (appSettings.muted || !audioCtx || audioCtx.state !== "running") return;
      const now = audioCtx.currentTime;
      const chord = progressions[bgmStep % progressions.length];
      bgmStep++;

      chord.forEach(function(freq) {
        const osc = audioCtx.createOscillator();
        const filter = audioCtx.createBiquadFilter();
        const gain = audioCtx.createGain();

        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, now);

        filter.type = "lowpass";
        filter.frequency.setValueAtTime(480, now);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.018, now + 1.2);
        gain.gain.linearRampToValueAtTime(0.014, now + 2.8);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.9);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(audioCtx.destination);

        osc.start(now);
        osc.stop(now + 4.0);
      });
    }

    playPadChord();
    setInterval(playPadChord, 3800);
  }

  return {
    init: init,
    setMuted: setMuted,
    playDragPop: playDragPop,
    playWordSuccess: playWordSuccess,
    playBonusWord: playBonusWord,
    playWrongShake: playWrongShake,
    playLevelWin: playLevelWin
  };
})();
const STORAGE_KEY = "findout_miguel_progress";
const STATS_KEY = "findout_miguel_stats";

function loadSavedProgress() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        currentLevelIndex: typeof parsed.currentLevelIndex === "number" ? parsed.currentLevelIndex : 0,
        unlockedLevelIndex: typeof parsed.unlockedLevelIndex === "number" ? parsed.unlockedLevelIndex : 0
      };
    }
  } catch (e) {}
  return { currentLevelIndex: 0, unlockedLevelIndex: 0 };
}

function saveProgress(currIdx, unlockedIdx) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      currentLevelIndex: currIdx,
      unlockedLevelIndex: unlockedIdx
    }));
  } catch (e) {}
}

function loadStats() {
  try {
    const saved = localStorage.getItem(STATS_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        levelsCleared: parsed.levelsCleared || 0,
        wordsFound: parsed.wordsFound || 0,
        bonusWordsFound: parsed.bonusWordsFound || 0,
        hintsUsed: parsed.hintsUsed || 0,
        fastestTime: typeof parsed.fastestTime === "number" ? parsed.fastestTime : null
      };
    }
  } catch (e) {}
  return {
    levelsCleared: 0,
    wordsFound: 0,
    bonusWordsFound: 0,
    hintsUsed: 0,
    fastestTime: null
  };
}

function saveStats() {
  try {
    localStorage.setItem(STATS_KEY, JSON.stringify(gameStats));
  } catch (e) {}
}

let progressData = loadSavedProgress();
let gameStats = loadStats();
let currentLevelIndex = progressData.currentLevelIndex;
let unlockedLevelIndex = progressData.unlockedLevelIndex;
let foundWords = [];
let foundBonusWords = [];
let selectedIndices = [];
let isDragging = false;
let hintsLeft = 3;
let revealedLettersCount = {};
let timerInterval = null;
let secondsElapsed = 0;
let modalCallback = null;

const levelDisplay = document.getElementById("level-display");
const themeTitle = document.getElementById("theme-title");
const timerEl = document.getElementById("timer");
const gridBoard = document.getElementById("grid-board");
const hintsContainer = document.getElementById("hints-container");
const canvas = document.getElementById("line-canvas");
const ctx = canvas.getContext("2d");
const hintCountEl = document.getElementById("hint-count");
const bonusCountEl = document.getElementById("bonus-count");
const btnBonus = document.getElementById("btn-bonus");

const customModal = document.getElementById("custom-modal");
const modalTag = document.getElementById("modal-tag");
const modalTitle = document.getElementById("modal-title");
const modalBody = document.getElementById("modal-body");
const modalModeSection = document.getElementById("modal-mode-section");
const modalThemeSection = document.getElementById("modal-theme-section");
const modalLevelGrid = document.getElementById("modal-level-grid");
const modalBtn = document.getElementById("modal-btn");

function formatTime(totalSecs) {
  if (totalSecs === null || typeof totalSecs !== "number") return "--:--";
  const mins = String(Math.floor(totalSecs / 60)).padStart(2, "0");
  const secs = String(totalSecs % 60).padStart(2, "0");
  return mins + ":" + secs;
}

function showModal(options) {
  modalTag.textContent = options.tag;
  modalTitle.textContent = options.title;
  modalBody.innerHTML = options.bodyHTML;
  modalBtn.textContent = options.btnText || "Magpatuloy";
  modalCallback = options.onConfirm || null;

  modalModeSection.style.display = options.showMode ? "flex" : "none";
  modalThemeSection.style.display = options.showTheme ? "block" : "none";

  if (options.showLevels) {
    modalLevelGrid.style.display = "grid";
    modalLevelGrid.innerHTML = "";
    LEVELS.forEach(function(lvl, idx) {
      const btn = document.createElement("button");
      btn.className = "level-select-btn";
      if (idx === currentLevelIndex) btn.classList.add("current");

      if (idx <= unlockedLevelIndex) {
        btn.textContent = "Level " + lvl.level;
        btn.addEventListener("click", function() {
          closeModal();
          initGame(idx);
        });
      } else {
        btn.textContent = "Locked";
        btn.style.opacity = "0.45";
        btn.style.cursor = "not-allowed";
      }
      modalLevelGrid.appendChild(btn);
    });
  } else {
    modalLevelGrid.style.display = "none";
  }

  customModal.classList.add("active");
}

function closeModal() {
  SoundEngine.init();
  customModal.classList.remove("active");
  if (modalCallback) {
    const cb = modalCallback;
    modalCallback = null;
    cb();
  }
}

modalBtn.addEventListener("click", closeModal);
function initGame(levelIdx) {
  if (typeof levelIdx === "undefined") levelIdx = currentLevelIndex;
  currentLevelIndex = levelIdx % LEVELS.length;
  if (currentLevelIndex > unlockedLevelIndex) {
    unlockedLevelIndex = currentLevelIndex;
  }
  saveProgress(currentLevelIndex, unlockedLevelIndex);

  const levelData = LEVELS[currentLevelIndex];

  foundWords = [];
  foundBonusWords = [];
  selectedIndices = [];
  isDragging = false;
  hintsLeft = 3;
  revealedLettersCount = {};

  levelDisplay.textContent = "LEVEL " + levelData.level;
  themeTitle.textContent = levelData.theme;
  hintCountEl.textContent = hintsLeft;
  bonusCountEl.textContent = foundBonusWords.length;

  gridBoard.innerHTML = "";
  levelData.grid.forEach(function(letter, index) {
    const tile = document.createElement("div");
    tile.className = "tile";
    tile.dataset.index = index;

    const span = document.createElement("span");
    span.className = "tile-letter";
    span.textContent = letter;

    tile.appendChild(span);
    gridBoard.appendChild(tile);
  });

  renderHints();
  setTimeout(resizeCanvas, 50);
  startTimer();
}

function renderHints() {
  const levelData = LEVELS[currentLevelIndex];
  hintsContainer.innerHTML = "";

  levelData.words.forEach(function(word) {
    const pill = document.createElement("div");
    pill.className = "hint-pill";
    pill.dataset.word = word;
    if (foundWords.includes(word)) {
      pill.classList.add("solved");
      pill.textContent = word;
    } else {
      pill.textContent = word.length;
    }
    hintsContainer.appendChild(pill);
  });
}

function animateWordToTarget(word, indices, targetEl, isBonus, onComplete) {
  const tiles = document.querySelectorAll(".tile");

  if (!targetEl || indices.length === 0) {
    if (!isBonus) renderHints();
    if (onComplete) onComplete();
    return;
  }

  let sumX = 0;
  let sumY = 0;
  indices.forEach(function(idx) {
    const rect = tiles[idx].getBoundingClientRect();
    sumX += rect.left + rect.width / 2;
    sumY += rect.top + rect.height / 2;
  });

  const startX = sumX / indices.length;
  const startY = sumY / indices.length;

  const targetRect = targetEl.getBoundingClientRect();
  const endX = targetRect.left + targetRect.width / 2;
  const endY = targetRect.top + targetRect.height / 2;

  const floater = document.createElement("div");
  floater.className = isBonus ? "flying-word bonus-fly" : "flying-word";
  floater.textContent = word;
  floater.style.left = startX + "px";
  floater.style.top = startY + "px";
  document.body.appendChild(floater);

  floater.getBoundingClientRect();

  requestAnimationFrame(function() {
    floater.style.left = endX + "px";
    floater.style.top = endY + "px";
    floater.style.transform = "translate(-50%, -50%) scale(0.85)";
  });

  setTimeout(function() {
    floater.remove();
    if (isBonus) {
      targetEl.classList.remove("pop-in");
      void targetEl.offsetWidth;
      targetEl.classList.add("pop-in");
    } else {
      renderHints();
      const updatedPill = hintsContainer.querySelector('.hint-pill[data-word="' + word + '"]');
      if (updatedPill) {
        updatedPill.classList.add("pop-in");
      }
    }

    if (onComplete) onComplete();
  }, 450);
}

function resizeCanvas() {
  const rect = gridBoard.getBoundingClientRect();
  canvas.width = rect.width;
  canvas.height = rect.height;
  drawLine();
}

window.addEventListener("resize", resizeCanvas);

function startTimer() {
  clearInterval(timerInterval);
  secondsElapsed = 0;
  updateTimerDisplay();
  timerInterval = setInterval(function() {
    secondsElapsed++;
    updateTimerDisplay();
  }, 1000);
}

function updateTimerDisplay() {
  timerEl.textContent = formatTime(secondsElapsed);
}
function isAdjacent(idx1, idx2) {
  const r1 = Math.floor(idx1 / 4);
  const c1 = idx1 % 4;
  const r2 = Math.floor(idx2 / 4);
  const c2 = idx2 % 4;
  return Math.abs(r1 - r2) <= 1 && Math.abs(c1 - c2) <= 1 && idx1 !== idx2;
}

function getTileIndexFromPoint(clientX, clientY) {
  const el = document.elementFromPoint(clientX, clientY);
  if (!el) return null;
  const tile = el.closest(".tile");
  if (!tile) return null;
  return parseInt(tile.dataset.index, 10);
}

function handleStart(clientX, clientY) {
  SoundEngine.init();
  const idx = getTileIndexFromPoint(clientX, clientY);
  if (idx === null) return;

  isDragging = true;
  selectedIndices = [idx];
  SoundEngine.playDragPop(0);
  updateTileStyles();
  drawLine();
}

function handleMove(clientX, clientY) {
  if (!isDragging) return;
  const idx = getTileIndexFromPoint(clientX, clientY);
  if (idx === null) return;

  const lastIdx = selectedIndices[selectedIndices.length - 1];

  if (selectedIndices.length > 1 && idx === selectedIndices[selectedIndices.length - 2]) {
    selectedIndices.pop();
    SoundEngine.playDragPop(selectedIndices.length - 1);
    updateTileStyles();
    drawLine();
    return;
  }

  if (!selectedIndices.includes(idx) && isAdjacent(lastIdx, idx)) {
    selectedIndices.push(idx);
    SoundEngine.playDragPop(selectedIndices.length - 1);
    updateTileStyles();
    drawLine();
  }
}

function handleEnd() {
  if (!isDragging) return;
  isDragging = false;
  checkSelectedWord();
  selectedIndices = [];
  updateTileStyles();
  drawLine();
}

function updateTileStyles() {
  const tiles = document.querySelectorAll(".tile");
  tiles.forEach(function(tile, idx) {
    if (selectedIndices.includes(idx)) {
      tile.classList.add("selected");
    } else {
      tile.classList.remove("selected");
    }
  });
}

function triggerWrongShake(indices) {
  if (indices.length < 2) return;
  SoundEngine.playWrongShake();
  const tiles = document.querySelectorAll(".tile");
  indices.forEach(function(i) {
    const tile = tiles[i];
    if (tile) {
      tile.classList.remove("shake");
      void tile.offsetWidth;
      tile.classList.add("shake");
    }
  });
}

function drawLine() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (selectedIndices.length === 0) return;

  const boardRect = gridBoard.getBoundingClientRect();
  const tiles = document.querySelectorAll(".tile");

  const points = selectedIndices.map(function(idx) {
    const r = tiles[idx].getBoundingClientRect();
    return {
      x: r.left - boardRect.left + r.width / 2,
      y: r.top - boardRect.top + r.height / 2
    };
  });

  const lineWidth = Math.min(canvas.width, canvas.height) * 0.13;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.lineWidth = lineWidth;

  if (points.length === 1) {
    ctx.fillStyle = "#10b981";
    ctx.beginPath();
    ctx.arc(points[0].x, points[0].y, lineWidth / 2, 0, Math.PI * 2);
    ctx.fill();
    return;
  }

  const start = points[0];
  const end = points[points.length - 1];
  const gradient = ctx.createLinearGradient(start.x, start.y, end.x, end.y);
  gradient.addColorStop(0, "#10b981");
  gradient.addColorStop(0.35, "#3b82f6");
  gradient.addColorStop(0.65, "#ec4899");
  gradient.addColorStop(1, "#f59e0b");

  ctx.strokeStyle = gradient;
  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);
  for (let i = 1; i < points.length; i++) {
    ctx.lineTo(points[i].x, points[i].y);
  }
  ctx.stroke();
}

function checkSelectedWord() {
  const levelData = LEVELS[currentLevelIndex];
  const currentIndices = selectedIndices.slice();
  const formedWord = currentIndices.map(function(i) {
    return levelData.grid[i];
  }).join("");

  if (formedWord.length < 3) return;

  // 1. Target Word Match
  if (levelData.words.includes(formedWord) && !foundWords.includes(formedWord)) {
    foundWords.push(formedWord);
    gameStats.wordsFound++;
    saveStats();
    SoundEngine.playWordSuccess();

    const tiles = document.querySelectorAll(".tile");
    currentIndices.forEach(function(i) {
      tiles[i].classList.add("found");
    });

    const isLevelComplete = foundWords.length === levelData.words.length;
    if (isLevelComplete) {
      clearInterval(timerInterval);
      gameStats.levelsCleared++;
      if (gameStats.fastestTime === null || secondsElapsed < gameStats.fastestTime) {
        gameStats.fastestTime = secondsElapsed;
      }
      saveStats();
    }

    const targetPill = hintsContainer.querySelector('.hint-pill[data-word="' + formedWord + '"]');

    animateWordToTarget(formedWord, currentIndices, targetPill, false, function() {
      if (isLevelComplete) {
        SoundEngine.playLevelWin();
        const isLastLevel = currentLevelIndex === LEVELS.length - 1;
        const nextIdx = isLastLevel ? 0 : currentLevelIndex + 1;

        if (!isLastLevel && nextIdx > unlockedLevelIndex) {
          unlockedLevelIndex = nextIdx;
        }
        saveProgress(nextIdx, unlockedLevelIndex);

        const triviaHTML = levelData.trivia
          ? "<div class='trivia-box'><span class='trivia-label'>Alam Mo Ba?</span>" + levelData.trivia + "</div>"
          : "";

        setTimeout(function() {
          if (isLastLevel) {
            showModal({
              tag: "KUMPLETO NA",
              title: "Natapos Mo Na ang Lahat!",
              bodyHTML: "Binabati kita! Natapos mo ang lahat ng <strong>" + LEVELS.length + " levels</strong> ng findout. by MIGUEL." + triviaHTML,
              btnText: "Bumalik sa Level 1",
              onConfirm: function() {
                initGame(0);
              }
            });
          } else {
            showModal({
              tag: "TAGUMPAY",
              title: "Tapos na ang Level " + levelData.level,
              bodyHTML: "Natuklasan mo ang lahat ng salita sa loob ng <strong>" + timerEl.textContent + "</strong>." + triviaHTML,
              btnText: "Susunod na Level",
              onConfirm: function() {
                initGame(nextIdx);
              }
            });
          }
        }, 250);
      }
    });
    return;
  }

  // 2. Bonus Word Match
  if (
    !levelData.words.includes(formedWord) &&
    !foundBonusWords.includes(formedWord) &&
    BONUS_DICTIONARY.has(formedWord)
  ) {
    foundBonusWords.push(formedWord);
    bonusCountEl.textContent = foundBonusWords.length;
    gameStats.bonusWordsFound++;
    saveStats();
    SoundEngine.playBonusWord();

    if (foundBonusWords.length % 3 === 0) {
      hintsLeft++;
      hintCountEl.textContent = hintsLeft;
    }

    animateWordToTarget(formedWord, currentIndices, btnBonus, true);
    return;
  }

  // 3. Wrong Word Shake
  if (!foundWords.includes(formedWord) && !foundBonusWords.includes(formedWord)) {
    triggerWrongShake(currentIndices);
  }
}
gridBoard.addEventListener("touchstart", function(e) {
  e.preventDefault();
  const touch = e.touches[0];
  handleStart(touch.clientX, touch.clientY);
}, { passive: false });

gridBoard.addEventListener("touchmove", function(e) {
  e.preventDefault();
  const touch = e.touches[0];
  handleMove(touch.clientX, touch.clientY);
}, { passive: false });

gridBoard.addEventListener("touchend", handleEnd);

gridBoard.addEventListener("mousedown", function(e) {
  handleStart(e.clientX, e.clientY);
});

window.addEventListener("mousemove", function(e) {
  handleMove(e.clientX, e.clientY);
});

window.addEventListener("mouseup", handleEnd);

// Sound Mute / Unmute Button
document.getElementById("btn-sound").addEventListener("click", function() {
  SoundEngine.setMuted(!appSettings.muted);
});

// Theme Switcher Options
document.querySelectorAll(".theme-opt-btn").forEach(function(btn) {
  btn.addEventListener("click", function() {
    applyTheme(btn.dataset.theme);
  });
});

// Bonus Words Info Button
btnBonus.addEventListener("click", function() {
  SoundEngine.init();
  const listText = foundBonusWords.length > 0
    ? "Mga nahanap sa level na ito:\n<strong>" + foundBonusWords.join(", ") + "</strong>"
    : "Wala pang extra na salita sa level na ito.";

  showModal({
    tag: "BONUS WORDS (" + foundBonusWords.length + ")",
    title: "Mga Extra na Salita",
    bodyHTML: "Makakakuha ka ng <strong>+1 Hint</strong> sa bawat 3 extra na salitang Tagalog na mabubuo mo sa board.\n\n" + listText,
    btnText: "Isara"
  });
});

// Stats Modal Button
document.getElementById("btn-stats").addEventListener("click", function() {
  SoundEngine.init();
  const statsHTML =
    "<div class='stats-grid'>" +
      "<div class='stat-card'><div class='stat-value'>" + (unlockedLevelIndex + 1) + " / " + LEVELS.length + "</div><div class='stat-label'>Naabot na Level</div></div>" +
      "<div class='stat-card'><div class='stat-value'>" + formatTime(gameStats.fastestTime) + "</div><div class='stat-label'>Pinakamabilis</div></div>" +
      "<div class='stat-card'><div class='stat-value'>" + gameStats.wordsFound + "</div><div class='stat-label'>Nahanap na Salita</div></div>" +
      "<div class='stat-card'><div class='stat-value'>" + gameStats.bonusWordsFound + "</div><div class='stat-label'>Bonus Words</div></div>" +
    "</div>";

  showModal({
    tag: "ESTADISTIKA",
    title: "Iyong Record",
    bodyHTML: statsHTML,
    btnText: "Isara"
  });
});

// Hint Button
document.getElementById("btn-hint").addEventListener("click", function() {
  SoundEngine.init();
  if (hintsLeft <= 0) {
    showModal({
      tag: "PAALALA",
      title: "Ubos na ang Hint",
      bodyHTML: "Nagamit mo na ang lahat ng hint. Makakakuha ka ng +1 hint sa bawat 3 bonus words o sa susunod na level.",
      btnText: "Naintindihan"
    });
    return;
  }

  const levelData = LEVELS[currentLevelIndex];
  const remainingWords = levelData.words.filter(function(w) {
    return !foundWords.includes(w);
  });

  if (remainingWords.length > 0) {
    let wordToReveal = remainingWords[0];
    const currentRevealed = revealedLettersCount[wordToReveal] || 0;

    if (currentRevealed >= wordToReveal.length && remainingWords.length > 1) {
      wordToReveal = remainingWords[1];
    }

    const prevCount = revealedLettersCount[wordToReveal] || 0;
    const nextCount = Math.min(prevCount + 1, wordToReveal.length);
    revealedLettersCount[wordToReveal] = nextCount;

    hintsLeft--;
    hintCountEl.textContent = hintsLeft;
    gameStats.hintsUsed++;
    saveStats();

    const maskedDisplay = wordToReveal
      .split("")
      .map(function(char, i) {
        return i < nextCount ? char : "_";
      })
      .join(" ");

    showModal({
      tag: "CLUE (" + nextCount + " NG " + wordToReveal.length + " LETRA)",
      title: "Karagdagang Gabay",
      bodyHTML: "Narito ang susunod na letra para sa hinahanap na salita (" + wordToReveal.length + " na letra):<span class='clue-letters'>" + maskedDisplay + "</span>",
      btnText: "Isara"
    });
  }
});

// Levels Modal Button
document.getElementById("btn-levels").addEventListener("click", function() {
  SoundEngine.init();
  showModal({
    tag: "MGA LEVEL",
    title: "Pumili ng Stage",
    bodyHTML: "Pindutin ang level na gusto mong laruin:",
    btnText: "Kanselahin",
    showLevels: true
  });
});

// Settings & Instructions Modal Button (Sa loob ng Game at sa Home)
function openSettingsModal() {
  SoundEngine.init();
  showModal({
    tag: "SETTINGS AT GABAY",
    title: "findout. by MIGUEL",
    bodyHTML: "I-drag ang daliri sa magkakatabing letra upang mabuo ang mga salita. May 3 hints sa bawat level at +1 hint sa bawat 3 bonus words.",
    btnText: "Isara",
    showTheme: true
  });
}

document.getElementById("btn-menu").addEventListener("click", openSettingsModal);
document.getElementById("btn-home-settings").addEventListener("click", openSettingsModal);

// =========================================
// SPLASH, LOADING & HOME SCREEN NAVIGATION
// =========================================
const studioSplash = document.getElementById("studio-splash");
const loadingScreen = document.getElementById("loading-screen");
const homeScreen = document.getElementById("home-screen");

// Sequence: K.BUDDIES STUDIO (2s) -> findout. Loading (2.2s) -> Home Menu
setTimeout(function() {
  studioSplash.classList.remove("active");
  loadingScreen.classList.add("active");

  setTimeout(function() {
    loadingScreen.classList.remove("active");
    homeScreen.classList.add("active");
  }, 2200);
}, 2000);

// Classic Button -> Lalabas ang 4x4 Mode option
document.getElementById("btn-classic").addEventListener("click", function() {
  SoundEngine.init();
  showModal({
    tag: "CLASSIC",
    title: "Pumili ng Mode",
    bodyHTML: "Piliin ang available na mode para magsimula:",
    btnText: "Bumalik",
    showMode: true
  });
});

// 4x4 Mode Choice -> Papasok sa mismong game
document.getElementById("btn-mode-4x4").addEventListener("click", function() {
  closeModal();
  homeScreen.classList.remove("active");
  initGame(currentLevelIndex);
});

// Back to Home Button mula sa Game Header
document.getElementById("btn-back-home").addEventListener("click", function() {
  SoundEngine.init();
  clearInterval(timerInterval);
  homeScreen.classList.add("active");
});

// Initialize Mute Icon State
SoundEngine.setMuted(appSettings.muted);
