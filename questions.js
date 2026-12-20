// One question per line:  emoji clue | answer | other accepted spellings (comma separated) | hint (optional)
// Add your own lines anywhere inside the three lists. Dialogue answers are the movie name.
const RAW = {
movie: `
🌊⛰️👑|Baahubali|bahubali
🪵🪓🔥|Pushpa
🔥💧🇮🇳|RRR
🐎⚔️♻️|Magadheera|magadhira
🪰😈💪|Eega
🏏👦💔|Jersey
💌🪖💞|Sita Ramam|sitaramam,seetharamam
🐒🦸⚡|HanuMan|hanuman,hanu man
🌾🦻🚰|Rangasthalam|rangastalam
🎓💉🍺|Arjun Reddy|arjunreddy
🕶️🔫🌆|Pokiri
🏘️💰❤️|Srimanthudu
🚀🌱🛣️|Maharshi
🏠👶🔄|Ala Vaikunthapurramuloo|avpl,ala vaikunthapuramlo
🎬👸📖|Mahanati
👮🔫🎶|Gabbar Singh|gabbarsingh
🚌❤️💍|Geetha Govindam|geetha govindam
🏉💪🎓|Sye
🏠🧸👪|Bommarillu
🤖🚗🔮|Kalki 2898 AD|kalki
🤝🔥🗡️|Salaar
🚔😈⚖️|Temper
🏃🚔💨|Dookudu
🔱🕉️🦁|Akhanda
🦁🔥⚔️|Simhadri
🚲🏠🔪|Maryada Ramanna
🍻🏖️👬|Ee Nagaraniki Emaindi
🍛🚚💑|Pelli Choopulu
🕵️🇮🇳💣|Goodachari
👻🏰👸|Arundhati
⚔️🇮🇳👑|Sye Raa Narasimha Reddy|sye raa
🌊🎣💙|Uppena
🌸🇺🇸💃|Fidaa
🤣🚔👬|Jathi Ratnalu
🤼🏹🕌|Okkadu
⚖️📜👩|Vakeel Saab
🌹💑🏖️|Kushi
🎓🎶🍂|Happy Days
❤️🛵😎|Arya
🎯🚂🕶️|Athadu
🚕🙏🏜️|Khaleja
🏦💰🕶️|Julayi
🏇💨👬|Race Gurram
🚗🏠👵|Attarintiki Daredi
🌶️🔥👨|Mirchi
🏗️🐯🔥|Chatrapathi
☔💑🎶|Varsham
🚔🏍️😎|Vikramarkudu
🎉🎸🔥|Jalsa
🌹💑🎶|Tholi Prema
🌊⚓🚢|Ghazi
🦽🤝😂|Oopiri
⏳🚗🔮|Aditya 369
🧙🏰✨|Mayabazar
🎻🎶🕉️|Sankarabharanam
💃🎶🌊|Sagara Sangamam
🙅‍♀️💔🌹|Manmadhudu
💧🔥🦁|Indra
🩺🕶️😂|Shankar Dada MBBS
🌊🦈🗡️|Devara
🌶️🔥👦|Guntur Kaaram
🌊⚓🕶️|Waltair Veerayya
🦁👑🏛️|Veera Simha Reddy
👧🦁🛡️|Bhagavanth Kesari
👨👧💞|Hi Nanna
🍺🚂⛏️|Dasara
💔📱😢|Baby
🎓🤪🍺|MAD
🏦💰🤑|Lucky Baskhar
🕵️🔎🔪|HIT
🪖🇮🇳🕯️|Major
🐍🏜️🧿|Karthikeya 2
💑📆😂|Ala Modalaindi
`,
dialogue: `
🌲🧔🤏|Pushpa||The “thaggedhe le” swagger
🗡️❓🤴|Baahubali|bahubali|Why did Kattappa kill Baahubali?
🕶️🔫🌆|Pokiri||“Once I commit, I won’t even listen to myself”
🚲⛓️🎓|Shiva||The college bicycle chain scene
🚀🌱🛣️|Maharshi||“Success is a journey, not a destination”
⚖️📜🙅|Vakeel Saab||“No means no” in the courtroom
🚆😂🪖|Sarileru Neekevvaru||The comedy scene on the train
🎤🚔🎶|Gabbar Singh|gabbarsingh|The police-station antakshari scene
🐎⚔️💯|Magadheera|magadhira|One warrior against a hundred soldiers
🏠👨👦🍚|Bommarillu||A father who chooses everything for his son
`,
song: `
🎁💃🌸|Butta Bomma
🕺💃🔥|Naatu Naatu|natu natu
🌸💛😍|Srivalli
💃😏🔥|Oo Antava|oo antava mava
🐘💃🎶|Samajavaragamana
🐎🗡️🔥|Dheera Dheera|dheera dheera dheera
🍛😋🎉|Vivaha Bhojanambu
❓💞🌙|Inkem Inkem Inkem Kaavaale|inkem inkem kaavaale,inkem inkem
🧠🚫💥|Mind Block
👁️🌊💙|Nee Kannu Neeli Samudram
😍🌾🎶|Yentha Sakkagunnave
🙏💃🌸|Saami Saami
🕺💥🔥|Ramuloo Ramulaa
🌹💌🪖|Oh Sita Hey Rama
🎨💃👩|Kalaavathi
💃🌟🌴|Jigelu Rani
🌊💃😍|Chuttamalle
🪑🔥🌶️|Kurchi Madathapetti
🐐🏃⛰️|Daakko Daakko Meka
😨🌊🔥|Fear Song
🥁🎉🕺|Seeti Maar
🏘️💃🔔|Aa Antey Amalapuram
🔔💍🎶|Ring Ring Ringa
💙☁️🌌|Neeli Neeli Aakasam
🎵🌹💘|Vachindamma
🌌🌹💘|Ee Raathale
🌸🔥🕺|Pushpa Pushpa
🔥💃😎|Kissik
🥰💃🎶|Peelings
💘🎶😍|Sooseki
🚤💞🎶|Bujji Thalli
🎧🕺📢|Tillu Anna DJ Pedithe|dj tillu
🧑‍🎤🕺💥|Ammadu Lets Do Kummudu
🍾🎉🕺|Boss Party
🔥💃🌴|Poonakaalu Loading
🌴🎭🕺|Jaragandi
😀🌴🎤|Nanaa Hyraanaa|nana hyraana
🎭🕺👺|Lahe Lahe
🌶️🕺🎶|Bhale Bhale Banjara
💔🌧️🎸|Pilla Raa
`
};
