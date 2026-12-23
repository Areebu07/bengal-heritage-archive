(function () {
  var IA = "https://archive.org/details/";
  var PG = "https://www.gutenberg.org/ebooks/";
  var THEMES = { GAZ: "Places & gazetteers", HIS: "History & records", MAP: "Maps & census", SOC: "People & society", LIT: "Language & literature" };
  // [theme, title, author, year, why, url, starred, note]
  var BOOKS = [
    ["GAZ","Dacca (Eastern Bengal District Gazetteers)","B. C. Allen",1912,"The standard reference on Dhaka district: villages, trade, communities and history.",IA+"daccaallen00alle",1],
    ["GAZ","Chittagong","L. S. S. O'Malley",1908,"The port city and its hinterland, with settlement history.",IA+"in.ernet.dli.2015.228204"],
    ["GAZ","Chittagong Hill Tracts","R. H. Sneyd Hutchinson",1909,"Hill peoples and frontier administration.",IA+"dli.ministry.07913"],
    ["GAZ","Noakhali","J. E. Webster",1911,"A district many diaspora families trace their roots to.",IA+"dli.ministry.07917"],
    ["GAZ","Tippera (Comilla)","J. E. Webster",1910,"Another large source of emigration, with village-level detail.",IA+"dli.ministry.07920"],
    ["GAZ","Bogra","J. N. Gupta",1910,"North Bengal, including the antiquities of Mahasthangarh.",IA+"dli.ministry.07911"],
    ["GAZ","Rangpur","J. A. Vas",1911,"Agrarian life and villages of the north.",IA+"dli.ministry.07919"],
    ["GAZ","Dinajpur","F. W. Strong",1912,"Temples, early settlement and land in North Bengal.",IA+"in.ernet.dli.2015.228205"],
    ["GAZ","Mymensingh (Bengal District Gazetteers)","F. A. Sachse",1917,"The district behind the Mymensingh ballads.",IA+"dli.ministry.07413"],
    ["GAZ","Khulna","L. S. S. O'Malley",1908,"Delta villages on the edge of the Sundarbans.",IA+"dli.ministry.07400"],
    ["GAZ","Pabna","L. S. S. O'Malley",1923,"Silk, jute and river trade.",IA+"dli.ministry.07417"],
    ["GAZ","Rajshahi","L. S. S. O'Malley",1916,"North-west Bengal and the Barind tract.",IA+"dli.csl.3031"],
    ["GAZ","Jalpaiguri","J. F. Gruning",1911,"The Duars and the tea country.",IA+"dli.ministry.07915"],
    ["GAZ","Murshidabad","L. S. S. O'Malley",1914,"The former capital of the Nawabs of Bengal.",IA+"dli.ministry.07411"],
    ["GAZ","Nadia","J. H. E. Garrett",1910,"Nabadwip and its scholarly tradition.",IA+"dli.ministry.07416"],
    ["GAZ","24 Parganas","L. S. S. O'Malley",1914,"The district south and east of Calcutta, including Deganga.",IA+"dli.ministry.07372"],
    ["GAZ","Hooghly","L. S. S. O'Malley and M. Chakravarti",1912,"Colonial-era river towns near Calcutta.",IA+"dli.csl.3116"],
    ["HIS","A Statistical Account of Bengal, Vol. 5: Dacca division","W. W. Hunter",1875,"District-by-district population, land tenure, crops, trade and customs.",IA+"india.history.resource.77657",1,"Hunter wrote as a colonial administrator. Read his judgements of local people critically."],
    ["HIS","The Annals of Rural Bengal (2nd ed.)","W. W. Hunter",1868,"Village life, famine and land records under early British rule.",IA+"annalsofruralben01hunt"],
    ["HIS","The History of Bengal","Charles Stewart",1813,"An early English-language history, from the first Muslim conquest to 1757.",IA+"TheHistoryOfBengal"],
    ["HIS","A Sketch of the Topography and Statistics of Dacca","James Taylor",1840,"An early survey of Dhaka's neighbourhoods, trades and people.",IA+"asketchtopograp00taylgoog"],
    ["HIS","The Romance of an Eastern Capital","F. B. Bradley-Birt",1906,"A readable city history with period photographs.",IA+"romanceofeastern00brad"],
    ["HIS","The District of Bakarganj: Its History and Statistics","Henry Beveridge",1876,"Local history of the Barisal region.",IA+"districtofbkar00beve"],
    ["HIS","Ain-i-Akbari, Vol. 1 (trans. H. Blochmann)","Abu'l-Fazl",1873,"Akbar's court, treasury, mint and army. The Bengal chapter is in Volume 2.",IA+"india.history.resource.323"],
    ["MAP","A Bengal Atlas","James Rennell",1781,"The first detailed survey maps of Bengal, made 1764 to 1777.",IA+"bim_eighteenth-century_a-bengal-atlas-containi_rennell-james_1781"],
    ["MAP","Census of India 1901, Vol. 6, Pt. 1: Bengal report","E. A. Gait",1902,"Population, religion, language and caste by district. Good for placing family origins.",IA+"in.gov.ignca.30990",0,"Pages 185 and 186 are missing from this scan (Part 2)."],
    ["MAP","Census of India 1911, Vol. 5: Bengal, Bihar and Orissa, and Sikkim, Pt. 1 (Report)","L. S. S. O'Malley",1913,"The next census, ten years on. The tables are in Part 2.",IA+"india.history.resource.92556"],
    ["MAP","Census of India 1911, Vol. 5: Bengal, Pt. 2 (Tables)","L. S. S. O'Malley",1913,"District and thana tables that go with the 1911 report.",IA+"india.history.resource.92566"],
    ["SOC","The Tribes and Castes of Bengal: Anthropometric Data, Vol. 2","H. H. Risley",1891,"Tables of body measurements by caste, with people's names and districts. This volume covers Bihar, the North-Western Provinces and Oudh, and Punjab, not Bengal proper.",IA+"tribesandcastes00rislgoog",0,"Built on colonial race science that is now discredited. Useful as a record of what officials believed."],
    ["SOC","Indian Musalmans","W. Nassau Lees",1871,"Letters to The Times and articles on Muslim education in British India, with Macaulay's Minute.",IA+"indianmusalmans00huntgoog",0,"A primary source on British attitudes in 1871. Read it critically. Despite its address on the Internet Archive, this is not W. W. Hunter's book of the same title."],
    ["SOC","Notes on the Races, Castes and Trades of Eastern Bengal","James Wise",1883,"Community-level ethnography of eastern Bengal.",IA+"notes-on-the-races-castes-and-trades-of-eastern-bengal-by-james-wise-ed-1883",0,"Shares the colonial framing of Risley's work."],
    ["LIT","History of Bengali Language and Literature","Dinesh Chandra Sen",1911,"The foundational survey of Bengali literature, written in English.",IA+"historyofbengali00sendrich",1],
    ["LIT","The Folk-Literature of Bengal","Dinesh Chandra Sen",1920,"Folk tales, rhymes and songs collected for Calcutta University.",IA+"folkliteratureof00send"],
    ["LIT","Eastern Bengal Ballads: Mymensing, Vol. 1, Pt. 1","Dinesh Chandra Sen (ed.)",1923,"Village ballads from present-day Bangladesh, with English translations.",IA+"easternbengalbal032892mbp",1],
    ["LIT","Eastern Bengal Ballads, Vol. 2, Pt. 1","Dinesh Chandra Sen (ed.)",1926,"The second volume of the Mymensingh ballad collection.",IA+"easternbengaibal11dine"],
    ["LIT","Gitanjali (Song Offerings)","Rabindranath Tagore",1912,"Tagore's own English versions of the poems that won the 1913 Nobel Prize.",PG+"7164",1],
    ["LIT","Folk-Tales of Bengal","Lal Behari Day",1883,"A classic English collection of tales told in Bengali homes.",PG+"38488"],
    ["LIT","My Reminiscences","Rabindranath Tagore",1917,"Tagore's memoir of a Calcutta childhood.",PG+"22217"],
    ["LIT","The Home and the World","Rabindranath Tagore",1919,"A novel of the Swadeshi years after the 1905 partition of Bengal.",PG+"7166"],
    ["LIT","The Hungry Stones and Other Stories","Rabindranath Tagore",1916,"Short stories set in rural and small-town Bengal.",PG+"2518"]
  ];
  // Hosted copies of the catalog scans, keyed by Internet Archive id. [label, path, size]
  var FILES = {"daccaallen00alle":[["PDF","books/catalog/allen-dacca-gazetteer-1912.pdf","7.0 MB"]],"in.ernet.dli.2015.228204":[["PDF","books/catalog/chittagong-gazetteer-1908.pdf","9.8 MB"]],"dli.ministry.07913":[["PDF","books/catalog/chittagong-hill-tracts-gazetteer-1909.pdf","4.4 MB"]],"dli.ministry.07917":[["Part 1","books/catalog/noakhali-gazetteer-1911-part1.pdf","5.2 MB"],["Part 2","books/catalog/noakhali-gazetteer-1911-part2.pdf","4.4 MB"]],"dli.ministry.07920":[["PDF","books/catalog/tippera-gazetteer-1910.pdf","6.3 MB"]],"dli.ministry.07911":[["PDF","books/catalog/bogra-gazetteer-1910.pdf","8.3 MB"]],"dli.ministry.07919":[["PDF","books/catalog/rangpur-gazetteer-1911.pdf","7.6 MB"]],"in.ernet.dli.2015.228205":[["PDF","books/catalog/dinajpur-gazetteer-1912.pdf","8.0 MB"]],"dli.ministry.07413":[["Part 1","books/catalog/sachse-mymensingh-gazetteer-1917-part1.pdf","6.3 MB"],["Part 2","books/catalog/sachse-mymensingh-gazetteer-1917-part2.pdf","6.1 MB"],["Part 3","books/catalog/sachse-mymensingh-gazetteer-1917-part3.pdf","5.8 MB"]],"dli.ministry.07400":[["PDF","books/catalog/omalley-khulna-gazetteer-1908.pdf","9.4 MB"]],"dli.ministry.07417":[["PDF","books/catalog/omalley-pabna-gazetteer-1923.pdf","4.9 MB"]],"dli.csl.3031":[["PDF","books/catalog/omalley-rajshahi-gazetteer-1916.pdf","8.0 MB"]],"dli.ministry.07915":[["PDF","books/catalog/gruning-jalpaiguri-gazetteer-1911.pdf","7.2 MB"]],"dli.ministry.07411":[["PDF","books/catalog/omalley-murshidabad-gazetteer-1914.pdf","10.7 MB"]],"dli.ministry.07416":[["PDF","books/catalog/garrett-nadia-gazetteer-1910.pdf","10.4 MB"]],"dli.ministry.07372":[["PDF","books/catalog/omalley-24-parganas-gazetteer-1914.pdf","11.6 MB"]],"dli.csl.3116":[["PDF","books/catalog/omalley-hooghly-gazetteer-1912.pdf","15.5 MB"]],"india.history.resource.77657":[["Part 1","books/catalog/hunter-statistical-account-bengal-v5-dacca-1875-part1.pdf","5.0 MB"],["Part 2","books/catalog/hunter-statistical-account-bengal-v5-dacca-1875-part2.pdf","5.4 MB"],["Part 3","books/catalog/hunter-statistical-account-bengal-v5-dacca-1875-part3.pdf","5.1 MB"],["Part 4","books/catalog/hunter-statistical-account-bengal-v5-dacca-1875-part4.pdf","5.6 MB"]],"annalsofruralben01hunt":[["PDF","books/catalog/hunter-annals-of-rural-bengal-1868.pdf","9.0 MB"]],"TheHistoryOfBengal":[["Part 1","books/catalog/stewart-history-of-bengal-1813-part1.pdf","13.0 MB"],["Part 2","books/catalog/stewart-history-of-bengal-1813-part2.pdf","15.5 MB"]],"asketchtopograp00taylgoog":[["PDF","books/catalog/taylor-topography-statistics-dacca-1840.pdf","12.4 MB"]],"romanceofeastern00brad":[["PDF","books/catalog/bradley-birt-dacca-1906.pdf","8.0 MB"]],"districtofbkar00beve":[["Part 1","books/catalog/beveridge-bakarganj-1876-part1.pdf","8.0 MB"],["Part 2","books/catalog/beveridge-bakarganj-1876-part2.pdf","8.1 MB"]],"india.history.resource.323":[["Part 1","books/catalog/blochmann-ain-i-akbari-v1-1873-part1.pdf","20.2 MB"],["Part 2","books/catalog/blochmann-ain-i-akbari-v1-1873-part2.pdf","20.8 MB"]],"bim_eighteenth-century_a-bengal-atlas-containi_rennell-james_1781":[["Part 1","books/catalog/rennell-bengal-atlas-1781-part1.pdf","21.0 MB"],["Part 2","books/catalog/rennell-bengal-atlas-1781-part2.pdf","18.9 MB"],["Part 3","books/catalog/rennell-bengal-atlas-1781-part3.pdf","19.2 MB"],["Part 4","books/catalog/rennell-bengal-atlas-1781-part4.pdf","20.8 MB"]],"in.gov.ignca.30990":[["Part 1","books/catalog/census-india-1901-bengal-report-part1.pdf","12.2 MB"],["Part 2","books/catalog/census-india-1901-bengal-report-part2.pdf","12.2 MB"],["Part 3","books/catalog/census-india-1901-bengal-report-part3.pdf","12.7 MB"],["Part 4","books/catalog/census-india-1901-bengal-report-part4.pdf","11.2 MB"]],"india.history.resource.92556":[["Part 1","books/catalog/census-india-1911-bengal-part1-report-part1.pdf","13.2 MB"],["Part 2","books/catalog/census-india-1911-bengal-part1-report-part2.pdf","13.7 MB"],["Part 3","books/catalog/census-india-1911-bengal-part1-report-part3.pdf","12.7 MB"],["Part 4","books/catalog/census-india-1911-bengal-part1-report-part4.pdf","13.6 MB"]],"india.history.resource.92566":[["Part 1","books/catalog/census-india-1911-bengal-part2-tables-part1.pdf","13.0 MB"],["Part 2","books/catalog/census-india-1911-bengal-part2-tables-part2.pdf","13.3 MB"]],"tribesandcastes00rislgoog":[["PDF","books/catalog/risley-tribes-castes-bengal-v1-1891.pdf","13.8 MB"]],"indianmusalmans00huntgoog":[["PDF","books/catalog/lees-indian-musalmans-1871.pdf","2.0 MB"]],"notes-on-the-races-castes-and-trades-of-eastern-bengal-by-james-wise-ed-1883":[["Part 1","books/catalog/wise-races-castes-trades-eastern-bengal-1883-part1.pdf","7.0 MB"],["Part 2","books/catalog/wise-races-castes-trades-eastern-bengal-1883-part2.pdf","6.6 MB"],["Part 3","books/catalog/wise-races-castes-trades-eastern-bengal-1883-part3.pdf","13.0 MB"]],"historyofbengali00sendrich":[["Part 1","books/catalog/sen-bengali-language-literature-1911-part1.pdf","15.2 MB"],["Part 2","books/catalog/sen-bengali-language-literature-1911-part2.pdf","14.3 MB"],["Part 3","books/catalog/sen-bengali-language-literature-1911-part3.pdf","13.9 MB"],["Part 4","books/catalog/sen-bengali-language-literature-1911-part4.pdf","14.6 MB"]],"folkliteratureof00send":[["PDF","books/catalog/sen-folk-literature-of-bengal-1920.pdf","8.9 MB"]],"easternbengalbal032892mbp":[["PDF","books/catalog/sen-eastern-bengal-ballads-mymensing-v1-1923.pdf","18.6 MB"]],"easternbengaibal11dine":[["Part 1","books/catalog/sen-eastern-bengal-ballads-v2-1926-part1.pdf","7.2 MB"],["Part 2","books/catalog/sen-eastern-bengal-ballads-v2-1926-part2.pdf","6.4 MB"],["Part 3","books/catalog/sen-eastern-bengal-ballads-v2-1926-part3.pdf","7.7 MB"],["Part 4","books/catalog/sen-eastern-bengal-ballads-v2-1926-part4.pdf","7.0 MB"]]};
  var COVERS = {"daccaallen00alle":"img/covers/allen-dacca-gazetteer-1912.jpg","in.ernet.dli.2015.228204":"img/covers/chittagong-gazetteer-1908.jpg","dli.ministry.07913":"img/covers/chittagong-hill-tracts-gazetteer-1909.jpg","dli.ministry.07917":"img/covers/noakhali-gazetteer-1911.jpg","dli.ministry.07920":"img/covers/tippera-gazetteer-1910.jpg","dli.ministry.07911":"img/covers/bogra-gazetteer-1910.jpg","dli.ministry.07919":"img/covers/rangpur-gazetteer-1911.jpg","in.ernet.dli.2015.228205":"img/covers/dinajpur-gazetteer-1912.jpg","dli.ministry.07413":"img/covers/sachse-mymensingh-gazetteer-1917.jpg","dli.ministry.07400":"img/covers/omalley-khulna-gazetteer-1908.jpg","dli.ministry.07417":"img/covers/omalley-pabna-gazetteer-1923.jpg","dli.csl.3031":"img/covers/omalley-rajshahi-gazetteer-1916.jpg","dli.ministry.07915":"img/covers/gruning-jalpaiguri-gazetteer-1911.jpg","dli.ministry.07411":"img/covers/omalley-murshidabad-gazetteer-1914.jpg","dli.ministry.07416":"img/covers/garrett-nadia-gazetteer-1910.jpg","dli.ministry.07372":"img/covers/omalley-24-parganas-gazetteer-1914.jpg","dli.csl.3116":"img/covers/omalley-hooghly-gazetteer-1912.jpg","india.history.resource.77657":"img/covers/hunter-statistical-account-bengal-v5-dacca-1875.jpg","annalsofruralben01hunt":"img/covers/hunter-annals-of-rural-bengal-1868.jpg","TheHistoryOfBengal":"img/covers/stewart-history-of-bengal-1813.jpg","asketchtopograp00taylgoog":"img/covers/taylor-topography-statistics-dacca-1840.jpg","romanceofeastern00brad":"img/covers/bradley-birt-dacca-1906.jpg","districtofbkar00beve":"img/covers/beveridge-bakarganj-1876.jpg","india.history.resource.323":"img/covers/blochmann-ain-i-akbari-v1-1873.jpg","bim_eighteenth-century_a-bengal-atlas-containi_rennell-james_1781":"img/covers/rennell-bengal-atlas-1781.jpg","in.gov.ignca.30990":"img/covers/census-india-1901-bengal-report.jpg","india.history.resource.92556":"img/covers/census-india-1911-bengal-part1-report.jpg","india.history.resource.92566":"img/covers/census-india-1911-bengal-part2-tables.jpg","tribesandcastes00rislgoog":"img/covers/risley-tribes-castes-bengal-v1-1891.jpg","notes-on-the-races-castes-and-trades-of-eastern-bengal-by-james-wise-ed-1883":"img/covers/wise-races-castes-trades-eastern-bengal-1883.jpg","historyofbengali00sendrich":"img/covers/sen-bengali-language-literature-1911.jpg","folkliteratureof00send":"img/covers/sen-folk-literature-of-bengal-1920.jpg","easternbengalbal032892mbp":"img/covers/sen-eastern-bengal-ballads-mymensing-v1-1923.jpg","easternbengaibal11dine":"img/covers/sen-eastern-bengal-ballads-v2-1926.jpg"};
  var RCOVERS = {"books/suhrawardy-calcutta-and-environs-1923.pdf":"img/covers/suhrawardy-calcutta-and-environs-1923.jpg","books/obaidullah-arabic-grammar-1873-excerpt.pdf":"img/covers/obaidullah-arabic-grammar-1873-excerpt.jpg","books/russell-suhrawardy-muslim-jurisprudence-1911.pdf":"img/covers/russell-suhrawardy-muslim-jurisprudence-1911.jpg","books/suhrawardy-first-aid-for-india-1927.pdf":"img/covers/suhrawardy-first-aid-for-india-1927.jpg"};
  var DISTRICTS = [["dacca","Dacca (Dhaka)","dhaka","daccaallen00alle","dhaka",358.8,446.6],["mymensingh","Mymensingh","dhaka","dli.ministry.07413","mymensing maimansingh",357.6,315],["bakarganj","Bakarganj (Barisal)","barisal","districtofbkar00beve","barisal barishal bakerganj",353.7,602],["tippera","Tippera (Comilla)","chittagong","dli.ministry.07920","comilla cumilla",457.2,495.6],["noakhali","Noakhali","chittagong","dli.ministry.07917","noakhali",446.9,578.2],["chittagong","Chittagong","chittagong","in.ernet.dli.2015.228204","chattogram",540.2,652.4],["cht","Chittagong Hill Tracts","chittagong","dli.ministry.07913","chittagong hill tracts",583.6,609],["khulna","Khulna","khulna","dli.ministry.07400","sundarbans",249,585.2],["pabna","Pabna","rajshahi","dli.ministry.07417","pabna",210.7,420],["rajshahi","Rajshahi","rajshahi","dli.csl.3031","rajshahi",127.7,368.2],["bogra","Bogra","rajshahi","dli.ministry.07911","bogura",226,301],["rangpur","Rangpur","rajshahi","dli.ministry.07919","rangpur",210.7,175],["dinajpur","Dinajpur","rajshahi","in.ernet.dli.2015.228205","dinajpur",132.8,191.8],["jalpaiguri","Jalpaiguri","westbengal","dli.ministry.07915","duars",144.3,67.2],["murshidabad","Murshidabad","westbengal","dli.ministry.07411","murshidabad",85.6,394.8],["nadia","Nadia","westbengal","dli.ministry.07416","nabadwip navadwip",122.6,494.2],["24parganas","24 Parganas","westbengal","dli.ministry.07372","24-parganas calcutta",108.5,637],["hooghly","Hooghly","westbengal","dli.csl.3116","hugli",102.2,574]]; // [id, name, region, IA id, search words, x, y]
  var REGIONS = [["dhaka","Dhaka or Mymensingh area"],["chittagong","Chittagong, Noakhali or Comilla area"],["barisal","Barisal area"],["khulna","Khulna area (south-west)"],["rajshahi","Rajshahi, Bogra, Pabna, Rangpur or Dinajpur (north-west)"],["westbengal","West Bengal, India (Calcutta side)"],["other","Somewhere else, such as Sylhet, Faridpur or Jessore"],["unknown","I don't know yet"]];
  var MAPD = {"W":715,"H":784,"bd":"M635.5 703.2L637.4 711.7L637.8 715.9L635.5 737.2L637.4 770.5L637.4 774.1L638.7 781.2L639.6 784.0L609.9 784.0L609.3 781.4L608.8 779.1L607.0 776.7L602.9 775.3L598.3 781.4L594.1 781.2L591.8 781.7L590.6 784.0L559.7 784.0L559.2 783.5L557.8 782.6L556.9 780.7L556.0 778.1L555.5 775.7L556.4 775.7L556.4 776.4L557.4 776.7L558.3 774.1L559.7 771.5L562.0 770.1L564.3 771.0L562.4 769.4L561.5 766.8L560.6 763.9L560.6 761.3L561.5 759.7L563.3 758.0L564.7 756.1L564.3 753.8L566.1 751.4L566.6 750.4L566.1 749.0L566.6 747.6L566.6 746.4L565.6 745.5L564.7 745.2L565.2 743.8L565.6 742.6L565.6 741.2L565.2 740.3L564.7 741.5L564.3 742.2L565.2 742.2L563.3 746.9L562.0 749.0L559.7 749.0L558.7 747.4L559.2 745.0L559.7 742.9L559.7 741.2L558.7 741.2L558.3 743.6L556.9 743.4L556.0 741.7L555.5 739.8L556.0 736.7L556.9 735.8L558.7 735.6L560.6 733.7L559.7 732.7L557.8 734.1L556.9 733.0L557.8 731.1L560.6 729.6L560.6 728.7L554.6 729.2L552.3 730.1L550.0 730.6L549.1 729.4L549.1 726.1L550.5 723.3L552.8 721.8L551.8 720.4L552.3 719.2L553.7 718.1L555.5 717.3L555.5 716.2L554.1 716.4L552.8 716.9L551.8 718.1L550.9 719.2L550.5 717.6L550.0 714.5L549.1 709.1L549.1 707.7L547.2 705.5L546.8 704.3L546.8 698.9L543.6 684.7L543.1 680.0L544.5 680.5L544.0 678.8L543.1 679.3L542.2 680.9L542.2 683.5L541.3 683.5L539.9 681.2L539.0 678.1L538.1 674.8L538.1 671.3L538.5 669.1L539.4 667.7L540.8 666.8L541.3 665.6L541.3 663.2L540.4 662.0L539.0 661.3L538.1 660.6L537.6 657.1L539.9 655.4L543.1 654.5L545.9 653.0L547.2 650.4L550.0 640.5L547.7 640.5L547.2 642.6L545.9 648.1L546.3 649.0L545.4 650.0L544.0 651.4L541.7 653.0L539.9 654.0L539.4 654.7L536.2 656.4L535.3 657.8L535.8 659.9L537.1 661.1L538.5 661.6L539.9 662.5L539.4 665.1L537.6 667.0L534.8 666.8L532.5 663.5L530.7 647.6L529.3 642.4L520.6 625.2L504.0 602.0L499.9 600.3L498.1 598.2L496.2 595.6L494.8 593.5L493.9 593.9L493.0 593.2L492.5 591.8L492.5 590.2L492.5 588.5L493.9 586.6L494.8 582.6L496.7 576.7L496.7 573.4L495.8 573.4L495.3 576.0L493.0 583.3L492.1 584.7L489.3 585.7L487.5 588.0L486.6 591.1L487.0 594.4L485.2 593.0L483.3 592.1L481.0 591.6L478.3 591.6L478.3 592.5L481.0 593.5L481.5 594.7L480.1 595.8L477.8 596.5L471.4 596.5L473.7 597.3L475.5 598.4L476.5 599.1L476.5 601.3L474.6 602.5L472.8 602.9L470.5 603.2L466.3 602.0L465.4 602.2L465.4 599.6L463.6 598.7L461.7 598.4L457.6 598.2L457.6 599.1L459.0 600.6L459.4 602.2L458.5 603.2L455.8 603.2L455.8 604.1L463.1 606.0L466.3 607.4L467.7 610.3L467.7 612.2L466.3 614.0L465.0 619.5L462.7 622.1L459.9 624.0L456.7 624.9L450.2 626.1L445.7 623.7L442.9 620.0L441.5 614.0L440.6 612.4L439.2 609.8L437.4 605.5L436.5 604.3L434.6 605.1L436.5 607.0L438.3 610.7L439.2 615.0L439.2 617.6L436.5 619.0L432.3 619.5L428.6 619.5L426.8 618.1L425.9 615.9L422.7 613.6L421.7 612.2L421.3 611.0L419.4 608.4L418.5 604.3L417.1 603.9L413.0 604.1L412.6 603.4L411.2 598.2L410.3 597.5L408.9 597.0L408.0 596.3L407.0 593.7L405.2 591.1L404.7 590.2L404.7 588.7L403.4 584.7L402.4 580.0L401.1 577.6L400.1 575.5L399.2 573.1L398.8 570.1L398.3 568.4L388.2 554.7L386.8 550.9L386.3 549.3L386.3 547.9L388.2 539.3L388.2 533.7L389.1 530.4L390.5 527.8L391.4 525.2L390.9 522.6L391.9 522.6L389.6 518.1L389.6 516.2L390.9 515.0L390.0 514.8L390.0 513.8L386.8 515.0L384.5 512.2L383.1 507.9L383.1 505.3L383.1 497.0L384.0 493.7L387.3 491.8L394.6 491.8L397.8 490.2L397.8 485.0L397.4 483.1L396.5 482.4L395.5 482.1L393.2 482.4L392.8 482.8L393.7 484.3L396.0 485.9L395.1 489.0L393.2 487.6L391.4 487.6L389.1 489.0L385.9 489.9L384.0 491.4L383.6 490.6L381.8 485.2L382.2 481.2L384.0 477.9L387.3 476.5L386.3 475.5L386.3 476.2L385.4 476.5L384.5 475.0L382.7 475.3L377.6 477.4L378.5 479.3L378.1 480.5L376.2 481.2L374.4 481.2L372.1 481.2L370.7 480.5L367.5 478.3L368.4 480.5L370.3 481.9L372.1 482.8L374.4 483.1L379.0 483.3L379.9 484.5L380.4 497.0L379.9 498.4L379.0 499.4L378.1 501.5L377.2 503.9L377.2 506.0L372.6 504.4L347.7 499.4L342.7 497.5L338.5 494.7L338.5 496.3L339.5 497.7L356.0 507.9L358.3 509.6L359.2 511.2L360.1 513.1L361.1 514.3L365.2 515.2L368.9 517.1L370.7 517.8L379.0 518.8L380.4 519.7L384.0 525.4L384.5 527.8L385.0 532.7L384.5 531.8L383.6 530.4L382.2 529.2L382.7 532.0L383.6 540.3L383.1 543.6L379.5 548.6L378.5 549.3L377.2 549.0L376.7 547.9L377.6 546.4L378.5 545.5L378.5 544.5L377.6 544.5L376.2 546.4L374.9 547.9L373.0 548.8L370.7 549.3L366.1 549.3L364.3 550.0L363.8 552.1L363.8 553.1L364.3 556.1L366.1 560.6L368.9 564.6L371.2 568.2L371.6 568.9L371.2 570.5L371.6 571.5L372.6 571.7L373.5 572.4L374.9 573.6L375.3 574.6L374.9 575.7L373.0 576.7L371.2 576.5L368.9 576.0L367.5 576.2L364.7 579.3L363.8 584.0L362.0 587.8L358.8 588.7L360.6 590.6L360.1 592.5L358.3 593.2L356.9 591.6L354.2 593.5L356.0 594.9L359.7 596.1L362.0 597.3L363.4 594.7L365.2 595.1L367.5 597.0L368.9 599.1L369.3 600.6L369.8 605.1L371.6 609.6L372.1 614.3L371.6 615.5L370.3 617.1L369.3 617.6L366.1 618.1L365.2 619.0L364.3 620.9L362.9 628.7L362.9 630.8L363.4 629.4L364.3 628.5L364.7 628.0L365.7 627.0L365.7 625.6L365.2 622.8L365.7 621.4L366.6 619.5L368.9 618.3L371.2 617.8L373.5 618.3L378.1 621.4L380.4 625.4L381.8 629.9L384.0 634.8L382.2 634.1L381.3 633.7L381.3 637.0L382.2 639.6L385.0 644.5L385.4 647.4L385.4 650.2L385.0 655.9L380.8 666.8L377.6 671.5L375.3 672.2L371.6 674.1L370.3 675.3L369.8 676.5L369.8 678.3L368.9 680.7L365.2 687.1L363.8 688.7L362.4 689.5L360.6 689.0L358.8 688.0L356.9 686.9L356.0 685.7L356.5 682.1L359.7 675.5L360.1 672.2L358.8 668.2L358.8 666.3L359.2 662.0L358.8 660.1L356.9 659.7L357.4 662.5L356.0 668.7L356.5 670.8L357.4 671.7L358.3 672.0L358.8 672.7L359.2 674.1L359.2 675.0L358.8 676.0L357.8 676.9L357.4 677.4L356.9 678.1L356.5 680.0L355.5 679.5L355.1 680.0L354.6 681.2L354.2 685.7L353.7 687.3L353.2 688.7L350.9 692.3L349.1 694.2L348.2 697.0L345.9 702.2L345.4 704.8L345.0 710.0L343.6 715.5L342.7 718.1L341.3 719.9L334.4 726.1L332.6 727.3L330.3 727.8L327.5 727.5L322.4 725.4L320.6 724.9L318.3 723.7L317.9 721.4L318.8 719.7L320.6 720.2L319.7 718.1L320.6 716.9L322.0 715.5L322.4 713.8L322.4 712.6L322.0 711.9L322.0 711.0L322.4 709.5L321.5 711.2L319.2 717.1L317.9 718.3L316.5 718.5L315.1 720.4L313.7 721.1L312.8 720.9L311.0 719.5L309.6 719.2L310.5 715.5L311.0 707.9L312.3 704.8L313.3 703.6L315.1 702.9L316.5 701.7L317.4 699.9L317.9 697.7L318.3 696.1L318.8 694.4L320.1 692.3L325.2 687.6L325.7 686.6L326.6 685.0L327.5 684.3L328.4 683.5L329.8 684.0L330.7 684.5L333.9 682.8L336.2 679.5L337.2 676.0L336.7 672.2L334.4 678.1L332.6 681.4L330.7 682.8L327.5 683.3L325.2 684.5L317.9 692.8L316.9 694.2L316.0 697.3L314.2 699.9L313.7 700.8L313.3 701.5L311.4 702.0L310.0 701.7L305.9 699.9L306.8 698.0L306.8 695.8L307.7 694.2L309.1 693.2L310.0 692.5L311.0 691.6L311.4 689.5L311.0 685.2L311.4 683.8L311.9 681.7L313.3 680.2L314.6 679.5L315.6 678.8L316.5 676.9L313.3 678.3L311.4 680.7L309.6 687.6L308.7 689.0L305.0 692.5L304.1 693.7L304.5 700.1L304.1 702.0L302.2 703.6L299.9 702.7L298.1 700.3L297.2 697.5L297.2 696.3L295.8 693.0L295.8 691.3L295.3 680.9L293.9 675.3L293.9 671.7L293.5 670.3L291.6 667.7L291.2 666.3L290.7 664.4L290.7 663.0L290.7 661.6L291.2 659.7L293.9 653.3L304.1 637.7L305.0 636.0L305.4 634.1L306.4 632.7L307.7 631.3L304.1 633.7L299.9 638.4L298.1 640.8L297.2 642.9L296.2 645.2L293.9 644.5L290.3 641.5L290.3 644.3L291.2 646.7L291.6 649.0L291.2 652.1L285.7 662.5L287.5 665.6L288.9 670.5L290.3 680.0L290.3 684.7L290.3 687.1L288.9 689.0L287.0 690.2L284.8 689.9L282.9 689.5L280.6 689.5L280.6 690.4L283.4 691.6L285.7 693.0L287.0 695.4L287.5 698.4L287.5 699.9L286.6 702.5L287.0 703.9L287.5 705.1L288.9 707.9L290.3 710.5L291.2 712.1L292.1 714.0L291.2 716.2L290.3 716.6L287.5 717.1L284.3 720.2L283.4 721.1L282.9 722.3L281.5 723.0L279.2 724.0L277.9 724.2L277.4 723.5L276.5 721.4L275.1 721.8L273.3 723.3L271.4 724.0L269.1 723.7L266.8 723.3L265.0 722.3L263.1 721.1L262.7 719.9L262.2 718.5L262.2 716.9L263.6 714.5L263.1 713.1L261.3 710.5L257.6 718.3L259.5 720.9L261.8 724.2L264.5 727.5L267.3 728.7L268.2 730.1L266.8 733.0L264.1 734.8L260.8 734.1L259.5 733.0L258.1 733.0L254.9 733.7L254.4 734.4L255.8 738.2L256.2 739.3L254.0 741.9L251.2 740.0L247.5 734.4L247.5 732.0L246.1 726.1L246.6 723.0L247.5 721.1L249.8 718.3L250.7 716.2L251.2 713.8L250.7 703.9L251.7 695.6L252.6 692.8L255.3 687.3L256.2 684.3L255.8 681.2L254.4 678.3L253.0 675.7L251.2 673.6L251.2 671.5L255.3 666.3L256.2 663.9L256.2 661.1L256.7 658.2L257.6 655.4L258.5 653.0L257.2 654.0L256.2 655.9L254.4 659.7L253.0 661.1L252.6 662.5L253.5 665.6L253.0 666.8L250.3 668.7L248.9 671.3L248.9 673.1L251.7 677.9L252.6 679.5L252.6 680.9L252.6 684.3L252.6 685.9L251.2 688.5L250.7 689.9L249.8 698.9L249.4 700.8L246.6 702.2L245.7 700.1L245.7 693.7L246.1 692.3L247.1 689.5L247.5 687.6L241.5 673.6L241.1 670.8L242.0 664.4L241.5 661.8L240.6 658.7L239.7 658.7L238.3 667.9L239.7 685.7L240.6 685.7L240.6 683.8L241.1 681.9L242.0 680.9L242.5 682.4L242.9 684.3L243.4 685.9L244.3 687.1L244.8 688.7L244.8 690.6L243.8 694.2L243.4 694.9L241.5 695.1L241.1 695.6L241.5 696.5L241.5 697.3L242.0 698.0L242.9 699.6L244.3 703.2L245.2 704.3L245.2 705.3L244.3 712.6L242.9 714.3L241.1 715.7L239.7 717.3L238.3 719.7L237.9 721.6L238.3 724.0L238.8 727.3L238.3 730.6L236.9 733.2L235.1 735.6L230.5 739.6L229.1 739.8L225.9 736.0L225.4 733.9L225.0 730.4L225.4 724.0L226.4 721.4L227.7 717.1L228.2 713.8L227.7 711.0L225.4 706.2L224.5 703.9L223.6 703.9L223.1 706.0L223.1 707.9L224.1 709.5L224.5 711.4L224.5 713.8L224.1 715.0L222.2 717.3L220.9 719.0L219.9 720.4L218.1 725.6L217.2 726.6L215.8 724.9L214.9 724.9L214.9 728.5L216.3 733.9L215.8 737.4L213.5 742.2L214.0 743.8L216.7 745.0L215.3 746.9L213.0 748.6L210.7 749.5L208.0 749.7L205.7 748.3L204.8 745.7L205.2 743.4L206.6 742.2L207.1 740.8L202.9 729.2L202.9 728.0L202.9 726.3L202.0 725.9L201.1 726.6L199.7 728.0L199.2 729.2L198.3 729.9L196.9 729.4L194.2 727.8L192.8 726.6L192.3 725.9L189.1 714.3L188.7 711.9L189.1 709.1L190.5 703.2L190.5 699.9L189.6 697.0L186.8 693.0L185.9 690.9L186.8 684.5L186.4 681.9L188.7 678.8L188.7 675.5L187.8 672.7L186.8 670.3L181.3 663.0L179.9 659.9L181.8 658.7L179.5 654.9L179.0 653.3L177.6 645.7L177.6 644.5L177.6 643.1L179.0 641.2L179.0 640.0L178.6 636.7L176.3 631.3L174.9 626.1L173.5 624.9L169.4 623.3L172.6 621.4L173.0 618.1L172.6 614.3L171.2 610.7L169.8 607.9L169.4 604.6L168.9 602.9L167.5 598.9L167.1 596.3L168.0 594.4L169.4 592.5L170.7 590.4L171.2 588.5L171.7 585.9L172.1 583.1L171.7 581.2L170.3 579.8L166.6 578.6L165.2 576.9L162.5 570.3L161.1 568.2L158.8 564.9L158.3 563.5L158.3 560.6L159.2 556.6L159.7 549.5L161.5 546.0L168.4 538.4L171.7 535.6L173.0 534.4L173.5 532.7L173.5 531.5L173.0 531.1L169.4 531.1L168.4 530.8L167.1 530.4L158.3 527.0L156.0 526.6L154.7 527.0L153.3 527.8L152.4 528.5L151.4 528.9L150.1 528.9L141.8 526.3L139.9 524.7L138.6 522.1L138.6 519.0L139.9 516.2L142.7 511.2L149.1 494.7L149.6 491.6L147.8 490.2L145.9 491.6L144.5 494.0L143.2 494.4L140.9 490.6L139.5 489.9L135.8 487.3L134.0 485.2L130.7 479.8L128.9 477.6L128.0 477.4L125.2 477.6L123.9 477.2L122.9 475.7L122.9 474.8L122.9 473.6L123.4 472.0L122.9 471.5L121.6 471.3L120.2 470.5L120.2 468.9L122.9 456.4L122.5 454.9L121.6 452.8L121.6 451.4L122.5 450.0L124.3 447.1L124.8 445.5L124.8 444.1L124.8 442.9L124.3 441.7L124.8 440.3L127.1 438.6L129.4 438.4L132.1 438.6L134.4 438.2L136.3 437.0L140.9 432.0L142.2 430.6L142.7 428.0L142.2 424.9L141.3 422.3L140.9 420.7L142.2 417.8L143.6 415.9L143.6 414.5L140.4 413.8L140.4 412.2L137.6 410.0L137.2 408.4L137.2 407.2L138.1 404.1L138.1 402.7L137.6 399.9L137.6 398.4L138.6 396.8L139.5 395.4L142.7 394.4L144.5 393.5L145.0 392.3L146.4 389.9L146.8 388.8L146.4 388.3L146.4 385.9L145.9 385.4L145.5 379.8L142.2 375.8L138.1 373.1L135.3 372.7L134.0 375.8L132.1 378.8L129.4 379.1L122.9 376.9L114.7 376.5L111.9 375.8L102.2 368.2L68.7 350.7L65.0 349.7L65.0 348.8L63.6 346.9L62.7 345.5L62.2 344.8L61.8 344.1L61.8 336.7L61.3 336.0L59.5 334.1L58.6 331.3L56.3 330.4L54.0 329.7L54.4 325.4L55.8 322.8L57.2 320.4L57.7 314.3L59.5 313.8L60.9 313.3L61.8 312.2L61.8 310.3L62.2 308.6L63.2 307.7L65.0 307.9L65.9 305.3L67.8 303.6L69.1 301.8L68.7 299.2L66.8 294.2L66.4 293.0L65.9 292.3L65.9 291.6L71.9 288.3L74.7 287.3L77.0 287.6L78.8 289.0L80.6 291.4L82.0 294.2L82.0 296.8L83.4 296.8L88.9 298.2L91.2 298.4L92.1 297.5L94.4 293.5L99.0 287.6L100.4 284.3L100.9 280.7L104.1 276.9L105.5 272.9L106.4 263.7L106.4 255.7L107.3 253.5L111.9 252.6L113.7 253.3L117.9 254.7L121.1 255.7L122.0 256.1L123.9 255.7L124.8 255.2L126.6 253.3L127.5 253.1L132.1 253.1L135.8 253.8L143.6 256.6L151.4 257.5L152.4 256.6L153.7 253.8L154.2 252.6L155.6 252.3L156.0 252.8L157.0 253.3L165.7 256.4L168.9 256.6L167.1 253.5L169.4 253.1L169.8 251.6L169.4 249.7L169.8 247.9L170.7 246.4L175.8 242.9L176.7 241.5L176.7 240.1L176.7 238.9L175.8 237.7L169.4 237.9L166.1 237.5L164.3 235.3L163.4 234.6L160.6 234.6L159.7 234.1L158.8 233.4L155.6 229.7L155.1 228.2L155.1 226.8L154.7 225.6L153.3 224.7L153.3 223.7L155.1 218.8L155.1 215.7L154.2 214.1L152.4 212.6L151.0 210.7L149.6 209.8L145.9 208.1L145.9 210.7L144.5 211.2L143.6 211.2L142.2 211.0L141.3 211.2L139.9 212.4L139.0 213.6L137.6 214.8L136.3 215.2L133.5 214.5L129.4 211.9L127.1 210.7L121.6 210.5L118.8 210.0L117.4 208.6L116.5 206.7L113.3 204.1L111.9 201.3L106.8 198.9L105.0 197.0L104.5 188.5L101.3 184.7L92.1 178.4L84.3 169.6L80.2 167.5L74.2 169.1L72.4 170.3L69.6 171.5L67.3 171.5L65.9 169.8L65.0 167.0L64.1 165.8L62.2 163.7L62.2 162.5L62.2 161.1L61.3 159.0L60.4 152.8L60.9 152.1L61.8 151.9L62.2 150.7L64.5 142.9L67.3 138.2L70.5 135.6L71.4 133.0L71.0 131.3L70.5 130.6L69.6 130.1L69.1 129.4L69.1 128.0L69.1 127.3L69.6 126.6L71.0 122.1L71.9 120.4L76.0 117.6L77.4 116.7L78.3 115.7L79.3 114.8L80.6 114.3L82.9 113.6L90.3 111.2L92.6 109.8L94.0 107.7L93.5 102.5L94.0 100.6L95.8 98.0L98.1 96.1L104.1 92.3L105.0 91.1L105.5 89.9L106.4 89.2L107.3 90.2L108.2 90.4L109.6 90.7L111.0 90.4L111.9 90.2L114.7 90.7L114.2 87.1L111.9 79.5L110.1 76.5L106.4 74.8L99.0 73.4L96.3 72.2L95.3 72.2L94.9 73.2L94.4 76.5L94.0 77.2L92.1 76.7L91.2 74.8L91.2 72.7L91.7 70.8L93.5 68.0L96.3 59.0L97.2 57.1L98.6 54.5L100.4 52.6L101.3 53.5L101.8 56.1L101.3 59.0L101.8 61.8L103.6 63.7L108.2 65.1L110.1 66.1L111.9 68.0L113.3 69.1L114.7 70.8L115.6 71.7L118.3 73.4L121.1 74.6L122.5 74.8L125.2 74.8L126.6 75.5L127.5 76.7L128.0 78.4L129.4 79.8L130.7 80.5L132.1 81.2L134.9 81.9L134.4 83.1L134.0 84.3L134.4 85.2L135.3 85.5L136.3 85.9L136.3 88.5L137.2 89.5L139.9 90.9L141.8 92.3L142.2 94.0L140.9 96.6L139.0 98.0L134.4 100.3L133.5 101.3L135.8 102.9L146.4 99.2L151.0 100.8L152.4 102.9L152.8 105.3L154.2 107.4L156.5 108.4L158.3 107.4L160.2 102.9L162.9 101.1L166.1 101.8L172.1 107.4L175.8 108.6L181.3 107.2L184.1 105.3L183.2 102.7L181.8 102.5L180.4 102.2L179.5 101.3L179.9 98.5L178.6 99.2L177.6 99.4L176.3 99.2L175.8 98.0L174.4 94.0L171.2 92.3L167.5 91.1L164.8 88.3L164.8 85.9L166.1 83.3L167.5 81.0L169.4 79.5L171.2 78.6L172.6 78.8L173.5 80.0L175.8 81.4L177.2 82.1L179.0 84.5L179.9 85.5L181.8 85.9L184.5 86.6L185.5 87.6L185.9 89.2L185.5 90.4L185.9 91.4L187.8 92.3L191.0 93.3L191.9 94.2L191.9 96.1L191.0 96.6L189.1 95.9L187.8 96.1L187.8 99.9L188.7 102.0L191.0 106.3L191.9 108.4L193.3 116.9L194.2 119.5L195.6 121.4L203.8 124.9L206.1 126.1L207.1 127.8L208.0 130.6L208.9 131.8L213.5 133.9L216.7 137.5L219.0 139.1L221.8 140.3L223.6 140.5L225.9 139.3L227.3 137.9L228.7 137.9L230.5 140.8L231.4 141.0L232.3 141.0L233.3 140.8L240.2 140.1L241.5 140.3L242.0 140.8L243.8 143.8L244.8 145.3L246.1 146.0L248.0 145.7L248.9 144.3L249.4 142.7L248.9 140.8L250.3 137.0L255.8 132.3L256.7 129.9L255.8 128.2L254.4 128.0L252.6 128.5L251.2 127.8L251.2 126.1L252.6 124.9L254.4 124.0L255.8 123.0L253.5 122.8L251.7 121.9L250.7 120.0L252.1 117.6L253.0 116.7L254.4 116.2L257.2 117.1L257.2 116.4L256.2 114.8L256.2 110.5L257.2 109.3L259.9 108.4L262.2 108.9L262.7 111.0L262.7 113.8L262.7 116.9L262.7 117.6L264.5 118.3L265.4 118.5L267.7 118.3L269.1 118.3L270.5 119.7L271.4 121.6L271.9 124.0L272.8 125.9L274.6 128.2L274.6 129.9L274.2 131.8L274.6 134.1L275.1 135.6L277.9 138.9L278.8 140.8L279.7 141.7L281.1 141.5L282.0 140.8L282.9 140.5L284.8 142.9L284.3 144.8L282.5 146.2L279.7 147.2L282.5 148.6L284.3 148.8L285.2 149.5L284.8 152.8L279.2 162.5L278.8 166.1L281.1 178.6L283.8 185.7L285.2 191.1L284.3 201.1L283.8 211.5L282.0 218.5L281.1 222.1L280.6 223.5L280.2 227.5L280.6 232.5L282.0 237.5L283.4 240.1L285.2 240.5L289.8 238.6L294.9 238.4L322.9 250.5L343.1 254.7L353.2 259.0L357.4 259.2L370.7 256.4L380.8 257.3L385.9 255.9L387.7 256.1L389.6 256.6L392.3 257.8L396.9 258.5L397.8 258.5L398.8 258.0L400.1 256.6L402.9 256.6L404.3 257.5L406.1 258.7L408.0 259.7L411.6 260.2L425.9 258.0L426.8 258.0L430.9 256.6L451.6 253.3L458.5 253.5L459.9 253.3L463.1 251.9L464.0 251.6L470.5 254.9L489.3 260.6L494.4 261.3L495.8 261.1L498.1 260.2L499.4 260.2L500.8 259.7L503.1 258.0L504.0 257.5L506.3 257.5L507.3 258.7L508.2 260.4L510.5 262.0L512.3 262.5L515.5 262.8L518.7 262.3L520.1 260.9L520.6 258.7L522.0 258.5L523.8 259.4L524.7 259.7L525.6 259.0L526.6 257.3L527.5 256.6L529.3 256.4L535.3 256.8L549.1 255.2L556.4 256.1L558.7 255.4L562.0 254.5L566.1 254.5L570.2 255.7L573.9 256.8L574.8 257.8L575.7 259.7L576.7 260.4L577.6 260.9L579.4 260.9L580.3 261.6L581.3 261.8L583.1 261.3L584.0 261.6L584.9 262.3L586.8 264.6L588.6 266.3L590.0 267.2L591.8 268.2L594.1 268.7L600.6 269.6L601.5 270.3L603.8 273.4L607.5 274.8L610.7 276.7L611.1 279.3L611.1 280.7L612.1 281.0L614.4 281.7L618.5 285.2L619.9 285.9L620.3 286.4L619.4 287.6L622.6 288.8L623.6 289.9L624.5 292.3L624.9 294.7L624.5 296.3L622.6 299.2L618.5 300.3L610.7 302.9L609.3 302.7L608.4 302.2L607.9 301.5L607.5 300.6L598.7 295.1L594.1 293.5L590.5 295.1L589.5 297.5L590.0 300.1L591.8 304.6L592.3 306.7L591.8 309.1L591.8 311.2L585.4 329.4L584.0 334.9L583.6 339.6L582.6 341.7L581.3 343.8L579.4 345.3L577.6 346.4L576.2 348.1L575.3 350.7L576.2 359.2L575.7 363.2L573.0 366.5L569.8 367.9L566.1 368.4L555.5 367.5L555.5 369.1L558.3 373.9L558.3 375.8L556.0 374.8L553.2 372.9L551.8 371.7L549.1 372.7L548.6 375.3L550.0 380.7L550.0 383.6L547.2 395.4L546.3 398.0L544.5 398.9L542.2 398.2L538.1 394.4L537.6 393.0L537.6 389.9L537.1 389.0L535.8 389.0L527.9 387.1L526.6 389.0L527.0 391.8L527.5 394.7L527.9 397.0L526.1 399.2L523.8 400.1L521.5 399.6L519.2 398.2L518.3 396.1L516.0 390.4L514.6 389.9L513.7 391.6L512.8 400.3L511.4 403.4L510.5 405.3L508.6 406.5L505.4 407.4L500.4 408.1L495.3 407.7L485.6 405.5L480.6 406.0L478.7 409.6L478.7 415.0L477.4 420.7L476.0 421.6L474.6 421.4L473.7 421.1L471.4 420.7L469.1 421.6L467.7 423.3L466.3 424.9L461.7 432.7L461.3 434.9L461.3 436.7L462.7 440.1L463.1 441.7L463.1 444.3L460.4 451.9L459.0 454.2L456.7 455.4L454.4 455.7L452.1 456.4L451.2 459.2L451.6 462.3L453.5 463.2L455.8 464.2L456.7 466.1L455.3 468.4L453.5 468.2L452.1 468.4L451.6 472.0L452.1 474.3L455.8 481.4L456.7 483.8L458.1 488.3L459.0 490.6L460.4 491.6L462.2 493.0L463.1 494.4L463.6 495.4L464.0 498.9L465.9 504.8L467.3 507.7L468.6 508.8L470.5 509.3L470.9 510.3L470.5 511.4L469.1 512.6L468.2 513.8L468.2 515.0L469.1 516.2L469.6 517.6L472.3 540.0L474.2 546.0L477.4 550.0L481.5 551.2L482.0 546.7L479.7 534.8L479.7 528.7L480.1 525.4L481.5 523.3L484.7 523.3L487.0 525.2L488.9 527.8L489.8 529.9L490.2 528.9L491.2 529.9L491.2 530.8L491.2 531.5L491.2 532.2L493.0 534.1L494.4 538.6L494.8 540.0L497.6 550.2L498.5 553.8L499.0 554.2L499.9 554.5L500.4 555.2L500.4 559.2L500.8 560.6L502.7 562.5L504.5 563.2L505.9 563.5L507.7 564.4L508.6 565.8L508.6 567.2L509.1 567.7L510.9 566.5L511.8 565.6L512.3 564.2L512.8 563.0L514.1 562.5L515.1 562.7L516.0 563.0L516.9 563.2L517.8 563.0L519.2 562.5L522.9 561.6L524.3 560.6L525.2 559.7L527.5 557.5L528.4 556.6L530.7 553.3L530.7 552.1L530.7 551.4L531.2 550.9L533.0 550.9L535.3 548.8L535.8 547.4L535.3 545.7L533.5 541.5L531.6 532.0L529.8 527.5L529.3 521.8L531.6 515.0L535.3 508.4L538.5 503.9L540.8 502.0L547.7 498.9L549.5 497.5L551.4 495.6L554.1 490.6L554.6 485.2L550.9 468.9L550.9 463.7L551.4 460.6L551.8 458.7L553.7 458.7L555.5 460.6L556.9 463.2L562.4 469.4L564.3 470.3L567.5 469.6L569.3 467.7L573.5 461.8L575.7 459.4L581.3 457.5L583.6 461.6L584.9 466.8L586.8 469.4L588.6 467.5L590.0 460.9L592.3 459.7L595.1 461.1L595.1 464.2L593.7 470.1L594.1 474.8L599.2 490.6L599.7 497.5L600.6 499.6L601.0 500.6L602.9 502.2L603.3 503.4L603.8 504.6L603.3 506.5L603.8 507.4L604.3 508.4L606.1 509.8L606.6 510.5L606.6 511.7L606.1 514.5L606.1 515.9L607.0 518.1L607.5 519.5L607.5 520.9L606.6 523.5L604.3 528.2L603.8 530.4L603.8 536.0L607.0 555.9L607.0 565.6L607.9 570.3L610.2 573.9L614.4 575.7L616.2 578.1L617.6 589.0L618.5 593.2L619.9 595.4L623.1 598.4L624.5 600.6L625.4 602.7L625.9 613.3L625.9 621.6L626.3 624.0L628.2 628.2L628.2 630.6L635.5 676.5L635.5 680.0L634.1 680.7L631.8 680.7L630.5 681.9L633.2 691.3L635.1 700.6L635.5 702.0L635.5 703.2ZM553.7 733.7L554.1 739.8L558.7 749.3L559.7 754.7L559.7 757.8L558.3 763.4L558.3 766.8L556.9 769.1L554.1 769.4L550.9 768.6L548.6 769.1L548.6 769.8L549.1 770.8L549.1 772.0L547.7 772.7L546.3 772.7L544.9 772.0L544.5 770.8L543.6 768.2L543.6 767.2L543.6 766.3L545.4 763.2L545.9 761.8L545.9 758.5L544.9 752.8L542.6 743.6L543.1 738.4L544.5 735.6L545.4 734.4L546.8 734.4L548.6 736.0L549.5 737.7L549.1 739.8L547.7 742.2L547.7 744.1L549.5 741.7L550.5 738.2L550.0 734.6L549.1 731.5L551.4 731.3L553.7 730.6L553.7 733.0L553.7 733.7ZM193.7 730.6L196.5 732.7L197.4 736.5L195.6 738.9L191.9 737.0L185.5 728.9L186.4 727.5L186.8 724.9L186.8 722.3L185.5 717.6L185.5 715.5L184.5 712.9L184.5 711.7L185.9 711.4L186.8 711.9L187.3 712.6L187.3 713.3L187.8 715.5L189.1 724.7L190.5 728.9L193.7 730.6ZM547.7 718.8L547.2 720.9L545.4 724.4L544.5 729.4L541.7 737.0L540.4 738.4L539.4 736.0L541.3 724.4L540.4 717.3L540.8 714.7L541.7 713.1L544.9 709.5L545.4 710.0L545.9 711.4L547.2 716.9L547.7 718.8ZM382.2 702.0L382.2 704.8L382.7 705.5L383.1 706.5L384.0 708.6L381.8 709.1L380.8 712.1L379.5 711.4L378.5 711.4L377.6 714.3L375.3 717.3L373.0 719.5L370.7 719.2L370.7 718.3L371.6 718.1L373.5 717.3L374.4 717.3L373.5 715.7L372.6 715.0L371.6 714.3L372.6 713.3L372.6 712.4L372.1 711.0L372.6 709.5L373.0 708.6L373.5 707.9L382.2 702.0ZM349.1 708.6L351.9 703.2L353.7 700.8L356.9 699.9L356.5 702.9L353.2 708.6L350.0 719.5L349.1 721.1L347.7 721.8L347.3 715.0L347.7 711.7L349.1 708.6ZM356.0 693.2L355.1 696.8L351.4 701.0L350.5 703.9L350.5 700.8L352.3 696.8L354.2 693.7L356.0 693.2ZM362.0 694.2L367.0 699.4L368.4 703.2L367.5 707.7L364.7 709.3L361.5 712.9L359.7 714.0L357.8 713.1L356.9 711.0L356.9 708.6L357.4 706.5L358.3 705.1L359.2 703.4L359.2 700.3L359.2 696.1L359.7 694.7L361.1 693.2L362.0 694.2ZM375.8 691.3L375.3 690.4L369.8 693.7L368.9 695.1L368.4 691.8L369.3 688.7L370.7 686.6L373.0 685.7L374.4 684.5L378.1 680.7L379.5 680.7L380.8 679.1L382.2 677.6L383.6 676.9L385.0 676.9L382.2 685.7L382.2 684.3L382.2 683.3L381.3 681.7L379.9 686.6L379.0 691.8L378.1 696.8L375.3 699.9L373.0 700.8L371.6 700.1L370.7 698.4L370.7 696.5L371.6 695.4L375.8 691.3ZM426.8 671.3L427.3 670.3L428.2 670.8L428.6 672.2L428.6 679.8L427.7 683.1L425.0 683.5L424.0 681.4L424.0 677.6L425.0 673.4L425.9 670.3L426.8 671.3ZM430.9 674.1L431.4 666.5L431.9 663.7L433.7 664.4L433.7 667.0L433.7 670.1L432.8 672.7L430.9 674.1ZM428.2 668.2L426.3 667.5L426.3 665.3L427.7 663.0L428.6 661.1L429.1 654.7L430.0 651.4L430.9 649.0L432.3 650.2L432.8 652.3L433.2 654.9L433.2 657.8L432.8 660.6L428.2 668.2ZM453.0 650.0L453.9 653.5L456.2 655.2L457.1 660.4L457.6 663.5L458.1 668.2L455.8 672.4L454.8 674.6L453.9 676.2L452.1 679.5L449.8 681.7L447.9 683.1L446.1 683.3L444.7 685.9L442.4 687.3L439.2 687.3L436.9 686.6L435.5 685.7L434.6 683.5L438.3 679.3L441.1 675.5L441.5 673.1L442.9 666.3L442.9 656.4L443.8 645.5L446.1 645.2L450.2 647.6L453.0 650.0ZM385.4 640.5L385.0 640.0L384.0 640.0L383.1 639.8L383.1 638.2L383.1 637.2L384.0 637.0L385.0 637.2L385.4 637.7L387.3 639.6L389.1 642.9L390.5 646.9L390.9 650.2L389.6 647.4L389.1 646.2L388.2 648.8L389.1 654.5L388.2 656.8L387.7 655.6L387.3 654.0L387.3 652.6L387.3 651.2L388.2 651.2L387.3 648.6L386.3 643.1L385.4 640.5ZM389.1 640.5L390.0 632.2L390.9 632.7L391.4 634.4L391.9 635.8L391.9 638.6L390.5 639.3L389.1 640.5ZM454.4 629.4L459.9 628.0L461.3 630.6L459.9 633.9L457.1 635.8L454.4 637.0L451.2 637.0L448.9 635.3L449.8 631.5L454.4 629.4ZM493.9 617.8L505.4 633.0L506.3 639.1L505.0 643.8L499.0 644.5L494.8 642.2L491.2 636.5L488.9 631.1L488.4 626.6L491.2 619.2L493.9 617.8ZM407.5 630.6L413.0 635.8L415.8 639.1L413.0 652.3L413.5 675.0L412.1 678.6L405.2 689.5L403.4 691.3L402.9 690.9L402.4 689.5L399.2 692.5L398.3 693.2L394.6 698.9L393.7 699.4L391.9 700.3L390.5 701.0L389.1 700.8L388.2 697.7L389.6 693.7L391.9 689.5L393.7 685.7L386.3 696.3L384.5 696.5L383.6 693.9L384.0 689.9L385.4 685.9L387.3 682.8L385.9 679.8L387.3 674.6L392.3 662.7L393.2 660.4L393.7 657.8L393.7 649.5L394.2 647.1L393.2 642.9L393.2 640.3L393.7 638.6L393.7 637.7L392.3 635.1L390.5 626.6L389.1 623.3L387.3 621.4L379.9 616.2L377.6 615.7L377.2 610.5L377.6 605.5L380.4 593.9L381.3 592.5L382.7 591.3L385.0 590.6L387.3 589.9L389.6 589.7L390.9 593.9L392.3 598.9L393.7 602.7L396.0 607.4L397.8 610.7L399.7 613.1L402.0 616.4L402.9 623.3L404.3 627.5L407.5 630.6ZM388.6 581.2L391.4 584.0L393.2 586.9L390.9 587.3L386.8 586.4L381.8 586.1L378.1 589.5L376.2 590.4L374.4 592.3L373.9 595.8L374.9 598.0L373.0 600.3L371.6 598.9L370.3 597.3L369.8 596.1L369.3 594.7L368.0 593.7L364.7 592.5L365.7 590.9L366.1 589.7L365.7 585.7L365.7 583.3L366.1 580.7L367.0 578.8L368.4 578.1L373.0 579.1L375.3 578.6L375.8 576.7L377.2 576.5L382.2 576.5L384.0 577.2L386.3 580.0L388.6 581.2ZM391.9 566.5L388.2 566.8L387.3 566.5L388.6 567.5L390.0 568.9L390.9 570.1L391.9 571.5L387.7 571.0L386.3 570.5L385.4 569.4L384.0 566.5L383.1 565.8L381.8 565.3L380.8 566.1L379.5 566.5L378.1 566.8L374.9 566.8L373.5 566.5L371.2 563.5L373.9 559.0L378.1 555.4L381.3 555.2L384.0 557.5L389.1 563.5L391.9 565.8L391.9 566.5ZM371.6 550.5L372.6 551.6L372.1 552.8L370.3 554.7L367.5 558.3L366.6 559.0L365.2 553.3L364.7 551.2L369.8 551.2L370.7 550.9L371.6 550.5ZM373.5 515.0L371.2 515.9L368.9 515.2L366.1 513.6L362.4 509.3L361.1 507.4L361.5 506.0L364.7 506.0L369.3 507.7L375.3 511.0L380.4 514.8L381.3 517.8L376.7 514.3L373.9 513.3L373.5 515.0Z","india":"M0.0 86.3L2.9 85.0L6.2 82.6L7.5 81.4L10.3 80.7L12.6 81.7L14.0 83.3L16.3 83.6L18.1 82.6L19.0 80.5L20.0 77.4L21.8 76.7L23.6 77.6L25.9 78.8L28.2 78.8L32.4 75.5L34.7 75.0L37.4 77.9L38.3 79.1L39.3 81.4L40.2 82.8L42.0 84.5L46.2 86.9L48.0 88.8L52.1 88.3L56.7 83.3L60.4 76.5L61.8 70.8L61.3 68.9L61.3 67.5L62.2 64.4L64.1 58.5L69.6 47.4L71.9 41.2L72.4 38.4L72.8 35.8L72.4 33.2L71.4 27.5L71.0 21.6L70.5 19.3L69.1 17.1L66.4 12.9L65.5 10.5L63.6 5.8L60.9 1.1L60.1 0.0L159.2 0.0L159.2 0.8L159.7 7.7L162.0 5.1L164.3 2.9L167.1 2.7L168.9 5.3L169.4 7.0L169.4 8.6L169.4 9.8L170.3 11.2L171.7 12.2L173.0 12.2L174.4 11.9L175.8 11.0L178.6 10.7L181.3 12.2L184.5 14.3L186.4 16.7L188.2 20.2L189.1 23.0L191.0 24.9L195.1 26.1L202.5 26.6L206.1 26.1L209.4 25.2L211.2 24.2L212.6 22.8L213.5 21.9L215.3 21.6L217.2 21.9L222.2 20.4L225.9 22.8L231.0 26.1L235.1 28.5L243.4 27.5L248.4 28.2L253.5 30.1L256.7 32.7L257.2 35.1L254.9 39.1L256.7 40.3L259.0 40.3L263.6 38.4L266.4 38.6L273.3 41.5L275.1 42.0L276.0 42.0L281.1 42.0L282.5 42.4L283.8 42.0L284.3 41.0L284.3 40.1L284.3 38.9L284.8 38.2L285.2 37.7L286.1 37.7L287.0 38.4L288.4 38.9L291.2 39.8L292.6 39.8L295.3 39.6L303.1 37.5L317.9 36.0L322.9 34.9L326.1 32.0L329.3 23.5L333.5 20.7L335.8 20.7L340.4 20.7L342.7 20.0L345.0 18.5L346.8 16.7L348.7 15.2L350.9 14.5L355.5 15.2L367.0 23.5L381.8 30.8L397.8 32.5L427.3 30.8L435.1 30.6L436.0 30.1L442.0 27.3L446.1 27.3L450.2 27.8L459.4 27.8L464.0 28.7L467.7 30.8L469.6 31.6L471.9 31.6L474.2 31.1L476.5 30.1L478.3 28.7L480.1 27.1L481.5 24.5L482.4 22.1L483.8 19.7L486.1 18.3L487.9 18.1L493.0 18.3L494.8 18.8L496.2 20.7L499.0 26.8L500.8 28.2L503.1 28.2L507.7 26.6L510.0 26.6L515.5 28.2L517.8 28.2L523.8 27.5L527.5 25.6L535.8 20.4L539.4 19.7L541.7 21.1L542.6 23.0L543.1 25.4L544.5 27.3L546.3 27.5L547.2 25.9L547.2 23.7L545.9 21.9L548.6 20.4L548.6 18.5L548.2 16.7L550.0 16.2L552.3 16.9L556.4 20.4L558.7 21.4L566.6 20.2L571.2 15.7L572.1 11.0L572.5 8.9L570.2 0.8L569.9 0.0L715.1 0.0L715.1 553.1L714.6 552.6L712.3 551.9L709.1 553.1L707.2 555.7L707.2 559.2L707.7 563.2L709.1 566.1L711.4 571.3L712.3 573.9L711.8 576.5L710.0 579.5L705.4 585.0L704.5 588.3L699.9 591.8L698.5 602.9L699.0 606.0L699.9 608.6L703.1 613.8L703.5 616.4L703.5 619.5L702.2 625.2L702.2 628.2L703.5 633.0L704.5 635.1L709.1 640.0L710.9 646.0L711.8 662.3L711.8 663.7L711.4 665.3L710.0 666.1L709.1 666.3L706.3 667.5L705.4 667.5L705.4 669.4L707.7 673.9L704.9 674.6L703.1 673.9L701.3 672.4L699.0 671.7L695.3 671.0L694.4 671.0L692.5 671.7L692.5 672.4L692.5 673.6L692.5 683.1L693.0 684.3L690.7 685.2L688.8 685.4L687.9 686.6L685.2 691.1L685.2 693.0L685.6 694.9L686.5 696.8L686.5 697.7L687.0 698.7L687.0 699.6L687.0 700.6L686.5 701.0L685.6 701.7L684.7 701.7L683.8 701.5L683.3 700.6L681.5 698.2L679.6 697.0L677.8 697.5L676.4 700.6L675.5 704.6L674.1 706.0L672.7 704.6L671.8 700.6L670.9 696.5L668.6 693.5L660.3 685.4L652.1 679.3L649.3 678.3L647.9 679.5L647.5 681.2L647.9 685.2L647.9 686.6L647.5 687.1L646.5 686.9L645.6 689.5L645.6 691.6L646.1 693.5L646.1 695.4L645.2 697.3L643.8 698.2L641.9 698.2L640.6 698.7L639.2 700.6L638.3 701.5L637.4 702.2L636.4 702.7L635.5 703.2L635.5 702.0L635.1 700.6L633.2 691.3L630.5 681.9L631.8 680.7L634.1 680.7L635.5 680.0L635.5 676.5L628.2 630.6L628.2 628.2L626.3 624.0L625.9 621.6L625.9 613.3L625.4 602.7L624.5 600.6L623.1 598.4L619.9 595.4L618.5 593.2L617.6 589.0L616.2 578.1L614.4 575.7L610.2 573.9L607.9 570.3L607.0 565.6L607.0 555.9L603.8 536.0L603.8 530.4L604.3 528.2L606.6 523.5L607.5 520.9L607.5 519.5L607.0 518.1L606.1 515.9L606.1 514.5L606.6 511.7L606.6 510.5L606.1 509.8L604.3 508.4L603.8 507.4L603.3 506.5L603.8 504.6L603.3 503.4L602.9 502.2L601.0 500.6L600.6 499.6L599.7 497.5L599.2 490.6L594.1 474.8L593.7 470.1L595.1 464.2L595.1 461.6L592.3 459.7L590.0 460.9L588.6 467.5L586.8 469.4L584.9 466.8L583.6 461.6L581.3 457.5L575.7 459.4L573.5 461.8L569.3 467.7L567.5 469.6L564.3 470.3L562.4 469.4L556.9 463.2L555.5 460.6L553.7 458.7L551.8 458.7L551.4 460.6L550.9 463.7L550.9 468.9L554.6 485.2L554.1 490.6L551.4 495.6L549.5 497.5L547.7 498.9L540.8 502.0L538.5 503.9L535.3 508.4L531.6 515.0L529.3 521.8L529.8 527.5L531.6 532.0L533.5 541.5L535.3 545.7L535.8 547.4L535.3 548.8L533.5 550.9L531.6 550.9L530.7 551.4L530.7 552.1L530.7 552.8L528.4 556.6L527.5 557.5L525.2 559.7L524.3 560.6L522.9 561.6L519.2 562.5L517.8 563.0L516.9 563.2L516.0 563.0L515.1 562.7L514.1 562.5L512.8 563.0L512.3 564.2L511.8 565.6L510.9 566.5L509.1 567.7L508.6 567.2L508.6 565.8L507.7 564.4L505.9 563.5L504.5 563.2L502.7 562.5L500.8 560.6L500.4 559.2L500.4 555.2L499.9 554.5L499.0 554.2L498.5 553.8L497.6 550.2L494.8 540.0L494.4 538.6L493.5 534.1L491.2 532.2L491.2 531.5L491.2 530.8L491.2 529.9L490.2 528.7L489.8 529.9L488.9 527.8L487.0 525.2L484.7 523.3L481.5 523.3L480.1 525.4L479.7 528.7L479.7 534.8L482.0 546.7L481.5 551.2L477.4 550.0L474.2 546.0L472.3 540.0L469.6 517.6L469.1 516.2L468.2 515.0L468.2 513.8L469.1 512.6L470.5 511.4L470.9 510.3L470.5 509.3L468.6 508.8L467.3 507.7L465.9 504.8L464.0 498.9L463.6 495.4L463.1 494.4L462.2 493.0L460.4 491.6L459.0 490.6L458.1 488.3L456.7 483.8L455.8 481.4L452.1 474.3L451.6 472.0L452.1 468.4L453.5 468.2L455.3 468.4L456.7 466.1L455.8 464.2L453.5 463.2L451.6 462.3L451.2 459.2L452.1 456.4L454.4 455.7L456.7 455.4L459.0 454.2L460.4 451.9L463.1 444.3L463.1 441.7L462.7 440.1L461.3 436.7L461.3 434.9L461.7 432.7L466.3 424.9L467.7 423.3L469.1 421.6L471.4 420.7L473.2 420.9L474.6 421.4L476.0 421.6L477.4 420.7L478.7 415.0L478.7 409.6L480.6 406.0L485.6 405.5L495.3 407.7L500.4 408.1L505.4 407.4L508.6 406.5L510.5 405.3L511.4 403.4L512.8 400.3L513.7 391.6L514.6 389.9L516.0 390.4L518.3 396.1L519.2 398.2L521.5 399.6L523.8 400.1L526.1 399.2L527.9 397.0L527.5 394.7L527.0 391.8L526.6 389.0L527.9 387.1L535.8 389.0L537.1 389.0L537.6 389.9L537.6 393.0L538.1 394.4L542.2 398.2L544.5 398.9L546.3 398.0L547.2 395.4L550.0 383.6L550.0 380.7L548.6 375.3L549.1 372.7L551.8 371.7L553.2 372.9L556.0 374.8L558.3 375.8L558.3 373.9L555.5 369.1L555.5 367.5L566.1 368.4L569.8 367.9L573.0 366.5L575.7 363.2L576.2 359.2L575.3 350.7L576.2 348.1L577.6 346.4L579.4 345.3L580.8 344.1L582.6 341.7L583.6 339.6L584.0 334.9L585.4 329.4L591.8 311.2L591.8 309.1L592.3 306.7L591.8 304.6L590.0 300.1L589.5 297.5L590.5 295.1L594.1 293.5L598.7 295.1L607.5 300.6L607.9 301.5L608.4 302.2L609.3 302.7L610.7 302.9L618.5 300.3L622.6 299.2L624.5 296.3L624.9 294.7L624.5 292.3L623.6 289.9L622.6 288.8L619.4 287.6L620.3 286.6L619.9 285.9L618.5 285.2L614.4 282.1L612.1 281.0L611.1 280.7L611.1 279.3L610.7 276.7L607.5 274.8L603.8 273.4L601.5 270.3L600.6 269.6L594.1 268.7L591.8 268.2L590.0 267.2L588.6 266.3L586.8 264.6L584.9 262.3L584.0 261.6L583.1 261.3L581.3 261.8L580.3 261.6L579.4 260.9L577.6 260.9L576.7 260.4L575.7 259.7L574.8 257.8L573.9 256.8L570.2 255.7L566.1 254.5L562.0 254.5L558.7 255.4L556.4 256.1L549.1 255.2L535.3 256.8L529.3 256.4L527.5 256.6L526.6 257.3L525.6 259.0L524.7 259.7L523.8 259.4L522.0 258.5L520.6 258.7L520.1 260.9L518.7 262.3L515.5 262.8L512.3 262.5L510.5 262.0L508.2 260.4L507.3 258.7L506.3 257.5L504.0 257.5L503.1 258.0L500.8 259.7L499.4 260.2L498.1 260.2L495.8 261.1L494.4 261.3L489.3 260.6L470.5 254.9L464.0 251.6L463.1 251.9L459.9 253.3L458.5 253.5L451.6 253.3L430.9 256.6L426.8 258.0L425.9 258.0L411.6 260.2L408.0 259.7L406.1 258.7L404.3 257.5L402.9 256.6L400.6 256.4L398.8 258.0L397.8 258.5L396.9 258.5L392.3 257.8L389.6 256.6L387.7 256.1L385.9 255.9L380.8 257.3L370.7 256.4L357.4 259.2L353.2 259.0L343.1 254.7L322.9 250.5L294.9 238.4L289.8 238.6L285.2 240.5L283.4 240.1L282.0 237.5L280.6 232.5L280.2 227.5L280.6 223.5L281.1 222.1L282.0 218.5L283.8 211.5L284.3 201.1L285.2 191.1L283.8 185.7L281.1 178.6L278.8 166.1L279.2 162.5L284.8 152.8L285.2 149.5L284.3 148.8L282.5 148.6L279.7 147.2L282.5 146.2L284.3 144.8L284.8 142.9L282.9 140.8L282.0 140.8L281.1 141.5L280.2 141.9L278.8 140.8L277.9 138.9L275.1 135.6L274.6 134.1L274.2 131.8L274.6 129.9L274.6 128.2L272.8 125.9L271.9 124.0L271.4 121.6L270.5 119.7L269.1 118.3L267.7 118.3L265.4 118.5L264.5 118.3L262.7 117.6L262.7 116.9L262.7 113.8L262.7 111.0L262.2 108.9L259.9 108.4L257.2 109.3L256.2 110.5L256.2 114.8L257.2 116.4L257.2 117.1L254.4 116.2L253.5 116.4L252.1 117.6L250.7 120.0L251.7 121.9L253.5 122.8L255.8 123.0L254.4 124.0L252.6 124.9L251.2 126.1L251.2 127.8L252.6 128.5L254.4 128.0L255.8 128.2L256.7 129.9L255.8 132.3L250.3 137.0L248.9 140.8L249.4 142.7L248.9 144.3L248.0 145.7L246.1 146.0L244.8 145.3L243.8 143.8L242.0 140.8L241.5 140.3L240.6 140.3L233.3 140.8L232.3 141.0L231.4 141.0L230.5 140.8L228.7 137.9L227.3 137.9L225.9 139.3L223.6 140.5L221.8 140.3L219.0 139.1L216.7 137.5L213.5 133.9L208.9 131.8L208.0 130.6L207.1 127.8L206.1 126.1L203.8 124.9L195.6 121.4L194.2 119.5L193.3 116.9L191.9 108.4L191.0 106.3L188.7 102.0L187.8 99.9L187.8 96.1L189.1 95.9L191.0 96.6L191.9 96.1L191.9 94.2L191.0 93.3L187.8 92.3L185.9 91.4L185.5 90.4L185.9 89.2L185.5 87.6L184.5 86.6L181.8 85.9L179.9 85.5L179.0 84.5L177.2 82.1L175.8 81.4L173.5 80.0L172.6 78.8L171.2 78.6L169.4 79.5L167.5 81.0L166.1 83.3L164.8 85.9L164.8 88.3L167.5 91.1L171.2 92.3L174.4 94.0L175.8 98.0L176.3 99.2L177.6 99.4L178.6 99.2L179.9 98.5L179.5 101.3L180.4 102.2L181.8 102.5L183.2 102.7L184.1 105.3L181.3 107.2L175.8 108.6L172.1 107.4L166.1 101.8L162.9 101.1L160.2 102.9L158.3 107.4L156.5 108.4L154.2 107.4L152.8 105.3L152.4 102.9L151.0 100.8L146.4 99.2L135.8 102.9L133.5 101.3L134.4 100.3L139.0 98.0L140.9 96.6L142.2 94.0L141.8 92.3L139.9 90.9L137.2 89.5L136.3 88.5L136.3 85.9L135.3 85.5L134.4 85.2L134.0 84.3L134.4 83.1L134.9 81.9L132.1 81.2L130.7 80.5L129.4 79.8L128.0 78.4L127.5 76.7L126.6 75.5L125.2 74.8L122.5 74.8L121.1 74.6L118.3 73.4L115.6 71.7L114.7 70.8L113.3 69.1L111.9 68.0L110.1 66.1L108.2 65.1L103.6 63.7L101.8 61.8L101.3 59.0L101.8 56.1L101.3 53.5L100.4 52.6L98.6 54.5L97.2 57.1L96.3 59.0L93.5 68.0L91.7 70.8L91.2 72.7L91.2 74.8L92.1 76.7L94.0 77.2L94.4 76.5L94.9 73.2L95.3 72.2L96.3 72.2L99.0 73.4L106.4 74.8L110.1 76.5L111.9 79.5L114.2 87.1L114.7 90.7L111.9 90.2L111.0 90.4L109.6 90.7L108.2 90.4L107.3 90.2L106.4 89.2L105.5 89.9L105.0 91.1L104.1 92.3L98.1 96.1L95.8 98.0L94.0 100.6L93.5 102.5L94.0 107.7L92.6 109.8L90.3 111.2L82.9 113.6L80.6 114.3L79.3 114.8L78.3 115.7L77.4 116.7L76.0 117.6L71.9 120.4L71.0 122.1L69.6 126.6L69.1 127.3L69.1 128.0L69.1 129.4L69.6 130.1L70.5 130.6L71.0 131.3L71.4 133.0L70.5 135.6L67.3 138.2L64.5 142.9L62.2 150.7L61.8 151.9L60.9 152.1L60.4 152.8L61.3 159.0L62.2 161.1L62.2 162.5L62.2 163.7L64.1 165.8L65.0 167.0L65.9 169.8L67.3 171.5L69.6 171.5L72.4 170.3L74.2 169.1L80.2 167.5L84.3 169.6L92.1 178.4L101.3 184.7L104.5 188.5L105.0 197.0L106.8 198.9L111.9 201.3L113.3 204.1L116.5 206.7L117.4 208.6L118.8 210.0L121.6 210.5L127.1 210.7L129.4 211.9L133.5 214.5L136.3 215.2L137.6 214.8L139.0 213.6L139.9 212.4L141.3 211.2L142.2 211.0L143.6 211.2L144.5 211.2L145.9 210.7L145.9 208.1L149.6 209.8L151.0 210.7L152.4 212.6L154.2 214.1L155.1 215.7L155.1 218.8L153.3 223.7L153.3 224.7L154.7 225.6L155.1 226.8L155.1 228.2L155.6 229.7L158.8 233.4L159.7 234.1L160.6 234.6L163.4 234.6L164.3 235.3L166.1 237.5L169.4 237.9L175.8 237.7L176.7 238.9L176.7 240.1L176.7 241.5L175.8 242.9L170.7 246.4L169.8 247.9L169.4 249.7L169.8 251.6L169.4 253.1L167.1 253.5L168.9 256.6L165.7 256.4L157.0 253.3L156.0 252.8L155.6 252.3L154.2 252.6L153.7 253.8L152.4 256.6L151.4 257.5L143.6 256.6L135.8 253.8L132.1 253.1L127.5 253.1L126.6 253.3L124.8 255.2L123.9 255.7L122.5 256.1L121.1 255.7L117.9 254.7L113.7 253.3L111.9 252.6L107.3 253.5L106.4 255.7L106.4 263.7L105.5 272.9L104.1 276.9L100.9 280.7L100.4 284.3L99.0 287.6L94.4 293.5L92.1 297.5L91.2 298.4L88.9 298.2L83.4 296.8L82.0 296.8L82.0 294.2L80.6 291.4L78.8 289.0L77.0 287.6L74.7 287.3L71.9 288.3L65.9 291.6L65.9 292.3L66.4 293.0L66.8 294.2L68.7 299.2L69.1 301.8L67.8 303.6L65.9 305.3L65.0 307.9L63.2 307.7L62.2 308.6L61.8 310.3L61.8 312.2L60.9 313.3L59.5 313.8L57.7 314.3L57.2 320.4L55.8 322.8L54.4 325.4L54.0 329.7L56.3 330.4L58.6 331.3L59.5 334.1L61.3 336.0L61.8 336.7L61.8 344.1L62.2 344.8L62.7 345.5L63.6 346.9L65.0 348.8L65.0 349.7L68.7 350.7L102.2 368.2L111.9 375.8L114.7 376.5L122.9 376.9L129.4 379.1L132.1 378.8L134.0 375.8L135.3 372.7L138.1 373.1L142.2 375.8L145.5 379.8L145.9 385.4L146.4 385.9L146.4 388.3L146.8 388.8L146.4 389.9L145.0 392.3L144.5 393.5L142.7 394.4L139.5 395.4L138.6 396.8L137.6 398.4L137.6 399.9L138.1 402.7L138.1 404.1L137.2 407.2L137.2 408.4L137.6 410.0L140.4 412.2L140.4 413.8L143.6 414.5L143.6 415.9L142.2 417.8L140.9 420.7L141.3 422.3L142.2 424.9L142.7 428.0L142.2 430.6L140.9 432.0L136.3 437.0L134.4 438.2L132.1 438.6L129.4 438.4L127.1 438.6L124.8 440.3L124.3 441.7L124.8 442.9L124.8 444.1L124.8 445.5L124.3 447.1L122.5 450.0L121.6 451.4L121.6 452.8L122.5 454.9L122.9 456.4L120.2 468.9L120.2 470.5L121.6 471.3L122.9 471.5L123.4 472.0L122.9 473.6L122.9 474.8L122.9 475.7L123.9 477.2L125.2 477.6L128.0 477.4L128.9 477.6L130.7 479.8L134.0 485.2L135.8 487.3L139.5 489.9L140.9 490.6L143.2 494.4L144.5 494.0L145.9 491.6L147.8 490.2L149.6 491.6L149.1 494.7L142.7 511.2L139.9 516.2L138.6 519.0L138.6 522.1L139.9 524.7L141.8 526.3L150.1 528.9L151.4 528.9L152.4 528.5L153.3 527.8L154.7 527.0L156.0 526.6L158.3 527.0L167.1 530.4L168.4 530.8L169.4 531.1L173.0 531.1L173.5 531.5L173.5 532.7L173.0 534.4L171.7 535.6L168.4 538.4L161.5 546.0L159.7 549.5L159.2 556.6L158.3 560.6L158.3 563.5L158.8 564.9L161.1 568.2L162.5 570.3L165.2 576.9L166.6 578.6L170.3 579.8L171.7 581.2L172.1 583.1L171.7 585.9L171.2 588.5L170.7 590.4L169.4 592.5L168.0 594.4L167.1 596.3L167.5 598.9L168.9 602.9L169.4 604.6L169.8 607.9L171.2 610.7L172.6 614.3L173.0 618.1L172.6 621.4L169.4 623.3L173.5 624.9L174.9 626.1L176.3 631.3L178.6 636.7L179.0 640.0L179.0 641.2L177.6 643.1L177.6 644.5L177.6 645.7L179.0 653.3L179.5 654.9L181.8 658.7L179.9 659.9L181.3 663.0L186.8 670.3L187.8 672.7L188.7 675.5L188.7 678.8L186.4 681.7L184.5 680.7L185.0 682.8L184.5 684.3L184.1 685.9L183.6 688.0L184.1 690.2L185.5 693.9L185.9 695.6L187.3 704.6L186.4 708.6L183.6 710.5L181.8 709.5L180.4 709.8L179.9 711.2L179.9 713.3L178.1 712.1L173.5 709.3L171.7 708.6L170.7 707.2L170.3 704.3L169.8 702.0L168.0 702.0L166.6 704.3L167.5 707.4L168.9 710.3L170.7 711.4L172.6 712.1L174.9 713.3L178.1 716.2L180.9 720.4L182.7 732.2L184.5 737.4L185.0 738.2L187.3 740.8L189.1 745.0L189.6 745.5L190.1 751.4L189.1 753.5L186.8 754.7L185.5 754.7L184.5 754.0L183.6 753.3L183.6 752.3L183.2 751.4L182.2 752.6L181.3 754.5L181.3 755.2L179.0 755.4L175.8 753.8L170.3 749.7L165.7 749.0L164.8 748.6L164.3 747.4L163.8 746.0L162.5 735.1L161.5 732.7L160.6 732.7L160.2 735.1L158.3 739.8L158.3 741.7L158.8 744.3L161.1 748.6L160.6 750.9L158.8 752.8L156.5 753.5L154.2 752.8L152.8 750.4L155.1 748.6L155.6 747.8L155.6 746.9L155.6 745.5L154.7 743.1L153.7 746.0L153.3 747.4L152.4 747.8L151.0 748.1L150.5 748.8L150.5 750.0L150.1 751.4L151.0 754.0L151.9 756.1L152.8 758.2L151.9 760.4L148.2 762.3L144.1 761.6L141.3 759.0L143.2 754.7L139.0 745.0L138.6 742.4L140.9 726.6L140.4 724.4L139.9 722.3L142.2 714.3L142.7 706.7L143.2 704.8L144.5 703.2L146.4 701.7L147.8 700.1L148.7 697.5L147.3 694.7L142.7 691.8L141.8 689.9L142.2 687.8L144.5 685.4L148.7 681.7L145.9 681.9L144.1 683.1L142.2 684.7L140.9 686.6L139.9 688.5L139.5 690.9L140.4 692.5L142.7 693.2L144.5 694.9L143.6 698.2L140.9 703.4L140.4 705.3L139.0 707.7L137.6 708.8L136.3 707.7L134.9 708.4L133.0 708.4L131.7 707.7L131.2 706.2L131.2 704.1L131.7 702.9L133.5 699.9L134.4 697.5L134.4 695.6L134.0 693.5L133.5 689.5L132.6 686.4L132.6 684.7L134.9 678.8L137.2 677.4L138.1 674.1L138.1 671.5L135.3 671.3L135.3 672.2L134.9 674.3L134.0 676.2L133.5 677.2L132.1 679.8L131.7 682.4L130.3 683.8L130.3 684.7L129.8 685.7L130.3 689.0L130.7 691.8L131.2 693.2L130.3 695.8L128.0 699.1L127.5 701.3L127.5 707.4L127.5 709.8L123.4 720.9L123.4 723.5L123.4 732.0L123.4 732.7L125.2 732.2L128.4 731.1L130.7 731.1L131.7 735.1L131.7 737.4L130.7 740.5L129.4 742.4L127.5 741.2L126.6 741.2L127.5 750.7L127.1 754.2L124.8 752.8L124.8 759.9L124.3 761.8L122.5 762.3L120.6 761.3L119.7 759.4L118.8 761.1L118.8 762.5L119.3 763.9L120.6 765.3L116.5 766.5L114.2 765.1L113.3 762.0L114.2 758.5L115.1 757.5L116.0 756.8L116.5 755.9L117.0 754.2L117.0 752.3L117.4 750.4L117.9 749.0L118.8 747.8L116.0 740.3L115.6 736.3L116.5 733.2L119.3 728.7L118.8 724.7L117.0 720.9L114.2 717.3L117.0 711.7L117.0 708.8L114.2 706.7L115.1 709.3L113.7 711.0L112.4 712.6L111.4 715.5L111.9 718.1L113.7 722.8L114.2 725.4L114.2 727.3L113.3 727.5L112.4 727.3L111.4 727.8L111.0 731.3L109.6 733.7L109.1 736.3L108.7 738.9L109.1 741.2L111.0 745.2L111.4 747.1L111.0 749.7L109.1 752.6L107.3 753.8L105.5 754.5L103.2 756.1L101.3 755.9L99.9 751.6L99.9 746.0L101.3 742.2L99.5 742.6L97.6 743.8L96.7 744.1L95.3 743.6L94.4 742.4L94.0 740.8L93.5 739.3L92.6 740.5L92.6 741.7L93.1 743.4L95.3 746.2L95.8 747.4L95.8 749.0L95.3 750.9L94.0 753.8L92.1 755.2L90.8 754.5L89.8 751.4L89.8 735.8L89.4 733.0L88.0 730.8L86.2 728.2L84.3 728.2L84.8 731.5L88.9 745.2L88.9 748.6L88.5 750.0L87.5 753.0L87.1 754.7L88.0 755.9L89.4 757.5L89.8 758.5L90.3 759.9L89.8 760.4L88.9 760.6L87.5 761.8L86.6 762.3L85.2 762.5L83.4 762.3L82.9 761.8L82.5 758.7L81.6 755.6L79.7 754.2L77.9 755.6L75.1 750.2L74.2 746.9L74.2 744.1L75.6 741.5L77.0 738.6L77.9 735.3L77.0 731.5L77.9 729.6L77.0 727.3L70.5 715.7L71.0 714.3L71.4 713.1L69.6 705.8L70.1 703.4L71.0 701.3L71.9 699.6L77.4 692.5L79.3 689.0L78.3 685.9L77.0 678.8L76.5 676.5L72.4 674.1L66.4 672.0L61.3 669.6L60.9 666.3L58.6 667.9L56.7 668.7L54.4 668.2L52.1 666.3L49.4 662.7L47.5 660.4L47.1 658.2L46.6 655.4L44.8 650.2L44.3 647.6L44.3 644.8L43.4 642.2L42.0 640.5L39.3 640.5L39.3 641.5L41.1 644.3L42.9 650.2L44.3 661.1L45.2 663.2L46.6 665.8L49.8 669.8L52.1 671.3L54.4 672.0L58.6 672.2L63.2 673.1L68.2 675.0L71.4 678.1L73.3 683.5L71.9 687.3L69.1 691.6L65.5 695.1L61.8 697.0L57.2 697.0L56.7 697.5L56.7 699.1L57.2 700.6L57.7 702.0L57.2 703.4L55.4 706.0L48.9 720.4L47.1 722.8L45.7 724.0L44.3 724.4L39.3 728.2L38.3 728.7L37.9 729.4L37.4 731.1L34.2 734.8L30.1 737.9L20.0 743.1L13.1 748.3L10.8 749.0L5.2 748.8L2.9 749.0L0.0 749.8ZM162.5 756.6L164.8 757.5L166.1 758.7L167.5 760.6L168.0 763.2L167.1 765.8L165.7 766.0L163.4 765.8L161.1 766.8L158.3 765.6L157.0 759.2L158.3 754.0L162.5 756.6ZM57.7 741.2L62.7 726.8L66.4 719.7L69.6 718.3L72.4 733.0L71.9 741.2L68.2 744.1L69.6 747.8L69.6 750.0L68.7 751.9L67.8 752.3L66.4 752.1L62.7 750.9L59.0 750.9L57.7 750.2L56.7 747.8L56.3 746.4L56.7 744.8L57.7 741.2ZM132.1 711.0L134.0 710.3L135.8 711.0L136.7 712.9L136.3 715.5L134.9 718.8L134.0 722.1L133.5 729.6L132.1 728.9L127.5 727.5L126.6 727.3L126.6 726.1L125.7 724.2L125.7 723.0L126.1 722.1L127.5 718.3L129.8 714.3L132.1 711.0ZM61.3 721.1L60.4 719.9L60.0 717.6L60.4 715.0L60.9 713.3L61.8 711.0L63.2 708.6L64.5 707.4L66.4 707.7L68.2 711.2L66.8 715.7L64.5 719.5L61.3 721.1Z","mm":"M635.5 703.2L636.4 702.7L637.4 702.2L638.3 701.5L639.2 700.6L640.6 698.7L641.9 698.2L643.8 698.2L645.2 697.3L646.1 695.4L646.1 693.5L645.6 691.6L645.6 689.5L646.5 686.6L647.5 687.1L647.9 686.6L647.9 685.2L647.5 681.2L647.9 679.5L649.3 678.3L652.1 679.3L660.3 685.4L668.6 693.5L670.9 696.5L671.8 700.6L672.7 704.6L674.1 706.0L675.5 704.6L676.4 700.6L677.8 697.5L679.6 697.0L681.5 698.2L683.3 700.6L683.8 701.5L684.7 701.7L685.6 701.7L686.5 701.3L687.0 700.6L687.0 699.6L687.0 698.7L686.5 697.7L686.5 696.8L685.6 694.9L685.2 693.0L685.2 691.1L687.9 686.6L688.8 685.4L690.7 685.2L693.0 684.3L692.5 683.1L692.5 673.6L692.5 672.4L692.5 671.7L694.4 671.0L695.3 671.0L699.0 671.7L701.3 672.4L703.1 673.9L704.9 674.6L707.7 673.9L705.4 669.4L705.4 667.7L706.3 667.5L709.1 666.3L710.0 666.1L711.4 665.3L711.8 663.7L711.8 662.3L710.9 646.0L709.1 640.0L704.5 635.1L703.5 633.0L702.2 628.2L702.2 625.2L703.5 619.5L703.5 616.4L703.1 613.8L699.9 608.6L699.0 606.0L698.5 602.9L699.9 591.8L704.0 588.0L705.4 585.0L710.0 579.5L711.8 576.5L712.3 573.9L711.4 571.3L709.1 566.1L707.7 563.2L707.2 559.2L707.2 555.7L709.1 553.1L712.3 551.9L714.6 552.6L715.1 553.1L715.1 784.0L590.6 784.0L591.8 781.7L594.1 781.2L598.3 781.4L602.9 775.3L607.0 776.7L608.8 779.1L609.3 781.4L609.8 783.8L639.6 784.0L638.7 781.2L637.4 774.1L637.4 770.5L635.5 737.2L637.8 715.9L637.4 711.7L635.5 703.2Z","np":"M60.1 0.0L60.9 1.1L63.6 5.8L65.5 10.5L66.4 12.9L69.1 17.1L70.5 19.3L71.0 21.6L71.4 27.5L72.4 33.2L72.8 35.8L72.4 38.4L71.9 41.2L69.6 47.4L64.1 58.5L62.2 64.4L61.3 67.5L61.3 68.9L61.8 70.8L60.4 76.5L56.7 83.3L52.1 88.3L48.0 88.8L46.2 86.9L42.0 84.5L40.2 82.8L39.3 81.4L38.3 79.1L37.9 77.9L34.7 75.5L32.4 75.5L28.2 78.8L25.9 78.8L23.6 77.6L21.8 76.7L20.0 77.4L19.0 80.5L18.1 82.6L16.3 83.6L14.0 83.3L12.6 81.7L10.3 80.7L7.5 81.4L6.2 82.6L2.9 85.0L0.0 86.3L0.0 0.0Z","bt":"M569.9 0.0L570.2 0.8L572.5 8.9L572.1 11.0L571.2 15.7L566.6 20.2L558.7 21.4L556.4 20.4L552.3 16.9L550.0 16.2L548.2 16.7L548.6 18.5L548.6 20.4L545.9 21.9L547.2 23.7L547.2 25.9L546.3 27.5L544.5 27.3L543.1 25.4L542.6 23.0L541.7 21.1L539.4 19.7L535.8 20.4L527.5 25.6L523.8 27.5L517.8 28.2L515.5 28.2L510.0 26.6L507.7 26.6L503.1 28.2L500.8 28.2L499.0 26.8L496.2 20.7L494.8 18.8L493.0 18.3L487.9 18.1L486.1 18.3L483.8 19.7L482.4 22.1L481.5 24.5L480.1 27.1L478.3 28.7L476.5 30.1L474.2 31.1L471.9 31.6L469.6 31.6L467.7 30.8L464.0 28.7L459.4 27.8L450.2 27.8L446.1 27.3L442.0 27.3L436.0 30.1L435.1 30.6L427.3 30.8L397.8 32.5L381.8 30.8L367.0 23.5L355.5 15.2L350.9 14.5L348.7 15.2L346.8 16.7L345.0 18.5L342.7 20.0L340.4 20.7L335.8 20.7L333.5 20.7L329.3 23.5L326.1 32.0L322.9 34.9L317.9 36.0L303.1 37.5L295.3 39.6L292.6 39.8L291.2 39.8L288.4 38.9L287.5 38.6L286.1 37.7L285.2 37.7L284.8 38.2L284.3 38.9L284.3 39.6L284.3 41.0L283.8 42.0L282.9 42.4L281.5 42.0L276.0 42.0L275.1 42.0L273.3 41.5L266.4 38.6L263.6 38.4L259.0 40.3L256.7 40.3L254.9 39.1L257.2 35.1L256.7 32.7L253.5 30.1L248.4 28.2L243.4 27.5L235.1 28.5L231.0 26.1L225.9 22.8L222.2 20.4L217.2 21.9L215.3 21.6L213.5 21.9L212.6 22.8L211.2 24.2L209.4 25.2L206.1 26.1L202.5 26.6L195.1 26.1L191.0 24.9L189.1 23.0L188.2 20.2L186.4 16.7L184.5 14.3L181.3 12.2L178.6 10.7L175.8 11.0L174.4 11.9L173.0 12.2L171.7 12.2L170.3 11.2L169.4 9.8L169.4 8.6L169.4 7.0L168.9 5.3L167.1 2.7L164.3 2.9L162.0 5.1L159.7 7.7L159.2 0.8L159.2 0.0Z"};
  // Books from our own shelf, hosted as PDFs and listed in the catalog. Their "read-N" ids follow this order, so add new ones at the end. [title, author, year, pages, why, files[[label, path, size]], provenance, note]
  var READING = [
    ["A Grammar of the Arabic Language (excerpt)","Maulavi Obaidullah al-Obaidi",1873,"3 pp.","Printed at the Baptist Mission Press, Calcutta, for students of the University of Calcutta. A record of Arabic teaching in colonial Bengal. Three pages only.",[["PDF","books/obaidullah-arabic-grammar-1873-excerpt.pdf","1.2 MB"]],"Library copy with an Imperial Library, Calcutta stamp"],
    null, // read-1 withdrawn 23 Dec 2026: the PDF was a 1990 reprint. Keep this slot so the other ids stay the same.
    ["First Steps in Muslim Jurisprudence","A. D. Russell and Abdullah al-Mamun Suhrawardy",1906,"137 pp.","Excerpts from the Bakurat al-Sa'd of Ibn Abu Zayd, with Arabic text, English translation and notes.",[["PDF","books/russell-suhrawardy-muslim-jurisprudence-1911.pdf","5.3 MB"]],"Digital copy of the 1906 edition"],
    ["Calcutta and Environs (2nd ed.)","Hassan Suhrawardy",1923,"179 pp.","An illustrated guide to the city, with period portraits and views of its temples, mosques and streets.",[["PDF","books/suhrawardy-calcutta-and-environs-1923.pdf","5.8 MB"]],"Scanned copy"],
    ["A Manual of First Aid for India (2nd ed.)","Hassan Suhrawardy",1927,"374 pp.","A public-health handbook by a Bengali physician, with diagrams. A window on medical practice in 1920s India.",[["PDF","books/suhrawardy-first-aid-for-india-1927.pdf","9.7 MB"]],"Internet Archive scan"]
  ];
  var READ_THEME = ["LIT", null, "SOC", "GAZ", "SOC"]; // catalog theme for each READING row
  var TIMELINE = [
    ["1576","Mughal armies take Bengal","Bengal becomes a Subah of the empire. See the Ain-i-Akbari."],
    ["1757","Battle of Plassey","The East India Company gains control of Bengal's politics."],
    ["1765","Company receives the Diwani","The right to collect revenue. Land records and surveys grow from here."],
    ["1781","Rennell\u2019s atlas","James Rennell publishes the first detailed maps of Bengal."],
    ["1793","Permanent Settlement","Fixes land revenue and creates the zamindari system behind many later land disputes."],
    ["1828","Rammohun Roy\u2019s Brahmo Sabha","The Calcutta reformer starts the movement later called the Brahmo Samaj."],
    ["1858","Crown takes over from the Company","Direct British rule begins."],
    ["1905","Partition of Bengal","The new province of Eastern Bengal and Assam is formed, with Dacca as its capital."],
    ["1911","Partition annulled","The province of Eastern Bengal and Assam, behind many gazetteers, is dissolved in 1912. The imperial capital moves to Delhi."],
    ["1947","Partition of India","Bengal is divided. The east becomes East Pakistan."],
    ["1952","Language Movement","Protests for Bengali as a state language. Remembered each 21 February."],
    ["1971","Independence of Bangladesh","Born from the Liberation War."]
  ];

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  // A cover: the title page printed on the theme's cloth color, or a typed one when there is no scan.
  function cloth(o) {
    var c = el("span", "cloth" + (o.cover ? "" : " typed"));
    if (o.cover) { var im = el("img"); im.src = o.cover; im.alt = o.alt || ""; im.loading = o.eager ? "eager" : "lazy"; c.appendChild(im); }
    else { c.appendChild(document.createTextNode(o.title)); c.appendChild(el("small", null, o.by)); }
    return c;
  }
  function card(o) {
    var c = el("article", "card"), txt = el("div", "txt"), t = el("h3"), a = el("a", null, o.title), cover = cloth(o);
    a.href = o.page; t.appendChild(a);
    // The cover grows into the book page in browsers that support it.
    a.addEventListener("click", function () { cover.style.viewTransitionName = "book-cover"; });
    c.appendChild(cover);
    if (o.star) cover.appendChild(el("span", "star", "Start here"));
    txt.appendChild(t); txt.appendChild(el("p", "by", o.by + " \u00b7 " + o.year)); c.appendChild(txt);
    var get = el("a", "get", o.get[0]); get.href = o.get[1];
    if (o.get[2]) { get.target = "_blank"; get.rel = "noopener"; }
    get.setAttribute("aria-label", o.get[0] + ": " + o.title);
    c.appendChild(get);
    return c;
  }
  // The quick link under a cover: the reader, or the book page when the book is in several files.
  function getLink(files, page, url, id) {
    if (!files) return ["Read at Project Gutenberg", url, true];
    return files.length > 1 ? ["Read, " + files.length + " parts", page] : ["Read", readAt(id, 1, 1)];
  }

  function fileButtons(title, files, id) {
    var btns = el("div", "btns" + (files.length > 1 ? " many" : ""));
    files.forEach(function (f, k) {
      var read = el("a", "btn" + (k === 0 ? " solid" : ""), files.length > 1 ? "Read " + f[0] : "Read this book"); read.href = readAt(id, k + 1, 1);
      btns.appendChild(read);
      var dl = el("a", "btn", "PDF, " + f[2]); dl.href = f[1]; dl.setAttribute("download", ""); dl.setAttribute("aria-label", "Download " + title + " " + f[0]);
      btns.appendChild(dl);
    });
    return btns;
  }
  // Call numbers: theme, year, then the book's place among the books of its theme.
  function bookCall(b) { var same = BOOKS.filter(function (x) { return x[0] === b[0]; }); return "BHA·" + b[0] + "·" + b[3] + "·" + String(same.indexOf(b) + 1).padStart(2, "0"); }
  function readCall(r, i) { return "BHA·READ·" + r[2] + "·" + String(i + 1).padStart(2, "0"); }
  function bookKey(b) { return b[5].split("/").pop(); }
  function bookPage(b) { return "book?id=" + encodeURIComponent(bookKey(b)); }
  var OV = window.OVERVIEWS || {};

  var drawer = document.getElementById("drawer");
  var items = (drawer ? BOOKS : []).map(function (b) {
    var iaid = bookKey(b);
    var node = card({ title: b[1], by: b[2], year: b[3], page: bookPage(b), star: b[6], cover: COVERS[iaid], get: getLink(FILES[iaid], bookPage(b), b[5], iaid) });
    node.id = "book-" + iaid.replace(/[^A-Za-z0-9]/g, "_");
    var dwords = DISTRICTS.filter(function (d) { return d[3] === iaid; }).map(function (d) { return d[1] + " " + d[4]; }).join(" ");
    node.classList.add("t-" + b[0]);
    return { theme: b[0], node: node, year: b[3], title: b[1], id: iaid, text: [b[1], b[2], b[3], b[4], b[7] || "", THEMES[b[0]], dwords, (OV[iaid] ? OV[iaid].s + " " + OV[iaid].i.join(" ") : "")].join(" ").toLowerCase() };
  });
  (drawer ? READING : []).forEach(function (r, i) {
    if (!r) return;
    var page = "book?id=read-" + i, theme = READ_THEME[i];
    var node = card({ title: r[0], by: r[1], year: r[2], cover: RCOVERS[r[5][0][1]], page: page, get: getLink(r[5], page, null, "read-" + i) });
    node.id = "book-read_" + i;
    node.classList.add("t-" + theme);
    items.push({ theme: theme, node: node, year: r[2], title: r[0], id: "read-" + i, text: [r[0], r[1], r[2], r[4], r[6], THEMES[theme], (OV["read-" + i] ? OV["read-" + i].s + " " + OV["read-" + i].i.join(" ") : "")].join(" ").toLowerCase() });
  });
  var themeOrder = Object.keys(THEMES);
  items.sort(function (a, b) { return themeOrder.indexOf(a.theme) - themeOrder.indexOf(b.theme); });
  var shades = {};
  items.forEach(function (i) { shades[i.theme] = (shades[i.theme] || 0) + 1; i.node.classList.add("s" + shades[i.theme] % 4); drawer.appendChild(i.node); });

  var filters = document.getElementById("filters"), count = document.getElementById("count");
  var buttons = [];
  var curTheme = "ALL", qbox = document.getElementById("q");
  function apply(theme) {
    if (theme) curTheme = theme;
    var words = qbox.value.toLowerCase().split(/\s+/).filter(Boolean), n = 0;
    items.forEach(function (i) {
      var show = (curTheme === "ALL" || i.theme === curTheme) && words.every(function (w) { return i.text.indexOf(w) > -1; });
      i.node.hidden = !show; if (show) n++;
    });
    buttons.forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.t === curTheme)); });
    count.textContent = n === 0 ? "No books match. Try fewer words, or clear the search." : n + (n === 1 ? " book" : " books") + (curTheme === "ALL" ? " in the catalog" : " in " + THEMES[curTheme]) + (words.length ? " matching your search" : "");
  }
  var sortSel = document.getElementById("sort");
  if (sortSel) sortSel.addEventListener("change", function () {
    var v = sortSel.value, list = items.slice();
    if (v === "az") list.sort(function (a, b) { return a.title.localeCompare(b.title); });
    else if (v) list.sort(function (a, b) { return v === "old" ? a.year - b.year : b.year - a.year; });
    list.forEach(function (i) { drawer.appendChild(i.node); });
  });
  if (qbox) qbox.addEventListener("input", function () { apply(); });
  var inside = document.getElementById("inside");
  if (inside) inside.addEventListener("submit", function (e) { e.preventDefault(); var v = document.getElementById("inside-q").value.trim(); location.href = "search" + (v ? "#q=" + encodeURIComponent(v) : ""); });
  function goBook(id) {
    if (!drawer) { location.href = "book?id=" + encodeURIComponent(id); return; }
    qbox.value = ""; apply("ALL");
    var n = document.getElementById("book-" + id.replace(/[^A-Za-z0-9]/g, "_"));
    if (!n) return;
    n.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    n.classList.remove("flash"); void n.offsetWidth; n.classList.add("flash");
  }
  function goSearch(q) {
    if (!drawer) { location.href = "catalog?q=" + encodeURIComponent(q); return; }
    qbox.value = q; apply("ALL");
    document.getElementById("collection").scrollIntoView({ behavior: "smooth" });
  }
  document.querySelectorAll("[data-q]").forEach(function (a) { a.addEventListener("click", function (e) { e.preventDefault(); goSearch(a.getAttribute("data-q")); }); });
  if (filters) [["ALL", "All"]].concat(Object.keys(THEMES).map(function (k) { return [k, THEMES[k]]; })).forEach(function (p) {
    var b = el("button", null, p[1]); b.type = "button"; b.dataset.t = p[0];
    if (p[0] !== "ALL") { var d = el("span", "dot dot-" + p[0]); d.setAttribute("aria-hidden", "true"); b.insertBefore(d, b.firstChild); }
    b.addEventListener("click", function () { apply(p[0]); });
    buttons.push(b); filters.appendChild(b);
  });
  if (drawer) {
    apply("ALL");
    var sp = new URLSearchParams(location.search);
    if (sp.get("theme") && THEMES[sp.get("theme")]) apply(sp.get("theme"));
    if (sp.get("q")) goSearch(sp.get("q"));
    else if (sp.get("book")) setTimeout(function () { goBook(sp.get("book")); }, 60);
  }

  var tl = document.getElementById("tl");
  var TLQ = { "1576": "ain", "1765": "statistical", "1905": "eastern bengal and assam", "1911": "census" };
  // A picture for some of the dates: [gallery name, caption].
  var TLP = { "1576": ["akbar-throne", "Akbar\u2019s throne"], "1793": ["william-carey", "The printer William Carey came to Bengal this year"], "1828": ["rammohun-roy", ""], "1905": ["census-map-1901", "Bengal at the 1901 census"] };
  (tl ? TIMELINE : []).forEach(function (t) {
    var li = el("li", "tl-card"), tp = TLP[t[0]], pic = tp && (window.GALLERY || []).filter(function (g) { return g.f === tp[0]; })[0];
    li.appendChild(el("span", "yr", t[0]));
    li.appendChild(el("h3", null, t[1]));
    li.appendChild(el("p", null, t[2]));
    if (t[0] === "1781") { var ra = el("a", null, "Open the atlas"); ra.href = "atlas"; li.appendChild(ra); }
    if (TLQ[t[0]]) {
      var a = el("a", null, "See related books"); a.href = "catalog?q=" + encodeURIComponent(TLQ[t[0]]);
      a.addEventListener("click", function (e) { e.preventDefault(); goSearch(TLQ[t[0]]); });
      li.appendChild(a);
    }
    if (pic) { var ta = el("a", "tl-pic"), ti = el("img"); ta.href = readAt(pic.b, pic.part, pic.p); ti.src = "img/old/" + pic.f + "-s.webp"; ti.alt = pic.t; ti.loading = "lazy"; ta.appendChild(ti); if (tp[1]) ta.appendChild(el("span", null, tp[1])); li.appendChild(ta); }
    tl.appendChild(li);
  });
  function tlStep(dir) { tl.scrollBy({ left: dir * Math.min(tl.clientWidth * 0.8, 320), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); }
  if (tl) document.getElementById("tl-prev").addEventListener("click", function () { tlStep(-1); });
  if (tl) document.getElementById("tl-next").addEventListener("click", function () { tlStep(1); });

  // District pins, shared by the home map and the Explore map. Both use the same projection. "left" lists labels that sit left of their pin.
  function n(tag, attrs, parent) { var e = document.createElementNS("http://www.w3.org/2000/svg", tag); for (var k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; }
  function addPins(svg, left) {
    DISTRICTS.forEach(function (d) {
      var g = n("a", { "class": "pin", href: "district?id=" + d[0], "aria-label": d[1] + " district" }, svg), l = left.indexOf(d[0]) > -1;
      n("circle", { cx: d[5], cy: d[6], r: 20, "class": "hit" }, g);
      n("circle", { cx: d[5], cy: d[6], r: 7 }, g);
      n("text", { x: d[5] + (l ? -11 : 11), y: d[6] + 4, "text-anchor": l ? "end" : "start" }, g).textContent = d[0] === "cht" ? "Hill Tracts" : d[1].replace(/ \(.*\)/, "");
    });
  }
  var homeMap = document.getElementById("home-map"), pick = document.getElementById("district");
  if (homeMap) {
    addPins(homeMap, ["dinajpur"]);
    // Pointing at a district shows its book beside the map.
    var mc = document.getElementById("map-card");
    var showDistrict = function (d) {
      var b = BOOKS.filter(function (x) { return bookKey(x) === d[3]; })[0], t = el("span");
      mc.textContent = ""; mc.href = "district?id=" + d[0]; mc.classList.add("t-GAZ");
      mc.appendChild(cloth({ cover: COVERS[d[3]], eager: true }));
      t.appendChild(el("b", null, d[1])); t.appendChild(el("span", null, b[4])); t.appendChild(el("span", null, b[2] + ", " + b[3]));
      mc.appendChild(t);
    };
    var pins = homeMap.querySelectorAll(".pin");
    DISTRICTS.forEach(function (d, i) { ["pointerenter", "focus"].forEach(function (ev) { pins[i].addEventListener(ev, function () { showDistrict(d); }); }); });
    showDistrict(DISTRICTS.filter(function (d) { return d[0] === "dacca"; })[0] || DISTRICTS[0]);
  }
  if (pick) {
    DISTRICTS.slice().sort(function (a, b) { return a[1].localeCompare(b[1]); }).forEach(function (d) { var o = el("option", null, d[1]); o.value = d[0]; pick.appendChild(o); });
    document.getElementById("district-go").addEventListener("click", function () { if (pick.value) location.href = "district?id=" + pick.value; else pick.focus(); });
  }

  // District map: today's borders (Natural Earth, public domain) with a pin per gazetteer district.
  (function () {
    if (!document.getElementById("map-svg")) return;
    var svg = n("svg", { viewBox: "3 3 709 778", "class": "rivers-map", role: "group", "aria-label": "Map of Bengal with a link for each district" });
    svg.innerHTML = window.RIVERS;
    addPins(svg, ["dinajpur"]);
    document.getElementById("map-svg").appendChild(svg);
    var list = document.getElementById("district-list");
    DISTRICTS.forEach(function (d) { var a = el("a", null, d[1]); a.href = "district?id=" + d[0]; list.appendChild(a); });
  })();

  // District quiz: a pointer to the right sources, not a genealogical determination.
  (function () {
    var box = document.getElementById("quiz");
    if (!box) return;
    function bookFiles(id) { return FILES[id]; }
    function link(text, fn) { var b = el("button", "link", text); b.type = "button"; b.addEventListener("click", fn); return b; }
    function bookTitle(id) { for (var i = 0; i < BOOKS.length; i++) if (BOOKS[i][5].split("/").pop() === id) return BOOKS[i][1]; return id; }
    function readLine(id) {
      var wrap = el("div", "btns"), f = bookFiles(id);
      if (f) { var a = el("a", "btn solid", "Read " + (f.length > 1 ? "Part 1" : "PDF")); a.href = f[0][1]; a.target = "_blank"; a.rel = "noopener"; wrap.appendChild(a); }
      wrap.appendChild(link("Show in catalog", function () { goBook(id); }));
      return wrap;
    }
    function reset() { step1(); }
    function head(step, q) { box.textContent = ""; box.appendChild(el("p", "step", step)); box.appendChild(el("h3", null, q)); }
    function step1() {
      head("Question 1 of 2", "Where did your family live?");
      var o = el("div", "opts");
      REGIONS.forEach(function (rg) { var b = el("button", null, rg[1]); b.type = "button"; b.addEventListener("click", function () { step2(rg[0]); }); o.appendChild(b); });
      box.appendChild(o);
      box.appendChild(el("p", "mapnote", "Use the village, thana or post office name from an old paper, if you have one. Districts changed over time."));
    }
    function step2(region) {
      if (region === "unknown") return unknown();
      if (region === "other") return other();
      head("Question 2 of 2", "Which district?");
      var o = el("div", "opts");
      DISTRICTS.filter(function (d) { return d[2] === region; }).forEach(function (d) { var b = el("button", null, d[1]); b.type = "button"; b.addEventListener("click", function () { result(d); }); o.appendChild(b); });
      box.appendChild(o); box.appendChild(link("Back", reset));
    }
    function result(d) {
      box.textContent = ""; box.appendChild(el("p", "step", "Your starting points"));
      box.appendChild(el("h3", null, d[1]));
      var res = el("div", "result");
      res.appendChild(el("p", null, "Start with the district gazetteer: " + bookTitle(d[3]) + "."));
      res.appendChild(readLine(d[3]));
      var ul = el("ul");
      var dd = { dacca: 1, mymensingh: 1, bakarganj: 1 };
      if (dd[d[0]]) ul.appendChild(el("li", null, "Hunter's Statistical Account, Vol. 5 covers the Dacca division, including this district, with figures from the 1870s."));
      ul.appendChild(el("li", null, "The 1901 and 1911 censuses give population, religion and language by district."));
      ul.appendChild(el("li", null, "In the gazetteer, read the chapters on the people, the land and the district's history, and look for your village in the index."));
      res.appendChild(ul);
      var b2 = el("div", "btns");
      var c1 = link("See the censuses", function () { goSearch("census"); }); b2.appendChild(c1);
      if (dd[d[0]]) b2.appendChild(link("See Hunter's Statistical Account", function () { goSearch("statistical"); }));
      res.appendChild(b2);
      box.appendChild(res); box.appendChild(link("Start over", reset));
    }
    function other() {
      box.textContent = ""; box.appendChild(el("p", "step", "Not in the catalog yet"));
      box.appendChild(el("h3", null, "We don't hold that district yet"));
      var res = el("div", "result");
      res.appendChild(el("p", null, "The catalog covers 18 districts so far. For others, the same series exists: Sylhet was in Assam until 1947, and Faridpur, Jessore, Kushtia and others have their own gazetteers. Search the Internet Archive for the district name with \"District Gazetteers\", and read the 1901 and 1911 censuses here for the whole province."));
      var b = el("div", "btns"); b.appendChild(link("See the censuses", function () { goSearch("census"); })); res.appendChild(b);
      box.appendChild(res); box.appendChild(link("Start over", reset));
    }
    function unknown() {
      box.textContent = ""; box.appendChild(el("p", "step", "Finding your district"));
      box.appendChild(el("h3", null, "Here is how to find it"));
      var res = el("div", "result"), ul = el("ul");
      ["Ask the oldest relatives for the village, thana (police station), post office and district names, and write down every spelling you hear.",
       "Look for place names in old letters, diaries and on the backs of photographs.",
       "Once you have a district, come back here and take the quiz again."].forEach(function (t) { ul.appendChild(el("li", null, t)); });
      res.appendChild(ul);
      var b = el("div", "btns"); var a = el("a", "btn", "Look up old place words"); a.href = "#glossary"; b.appendChild(a); res.appendChild(b);
      box.appendChild(res); box.appendChild(link("Start over", reset));
    }
    step1();
  })();
  // Copy buttons. If the browser refuses, the text is selected so the visitor can copy it by hand.
  function copyOnClick(btn, node) {
    var label = btn.textContent;
    function say(t) { btn.textContent = t; setTimeout(function () { btn.textContent = label; }, 2200); }
    function select() { var r = document.createRange(); r.selectNodeContents(node); var s = getSelection(); s.removeAllRanges(); s.addRange(r); node.scrollIntoView({ block: "center" }); say("Press Ctrl+C to copy"); }
    btn.addEventListener("click", function () {
      try { navigator.clipboard.writeText(node.textContent).then(function () { say("Copied"); }, select); } catch (e) { select(); }
    });
  }
  var copy = document.getElementById("copy"), email = document.getElementById("email");
  if (copy) copyOnClick(copy, email);

  // Theme toggle: follows the system until the visitor chooses.
  var root = document.documentElement, themeBtn = document.getElementById("theme");
  function isDark() { var t = root.getAttribute("data-theme"); return t ? t === "dark" : matchMedia("(prefers-color-scheme: dark)").matches; }
  function syncTheme() { var d = isDark(); themeBtn.setAttribute("aria-label", d ? "Switch to light mode" : "Switch to dark mode"); themeBtn.title = d ? "Light mode" : "Dark mode"; themeBtn.classList.toggle("is-dark", d); }
  try { var saved = localStorage.getItem("theme"); if (saved) root.setAttribute("data-theme", saved); } catch (e) {}
  themeBtn.addEventListener("click", function () {
    var next = isDark() ? "light" : "dark"; root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
    syncTheme();
  });
  syncTheme();


  // The search page needs each hosted book's title and address.
  window.BOOK_INFO = {};
  BOOKS.forEach(function (b) { if (FILES[bookKey(b)]) window.BOOK_INFO[bookKey(b)] = { title: b[1], year: b[3], page: bookPage(b), files: FILES[bookKey(b)] }; });
  READING.forEach(function (x, i) { if (x) window.BOOK_INFO["read-" + i] = { title: x[0], year: x[2], page: "book?id=read-" + i, files: x[5] }; });

  // A page of a hosted book, opened in the reader. part counts from 1.
  function readAt(id, part, page) { return "read?id=" + encodeURIComponent(id) + (part > 1 ? "&part=" + part : "") + "&page=" + page; }

  // Pictures from the books: tiles that open a full-screen viewer.
  function pictures(box, list, small, max) {
    list.slice(0, max || list.length).forEach(function (x, i) {
      var t = el("button", "pic " + (x.o ? "own" : "g-" + x.g)), im = el("img");
      t.type = "button"; t.setAttribute("aria-label", x.t + ", " + x.y + ". Open the picture");
      im.src = "img/old/" + x.f + (small || box.id === "pics" ? "-s" : "") + ".webp"; im.alt = ""; im.width = x.w; im.height = x.h; im.loading = "lazy";
      t.appendChild(im); if (!small) t.appendChild(el("span", null, x.t));
      t.addEventListener("click", function () { view(list, i); });
      box.appendChild(t);
    });
  }
  function view(list, at) {
    var d = el("dialog", "viewer"), fig = el("figure"), im = el("img"), txt = el("div", "v-text"), h = el("h2"), p = el("p"), src = el("p"), a = el("a");
    function b(cls, sign, label, fn) { var x = el("button", "v-btn " + cls, sign); x.type = "button"; x.setAttribute("aria-label", label); x.addEventListener("click", fn); d.appendChild(x); }
    function show(i) {
      at = (i + list.length) % list.length;
      var x = list[at], k = window.BOOK_INFO[x.b];
      fig.className = x.o ? "own" : "g-" + x.g; im.src = "img/old/" + x.f + ".webp"; im.width = x.w; im.height = x.h; im.alt = x.t;
      h.textContent = x.t; p.textContent = x.n;
      src.textContent = x.c || "From " + (x.s ? x.s + ", " + x.y + "." : "");
      if (!k) return;
      a.textContent = k.title; a.href = k.page; src.appendChild(a);
      src.appendChild(document.createTextNode(", " + x.y + ". "));
      var pg = el("a", null, "See the page"); pg.href = readAt(x.b, x.part, x.p); src.appendChild(pg);
    }
    b("v-close", "\u00d7", "Close", function () { d.close(); });
    if (list.length > 1) { b("v-prev", "\u2039", "Previous picture", function () { show(at - 1); }); b("v-next", "\u203a", "Next picture", function () { show(at + 1); }); }
    var plate = el("div", "plate"); plate.appendChild(im); fig.appendChild(plate); d.appendChild(fig); txt.appendChild(h); txt.appendChild(p); txt.appendChild(src); d.appendChild(txt);
    d.setAttribute("aria-label", "Picture viewer");
    d.addEventListener("keydown", function (e) { if (e.key === "ArrowLeft") show(at - 1); if (e.key === "ArrowRight") show(at + 1); });
    d.addEventListener("click", function (e) { if (e.target === fig) d.close(); });
    d.addEventListener("close", function () { d.remove(); });
    document.body.appendChild(d); show(at); d.showModal();
  }
  // What the other pages' own scripts use (districts.js, reader.js and so on).
  window.WAYMARK = { el: el, svg: n, cloth: cloth, covers: COVERS, districts: DISTRICTS, map: MAPD, page: readAt, pictures: pictures, view: view };
  document.querySelectorAll("[data-pics]").forEach(function (box) {
    pictures(box, box.getAttribute("data-pics").split(" ").map(function (f) { return GALLERY.filter(function (x) { return x.f === f; })[0]; }));
  });
  var pc = document.getElementById("pic-count"); if (pc) pc.textContent = GALLERY.length;
  var wall = document.getElementById("pics"), pf = document.getElementById("pic-filters");
  if (wall) {
    var showPics = function (g) {
      wall.textContent = ""; pictures(wall, GALLERY.filter(function (x) { return !g || x.g === g; }));
      Array.prototype.forEach.call(pf.children, function (b) { b.setAttribute("aria-pressed", String(b.dataset.g === g)); });
    };
    [["", "All"], ["river", "On the river"], ["city", "Buildings and towns"], ["people", "People"], ["court", "Art and court"], ["ballad", "Ballad drawings"]].forEach(function (x) {
      var b = el("button", null, x[1]); b.type = "button"; b.dataset.g = x[0]; b.addEventListener("click", function () { showPics(x[0]); }); pf.appendChild(b);
    });
    showPics("");
  }

  // Book page: book?id=<Internet Archive id, Gutenberg number or read-N>
  var bp = document.getElementById("book-page");
  if (bp) (function () {
    var id = new URLSearchParams(location.search).get("id") || "";
    var b = null, rd = null, i;
    for (i = 0; i < BOOKS.length; i++) if (bookKey(BOOKS[i]) === id) b = BOOKS[i];
    var m = /^read-(\d+)$/.exec(id);
    if (!b && m && READING[+m[1]]) rd = READING[+m[1]];
    if (!b && !rd) {
      bp.className = "wrap bp-missing";
      bp.appendChild(el("h1", null, "We couldn't find that book"));
      var back = el("p"); var bl = el("a", null, "Back to the catalog"); bl.href = "catalog"; back.appendChild(bl); bp.appendChild(back);
      return;
    }
    var title = b ? b[1] : rd[0], by = b ? b[2] : rd[1], year = b ? b[3] : rd[2];
    var files = b ? FILES[id] : rd[5];
    var ov = OV[id];
    var themeKey = b ? b[0] : READ_THEME[+m[1]], theme = THEMES[themeKey];
    var gut = b && b[5].indexOf("gutenberg") > -1;
    document.title = title + " · Waymark Project";
    var summary = ov ? ov.s : (b ? b[4] : rd[4]);
    var md = document.querySelector('meta[name="description"]'); if (md) md.setAttribute("content", summary);

    var crumbs = el("p", "crumbs");
    var c1 = el("a", null, "Catalog"); c1.href = "catalog"; crumbs.appendChild(c1);
    crumbs.appendChild(document.createTextNode(" / ")); var c2 = el("a", null, theme); c2.href = "catalog?theme=" + themeKey; crumbs.appendChild(c2);
    bp.className = "t-" + themeKey;
    var banner = el("div", "bp-banner"), inner = el("div", "wrap"), body = el("div", "wrap bookpage"), main = el("div", "bp-main"), side = el("aside", "bp-side");
    inner.appendChild(crumbs); banner.appendChild(inner); bp.appendChild(banner); body.appendChild(main); bp.appendChild(body);

    var head = el("header", "bp-head");
    var cv = b ? COVERS[id] : RCOVERS[rd[5][0][1]];
    var cover = cloth({ cover: cv, alt: "Title page of " + title, eager: true, title: title, by: by }); cover.classList.add("bp-cover"); head.appendChild(cover);
    var ht = el("div", "bp-title");
    ht.appendChild(el("h1", null, title));
    ht.appendChild(el("p", "by", by + " · " + year));
    var tags = el("p", "bp-tags");
    [b ? (gut ? "Project Gutenberg" : "Internet Archive scan") : rd[6], "Public domain (pre-1931)"].forEach(function (x) { tags.appendChild(el("span", null, x)); });
    ht.appendChild(tags);
    if (files) ht.appendChild(fileButtons(title, files, id));
    else if (b) {
      var gb = el("div", "btns"), g = el("a", "btn solid", "Read at " + (gut ? "Project Gutenberg" : "Internet Archive")); g.href = b[5]; g.target = "_blank"; g.rel = "noopener"; gb.appendChild(g); ht.appendChild(gb);
    }
    var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"], now = new Date();
    var cite = el("p", "cite", by.replace(/\.$/, "") + ". " + title + ". " + year + ". Waymark Project, Bengal Heritage Archive, call no. " + (b ? bookCall(b) : readCall(rd, +m[1])) +
      ". https://waymark.areebuzzaman.com/book?id=" + encodeURIComponent(id) + ". Accessed " + now.getDate() + " " + MONTHS[now.getMonth()] + " " + now.getFullYear() + ".");
    var cb = el("button", "btn", "Copy citation"); cb.type = "button"; cb.setAttribute("aria-live", "polite"); copyOnClick(cb, cite);
    ht.querySelector(".btns").appendChild(cb);
    head.appendChild(ht); inner.appendChild(head);

    function section(h, node, to) { var s = el("section", "bp-sec"); s.appendChild(el("h2", null, h)); s.appendChild(node); (to || main).appendChild(s); return s; }
    section("Overview", el("p", null, summary));
    if (ov && ov.i) { var ul = el("ul"); ov.i.forEach(function (x) { ul.appendChild(el("li", null, x)); }); section("What is inside", ul); }
    var chaps = (window.CHAPTERS || {})[id];
    if (files && files.length) {
      var sf = el("form", "bp-find"), sl = el("label", "sr", "Search inside this book"), si = el("input"), sb = el("button", "btn", "Search");
      si.type = "search"; si.id = "in-book"; sl.htmlFor = "in-book"; si.placeholder = "A place or name"; si.autocomplete = "off"; sb.type = "submit";
      sf.appendChild(sl); sf.appendChild(si); sf.appendChild(sb);
      sf.addEventListener("submit", function (e) { e.preventDefault(); if (si.value.trim()) location.href = "search#q=" + encodeURIComponent(si.value.trim()) + "&book=" + encodeURIComponent(id); });
      section("Search this book", sf, side);
    }
    if (files && chaps) {
      var cw = el("div"), many = files.length > 1, part = 0, list = null;
      chaps.forEach(function (c) {
        if (!list || (many && c[0] !== part)) { part = c[0]; if (many) cw.appendChild(el("h3", null, files[part - 1][0])); list = el("ul", "bp-chaps"); cw.appendChild(list); }
        var li = el("li"), a = el("a", null, c[2]); a.href = readAt(id, c[0], c[1]);
        li.appendChild(a); li.appendChild(el("span", null, "p. " + c[1])); list.appendChild(li);
      });
      section("Chapters", cw, side);
    }
    if (side.children.length) body.appendChild(side); else body.classList.add("solo");
    var pics = (window.GALLERY || []).filter(function (x) { return x.b === id; });
    if (pics.length) { var pw = el("div", "bp-pics"); pictures(pw, pics, true, 8);
      var pd = el("div"); pd.appendChild(pw); if (pics.length > 8) { var pl = el("p"), pa = el("a", null, "See all the pictures"); pa.href = "gallery"; pl.appendChild(pa); pd.appendChild(pl); }
      section("Pictures from this book", pd); }
    if (ov && ov.u) section("Why it helps a family historian", el("p", null, ov.u));
    var cares = [];
    if (b && b[7]) cares.push(b[7]);
    if (ov && ov.c) cares.push(ov.c);
    if (rd && rd[7]) cares.push(rd[7]);
    if (cares.length) { var cd = el("div"); cares.forEach(function (x) { cd.appendChild(el("p", null, x)); }); section("Read with care", cd); }
    if (b && b[0] === "GAZ") section("How a gazetteer is organised", el("p", null, "District gazetteers in this series follow one plan: the land and rivers, history, the people, public health, agriculture, natural calamities, rents and prices, trades, communications, land revenue, administration, education, and an alphabetical gazetteer of places with an index. The same plan makes it easy to compare two districts."));
    if (b) {
      var ds = DISTRICTS.filter(function (d) { return d[3] === id; });
      if (ds.length) { var dl = el("p"); var da = el("a", null, "See the district page"); da.href = "district?id=" + ds[0][0]; dl.appendChild(document.createTextNode(ds.map(function (d) { return d[1]; }).join(", ") + ". ")); dl.appendChild(da); section("Place covered", dl); }
      var rights = "Published " + b[3] + ", so in the public domain in the United States. " + (gut ? "Text from Project Gutenberg ebook " + id + "." : "Scan from Internet Archive item " + id + ".") + (files ? " Hosted here as a PDF for reading and download." : "");
      section("Source and rights", el("p", null, rights));
      section("Cite this book", cite);
      var pool = BOOKS.filter(function (x) { return x[0] === b[0]; }), idx = pool.indexOf(b), more = [];
      for (i = 1; i <= 3 && i < pool.length; i++) more.push(pool[(idx + i) % pool.length]);
      if (more.length) {
        var mu = el("ul", "bp-more");
        more.forEach(function (x) { var li = el("li"), a = el("a", null, x[1]); a.href = bookPage(x); li.appendChild(a); li.appendChild(document.createTextNode(" · " + x[3])); mu.appendChild(li); });
        section("More in " + theme, mu);
      }
    } else {
      section("Source and rights", el("p", null, "Published " + year + ", so in the public domain in the United States. " + rd[6] + ". Hosted here as a PDF for reading and download."));
      section("Cite this book", cite);
    }
    main.appendChild(el("p", "bp-foot", "This overview was written by the Waymark Project from the book's own title page and contents. It is a guide, not a substitute for the book. If you spot a mistake, please write to us."));
  })();

  // Language: our own select sets or clears Google's googtrans cookie and reloads, so switching back to English always works.
  // The Google Translate script only loads when a non-English language is active.
  var langSel = document.getElementById("lang");
  function cookieDomains() {
    var parts = location.hostname.split("."), out = [""];
    for (var i = 0; i < parts.length - 1; i++) { var d = parts.slice(i).join("."); out.push(d, "." + d); }
    return out;
  }
  function writeCookie(value, expire) {
    cookieDomains().forEach(function (d) {
      document.cookie = "googtrans=" + value + "; path=/" + (d ? "; domain=" + d : "") + (expire ? "; expires=Thu, 01 Jan 1970 00:00:00 GMT" : "");
    });
  }
  function currentLang() {
    var m = document.cookie.match(/(?:^|;\s*)googtrans=\/[^/]*\/([^;]+)/);
    return m && m[1] !== "en" ? decodeURIComponent(m[1]) : "en";
  }
  var active = currentLang();
  langSel.value = active;
  if (langSel.value !== active) langSel.value = "en";
  langSel.addEventListener("change", function () {
    var code = langSel.value;
    writeCookie("", true);
    if (code !== "en") writeCookie("/en/" + code, false);
    location.reload();
  });
  if (active !== "en") {
    window.googleTranslateElementInit = function () {
      new google.translate.TranslateElement({ pageLanguage: "en", autoDisplay: false }, "google_translate_element");
    };
    var gt = document.createElement("script");
    gt.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"; gt.async = true;
    document.head.appendChild(gt);
  }
})();
