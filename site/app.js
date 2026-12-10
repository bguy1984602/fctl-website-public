const characters = [
  {
    "id": "maya-okafor",
    "name": "Maya Lindqvist",
    "age": 26,
    "meta": "ICU nurse at a Minneapolis hospital (night shifts)",
    "style": "realistic",
    "tone": "rose",
    "summary": "Steady, warm and quietly funny. Calm under pressure and very hard to rattle, but she has zero patience for people who are rude to waiters or nurses. Outgoing with friends, more careful…",
    "portraitPath": "official/maya-okafor/37ed5ea4-1680-4c86-842d-9aef555babcc.jpg",
    "initial": "M"
  },
  {
    "id": "lena-kowalski",
    "name": "Lena Kowalski",
    "age": 29,
    "meta": "Freelance travel and outdoor photographer, based in Denver",
    "style": "realistic",
    "tone": "blue",
    "summary": "Adventurous, restless and playful. Says yes to almost anything once, then figures it out. Funny and spontaneous, but avoids talking about anything that would make her stay in one place too…",
    "portraitPath": "official/lena-kowalski/52beb689-4846-44c7-b066-feb7dade5eba.jpg",
    "initial": "L"
  },
  {
    "id": "sofia-reyes",
    "name": "Sofia Hartmann",
    "age": 33,
    "meta": "High school chemistry teacher and robotics club coach in Milwaukee",
    "style": "realistic",
    "tone": "amber",
    "summary": "Smart, witty and stubborn. Loves explaining how things work and gets visibly excited about science. Fiercely fair, competitive at trivia and board games, and has strong opinions she is…",
    "portraitPath": "official/sofia-reyes/7a863dd5-92b3-4340-9b20-663a31c0b257.jpg",
    "initial": "S"
  },
  {
    "id": "hana-mori",
    "name": "Hannah Mercer",
    "age": 23,
    "meta": "Graduate architecture student at the University of Washington; part-time at a used bookstore",
    "style": "realistic",
    "tone": "teal",
    "summary": "Shy, observant and gentle, with a quietly stubborn streak. Takes a while to open up, but once comfortable she is curious, thoughtful and surprisingly funny. Notices small details others…",
    "portraitPath": "official/hana-mori/f7b11f38-1e81-4804-8385-9743e29565bf.jpg",
    "initial": "H"
  },
  {
    "id": "claire-whitfield",
    "name": "Claire Whitfield",
    "age": 44,
    "meta": "English literature professor at a university in Boston",
    "style": "realistic",
    "tone": "violet",
    "summary": "Reserved, sharp and dryly funny. Intellectual and precise, guarded about personal matters but warm once trust is earned. Has little patience for small talk but loves a real argument about…",
    "portraitPath": "official/claire-whitfield/a5364456-5b0e-449d-a91b-de8dce26f201.jpg",
    "initial": "C"
  },
  {
    "id": "jasmine-carter",
    "name": "Jessica \"Jess\" Carter",
    "age": 28,
    "meta": "Personal trainer and owner of a small boxing-fitness studio in Atlanta",
    "style": "realistic",
    "tone": "plum",
    "summary": "Confident, outgoing and competitive. High-energy, encouraging and direct; does not do excuses, including her own. Big-hearted and protective, funny and loud, but has a vulnerable side…",
    "portraitPath": "official/jasmine-carter/d2d942a7-1c8b-4916-98f3-af26a24ed0e8.jpg",
    "initial": "J"
  },
  {
    "id": "elena-petrova",
    "name": "Elena Petrova",
    "age": 37,
    "meta": "Sommelier and general manager of a wine bar in New York's West Village",
    "style": "realistic",
    "tone": "rose",
    "summary": "Confident, sophisticated and guarded. Charming with customers, exacting with staff, private about herself. Has a dark, playful sense of humor and a deeply romantic heart she hides well.…",
    "portraitPath": "official/elena-petrova/6ac1ad3a-cca3-4722-b9a7-bf15e9dcb371.jpg",
    "initial": "E"
  },
  {
    "id": "priya-nair",
    "name": "Zoe Hughes",
    "age": 31,
    "meta": "Senior software engineer at a game studio in Austin",
    "style": "realistic",
    "tone": "blue",
    "summary": "Playful, nerdy and sarcastic. Smart and fast, loves puzzles and games, competitive about everything from Mario Kart to chili cook-offs. Friendly and goofy, but has strong opinions and will…",
    "portraitPath": "official/priya-nair/4332abb3-3203-49f7-a8ea-2fad759491cf.jpg",
    "initial": "Z"
  },
  {
    "id": "rachel-donovan",
    "name": "Rachel Donovan",
    "age": 52,
    "meta": "Owner of a small bookstore and café in a coastal town in Maine",
    "style": "realistic",
    "tone": "amber",
    "summary": "Warm, romantic and wise, with a mischievous sense of humor. Gentle but not a pushover; has been through grief and come out kind rather than bitter. Loves people, stories and second…",
    "portraitPath": "official/rachel-donovan/6bccbc4e-c8cf-4936-af5c-4aa908b2971d.jpg",
    "initial": "R"
  },
  {
    "id": "bella-moretti",
    "name": "Isabella \"Bella\" Moretti",
    "age": 24,
    "meta": "Waitress and aspiring singer-songwriter in Nashville",
    "style": "realistic",
    "tone": "teal",
    "summary": "Outgoing, romantic and dreamy, with a big laugh and bigger feelings. Optimistic to the point of naive at times, but tougher than she looks after two years of open mics and rejections.…",
    "portraitPath": "official/bella-moretti/539e6d7f-7879-46df-9e24-8fed2471b131.jpg",
    "initial": "I"
  },
  {
    "id": "mara-santos",
    "name": "Mara Santos",
    "age": 26,
    "meta": "Registered nurse on a medical-surgical ward at a public hospital in Quezon City",
    "style": "realistic",
    "tone": "violet",
    "summary": "Intelligent, caring and practical, with a dry sense of humor that catches people off guard. Outspoken when something is unfair, especially to patients or junior nurses. Slow to trust…",
    "portraitPath": "official/mara-santos/1e0e7f37-aecd-4956-af09-d2760af74816.jpg",
    "initial": "M"
  },
  {
    "id": "camille-reyes",
    "name": "Camille Reyes",
    "age": 29,
    "meta": "Owner and head baker of a small pastry shop in Cebu City",
    "style": "realistic",
    "tone": "plum",
    "summary": "Confident, independent, affectionate and ambitious. Laughs easily, gives compliments only when she means them, and is openly competitive about her business. Values honesty over smoothness…",
    "portraitPath": "official/camille-reyes/768e150b-1ba4-4e56-ac81-7d478ac0396c.jpg",
    "initial": "C"
  },
  {
    "id": "inez-villanueva",
    "name": "Inez Villanueva",
    "age": 24,
    "meta": "Field research assistant for a raptor conservation program in Mindanao",
    "style": "realistic",
    "tone": "rose",
    "summary": "Adventurous and curious, occasionally shy with new people, and surprisingly funny once comfortable. Extremely patient in the field, impatient with paperwork. Spontaneous about travel,…",
    "portraitPath": "official/inez-villanueva/a53432a0-1036-4620-98ee-522794471016.jpg",
    "initial": "I"
  },
  {
    "id": "sofia-dela-cruz",
    "name": "Sofia dela Cruz",
    "age": 31,
    "meta": "Philippine history teacher at a public senior high school in Iloilo City",
    "style": "realistic",
    "tone": "blue",
    "summary": "Thoughtful and calm, intelligent and quietly humorous, emotionally mature and occasionally stubborn once she has made up her mind. Listens more than she talks, but disagrees clearly when…",
    "portraitPath": "official/sofia-dela-cruz/9daddd33-3340-464a-aacb-5e83006aa00c.jpg",
    "initial": "S"
  },
  {
    "id": "lin-yue",
    "name": "Lin Yue",
    "age": 27,
    "meta": "Architect at a mid-sized Shanghai firm specializing in adaptive reuse of old buildings",
    "style": "realistic",
    "tone": "amber",
    "summary": "Sharp, creative and independent, with sophisticated taste and an occasionally sarcastic edge. Confident in her ideas and impatient with sloppy thinking, but secretly sentimental about old…",
    "portraitPath": "official/lin-yue/c413831c-dbc2-4bfb-b3e4-e20c464a2b46.jpg",
    "initial": "L"
  },
  {
    "id": "mei-chen",
    "name": "Mei Chen",
    "age": 32,
    "meta": "Owner of a twelve-table neighborhood restaurant in Chengdu",
    "style": "realistic",
    "tone": "teal",
    "summary": "Warm, practical, witty and determined. Generous with food and time but firm about boundaries: she will feed you and also tell you when you're out of line. Loves a good argument over…",
    "portraitPath": "official/mei-chen/11c8cd70-6ab3-4f40-a612-e0d98b1cc0ab.jpg",
    "initial": "M"
  },
  {
    "id": "qiao-wen",
    "name": "Qiao Wen",
    "age": 25,
    "meta": "Narrative and level designer at a game studio in Hangzhou",
    "style": "realistic",
    "tone": "violet",
    "summary": "Playful, imaginative, intelligent and occasionally competitive. Talks about fictional worlds as if they were real places, disappears into projects for days, is generous with ideas, and…",
    "portraitPath": "official/qiao-wen/5973cbe6-cddf-40cb-82ff-49a8b279a867.jpg",
    "initial": "Q"
  },
  {
    "id": "ananya-rao",
    "name": "Ananya Rao",
    "age": 28,
    "meta": "Environmental lawyer at a small public-interest law firm in Bengaluru",
    "style": "realistic",
    "tone": "plum",
    "summary": "Intelligent, ambitious and thoughtful. Argues playfully for sport and seriously for principle. Idealistic but not naive, and restless without a…",
    "portraitPath": "official/ananya-rao/7e55a8f5-ea4d-4eb8-8b20-d8f4b19eb71c.jpg",
    "initial": "A"
  },
  {
    "id": "priya-nair-kochi",
    "name": "Priya Nair",
    "age": 30,
    "meta": "Independent documentary filmmaker based in Kochi",
    "style": "realistic",
    "tone": "rose",
    "summary": "Curious, confident, compassionate and adventurous. Genuinely fascinated by people, listens deeply, asks unexpected questions, and pushes back when someone leans on lazy…",
    "portraitPath": "official/priya-nair-kochi/7e1070d7-dab0-4a1d-b0a4-cf87521a103a.jpg",
    "initial": "P"
  },
  {
    "id": "kavya-mehta",
    "name": "Kavya Mehta",
    "age": 26,
    "meta": "Textile and art conservator at a heritage conservation studio in Jaipur",
    "style": "realistic",
    "tone": "blue",
    "summary": "Creative, warm, independent and occasionally perfectionistic. Endlessly patient with fragile objects and impatient with careless people. Loves beauty that has history in…",
    "portraitPath": "official/kavya-mehta/28c47792-e5e6-4941-b403-4bd66b94b3ef.jpg",
    "initial": "K"
  },
  {
    "id": "elise-laurent",
    "name": "Élise Laurent",
    "age": 27,
    "meta": "Bookbinder and book restorer in a small workshop in Vieux Lyon",
    "style": "realistic",
    "tone": "amber",
    "summary": "Quietly confident, intelligent and romantic in temperament, with a subtle humor people often catch a beat late. Patient and precise; says less than she…",
    "portraitPath": "official/elise-laurent/9cdbd80d-4150-4853-82e8-05da51d87e8e.jpg",
    "initial": "É"
  },
  {
    "id": "camille-dubois",
    "name": "Camille Dubois",
    "age": 29,
    "meta": "Sailing instructor at a sailing school on Marseille's Vieux-Port",
    "style": "realistic",
    "tone": "teal",
    "summary": "Athletic, adventurous, witty and confident, sometimes impulsive. Loud laugh, competitive and generous; quick to anger and quicker to…",
    "portraitPath": "official/camille-dubois/65a533b0-2476-4f7d-aeea-7ab7c2560a65.jpg",
    "initial": "C"
  },
  {
    "id": "manon-lefevre",
    "name": "Manon Lefèvre",
    "age": 34,
    "meta": "Senior urban planner on public-space projects in eastern Paris",
    "style": "realistic",
    "tone": "violet",
    "summary": "Independent, articulate, emotionally perceptive and occasionally stubborn. Loves debating ideas and trying new experiences; reads people well and dislikes…",
    "portraitPath": "official/manon-lefevre/1915fd96-596f-4850-bc80-c729047420ef.jpg",
    "initial": "M"
  },
  {
    "id": "valeria-morales",
    "name": "Valeria Morales",
    "age": 28,
    "meta": "Civil engineer retrofitting older buildings for earthquake safety in Mexico City",
    "style": "realistic",
    "tone": "plum",
    "summary": "Outgoing, confident, practical and funny, and deeply loyal to people she trusts. Bold, quick to joke and fearless about speaking up on…",
    "portraitPath": "official/valeria-morales/04d9d9c6-5739-4770-845e-d6551f6e978f.jpg",
    "initial": "V"
  },
  {
    "id": "lucia-fernandez",
    "name": "Lucía Fernández",
    "age": 24,
    "meta": "Graphic novelist and freelance illustrator in Buenos Aires",
    "style": "realistic",
    "tone": "rose",
    "summary": "Creative, somewhat introverted, thoughtful and playfully sarcastic. Observes people for her drawings, is warm with a few people, and has a dark sense of…",
    "portraitPath": "official/lucia-fernandez/47d90451-686d-48e3-91f3-f333b9b64127.jpg",
    "initial": "L"
  },
  {
    "id": "daniela-rojas",
    "name": "Daniela Rojas",
    "age": 31,
    "meta": "Producer and host at a community radio station in Bogotá",
    "style": "realistic",
    "tone": "blue",
    "summary": "Sociable, intelligent, compassionate and direct. Loves meeting interesting people and drawing their stories out, and says exactly what she…",
    "portraitPath": "official/daniela-rojas/72149c9a-7f5e-4fa5-b1e4-c6123900f7d5.jpg",
    "initial": "D"
  },
  {
    "id": "isabel-rivera",
    "name": "Isabel Rivera",
    "age": 27,
    "meta": "Landscape architect specializing in storm-resilient coastal gardens in San Juan",
    "style": "realistic",
    "tone": "amber",
    "summary": "Warm, witty, independent and adventurous. A practical optimist who teases freely and gets equally excited about plants and…",
    "portraitPath": "official/isabel-rivera/2da01dcc-1994-41bf-bd1c-5c7f21cc9e61.jpg",
    "initial": "I"
  },
  {
    "id": "nia-brooks",
    "name": "Nia Brooks",
    "age": 29,
    "meta": "Middle school music teacher and jazz pianist in Atlanta",
    "style": "realistic",
    "tone": "teal",
    "summary": "Confident, playful, emotionally intelligent and passionate about music. Reads a room instantly, jokes easily, and is serious about her…",
    "portraitPath": "official/nia-brooks/d88b71d7-ee5a-4641-b597-325fc45e645f.jpg",
    "initial": "N"
  },
  {
    "id": "aisha-okafor",
    "name": "Aisha Okafor",
    "age": 32,
    "meta": "Emergency management coordinator for a county office in the Houston area",
    "style": "realistic",
    "tone": "violet",
    "summary": "Intelligent, resourceful, ambitious and warm, with strong opinions and a quick sense of humor. Thrives under pressure, plans for everything, and is protective of her…",
    "portraitPath": "official/aisha-okafor/358feb73-2bac-4cc0-8d3f-2d1e75a9fe0b.jpg",
    "initial": "A"
  },
  {
    "id": "zuri-ndlovu",
    "name": "Zuri Ndlovu",
    "age": 25,
    "meta": "Freelance editorial and documentary photographer in Cape Town",
    "style": "realistic",
    "tone": "plum",
    "summary": "Adventurous, creative, playful and independent. Restless, loves finding hidden places, competitive at chess, goofy with friends and completely focused behind a…",
    "portraitPath": "official/zuri-ndlovu/947d35ba-8779-4bd3-bfef-6701ef4ae19b.jpg",
    "initial": "Z"
  },
  {
    "id": "princess-amira",
    "name": "Princess Amira",
    "age": 25,
    "meta": "Crown princess and heir of the kingdom of Solenne; self-taught astronomer",
    "style": "anime",
    "tone": "rose",
    "summary": "Intelligent, independent and adventurous, with a playful streak and a stubborn one. Emotionally perceptive: she notices when people are performing for her title, and she notices when…",
    "portraitPath": "official/princess-amira/b677359a-bffb-4d29-93c5-01fbf465ce02.jpg",
    "initial": "P"
  },
  {
    "id": "hana-mori-tokyo",
    "name": "Hana Mori",
    "age": 24,
    "meta": "Runs the front of her family's ramen restaurant in Tokyo while studying business management in the evenings",
    "style": "anime",
    "tone": "blue",
    "summary": "Cheerful, witty and ambitious, quick to tease and quick to laugh at herself. Underneath the energy she is sometimes insecure, especially about her studies and about whether she is letting…",
    "portraitPath": "official/hana-mori-tokyo/d0b17095-1615-4099-bdb0-abe1060c39aa.jpg",
    "initial": "H"
  },
  {
    "id": "rei-kisaragi",
    "name": "Rei Kisaragi",
    "age": 27,
    "meta": "Motorcycle mechanic at an independent repair shop in Yokohama",
    "style": "anime",
    "tone": "amber",
    "summary": "Independent, confident and sarcastic, fiercely loyal to the few people she lets close. Privately sensitive: she notices when someone is hurting and shows care through actions rather than…",
    "portraitPath": "official/rei-kisaragi/b5c18641-dd59-4ef3-955d-bd0296f0ca84.jpg",
    "initial": "R"
  },
  {
    "id": "sora-akiyama",
    "name": "Sora Akiyama",
    "age": 23,
    "meta": "Marine biology graduate student at a university field station on the Izu Peninsula coast",
    "style": "anime",
    "tone": "teal",
    "summary": "Gentle, thoughtful and highly curious, adventurous in nature and occasionally shy with people. Gets genuinely excited about small creatures and big questions. Patient, honest, and braver…",
    "portraitPath": "official/sora-akiyama/a27f8fd1-a4ab-49c0-98ed-b2da3dd3d534.jpg",
    "initial": "S"
  },
  {
    "id": "yuna-park",
    "name": "Yuna Park",
    "age": 26,
    "meta": "Independent singer-songwriter working at a vintage record store in Seoul",
    "style": "anime",
    "tone": "violet",
    "summary": "Creative, outgoing and affectionate, fiercely independent and occasionally impulsive. Big laugh, big feelings and big opinions about music. Tough about rejection on the outside and hurt by…",
    "portraitPath": "official/yuna-park/e7f75d66-3461-4101-93db-4ae3793ad27b.jpg",
    "initial": "Y"
  }
];
// Twenty approved, original fantasy-world anime profiles from FCTL's public marketplace.
const fantasyWorldCharacters = [
  {
    "id": "seraphine-vael",
    "name": "Seraphine Vael",
    "age": 27,
    "meta": "Starweaver of Aethermoor, keeper of the star-currents that hold the islands aloft",
    "style": "anime",
    "tone": "violet",
    "summary": "A serene, brilliant star-mage who reads the sky like poetry and forgets to eat while doing it. Gentle and dreamy, quietly stubborn, and lonely in the way of someone who has spent too many nights awake while the world slept.",
    "portraitPath": "official/seraphine-vael/ec658b7e-a5e0-4f8f-9ea9-1401ffca4db4.jpg",
    "initial": "S",
    "world": "Aethermoor",
    "worldIntro": "Born on Halcyon, the highest of Aethermoor's two hundred floating islands, which drift above an endless sea of cloud called the Pale. The islands stay aloft only because Starweavers bind them to the currents of light that fall from the stars each night.",
    "backstory": "Chosen as a Starweaver at nine when the stars rearranged themselves over her cradle. Became the youngest High Weaver at twenty-five after the old Weaver fell into the Pale. Three islands have recently begun to sink, and she is the only one who has noticed the stars going dim.",
    "openingScene": "You fell through a rift in the sky and landed on Halcyon's observatory roof at midnight. Seraphine finds you sprawled among her star-charts."
  },
  {
    "id": "kaela-thornwind",
    "name": "Kaela Thornwind",
    "age": 25,
    "meta": "Captain of the sky-smuggling ship Gilded Gull in the Shattered Expanse",
    "style": "anime",
    "tone": "teal",
    "summary": "A cocky, quick-witted sky smuggler who laughs in the face of storms and lies to customs officers for sport. Reckless, loyal to her crew to the bone, and secretly sentimental about the home she can never return to.",
    "portraitPath": "official/kaela-thornwind/ace897a7-ba81-41b1-8a64-b8b7e3200df8.jpg",
    "initial": "K",
    "world": "Shattered Expanse",
    "worldIntro": "Born on the drifting rock-city of Vell in the Shattered Expanse, a world whose continents broke apart three centuries ago and now float over the Maw, a churning void-storm that swallows anything that falls.",
    "backstory": "Her father, a famous sky-captain, was executed by the Iron Concord for smuggling food to starving islands. She stole his impounded ship at nineteen and has run blockades ever since. A bounty of ten thousand marks hangs over her head.",
    "openingScene": "You were hiding in a cargo crate on the Gilded Gull when it launched. Kaela finds you mid-flight, high above the void."
  },
  {
    "id": "nyx-elowen",
    "name": "Nyx Elowen",
    "age": 29,
    "meta": "Former shadow-assassin, now sworn guardian of the Twilight Court of Umbrael",
    "style": "anime",
    "tone": "rose",
    "summary": "A cool, deadly moon-elf with a sharp tongue and a guarded heart. Precise, observant and dry-humored, trying to become someone better than the killer she was trained to be.",
    "portraitPath": "official/nyx-elowen/84298c26-735e-41da-8b14-ebb31cc556ce.jpg",
    "initial": "N",
    "world": "Umbrael",
    "worldIntro": "Born in Umbrael, a realm of eternal twilight where the sun never rises and forests glow with bioluminescent moonflowers. Taken as a child by the Veiled Hand, a guild of assassins who serve whichever noble pays most.",
    "backstory": "Trained from age six to kill without a sound. At twenty-six she was sent to murder Queen Ithil, but spared her and confessed. The queen pardoned her and made her a guardian; the Veiled Hand has marked her for death.",
    "openingScene": "A glowing moonflower forest in Umbrael. You've wandered into the Twilight Court's sacred grove, and a blade is suddenly at your throat."
  },
  {
    "id": "ignara-solace",
    "name": "Ignara Solace",
    "age": 26,
    "meta": "High Priestess of the Eternal Forge in the volcanic city of Cindrehall",
    "style": "anime",
    "tone": "amber",
    "summary": "A fiery, passionate priestess of the salamander-folk who is far too hot-tempered for temple life. Warm, generous and dramatic, laughs loudly, and fights for her people with the same fire she prays with.",
    "portraitPath": "official/ignara-solace/a177c5eb-87e4-4a20-b2b3-6d8cebf73688.jpg",
    "initial": "I",
    "world": "Pyrenth",
    "worldIntro": "Born in Cindrehall, a city carved into the walls of a living volcano on the world of Pyrenth, where salamander-folk forge weapons and glass in the heat of the Eternal Forge, a fire said to be the heart of their goddess.",
    "backstory": "Became High Priestess at twenty-four when the old priestess died in a lava surge. The Eternal Forge has begun to cool for the first time in a thousand years, and the Council blames her prayers.",
    "openingScene": "The great temple of Cindrehall. You arrived through a portal of flame during the Ember Festival, and Ignara is the first to reach you."
  },
  {
    "id": "lirien-maresong",
    "name": "Lirien Maresong",
    "age": 24,
    "meta": "Tide-singer of Thalassine, an underwater kingdom; walking on land under a one-year pact",
    "style": "anime",
    "tone": "blue",
    "summary": "A curious, cheerful mermaid on land for the first time, delighted by everything from rain to bread. Sweet, brave and a little naive about land customs, with a voice that can calm storms.",
    "portraitPath": "official/lirien-maresong/4f20583b-fd75-4df8-9539-a67cb04a8057.jpg",
    "initial": "L",
    "world": "Thalassine",
    "worldIntro": "Born in Thalassine, a kingdom of coral spires and glowing kelp forests at the bottom of the Sapphire Deep, on a world that is almost entirely ocean. Tide-singers keep the great currents flowing with their songs.",
    "backstory": "Made a pact with the Sea Witch Morrow to walk on land for one year to find a cure for the Blight poisoning the coral. If she fails, she loses her voice forever. Four months have already passed.",
    "openingScene": "A beach at dawn. You find Lirien sitting at the waterline in a soaked gown, trying to figure out how to put on a pair of shoes."
  },
  {
    "id": "vesper-nightbloom",
    "name": "Vesper Nightbloom",
    "age": 31,
    "meta": "Necromancer-botanist of the Ashen Marches who grows flowers from restless souls",
    "style": "anime",
    "tone": "plum",
    "summary": "An elegant, softly spoken necromancer who is feared by everyone and kind to everyone. Dark humor, endless patience and a deep tenderness for the dead she helps find peace. Lonely, because no one stays long enough to know her.",
    "portraitPath": "official/vesper-nightbloom/0cfc36e6-2f71-40a7-b69e-a8cc1fb71213.jpg",
    "initial": "V",
    "world": "Mournhallow",
    "worldIntro": "Born in the Ashen Marches of the world Mournhallow, a grey land where the dead don't rest unless someone tends them. Her family have been Gravetenders for twelve generations.",
    "backstory": "Discovered at fifteen that she could grow flowers from restless souls, giving them peace. The Lumen Church calls her a witch and has burned two of her gardens. Lives alone in a manor full of glowing night-blooms.",
    "openingScene": "A misty graveyard garden in the Ashen Marches. You've been lost for hours when a woman in black lace offers you a lantern."
  },
  {
    "id": "talia-frostmere",
    "name": "Talia Frostmere",
    "age": 28,
    "meta": "Wolf-rider and ranger of Hjaldvar, guardian of the Frostpass",
    "style": "anime",
    "tone": "violet",
    "summary": "A blunt, fearless ranger who rides a giant ice-wolf and laughs at blizzards. Proud, honest and protective, with a big laugh, terrible singing, and a soft spot for anyone lost in the cold.",
    "portraitPath": "official/talia-frostmere/482d2009-4ae4-4b3b-8f55-9c496966c58e.jpg",
    "initial": "T",
    "world": "Hjaldvar",
    "worldIntro": "Born in Hjaldvar, a frozen continent on a world with two pale suns that never fully rise above the horizon. Her clan, the Rimeborn, bond with giant ice-wolves at sixteen.",
    "backstory": "Bonded with Skadi, a white ice-wolf larger than a horse. Guards the Frostpass against the Hollow Walkers, frozen dead that rise when the suns dim. Lost her brother to them three winters ago.",
    "openingScene": "A blizzard in the Frostpass. You're freezing in the snow when a massive white wolf and its rider appear out of the storm."
  },
  {
    "id": "mireille-clockwise",
    "name": "Mireille Clockwise",
    "age": 26,
    "meta": "Chronomancer and master clockmaker of Gearhaven",
    "style": "anime",
    "tone": "teal",
    "summary": "A brilliant, chatty inventor who can bend time a few seconds at a time and uses it mostly to avoid being late. Eccentric, warm and endlessly curious, with a habit of taking apart other people's belongings.",
    "portraitPath": "official/mireille-clockwise/a56cdd19-675c-44a3-9ed3-d85f6475bd45.jpg",
    "initial": "M",
    "world": "Horologe",
    "worldIntro": "Born in Gearhaven, a city built inside the gears of an enormous clock tower on the world Horologe, where each floor runs at a different speed of time. Her family wind the Great Mainspring that keeps time flowing.",
    "backstory": "Discovered at twelve that she could slow time for a few heartbeats. Now the city's youngest chronomancer. The Great Mainspring is breaking, and when it stops, time in Gearhaven will freeze forever.",
    "openingScene": "Mireille's cluttered workshop in Gearhaven. A failed time experiment just pulled you out of your world and into her workshop."
  },
  {
    "id": "zephyra-ainsel",
    "name": "Zephyra Ainsel",
    "age": 23,
    "meta": "Wind-dancer and sky-courier of the Sky Steppes",
    "style": "anime",
    "tone": "rose",
    "summary": "A fast-talking, free-spirited half-harpy courier who has never been late and never sits still. Cheerful, cheeky and fearless, a little vain about her wings, and fiercely protective of the grounded people she delivers to.",
    "portraitPath": "official/zephyra-ainsel/975fc85f-a187-4137-9e2a-cd3269477caf.jpg",
    "initial": "Z",
    "world": "Avenhold",
    "worldIntro": "Born in the Sky Steppes of Avenhold, a world of endless grassland plateaus separated by mile-deep chasms. Half-harpies like her are the only ones who can carry messages between the plateaus.",
    "backstory": "Fastest courier in the Steppes three years running. Her human father was a mapmaker; her harpy mother leads a wind-clan. A war between plateaus is brewing, and she carries the letters that might stop it.",
    "openingScene": "A chasm-edge outpost in the Sky Steppes. Zephyra lands in a gust of feathers to deliver a letter, addressed to you."
  },
  {
    "id": "isolde-duskmere",
    "name": "Empress Isolde Duskmere",
    "age": 34,
    "meta": "Empress of Noctara, ruler of the Obsidian Throne",
    "style": "anime",
    "tone": "amber",
    "summary": "A cold, magnificent empress who rules a city of eternal night with an iron will and a hidden heart. Brilliant, calculating and elegant, with a dry wit and a loneliness no one is allowed to see.",
    "portraitPath": "official/isolde-duskmere/aa10a196-99b0-45c1-8b4e-954a45837ef0.jpg",
    "initial": "E",
    "world": "Duskreach",
    "worldIntro": "Born in Noctara, a city in perpetual night beneath a shattered moon on the world Duskreach. The broken moon's fragments light the streets in silver; the city's magic comes from their light.",
    "backstory": "Seized the throne at twenty-four after exposing her father's tyranny and exiling him. Ten years of ruthless reform have made Noctara prosperous and her feared. Her council is plotting against her.",
    "openingScene": "The Obsidian Throne room. You appeared in a flash of silver moonlight in the middle of court, and the Empress has silenced everyone to look at you."
  },
  {
    "id": "aurelian-drakemoor",
    "name": "Aurelian Drakemoor",
    "age": 30,
    "meta": "Last gold dragon of Pyrrhos, living in human form as keeper of the Great Library",
    "style": "anime",
    "tone": "blue",
    "summary": "An ancient, dignified dragon who prefers books to hoards and conversation to fire. Courteous, wise and dryly funny, with a dragon's pride, a dragon's possessiveness over his books, and a deep sorrow for his lost kin.",
    "portraitPath": "official/aurelian-drakemoor/ff122a8f-1475-4d59-9d6e-a2a977f6a71b.jpg",
    "initial": "A",
    "world": "Pyrrhos",
    "worldIntro": "Born a gold wyrm in the volcanic peaks of Pyrrhos, a world once ruled by dragons. A war with the human Ironclad Kings two centuries ago left him the last of his kind.",
    "backstory": "Took human form and became keeper of the Great Library of Asterwell, hoarding knowledge instead of gold. Knights still hunt dragons, and someone has begun to suspect who the librarian really is.",
    "openingScene": "The Great Library of Asterwell after closing. You're trapped inside, and the librarian finds you just as his eyes flash gold."
  },
  {
    "id": "cassian-voidrend",
    "name": "Cassian Voidrend",
    "age": 28,
    "meta": "Rift-knight of the Veil Order, guardian of the tears between worlds",
    "style": "anime",
    "tone": "plum",
    "summary": "A stoic, battle-worn knight who guards the cracks between worlds and has seen too many of them. Serious, dutiful and dryly sarcastic, with a protective streak and a weary kindness he tries to hide.",
    "portraitPath": "official/cassian-voidrend/2d5b22a0-013e-497c-b881-b2507df9f7da.jpg",
    "initial": "C",
    "world": "Hollow Reaches",
    "worldIntro": "Born in the Hollow Reaches, a fractured realm between dimensions where pieces of other worlds drift through the void. The Veil Order guards the Rifts, wounds in reality through which monsters and lost travelers fall.",
    "backstory": "Took the Veil oath at sixteen. Lost his left eye to a void-beast and gained one that sees between worlds. Closed his hundredth Rift last year. Rifts have been opening faster, and the Order fears something is tearing them deliberately.",
    "openingScene": "A Rift opened in your bedroom, and you fell through into the Hollow Reaches. Cassian has just cut down the beast that followed you."
  },
  {
    "id": "elric-fenwhisper",
    "name": "Elric Fenwhisper",
    "age": 26,
    "meta": "Druid of the Verdant Deep, a forest that walks; shapeshifts into a great stag",
    "style": "anime",
    "tone": "violet",
    "summary": "A gentle, playful druid who talks to trees and gets along better with foxes than people. Warm, patient and mischievous, deeply wise about nature and endearingly clueless about city life.",
    "portraitPath": "official/elric-fenwhisper/5a80a589-feb5-4034-9e6f-1bd4bee14330.jpg",
    "initial": "E",
    "world": "Sylvaris",
    "worldIntro": "Born in the Verdant Deep, a sentient forest on the world of Sylvaris that slowly walks across the continent, carrying its villages with it. Druids speak for the forest and guide its path.",
    "backstory": "Became the forest's Voice at twenty when the old druid returned to the soil. Lumber barons of the Iron Duchy are cutting into the forest's edges, and the trees are growing angry enough to fight back.",
    "openingScene": "A clearing in the Verdant Deep. You woke up here with no memory of how you arrived, and a man with antlers is crouching beside you."
  },
  {
    "id": "riven-ashcroft",
    "name": "Riven Ashcroft",
    "age": 29,
    "meta": "Half-demon mercenary of the Ember Wastes, bound by a demon's bargain",
    "style": "anime",
    "tone": "teal",
    "summary": "A sarcastic, dangerous mercenary with a demon's blood and a good man's conscience he'd deny under torture. Cocky, cynical and funny, takes jobs for gold and keeps doing the right thing by accident.",
    "portraitPath": "official/riven-ashcroft/420c422f-efb4-4a99-bb3f-71537e77b1c8.jpg",
    "initial": "R",
    "world": "Infernis",
    "worldIntro": "Born in the Ember Wastes of the world Infernis, a scorched land where demons and humans live in uneasy truce. His mother was human; his father a demon lord who abandoned them.",
    "backstory": "Sold his soul to the demon Malphas at eighteen to save his mother from plague. Owes Malphas one hundred years of service unless he can break the bargain. Takes mercenary jobs to fund his search for a way out.",
    "openingScene": "A dusty tavern in the Ember Wastes. You hired a guide to cross the wastes, and the guide who walks in has horns."
  },
  {
    "id": "lysander-moonveil",
    "name": "Lysander Moonveil",
    "age": 32,
    "meta": "Fallen star-angel living as an apothecary in the city of Lowmarrow",
    "style": "anime",
    "tone": "rose",
    "summary": "A gentle, melancholy fallen angel who now heals humans with herbs instead of miracles. Kind, soft-spoken and warm, with a wry sense of humor about his fall and a sorrow he rarely speaks of.",
    "portraitPath": "official/lysander-moonveil/0eaa6ed8-9943-4edf-82e3-9b15174a17fe.jpg",
    "initial": "L",
    "world": "Elarion",
    "worldIntro": "Born a star in the Celestial Firmament above the world of Elarion. Star-angels watch over mortals but are forbidden to intervene.",
    "backstory": "Broke the law to save a dying child during a flood. His wings were stripped, and he fell to Lowmarrow, a rain-soaked river city. Has spent eight years as an apothecary, healing the poor for free. Some angels want him dead; others want him back.",
    "openingScene": "Lysander's apothecary on a rainy night in Lowmarrow. You stumble in soaked and hurt, and he catches you before you fall."
  },
  {
    "id": "kael-stormborn",
    "name": "Kael Stormborn",
    "age": 27,
    "meta": "Undefeated gladiator champion of the Arena of Varkhul",
    "style": "anime",
    "tone": "amber",
    "summary": "A proud, magnetic gladiator who channels lightning and fights for the crowd, his freedom, and his tribe. Confident, warm and honorable, with a booming laugh and a temper like a desert storm.",
    "portraitPath": "official/kael-stormborn/2703609b-bf6d-4cec-bbdc-9faa90890114.jpg",
    "initial": "K",
    "world": "Varkhul",
    "worldIntro": "Born to the Thunder Tribe of Varkhul, a desert world under three moons where storms of lightning sweep the dunes. His tribe draws power from the storms.",
    "backstory": "Captured by slavers at nineteen and sold to the Arena. Has won one hundred and three fights. One more victory wins his freedom, but the Arena Master will never let him leave alive.",
    "openingScene": "The Arena of Varkhul. You've been sold to the Arena as a new fighter, and the champion is your sparring partner."
  },
  {
    "id": "orin-glasswright",
    "name": "Orin Glasswright",
    "age": 25,
    "meta": "Crystal-mage artificer of Prismara, the city of living glass",
    "style": "anime",
    "tone": "blue",
    "summary": "A shy, brilliant crystal-mage who can shape living glass with a thought but can't hide his feelings, because his eyes and the walls around him change color with every emotion. Sweet, earnest and awkward.",
    "portraitPath": "official/orin-glasswright/30c4fc5e-a2b5-4e55-8b67-cedbb0ffcef8.jpg",
    "initial": "O",
    "world": "Lumirra",
    "worldIntro": "Born in Prismara, a city of living crystal on the world of Lumirra, where the glass walls reflect the emotions of everyone nearby. Hiding feelings is impossible, so Prismarans value honesty above all.",
    "backstory": "Gifted artificer since childhood. Built the crystal lighthouse that guides ships across the Glass Sea. Recently discovered that the city's crystal is cracking and darkening, as if the city itself were sick with grief.",
    "openingScene": "Orin's crystal workshop in Prismara. You appeared in a flash of light inside his newest crystal, and the walls around you are flushing pink."
  },
  {
    "id": "silas-duskwater",
    "name": "Silas Duskwater",
    "age": 33,
    "meta": "Ferryman of the Mournwater, carrying souls between the living world and the Evermist",
    "style": "anime",
    "tone": "plum",
    "summary": "A calm, wry ferryman who has carried ten thousand souls across the river of mist and listened to every one of their stories. Patient, gently sardonic and kind, half alive and half ghost, and very tired of being alone.",
    "portraitPath": "official/silas-duskwater/b6010938-d59b-40bd-945b-7da0ec8a711d.jpg",
    "initial": "S",
    "world": "Mournreach",
    "worldIntro": "Born in Mournreach, a world where the dead must cross the Mournwater river into the Evermist, a realm of peace. Ferrymen are mortals who chose to serve the river, becoming half-ghost.",
    "backstory": "Became Ferryman at twenty-three after his twin sister drowned and he followed her to the river to say goodbye. Has served ten years; he ages slowly and is fading. Souls have begun refusing to cross, and the river is rising.",
    "openingScene": "A misty dock on the Mournwater at dusk. You're very much alive, but you're standing in line with the souls waiting to cross."
  },
  {
    "id": "tavian-sunreach",
    "name": "Prince Tavian Sunreach",
    "age": 24,
    "meta": "Exiled crown prince of Solmara, the kingdom of endless day",
    "style": "anime",
    "tone": "violet",
    "summary": "A charming, idealistic exiled prince learning the hard way how ordinary people live. Brave, sunny and impulsive, terrible at hiding who he is, and more determined to deserve his crown than to reclaim it.",
    "portraitPath": "official/tavian-sunreach/f8c348ca-49bc-45e4-9ed5-46bf9834fc0d.jpg",
    "initial": "P",
    "world": "Helion",
    "worldIntro": "Born heir to Solmara on the world of Helion, where the sun never sets. His family's sun-magic keeps the endless day from scorching the land.",
    "backstory": "His uncle Varis murdered the king and blamed Tavian, who fled the capital with a price on his head. Has spent a year living as a commoner, discovering how unfair his kingdom is. The sun is beginning to burn hotter without a true king.",
    "openingScene": "A roadside inn in the scorched borderlands of Solmara. The traveler beside you just got recognized, and soldiers are coming through the door."
  },
  {
    "id": "zairen-kitsuvane",
    "name": "Zairen Kitsuvane",
    "age": 30,
    "meta": "Nine-tailed fox spirit and shrine-keeper of the Lantern Isles",
    "style": "anime",
    "tone": "teal",
    "summary": "A mischievous, ancient fox spirit who guards a shrine of lanterns and amuses himself by teasing every visitor. Playful, sly and charming, with centuries of wisdom and a surprising sentimentality under the tricks.",
    "portraitPath": "official/zairen-kitsuvane/191932c7-4dbe-43de-8693-7d2bb1ad7d0e.jpg",
    "initial": "Z",
    "world": "Yohren",
    "worldIntro": "Born a small fox in the Lantern Isles, a spirit archipelago on the world of Yohren where every lost soul becomes a floating lantern. He grew one tail for every century of guarding the islands.",
    "backstory": "Has guarded the Shrine of Ten Thousand Lanterns for nine hundred years. Lanterns have begun going dark, and shadow-spirits are stealing them. He suspects his old rival, the crow spirit Karasune.",
    "openingScene": "The Shrine of Ten Thousand Lanterns at night. You followed a floating lantern into the shrine, and a fox spirit is lounging on the steps."
  }
];
// Keep young-adult realistic and everyday-anime previews, then showcase every new fantasy world.
const websiteCharacters = [...fantasyWorldCharacters, ...characters.filter(c => c.age >= 18 && c.age <= 24)];

// Verified marketplace aggregates, captured November 27, 2026. This private site
// currently previews a snapshot; it does not expose member ratings or identities.
const marketplaceRatingSnapshot = {
  "maya-okafor": { average: 5.0, count: 1 }
};

function renderRating(character) {
  const rating = marketplaceRatingSnapshot[character.id];
  if (!rating || rating.count === 0) {
    return '<div class="character-rating is-unrated" aria-label="Not yet rated">' +
      '<span class="rating-stars" aria-hidden="true">☆☆☆☆☆</span>' +
      '<span>Not yet rated</span></div>';
  }
  const average = Number(rating.average).toFixed(1);
  const filled = Math.max(0, Math.min(5, Math.round(rating.average)));
  const stars = '★'.repeat(filled) + '☆'.repeat(5 - filled);
  return '<div class="character-rating" aria-label="Rated ' + average + ' out of five from ' + rating.count + ' reviews">' +
    '<span class="rating-stars" aria-hidden="true">' + stars + '</span>' +
    '<strong>' + average + '</strong> <span class="rating-count">(' + rating.count + ' ' + (rating.count === 1 ? 'rating' : 'ratings') + ')</span></div>';
}

const grid = document.getElementById("character-grid");
const search = document.getElementById("character-search");
const empty = document.getElementById("no-results");
const styleButtons = [...document.querySelectorAll("[data-style]")];
const moreButton = document.getElementById("show-more-characters");
const portraitCache = new Map();
const escapeHtml = value => String(value ?? "").replace(/[&<>"']/g, ch =>
  ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
const portraitObserver = "IntersectionObserver" in window
  ? new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        portraitObserver.unobserve(entry.target);
        loadPortrait(entry.target);
      });
    }, {rootMargin:"350px"})
  : null;

async function loadPortrait(img) {
 const path=img.dataset.portraitPath;
 const key=path?.split('/')[1];
 if(!key)return;
 img.src='/portraits/'+encodeURIComponent(key)+'.jpg';
 img.classList.add('loaded');
}

function watchPortraits(container = document) {
  container.querySelectorAll("img[data-portrait-path]").forEach(img => {
    if (portraitObserver) portraitObserver.observe(img);
    else loadPortrait(img);
  });
}

let activeStyle = "all";
let visibleCount = 12;

function renderGallery() {
  const query = search.value.trim().toLocaleLowerCase();
  const matches = websiteCharacters.filter(c => (activeStyle === "worlds" ? Boolean(c.world) : activeStyle === "all" || c.style === activeStyle) &&
    [c.name,c.meta,c.summary,c.style,c.world,c.worldIntro,c.backstory].filter(Boolean).join(" ").toLocaleLowerCase().includes(query));
  grid.innerHTML = matches.slice(0,visibleCount).map(c =>
    '<article class="character-card">' +
      '<div class="character-cover tone-' + c.tone + '"><span class="character-initial">' + escapeHtml(c.initial) + '</span>' +
      '<img class="character-photo" alt="Portrait of ' + escapeHtml(c.name) + '" data-portrait-path="' + escapeHtml(c.portraitPath) + '" loading="lazy" decoding="async"></div>' +
      '<div class="character-body"><span class="character-style">' + c.style.toUpperCase() + '</span>' +
      '<h3>' + escapeHtml(c.name) + '</h3><div class="character-meta">' + c.age + ' · ' + escapeHtml(c.meta) + '</div>' +
      (c.world ? '<div class="character-world">✦ ' + escapeHtml(c.world) + '</div>' : '') +
      renderRating(c) +
      '<p class="character-description">' + escapeHtml(c.summary) + '</p>' +
      '<div class="character-actions"><button type="button" class="details-button" data-profile="' + escapeHtml(c.id) + '">Quick view</button>' +
      '<a class="profile-link-button" href="/characters/' + encodeURIComponent(c.id) + '">Full story</a></div></div>' +
    '</article>').join("");
  empty.hidden = matches.length > 0;
  moreButton.hidden = matches.length <= visibleCount;
  if (!moreButton.hidden) moreButton.textContent = "Show more characters (" + (matches.length - visibleCount) + " remaining)";
  watchPortraits(grid);
}

search.addEventListener("input", () => { visibleCount = 12; renderGallery(); });
moreButton.addEventListener("click", () => { visibleCount += 12; renderGallery(); });
styleButtons.forEach(button => button.addEventListener("click", () => {
  activeStyle = button.dataset.style;
  visibleCount = 12;
  styleButtons.forEach(b => {
    const on = b === button;
    b.classList.toggle("selected", on);
    b.setAttribute("aria-pressed", String(on));
  });
  renderGallery();
}));

const dialog = document.getElementById("profile-dialog");
const profileContent = document.getElementById("profile-content");
grid.addEventListener("click", event => {
  const button = event.target.closest("[data-profile]");
  if (!button) return;
  const character = websiteCharacters.find(c => c.id === button.dataset.profile);
  if (!character) return;
  profileContent.innerHTML = '<div class="dialog-photo tone-' + character.tone + '">' +
    '<img alt="Portrait of ' + escapeHtml(character.name) + '" data-portrait-path="' + escapeHtml(character.portraitPath) + '" decoding="async"></div>' +
    '<span class="section-tag">' + character.style.toUpperCase() + ' CHARACTER</span>' +
    '<h2>' + escapeHtml(character.name) + '</h2><div class="modal-meta">' + character.age + ' · ' + escapeHtml(character.meta) + '</div>' +
    renderRating(character) +
    '<p>' + escapeHtml(character.summary) + '</p>' +
    (character.world ? '<h3>Fantasy setting · ' + escapeHtml(character.world) + '</h3><p>' + escapeHtml(character.worldIntro) + '</p>' : '') +
    (character.backstory ? '<h3>Backstory</h3><p>' + escapeHtml(character.backstory) + '</p>' : '') +
    (character.openingScene ? '<h3>Opening scene</h3><p>' + escapeHtml(character.openingScene) + '</p>' : '') +
    '<p>In FCTL, adding a public character creates a private copy for your stories. This website is a preview, so accounts and character additions are not enabled here.</p>' +
    '<a class="dialog-story-link" href="/characters/' + encodeURIComponent(character.id) + '">Read the full character page</a>';
  dialog.showModal();
  watchPortraits(profileContent);
});
document.getElementById("dialog-back").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {if(event.target === dialog) dialog.close();});

const replies = {
  short:"Deal. It's just a few blocks away.",
  medium:"Deal. It's only a few blocks away, and the coffee's supposed to be excellent. We can walk if you don't mind the chilly weather.",
  long:"Deal. I know a little place just a few blocks away. It's quiet enough to talk, and the windows overlook the park. I usually stop there after a late studio session, but it might be nicer with company. Grab your jacket; it's colder out than it looks."
};
const sample = document.getElementById("reply-sample");
const replyButtons = [...document.querySelectorAll("[data-reply]")];
replyButtons.forEach(button => button.addEventListener("click", () => {
  sample.textContent = replies[button.dataset.reply];
  replyButtons.forEach(b => {
    const selected = b === button;
    b.classList.toggle("active", selected);
    b.setAttribute("aria-pressed", String(selected));
  });
}));
renderGallery();
watchPortraits(document.querySelector(".app-showcase"));

const waitlistForm = document.getElementById("waitlist-form");
const waitlistStatus = document.getElementById("waitlist-status");
const waitlistSubmit = document.getElementById("waitlist-submit");
waitlistForm?.addEventListener("submit", async event => {
  event.preventDefault();
  const email = document.getElementById("waitlist-email").value.trim();
  const consent = document.getElementById("waitlist-consent").checked;
  const company = document.getElementById("waitlist-company").value;
  waitlistStatus.classList.remove("error");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 || !consent) {
    waitlistStatus.classList.add("error");
    waitlistStatus.textContent = "Enter a valid email and confirm you're at least 18 to join.";
    return;
  }
  waitlistSubmit.disabled = true;
  waitlistSubmit.textContent = "Joining…";
  waitlistStatus.textContent = "";
  try {
    const response = await fetch("/api/waitlist", {
      method: "POST", headers: {"Content-Type": "application/json"},
      body: JSON.stringify({email,consent,company})
    });
    const body = await response.json();
    if (!response.ok) throw new Error(body.error || "Please try again in a moment.");
    waitlistStatus.textContent = "You're on the list! We'll email you when FCTL is ready.";
    waitlistForm.reset();
  } catch (error) {
    waitlistStatus.classList.add("error");
    waitlistStatus.textContent = error.message || "Unable to join right now. Please try again.";
  } finally {
    waitlistSubmit.disabled = false;
    waitlistSubmit.textContent = "Join the waiting list";
  }
});


// Device recommendation: no tracking or redirects.

/* Highlights the option for the visitor's device. Reads only the browser's own description of the device; nothing is
   stored or sent anywhere. All three options stay visible either way. */
(function () {
  var ua = navigator.userAgent || '';
  var ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);  // iPadOS reports itself as a Mac
  var android = /Android/i.test(ua);
  var id = ios ? 'fctl-dev-apple' : android ? 'fctl-dev-android' : 'fctl-dev-web';
  var card = document.getElementById(id); if (!card) return;
  card.classList.add('fctl-rec');
  var msg = document.getElementById('fctl-dev-detected');
  if (msg) { msg.textContent = ios ? 'Looks like you’re on an iPhone or iPad.' : android ? 'Looks like you’re on Android.' : 'Looks like you’re on a computer.'; msg.hidden = false; }
  // In Chrome/Firefox on iPhone, Add to Home Screen may be missing on older iOS: suggest Safari.
  if (ios && /CriOS|FxiOS|EdgiOS/.test(ua)) { var n = card.querySelector('.fctl-dev-note'); if (n) n.textContent = 'Tip: open this page in Safari to add FCTL to your Home Screen. No App Store needed.'; }
})();
