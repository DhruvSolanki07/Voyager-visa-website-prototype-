/**
 * Cool tourist spots per destination — the engagement layer the live site
 * lacks. Short, factual picks: the 3 places worth building a trip around.
 */
export type Spot = { name: string; blurb: string };

const SPOTS: Record<string, Spot[]> = {
  dubai: [
    { name: "Burj Khalifa", blurb: "The world's tallest building — At The Top observation decks on levels 124–125." },
    { name: "Dubai Mall & Fountain", blurb: "Shops, an ice rink, an aquarium and the choreographed fountain show outside every evening." },
    { name: "Palm Jumeirah", blurb: "The palm-shaped island — monorail to Atlantis, beach clubs and skyline views." },
  ],
  "sri-lanka": [
    { name: "Sigiriya Rock Fortress", blurb: "Climb the 5th-century lion-rock palace above the jungle — Sri Lanka's most iconic sight." },
    { name: "Temple of the Tooth, Kandy", blurb: "The island's holiest shrine beside Kandy Lake, at the heart of the old Kandyan kingdom." },
    { name: "Galle Fort", blurb: "Dutch-colonial ramparts and lighthouse wrapped around a living old town on the south coast." },
  ],
  uae: [
    { name: "Sheikh Zayed Grand Mosque, Abu Dhabi", blurb: "White-marble domes, the world's largest hand-knotted carpet and gold-flaked pillars — visit at sunset." },
    { name: "Louvre Abu Dhabi", blurb: "Jean Nouvel's rain-of-light dome housing art from civilisations worldwide on Saadiyat Island." },
    { name: "Abu Dhabi Corniche", blurb: "Eight kilometres of manicured waterfront — cycling, beaches and skyline sunsets." },
  ],
  canada: [
    { name: "Banff & Moraine Lake, Alberta", blurb: "Turquoise glacial lakes ringed by the Rockies — canoe at sunrise before the crowds." },
    { name: "Niagara Falls, Ontario", blurb: "Horseshoe Falls up close: Journey Behind the Falls or the evening illumination cruise." },
    { name: "CN Tower, Toronto", blurb: "Glass floor 342 metres up over Lake Ontario, with harbour-island ferries below." },
  ],
  egypt: [
    { name: "Pyramids of Giza", blurb: "The last surviving wonder of the ancient world — go early, then the Sphinx and solar boat museum." },
    { name: "Karnak & Valley of the Kings, Luxor", blurb: "Egypt's greatest temple complex and the pharaohs' hillside tombs across the Nile." },
    { name: "Citadel of Qaitbay, Alexandria", blurb: "Mamluk fortress on the harbour where the ancient Pharos lighthouse stood." },
  ],
  usa: [
    { name: "Statue of Liberty, New York", blurb: "Ferry from Battery Park, then Ellis Island museum — book pedestal tickets weeks ahead." },
    { name: "Grand Canyon, Arizona", blurb: "South Rim viewpoints at sunrise; helicopter flights from Tusayan add the inner canyon." },
    { name: "Yosemite Valley, California", blurb: "El Capitan, Half Dome and Yosemite Falls in one granite valley — shuttle stops make it easy." },
  ],
  "united-kingdom": [
    { name: "Tower of London", blurb: "Crown Jewels, the White Tower and Beefeater tours on the Thames' north bank." },
    { name: "Westminster & Big Ben", blurb: "Parliament, Westminster Abbey and the Thames path — combine with a London Eye ride." },
    { name: "Stonehenge, Wiltshire", blurb: "The prehistoric stone circle on Salisbury Plain — pair with Bath's Roman baths nearby." },
  ],
  singapore: [
    { name: "Gardens by the Bay", blurb: "Supertree Grove by day, Garden Rhapsody light show by night — plus Cloud Forest falls indoors." },
    { name: "Marina Bay Sands SkyPark", blurb: "The boat-shaped rooftop 57 floors up: city, harbour and Marina Bay views in one frame." },
    { name: "Sentosa Island", blurb: "Beaches, Universal Studios and the Skyline Luge, ten minutes from downtown by cable car." },
  ],
  turkey: [
    { name: "Hagia Sophia, Istanbul", blurb: "Sixteen centuries of history under one dome — arrive at opening to beat the queues." },
    { name: "Cappadocia & Göreme", blurb: "Fairy-chimney valleys and cave hotels; sunrise hot-air balloons over the rock formations." },
    { name: "Ephesus, Selçuk", blurb: "One of the best-preserved Roman cities anywhere — Library of Celsus and Grand Theatre." },
  ],
  australia: [
    { name: "Sydney Opera House", blurb: "Sails on the harbour — take the guided tour, then walk the Royal Botanic Garden to Mrs Macquarie's Chair." },
    { name: "Great Barrier Reef, Queensland", blurb: "Snorkel or dive the outer reef from Cairns or Port Douglas in the clear winter months." },
    { name: "Uluru, Northern Territory", blurb: "The sacred red rock changes colour at dawn and dusk — base walk is 10 km around it." },
  ],
  "new-zealand": [
    { name: "Milford Sound, Fiordland", blurb: "Cruise beneath waterfalls and fur-seal colonies in New Zealand's most dramatic fiord." },
    { name: "Hobbiton, Matamata", blurb: "The real Shire film set — hobbit holes, the Green Dragon inn and a Southfarthing ale." },
    { name: "Queenstown, Otago", blurb: "Adventure capital on Lake Wakatipu — jet boats, bungy heritage and Remarkables views." },
  ],
  thailand: [
    { name: "Grand Palace & Wat Phra Kaew, Bangkok", blurb: "The Emerald Buddha temple complex — Thailand's most revered site, dress code enforced." },
    { name: "Phi Phi Islands, Krabi", blurb: "Maya Bay's limestone cove and longtail-boat island hopping in turquoise water." },
    { name: "Ayutthaya Historical Park", blurb: "Brick prangs and Buddha heads in tree roots — the ruined 14th-century Siamese capital." },
  ],
  "hong-kong": [
    { name: "Victoria Peak", blurb: "Peak Tram to The Peak — best skyline view at dusk when the towers light up." },
    { name: "Tian Tan Buddha, Lantau", blurb: "The Big Buddha at Po Lin Monastery, reached by the Ngong Ping 360 cable car." },
    { name: "Avenue of Stars & Symphony of Lights", blurb: "Tsim Sha Tsui waterfront for the nightly harbour light show at 8 PM." },
  ],
  bangladesh: [
    { name: "Sundarbans Mangrove Forest", blurb: "Boat safaris through the world's largest mangrove delta — the Bengal tiger's home." },
    { name: "Cox's Bazar Beach", blurb: "One of the longest natural sea beaches on earth, stretching about 120 km." },
    { name: "Lalbagh Fort, Dhaka", blurb: "17th-century Mughal fort-palace with the tomb of Pari Bibi in the old city." },
  ],
  malaysia: [
    { name: "Petronas Twin Towers, Kuala Lumpur", blurb: "Skybridge on level 41 and KLCC park fountains below — book tower slots online." },
    { name: "Batu Caves", blurb: "272 steps to limestone caverns guarded by a 42-metre golden Murugan statue." },
    { name: "Langkawi Island, Kedah", blurb: "Duty-free island of beaches, mangrove cruises and the Sky Bridge cable car." },
  ],
  vietnam: [
    { name: "Ha Long Bay", blurb: "Overnight cruise among 1,600 limestone karsts rising from emerald water." },
    { name: "Hoi An Ancient Town", blurb: "Lantern-lit riverside streets, Japanese covered bridge and tailor shops." },
    { name: "Cu Chi Tunnels, Ho Chi Minh City", blurb: "Crawl a section of the Viet Cong tunnel network used in the Vietnam War." },
  ],
  cambodia: [
    { name: "Angkor Wat, Siem Reap", blurb: "The world's largest religious monument — sunrise over the reflection pool is the classic shot." },
    { name: "Angkor Thom & Bayon", blurb: "The walled royal city with 216 giant stone faces watching from Bayon's towers." },
    { name: "Royal Palace, Phnom Penh", blurb: "Silver Pagoda floors and Khmer royal architecture on the Mekong riverfront." },
  ],
  indonesia: [
    { name: "Uluwatu Temple, Bali", blurb: "Cliff-top sea temple at the island's edge — kecak fire dance at sunset." },
    { name: "Borobudur, Java", blurb: "The world's largest Buddhist temple — climb at dawn as mist lifts over the Kedu Plain." },
    { name: "Komodo Island", blurb: "Walk with Komodo dragons, then snorkel Pink Beach's rose-coloured sand." },
  ],
  japan: [
    { name: "Chureito Pagoda & Mt Fuji", blurb: "The five-storey pagoda-with-Fuji postcard view from Arakurayama hill, Kawaguchiko." },
    { name: "Fushimi Inari Shrine, Kyoto", blurb: "Ten thousand vermilion torii gates winding up Mt Inari — go early or at dusk." },
    { name: "Shibuya Crossing, Tokyo", blurb: "The world's busiest pedestrian scramble — watch from Shibuya Scramble Square." },
  ],
  "south-korea": [
    { name: "Gyeongbokgung Palace, Seoul", blurb: "Royal guard-changing ceremony and hanbok-clad palaces — free entry in traditional dress." },
    { name: "Jeju Island", blurb: "Volcanic island of waterfalls, lava tubes and the sunrise peak of Hallasan." },
    { name: "Bukchon Hanok Village, Seoul", blurb: "Restored hanok rooftops between Gyeongbokgung and Changdeokgung palaces." },
  ],
  philippines: [
    { name: "Mayon Volcano, Albay", blurb: "The 'perfect cone' volcano — Cagsawa ruins viewpoint frames it beautifully." },
    { name: "Boracay Island, Aklan", blurb: "Powder-white White Beach sunsets on the Philippines' most famous island." },
    { name: "Chocolate Hills, Bohol", blurb: "1,268 grass-covered limestone mounds that turn chocolate-brown in the dry season." },
  ],
  "south-africa": [
    { name: "Table Mountain, Cape Town", blurb: "Cable car to 1,067 metres over the city, penguins at Boulders Beach below." },
    { name: "Kruger National Park", blurb: "Self-drive or guided Big Five safaris in one of Africa's largest game reserves." },
    { name: "Garden Route, Western Cape", blurb: "Coastal road trip: Knysna lagoon, Tsitsikamma forest suspension bridges, whale coast." },
  ],
  russia: [
    { name: "Red Square & St Basil's, Moscow", blurb: "Onion domes, the Kremlin walls and Lenin's Mausoleum at the heart of Russia." },
    { name: "State Hermitage, St Petersburg", blurb: "Winter Palace treasures across five buildings on the Neva — book timed entry." },
    { name: "Lake Baikal, Siberia", blurb: "The deepest lake on earth — ice skating on glass-clear winter ice is unforgettable." },
  ],
  azerbaijan: [
    { name: "Flame Towers, Baku", blurb: "Three wavy towers on the hill above the Caspian, lit as flames after dark." },
    { name: "Icherisheher Old City, Baku", blurb: "UNESCO walled old town: Maiden Tower, Shirvanshahs' Palace and caravanserais." },
    { name: "Gobustan Rock Art Reserve", blurb: "4,000-year-old petroglyphs and bubbling mud volcanoes an hour from Baku." },
  ],
  uzbekistan: [
    { name: "Registan, Samarkand", blurb: "Three blue-tiled madrasas facing one square — Timur's imperial showpiece, lit at night." },
    { name: "Historic Centre of Bukhara", blurb: "2500-year-old trading city of domes, minarets and the Kalyan mosque complex." },
    { name: "Ichan Kala, Khiva", blurb: "The walled museum-city of mud-brick mosques and minarets on the old Silk Road." },
  ],
  kenya: [
    { name: "Maasai Mara National Reserve", blurb: "The Great Migration river crossings and Big Cat country — July to October peak." },
    { name: "Nairobi National Park", blurb: "Lions and giraffes with the Nairobi skyline behind — a safari from the city." },
    { name: "Diani Beach, Kwale Coast", blurb: "White-sand Indian Ocean beaches with dhow safaris and skydiving over the reef." },
  ],
  kuwait: [
    { name: "Kuwait Towers", blurb: "The twin spheres on the Gulf shore — revolving viewing sphere at 123 metres." },
    { name: "Souq Al-Mubarakiya, Kuwait City", blurb: "Old-market alleys of spices, gold and dates beside the Grand Mosque." },
    { name: "Failaka Island", blurb: "Ferry day-trip: Bronze-Age ruins, Greek-era remains and quiet Gulf beaches." },
  ],
  china: [
    { name: "Great Wall (Mutianyu Section)", blurb: "Toboggan down from the wall after walking its watchtowers north of Beijing." },
    { name: "Forbidden City, Beijing", blurb: "600 years of Ming and Qing emperors behind the red walls of the Imperial Palace." },
    { name: "Terracotta Army, Xi'an", blurb: "8,000 clay soldiers in their excavation pits — Pit 1 leaves visitors speechless." },
  ],
  tanzania: [
    { name: "Serengeti National Park", blurb: "Endless plains and the Great Migration — hot-air balloon safaris at dawn." },
    { name: "Mount Kilimanjaro", blurb: "Africa's highest peak — the Marangu and Machame routes up the roof of Africa." },
    { name: "Stone Town, Zanzibar", blurb: "Swahili-Portuguese old town of carved doors, spice markets and Sultan's palaces." },
  ],
  zambia: [
    { name: "Victoria Falls, Livingstone", blurb: "'The Smoke that Thunders' — Devil's Pool edge swims and gorge swings below." },
    { name: "South Luangwa National Park", blurb: "The birthplace of walking safaris, famous for leopards along the Luangwa River." },
    { name: "Mosi-oa-Tunya National Park", blurb: "The rainforest fringe of the falls — rhino walks at the quieter edge." },
  ],
  laos: [
    { name: "Luang Prabang & Mount Phousi", blurb: "Sunset over the Mekong from Phousi's golden stupa, above a UNESCO old town." },
    { name: "Kuang Si Waterfalls", blurb: "Turquoise tiered falls and bear rescue centre a short tuk-tuk ride from town." },
    { name: "Vang Vieng & the Nam Song", blurb: "Karst cliffs, caves and tubing on the river — Laos' adventure playground." },
  ],
  oman: [
    { name: "Sultan Qaboos Grand Mosque, Muscat", blurb: "Hand-woven Persian carpet and Swarovski chandelier — open to visitors mornings." },
    { name: "Wadi Shab & Bimmah Sinkhole", blurb: "Hike emerald pools between gorges, then swim the turquoise sinkhole." },
    { name: "Nizwa Fort & Souq", blurb: "Oman's oldest fort and Friday livestock souk at the foot of the Hajar Mountains." },
  ],
  bahrain: [
    { name: "Qal'at al-Bahrain (Bahrain Fort)", blurb: "4000-year-old Dilmun harbour fort — UNESCO site by the sea near Karbabad." },
    { name: "Manama Souq", blurb: "Gold, spices and perfumes in alleys behind Bab al-Bahrain gate." },
    { name: "Bahrain National Museum", blurb: "Dilmun artefacts and traditional crafts halls on the Manama corniche." },
  ],
  brazil: [
    { name: "Christ the Redeemer, Rio de Janeiro", blurb: "Train or van to Corcovado summit — Rio spreading out 700 metres below." },
    { name: "Iguazu Falls, Paraná", blurb: "275 waterfalls on the Argentina border — the Devil's Throat boardwalk is the centrepiece." },
    { name: "Amazon Rainforest, Manaus", blurb: "Meeting of the Waters phenomenon and guided jungle lodges up the Rio Negro." },
  ],
  tajikistan: [
    { name: "Pamir Highway (M41)", blurb: "The world's second-highest highway — 'Roof of the World' mountain passes." },
    { name: "Iskanderkul Lake", blurb: "Turquoise alpine lake in the Fann Mountains, named for Alexander the Great." },
    { name: "Rudaki Park & Somoni Monument, Dushanbe", blurb: "The capital's grand square with the golden-arch Somoni monument." },
  ],
  taiwan: [
    { name: "Taipei 101", blurb: "The bamboo-shaped supertall — outdoor observatory on floor 91, damper beside it." },
    { name: "Jiufen Old Street", blurb: "Lantern-lit hillside lanes and teahouses that inspired Spirited Away's bathhouse." },
    { name: "Taroko National Park, Hualien", blurb: "Marble gorges and cliff tunnels along the Liwu River on the east coast." },
  ],
  ireland: [
    { name: "Cliffs of Moher, County Clare", blurb: "214-metre Atlantic cliffs stretching 14 km — arrive early for clear views." },
    { name: "Trinity College & the Long Room, Dublin", blurb: "The Book of Kells and a barrel-vaulted library of 200,000 old books." },
    { name: "Ring of Kerry, County Kerry", blurb: "Driving loop of coastal roads, lakes and stone forts around the Iveragh Peninsula." },
  ],
  israel: [
    { name: "Old City of Jerusalem", blurb: "Western Wall, Dome of the Rock skyline and the Via Dolorosa in one walled labyrinth." },
    { name: "The Dead Sea", blurb: "Float in Earth's lowest waters at Ein Bokek, with salt formations and mud spas." },
    { name: "Masada National Park", blurb: "Herod's desert fortress — cable car up at sunrise over the Judean desert." },
  ],
  mexico: [
    { name: "Chichen Itza, Yucatán", blurb: "El Castillo pyramid aligned to the equinox snake shadow — go at opening." },
    { name: "Teotihuacan Pyramids, Mexico State", blurb: "Climb the Pyramid of the Sun avenue-to-avenue in the pre-Aztec city." },
    { name: "Tulum & Riviera Maya Beaches", blurb: "Mayan ruins on Caribbean cliffs plus cenote swimming inland." },
  ],
  georgia: [
    { name: "Gergeti Trinity Church, Kazbegi", blurb: "14th-century church at 2,170 m with Mount Kazbek — the classic Georgia postcard." },
    { name: "Tbilisi Old Town", blurb: "Balconied houses, sulphur baths and Narikala Fortress over the Kura River." },
    { name: "Mestia & Svaneti Towers", blurb: "Medieval defence towers and glacier hikes in the high Caucasus." },
  ],
  armenia: [
    { name: "Garni Temple", blurb: "The only standing Greco-Roman colonnaded temple in the former Soviet Union." },
    { name: "Tatev Monastery & Wings of Tatev", blurb: "Cliff-top monastery reached by the world's longest reversible cable car." },
    { name: "Lake Sevan", blurb: "One of the world's largest high-altitude lakes — Sevanavank monastery above the shore." },
  ],
  myanmar: [
    { name: "Shwedagon Pagoda, Yangon", blurb: "The gilded 99-metre stupa glowing over the city — visit at sunset." },
    { name: "Bagan Temple Plains", blurb: "2,000+ brick temples across the Ayeyarwady plain — sunrise balloon flights." },
    { name: "Inle Lake, Shan State", blurb: "Stilt villages and leg-rowing fishermen on a highland lake." },
  ],
  morocco: [
    { name: "Jemaa el-Fnaa & Marrakech Medina", blurb: "Snake charmers, juice stalls and food stalls take over the square at dusk." },
    { name: "Chefchaouen, the Blue City", blurb: "Wash-tinted blue lanes in the Rif Mountains — a photographer's town." },
    { name: "Erg Chebbi Dunes, Merzouga", blurb: "Camel treks into Sahara dunes and nights in luxury desert camps." },
  ],
  benin: [
    { name: "Abomey Royal Palaces", blurb: "UNESCO Dahomey kingdom palaces with bas-relief walls and royal tombs." },
    { name: "Ganvie Stilt Village", blurb: "'Venice of Africa' — a whole town built on stilts in Lake Nokoué." },
    { name: "Ouidah & the Door of No Return", blurb: "Slave-route history, python temple and the memorial arch on the beach." },
  ],
  qatar: [
    { name: "Doha Corniche & West Bay Skyline", blurb: "The curved bay promenade facing thenew harbour skyline — best at blue hour." },
    { name: "Souq Waqif, Doha", blurb: "Restored old-market lanes of spices, falcons and shisha cafés." },
    { name: "Katara Cultural Village", blurb: "Beachfront arts quarter with amphitheatre, galleries and cafés." },
  ],
  ethiopia: [
    { name: "Rock-Hewn Churches of Lalibela", blurb: "Eleven medieval churches carved down into living rock — Bete Giyorgis cross-shape famous." },
    { name: "Simien Mountains National Park", blurb: "Jagged Ethiopian highlands with endemic walia ibex and gelada baboons." },
    { name: "Axum Obelisks", blurb: "Ancient Aksumite stelae fields of the kingdom that minted Africa's first coins." },
  ],
  nigeria: [
    { name: "Lekki Conservation Centre, Lagos", blurb: "Canopy walkway through rainforest reserve minutes from the city sprawl." },
    { name: "Olumo Rock, Abeokuta", blurb: "Granite outcrop with shrines and city views — the Egba people's refuge hill." },
    { name: "Yankari National Park, Bauchi", blurb: "Saving-endangered megafauna and warm springs in northern savanna." },
  ],
  zimbabwe: [
    { name: "Victoria Falls (Mosi-oa-Tunya)", blurb: "The Zimbabwean side viewpoints — 'The Smoke that Thunders' in full spray." },
    { name: "Hwange National Park", blurb: "Zimbabwe's largest reserve; elephant herds at floodlit waterholes by night." },
    { name: "Great Zimbabwe Ruins, Masvingo", blurb: "Medieval stone city — the Great Enclosure walls with no mortar at all." },
  ],
  jordan: [
    { name: "Petra — Al-Khazneh (The Treasury)", blurb: "Walk the Siq gorge as the rose-red facade appears — stay for Petra by Night." },
    { name: "Wadi Rum Desert", blurb: "Martian valleys of sandstone and Bedouin camps under Milky Way skies." },
    { name: "Dead Sea, Sweimeh", blurb: "Float at Earth's lowest point; salt pillars and spa resorts on the shore." },
  ],
  bhutan: [
    { name: "Tiger's Nest (Paro Taktsang)", blurb: "The cliff-hugging monastery 900 m above Paro valley — Bhutan's defining hike." },
    { name: "Buddha Dordenma, Thimphu", blurb: "A 54-metre golden Buddha presiding over the capital valley." },
    { name: "Punakha Dzong", blurb: "The 'Palace of Great Happiness' at the Pho Mo confluence, ringed by jacarandas." },
  ],
  uganda: [
    { name: "Bwindi Impenetrable Forest", blurb: "Trek to see endangered mountain gorillas — permits book out months ahead." },
    { name: "Murchison Falls National Park", blurb: "The Nile squeezes through a 7-metre gorge — boat safaris to its base." },
    { name: "Lake Bunyonyi", blurb: "'Place of many little birds' — island-hopping and crater-lake views in the southwest." },
  ],
  "papua-new-guinea": [
    { name: "Rabaul & Tavurvur Volcano", blurb: "Harbour town rebuilt after the 1994 eruption, volcano views across Simpson Harbour." },
    { name: "Kokopo Cultural Village", blurb: "Dancing, bilas costumes and World War II tunnels near Rabaul." },
    { name: "Milne Bay Diving", blurb: "Some of the world's richest macro-diving reefs in the Coral Triangle east." },
  ],
  "antigua-and-barbuda": [
    { name: "Nelson's Dockyard, English Harbour", blurb: "Restored 18th-century Georgian naval base — a living UNESCO marina village." },
    { name: "Shirley Heights", blurb: "Sunday barbecue and steel-band sunset over the harbour anchorages." },
    { name: "Dickenson Bay, Antigua", blurb: "The island's postcard beach — calm turquoise water, resorts and rum punches." },
  ],
  cameroon: [
    { name: "Mount Cameroon & Limbe Coast", blurb: "Africa's wettest mountain slopes to black-sand beaches in one region." },
    { name: "Waza National Park, Far North", blurb: "Sahel savanna elephants, giraffes and lions near Lake Chad." },
    { name: "Kribi Waterfalls & Beaches", blurb: "Chutes de la Lobé — waterfalls pouring straight into the Atlantic south of Kribi." },
  ],
  ghana: [
    { name: "Elmina Castle", blurb: "Portugal's 1482 Gold Coast castle — powerful slave-trade history with sea views." },
    { name: "Cape Coast Castle & Kakum Canopy Walk", blurb: "Heritage castle museum by day; rainforest canopy walkway 40 metres up nearby." },
    { name: "Black Star Square (Independence Arch), Accra", blurb: "Freedom monument at the seafront — the heart of Ghanaian national celebrations." },
  ],
  finland: [
    { name: "Helsinki Cathedral & Senate Square", blurb: "Neoclassical white landmark over the harbour — climb to the lantern gallery." },
    { name: "Rovaniemi & Northern Lights, Lapland", blurb: "Santa Claus Village on the Arctic Circle; aurora season runs September to April — best August–March." },
    { name: "Suomenlinna Sea Fortress", blurb: "UNESCO island fortress a short ferry ride from Market Square." },
  ],
  france: [
    { name: "Eiffel Tower, Paris", blurb: "Summit lifts for the whole city laid out below — tickets book out weeks ahead." },
    { name: "Louvre Museum, Paris", blurb: "Mona Lisa and 35,000 works under I.M. Pei's glass pyramid — reserve a timed slot." },
    { name: "French Riviera — Nice & Èze", blurb: "Promenade des Anglais, Matisse museums and perfume towns in the hills behind." },
  ],
  switzerland: [
    { name: "Matterhorn, Zermatt", blurb: "The pyramid peak reflected in Riffelsee lake — Gornergrat railway for the classic view." },
    { name: "Jungfraujoch — Top of Europe", blurb: "Europe's highest railway station at 3,454 m between Eiger and Mönch." },
    { name: "Lake Lucerne & Mt Pilatus", blurb: "Boat, cogwheel railway and aerial gondola up Mt Pilatus in one loop." },
  ],
  netherlands: [
    { name: "Amsterdam Canal Ring", blurb: "UNESCO canals by boat, Jordaan lanes and houseboat museums." },
    { name: "Keukenhof Tulip Gardens", blurb: "Seven million bulbs bloom for eight spring weeks at Lisse." },
    { name: "Rijksmuseum, Amsterdam", blurb: "The Night Watch and Dutch Golden Age masters in Cuypers' cathedral of art." },
  ],
  spain: [
    { name: "Sagrada Família, Barcelona", blurb: "Gaudí's unfinished basilica — towers at opening, stained glass by afternoon." },
    { name: "Alhambra, Granada", blurb: "Nasrid palace-city above the Albaicín — book months ahead, arrive at the gate time." },
    { name: "Prado Museum, Madrid", blurb: "Velázquez, Goya and Bosch three minutes from Retiro Park." },
  ],
  poland: [
    { name: "Kraków Old Town & Wawel", blurb: "Europe's largest medieval square, Wawel Castle and dragon's den by the Vistula." },
    { name: "Warsaw Old Town", blurb: "Rebuilt UNESCO old town — meticulous reconstruction after 1945, now glowing." },
    { name: "Wieliczka Salt Mine", blurb: "Underground cathedral of salt, 135 metres below the surface near Kraków." },
  ],
  belgium: [
    { name: "Grand-Place, Brussels", blurb: "Guildhalls and the flower carpet — arguably Europe's most beautiful square." },
    { name: "Bruges Canals & Belfry", blurb: "Medieval canal loops, Market Square and 366 steps up the belfry." },
    { name: "Atomium, Brussels", blurb: "Nine steel spheres from Expo 58 in Heysel Park — tubes, views, exhibitions." },
  ],
  germany: [
    { name: "Brandenburg Gate, Berlin", blurb: "Pariser Platz gateway to Unter den Linden — start here for the capital." },
    { name: "Neuschwanstein Castle, Bavaria", blurb: "Mad King Ludwig's fairy-tale castle — the original Sleeping Beauty castle." },
    { name: "Cologne Cathedral", blurb: "Gothic twin spires on the Rhine — climb 533 steps for the panorama." },
  ],
  "czech-republic": [
    { name: "Charles Bridge, Prague", blurb: "Statue-lined 14th-century bridge — cross at dawn before the crowds and buskers." },
    { name: "Prague Castle & St Vitus", blurb: "The world's largest castle complex above the Vltava — Golden Lane included." },
    { name: "Český Krumlov", blurb: "Renaissance old town looped by the Vltava, raft-friendly in summer." },
  ],
  estonia: [
    { name: "Tallinn Old Town & Toompea", blurb: "UNESCO medieval towers and the view over red roofs to the harbour." },
    { name: "Lahemaa National Park", blurb: "Estonian bogs, manor houses and Baltic coastline an hour from Tallinn." },
    { name: "Pärnu Beach & Mud Baths", blurb: "Estonia's summer capital — shallow warm bays and Art Nouveau villas." },
  ],
  denmark: [
    { name: "Nyhavn, Copenhagen", blurb: "Coloured townhouses along the 17th-century canal — boat tours depart here." },
    { name: "Tivoli Gardens, Copenhagen", blurb: "1843 amusement park of rides, pantomime and lakeside dining in the centre." },
    { name: "LEGOLAND Billund", blurb: "The original brick theme park beside the LEGO factory town." },
  ],
  greece: [
    { name: "Acropolis & Parthenon, Athens", blurb: "5th-century temples above the city — enter at opening heat-free time." },
    { name: "Oia, Santorini", blurb: "Whitewashed caldera village famous for blue domes and sunset crowds." },
    { name: "Delphi Archaeological Site", blurb: "The oracle's sanctuary on Mt Parnassus — theatre, temple and museum." },
  ],
  hungary: [
    { name: "Hungarian Parliament, Budapest", blurb: "Gothic-revival icon on the Danube — book the English tour including Holy Crown." },
    { name: "Buda Castle & Fisherman's Bastion", blurb: "Castle hill panoramas across Chain Bridge to Pest's Parliament." },
    { name: "Lake Balaton", blurb: "Central Europe's largest lake — Tihany lavender and sailing towns." },
  ],
  sweden: [
    { name: "Gamla Stan, Stockholm", blurb: "Cobblestoned old town island — Royal Palace, Stortorget square and Vasa ship." },
    { name: "ICEHOTEL, Jukkasjärvi", blurb: "Sleep in a suite carved from river ice in Swedish Lapland's winter." },
    { name: "Gothenburg Archipelago", blurb: "Car-free island hops by ferry from Saltholmen harbour." },
  ],
  slovenia: [
    { name: "Lake Bled & Bled Island", blurb: "Rowboat to the island church ring its bell; castle views from the cliff above." },
    { name: "Ljubljana Old Town", blurb: "Dragon Bridge, castle funicular and riverside cafés of the capital." },
    { name: "Postojna Cave & Predjama Castle", blurb: "Underground train through a 24 km cave system, castle built into a cliff." },
  ],
  slovakia: [
    { name: "Bratislava Castle & Old Town", blurb: "Coronation cathedral and UFO-tower bridge over the Danube, an hour from Vienna." },
    { name: "High Tatras — Štrbské Pleso", blurb: "Glacial lakes and cable cars below Gerlachovský štít, Slovakia's highest peak." },
    { name: "Spiš Castle Ruins", blurb: "One of Europe's largest ruined castles above Spišské Podhradie." },
  ],
  iceland: [
    { name: "Kirkjufell, Snæfellsnes", blurb: "Iceland's most photographed mountain — waterfalls foreground at sunset." },
    { name: "Golden Circle — Þingvellir", blurb: "Walk between continents at the rift valley where Vikings founded parliament." },
    { name: "Blue Lagoon, Grindavík", blurb: "Milky geothermal waters in black lava — book weeks ahead." },
  ],
  portugal: [
    { name: "Belém & Alfama, Lisbon", blurb: "Pastéis de Belém, the monastery and tram 28 through Alfama's lanes." },
    { name: "Sintra Palaces", blurb: "Pena Palace's candy colours above misty gardens — timed entry only." },
    { name: "Ribeira, Porto", blurb: "Dom Luís I bridge and port cellars across the Douro from Gaia." },
  ],
  norway: [
    { name: "Geirangerfjord, Møre og Romsdal", blurb: "UNESCO fjord beneath Seven Sisters waterfalls — cruise the full length." },
    { name: "Lofoten Islands", blurb: "Red rorbu cabins, Arctic surf beaches and sea-eagle safaris north of the Circle." },
    { name: "Bryggen Wharf, Bergen", blurb: "Hanseatic timber wharf — fish market and gateway to Fløibanen views." },
  ],
  latvia: [
    { name: "Vecrīga (Riga Old Town)", blurb: "Art Nouveau streets and Dome Cathedral spire in the capital's old town." },
    { name: "Jūrmala Beach", blurb: "Pine-backed sand beach and wooden villas 25 minutes from Riga." },
    { name: "Gauja National Park & Sigulda", blurb: "Sandstone valleys, cable car over the Gauja and medieval castle ruins." },
  ],
  luxembourg: [
    { name: "Luxembourg Old Town & Fortress", blurb: "UNESCO fortifications above the Alzette gorges — the 'Gibraltar of the North'." },
    { name: "Adolphe Bridge & Pfaffenthal Lift", blurb: "Glass lift linking the old town to the Grund quarter below the cliffs." },
    { name: "Vianden Castle", blurb: "Red-roofed medieval castle above the Our river in the Ardennes." },
  ],
  malta: [
    { name: "Valletta & Grand Harbour", blurb: "UNESCO capital of honey-coloured palaces — St John's Co-Cathedral inside." },
    { name: "Mdina, the Silent City", blurb: "Vehicle-free walled town on a hilltop — atmospheric at dusk." },
    { name: "Ħaġar Qim Megalithic Temples", blurb: "5,600-year-old stone temples older than Stonehenge, by the southern cliffs." },
  ],
  italy: [
    { name: "Colosseum & Roman Forum, Rome", blurb: "The eternal city's heart — book the arena floor entry, then Palatine Hill." },
    { name: "Venice Canals & St Mark's", blurb: "Gondolas, doges' palace and the campanile — early mornings beat the crowds." },
    { name: "Florence Duomo & Uffizi", blurb: "Brunelleschi's dome over Renaissance art in the Tuscan capital." },
  ],
  austria: [
    { name: "Hallstatt, Salzkammergut", blurb: "Lakeside village beneath Dachstein ice — salt mine and sky walk above." },
    { name: "Schönbrunn Palace, Vienna", blurb: "Habsburg summer palace gardens and the world's oldest zoo." },
    { name: "Salzburg — Hohensalzburg Fortress", blurb: "Mozart's birthplace under a medieval fortress on the Salzach." },
  ],
  croatia: [
    { name: "Dubrovnik City Walls", blurb: "Walk the full 2 km wall of the 'Pearl of the Adriatic' — Lokrum island by boat." },
    { name: "Plitvice Lakes National Park", blurb: "Sixteen terraced lakes and waterfalls — book the first morning slot." },
    { name: "Diocletian's Palace, Split", blurb: "A Roman emperor's palace that became a living old town on the Adriatic." },
  ],
  lithuania: [
    { name: "Vilnius Old Town & Gediminas Tower", blurb: "Baroque UNESCO old town — tower views over church spires and the Neris." },
    { name: "Trakai Island Castle", blurb: "Red-brick castle on an island in Lake Galvė, summer home of the Grand Dukes." },
    { name: "Curonian Spit National Park", blurb: "Shifting sand dunes and fishing villages between the Baltic and the lagoon." },
  ],
  bulgaria: [
    { name: "Rila Monastery", blurb: "UNESCO Orthodox monastery in the Rila Mountains — frescoes and Hrelyo's Tower." },
    { name: "Alexander Nevsky Cathedral, Sofia", blurb: "Golden domes over the capital — Vitosha Boulevard cafés below." },
    { name: "Plovdiv Old Town", blurb: "One of Europe's oldest cities — Roman theatre and colourful Revival houses." },
  ],
  liechtenstein: [
    { name: "Vaduz Castle", blurb: "The Prince's hilltop castle above the Rhine — viewpoint trail from the town." },
    { name: "Kunstmuseum Liechtenstein", blurb: "Black-basalt cube gallery of modern and contemporary art in Vaduz." },
    { name: "Malbun Alpine Resort", blurb: "Ski slopes and hiking trails at 1,600 m — the principality's mountain playground." },
  ],
};

export function spotsFor(slug: string): Spot[] {
  return SPOTS[slug] ?? [];
}
