/* Portfolio data: [id, legacy category, title (original language), description (EN, translations in i18n.js DESC), length, views, year] */
const RAW = [
 // music · Chillout Studio Lab
 ["9dWPzUXUvcw","folk","Yorgun Yıllarım","Emotional Turkish duet, male and female vocals.","5:21",100320,2025],
 ["DdNPjuhmMRo","folk","Bara Bara (Turkish Folk)","Rida Idris' hit reworked in Anatolian folk style.","4:23",642,2025],
 ["lKywBacc6-U","rock","Winou Habibi","Khaled feat. Mr.B. Rock 'n' Raï fusion.","5:19",1988,2026],
 ["XPJExmJAW8o","rock","Yam Laawina Ezzarga","Tunisian folklore as oriental metal.","3:30",132,2026],
 ["RyqUBCaV2nU","rock","Sheel Sheel","Gaza's anthem of freedom, as hard rock.","3:02",74,2025],
 ["HOYWrwyhCQ8","ost","Güneşin Şerri","Dark modern Turkish drama theme, piano and strings.","2:53",202,2026],
 ["kyGob8XQKV8","ost","Sultan's Fury I","Epic Ottoman‑era battle theme.","4:08",141,2026],
 ["SGgD4eruRfE","ost","Sultan's Fury II","Orchestral sequel with war drums.","3:17",88,2026],
 ["-goo2AFd2Ss","dance","Git! Git! (Bara Bara)","Libyan pop as an Afro house cover, feat. Rida Idris.","4:14",336,2026],
 ["cdRlaILi7KU","dance","Boom Boom… Floorعالـ","High‑energy Arabic club track.","3:03",298,2026],
 ["_WNcAbS0X60","dance","Mawlay Rudra","Lotfi Bouchnek feat. N1RVAAN, mixed by Mr.B.","6:30",341,2023],
 ["2ZL3jqjBbxk","dance","Chillout Mix 1","Deep, vocal and Afro house DJ set.","56:26",119,2023],
 ["sJcpGHRa1hA","dance","Saturday (Bassem Extended)","Extended DJ version of Notorious feat. Pitbull.","4:13",1526,2011],
 ["7K0vWRJJVe0","poem","Ana La A'shaq Al‑Ru'asa","Poem by Mohamed Sghaier Ouled Ahmed, set to music.","3:07",239,2026],
 ["x6sMxI4SEIs","poem","Cease Your Blame","Abu Nuwas' wine poem over a jazzy bar rhythm.","4:32",76,2025],
 // video · TV
 ["nTpPZXjRWQo","tv","العدوان على إيران: هل نتجه نحو حرب عالمية ثالثة؟","Al Qatiba TV · long‑form interview with Safi Said. Production and post‑production.","2:59:34",759303,2026],
 ["mMstNNqO7vs","tv","تونس الموريسكيّة: قصّة أكبر عمليّة توطين في تاريخ البلاد","Al Qatiba TV · Maahouch Podcast, episode 1. Production and post‑production.","1:05:58",123858,2025],
 ["WJ-_28V_AoQ","tv","Zitouna, Episode 26","Ramadan TV programme, 2009–2010 season (excerpt).","4:58",4075,2011],
 ["83ny3n9JKrY","tv","Shahia Tayba","Ramadan 2012 cooking show on Al Wataniya 1.","19:49",1373,2014],
 ["6d1t4H6Qdng","tv","Caméra Cachée","Hidden‑camera show with Raouf Kouka, Ramadan 2009.","4:23",772,2014],
 ["RDfiWyWITJE","drama","Dragunov, Episode 15","Full episode of the Dragunov series.","47:23",75,2014],
 ["InpZy933TaY","tv","TWT Motors, Episode 1","Motoring programme, first episode.","44:38",50,2013],
 ["5ecWTVS4d8E","tv","TWT Motors: Just for Fun","Motoring programme segment.","1:09",11,2014],
 ["fMyGF-vmsEc","tv","Fast CAN, Episode 4","Africa Cup of Nations sports show.","6:53",15,2014],
 ["PF1FtNIucec","tv","Fast Sport","Sports magazine, 19 June 2012.","4:37",8,2014],
 ["cRrhuJ-hF-s","tv","JVC Team Sport: Best Of","Highlights reel, April 2013.","3:25",9,2014],
 ["iIWgc5V81GM","tv","Bel Libi","Libyan TV programme برنامج بالليبي.","1:00:59",29,2014],
 ["vaQsHr2Y7v8","tv","PG Mas2oul, Episode 6","TV programme episode.","14:15",19,2018],
 ["l-H70Qx6rt0","tv","Idha'at, Episode 8","Religious‑culture programme إضاءات.","19:12",12,2018],
 ["KBflTJ1M65o","tv","Iqra Ma'i, Episode 1","Reading programme إقرأ معي.","49:43",16,2018],
 ["UJ_Dv10ARPU","tv","Al Risk","Long‑form TV production الريسك.","37:02",52,2023],
 // news & political
 ["MLEZfCrlxjk","news","Tunisia Elections","Report on the Tunisian Constituent Assembly elections.","8:15",392,2012],
 ["lGTjzleNCZ0","news","Reportage Ettakatol","Party campaign report.","4:29",45,2012],
 ["xyYqwPyGt9Q","news","Mustapha Ben Jaafar Speech","Ettakatol campaign speech.","3:32",59,2012],
 ["NHRy8BOc5bc","news","Dafater Siyassiya: Ahmed Ben Salah","Political interview series.","8:18",165,2014],
 ["P9ZRUGJ5ROg","news","Dafater Siyassiya: Khemais Mejri","Political interview series.","9:03",61,2014],
 ["NEcRbO20wwY","news","Dafater Siyassiya: Taieb Baccouche","Political interview series.","10:05",35,2014],
 ["dn0-Kup5Itg","news","Dafater Siyassiya: Chokri Belaid","Political interview series.","4:46",28,2014],
 ["kJWUQ4mQX_8","news","Dafater Siyassiya: Ahmed El Mannaai","Political interview series.","7:19",9,2014],
 ["AIZK8vb_3OI","news","Interview: Moncef Marzouki","Special interview حوار خاص.","6:55",20,2014],
 // promos & trailers
 ["ZL2hscYnstE","drama","Poupées Brisées","Feature film trailer.","0:51",2018,2013],
 ["ctmLQRNlqgY","drama","La Dame du Lac","Film excerpts.","2:32",266,2011],
 ["XzBBP6LAfBM","drama","Lost in Tunisia","Trailer for the doc‑fiction by Elyes Baccar, Gaia Production.","1:22",256,2018],
 ["uGiBMuhi4zw","promo","Edwi Liby · Salam TV","TV programme promo.","1:46",219,2019],
 ["_sg6ML3NAmg","promo","Refugee Day","Awareness campaign promo.","1:00",161,2021],
 ["8tcy97aIQjM","drama","Zanget Errih","Teasers for the drama series.","3:55",128,2020],
 ["24w_z_xF3KA","promo","Alnabaa Sport Sting","Channel sting for sports, 2018.","0:22",89,2018],
 ["_b-Yy45NvKM","doc","Unités Spéciales","Documentary on Tunisia's police and army special units, Elhiwar Ettounsi TV. Senior editor.","1:53",86,2023],
 ["_4bic9Lda_A","promo","Abed Kermen","Programme promo.","1:25",65,2014],
 ["FnQV9xzweRY","drama","El3ila Wejawha","Web drama series promo.","1:28",49,2021],
 ["FjxA03EBdbY","promo","NMC Tripoli Media Days","Event promo for Libya's National Media Corporation.","0:44",38,2024],
 ["gOoiJ_VYnD4","promo","Taieb Baccouche","Programme promo.","1:28",25,2014],
 ["mK25Vm-X2jw","promo","NMC Media Forum","Forum promo for Libya's National Media Corporation.","1:45",23,2024],
 ["A6Anx8EEEc0","promo","NMC Presentation","Presentation film for Libya's National Media Corporation.","1:23",23,2024],
 ["C1iqNMAh0AI","drama","Wassef","Drama series promo, part 3.","1:35",18,2021],
 ["cp6h2uBb8GE","promo","Mosala7a","Programme promo.","1:08",8,2018],
 ["cw7Ttp5OjI8","promo","Mosala7a (alt. cut)","Programme promo, second version.","1:21",6,2018],
 ["NoxfRhcLRW4","promo","Ala Dhemmati","Programme promo.","1:12",2,2017],
 // commercials
 ["fl2-Au6ZMm4","ads","Soirée Porsche 2010","Porsche Cayenne launch in Hammamet with Janet Jackson. Director and vision mixer.","11:19",378,2014],
 ["hrDroUmjOEw","ads","Carrefour · Chariot Magique","Retail campaign spot.","2:31",83,2014],
 ["5XH1OpnbUWQ","ads","TWT Motors","Dealer promo film.","2:09",58,2012],
 ["kJd3D2EowC8","ads","Biscuit FP7","Product report.","4:00",58,2011],
 ["qxBOzMYNh_M","ads","Discover Motul","YouTube channel launch spot.","1:16",54,2014],
 ["sjbCYFHc9Ss","ads","Charal · Doublement Bon","Contest winners film.","1:14",24,2014],
 ["QFVPrYJkhbA","ads","TWT Motors (January)","Dealer promo film.","2:10",22,2014],
 ["8j-41yyYC5E","ads","Alex Caizergues, Tahiti","Time‑lapse test with the kitesurf champion.","1:08",18,2014],
 // documentaries
 ["Fw-zswEiCmk","doc","Libya Independence","Documentary دولة الإستقلال.","40:29",85,2018],
 ["sV7vpPQu2-A","doc","World Cup Russia 2018","Memories from the tournament.","27:49",72,2020],
 ["7rFqG7FeQlE","doc","Minarets of Libya: Gurgi Mosque","Heritage documentary مآذن من ليبيا.","22:40",36,2018],
 ["sjLvlEBAvlE","doc","Eyes: The Music of Nature","Documentary عيون: الموسيقى دندنة الطبيعة.","7:59",31,2018],
 // music videos & visuals
 ["Rlqzmb1XB0c","mv","Ala Jalek","Music video for Nawel Kraiem, Atlas Vision. Senior editor.","6:51",622,2014],
 ["Km8_ssfj8rw","mv","Dragunov","Official music video.","3:57",370,2016],
 ["xJzz9h975Yg","mv","Anthem of the Revolution","Visual piece documenting an unforgettable moment نشيد الثورة.","1:50",119,2017],
 ["jqkNxfHi-N0","mv","The City Has Changed","Visual poem by poet Mahmoud Al‑Awami.","1:23",53,2018]
];
const MUSIC_CATS=["ost","rock","dance","folk","poem"];
const ALL = RAW.map(([id,cat,t,d,len,v,y])=>({id,cat,t,d,len,v,y}));
const byId = Object.fromEntries(ALL.map(w=>[w.id,w]));
const MUSIC = ALL.filter(w=>MUSIC_CATS.includes(w.cat));
const WORK = ALL.filter(w=>!MUSIC_CATS.includes(w.cat));

/* New portfolio categories (a project can sit in several). Only verified links:
   cinema = projects where the CV credits shooting / directing / filming;
   post = projects tied to a CV editing or post-production role, plus docs, drama and music videos. */
const DIGITAL_IDS=["nTpPZXjRWQo","mMstNNqO7vs","qxBOzMYNh_M","_sg6ML3NAmg","xJzz9h975Yg","jqkNxfHi-N0","FnQV9xzweRY"];
const CINEMA_IDS=["nTpPZXjRWQo","mMstNNqO7vs","fl2-Au6ZMm4","8j-41yyYC5E"];
const PROJECT_CATS=["commercial","broadcast","documentary","digital","cinema","post"];
function catsFor(w){
  const s=new Set();
  if(w.cat==="ads") s.add("commercial");
  if(["tv","news","promo"].includes(w.cat)) s.add("broadcast");
  if(["doc","drama"].includes(w.cat)) s.add("documentary");
  if(w.cat==="mv"||DIGITAL_IDS.includes(w.id)) s.add("digital");
  if(CINEMA_IDS.includes(w.id)) s.add("cinema");
  if(["doc","drama","mv"].includes(w.cat)||CAREER_BASE.some(c=>c.ids.includes(w.id))) s.add("post");
  return [...s];
}
WORK.forEach(w=>w.cats=catsFor(w));
/* Index of the CV role each project belongs to (for "My role" and "Client / organisation"). */
WORK.forEach(w=>{const i=CAREER_BASE.findIndex(c=>c.ids.includes(w.id)); w.career=i});
/* Curated order: strongest, most recent and most varied work first. */
const FEATURED=["nTpPZXjRWQo","mMstNNqO7vs","fl2-Au6ZMm4","_b-Yy45NvKM","XzBBP6LAfBM","Rlqzmb1XB0c","ZL2hscYnstE","uGiBMuhi4zw","Fw-zswEiCmk","hrDroUmjOEw","8tcy97aIQjM","sV7vpPQu2-A"];
WORK.sort((a,b)=>{const fa=FEATURED.indexOf(a.id),fb=FEATURED.indexOf(b.id);
  if(fa>=0||fb>=0) return (fa<0?99:fa)-(fb<0?99:fb); return b.y-a.y||b.v-a.v});

const SHOWREEL={src:"https://assets.vidiq.com/compositions/10d80cc1-050b-4617-833b-210930432a14/yp2ibs3tmb49vbonh0sdbs4r.mp4", poster:"https://i.ytimg.com/vi/nTpPZXjRWQo/maxresdefault.jpg"};
const CV_URL="assets/cv/Bassem-Hachani-CV-2026.pdf";
const HERO_IDS=["nTpPZXjRWQo","fl2-Au6ZMm4","_b-Yy45NvKM","XzBBP6LAfBM","Rlqzmb1XB0c","mMstNNqO7vs","ZL2hscYnstE","uGiBMuhi4zw","Fw-zswEiCmk","hrDroUmjOEw","8tcy97aIQjM","sV7vpPQu2-A"];
const SVC_META=[{cat:"cinema",img:"fl2-Au6ZMm4"},{cat:"post",img:"_b-Yy45NvKM"},{cat:"broadcast",img:"uGiBMuhi4zw"},{cat:"digital",img:"mMstNNqO7vs"},{cat:"digital",img:"nTpPZXjRWQo"}];
const BRANDS=["Porsche","Coca‑Cola","Orange","Ooredoo","KIA","Carrefour","L’Oréal","Michelin","UNESCO","African Development Bank"];
