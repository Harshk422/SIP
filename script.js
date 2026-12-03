"use strict";

/* ---------- Question bank: [question, [options], correctIndex, hint] ---------- */
const BANK = {
  "General Knowledge": {
    Easy: [
      ["What is the capital of India?", ["Mumbai","New Delhi","Kolkata","Chennai"], 1, "It hosts Parliament."],
      ["How many days are in a leap year?", ["364","365","366","367"], 2, "One more than usual."],
      ["Which planet do we live on?", ["Mars","Venus","Earth","Jupiter"], 2, "The third from the Sun."],
      ["Which colour is made by mixing blue and yellow?", ["Green","Purple","Orange","Brown"], 0, "Think of leaves."],
      ["How many continents are there?", ["5","6","7","8"], 2, "Asia is one of them."]
    ],
    Medium: [
      ["Which river is called the Ganga of the South?", ["Krishna","Godavari","Kaveri","Narmada"], 2, "It flows through Karnataka and Tamil Nadu."],
      ["Who wrote the Indian national anthem?", ["Tagore","Bankim Chandra","Nehru","Iqbal"], 0, "A Nobel laureate."],
      ["Which is the largest ocean?", ["Atlantic","Indian","Arctic","Pacific"], 3, "Its name means peaceful."],
      ["In which year did India become independent?", ["1945","1947","1950","1952"], 1, "Mid-twentieth century."],
      ["Which country gifted the Statue of Liberty to the USA?", ["UK","Spain","France","Italy"], 2, "Paris."]
    ],
    Hard: [
      ["Who was the first woman President of India?", ["Sarojini Naidu","Pratibha Patil","Indira Gandhi","Sucheta Kripalani"], 1, "Took office in 2007."],
      ["Which city hosted the 1896 first modern Olympics?", ["Paris","London","Athens","Rome"], 2, "Ancient Greek birthplace."],
      ["What is the smallest country in the world?", ["Monaco","Vatican City","Malta","San Marino"], 1, "Inside Rome."],
      ["Which treaty ended World War I with Germany?", ["Versailles","Paris","Vienna","Utrecht"], 0, "Signed in 1919."],
      ["The Great Barrier Reef lies off which country?", ["Brazil","Australia","Indonesia","Mexico"], 1, "Queensland."]
    ]
  },
  "Science": {
    Easy: [
      ["What gas do plants absorb?", ["Oxygen","Nitrogen","Carbon dioxide","Hydrogen"], 2, "Used in photosynthesis."],
      ["Water boils at what temperature (°C)?", ["90","100","110","120"], 1, "At sea level."],
      ["Which organ pumps blood?", ["Lungs","Liver","Brain","Heart"], 3, "Beats about 70 times a minute."],
      ["What is the closest star to Earth?", ["Sirius","Polaris","The Sun","Vega"], 2, "It rises each morning."],
      ["How many legs does an insect have?", ["4","6","8","10"], 1, "Three pairs."]
    ],
    Medium: [
      ["What is the chemical symbol for sodium?", ["S","So","Na","Sd"], 2, "From Latin natrium."],
      ["Which planet has the most visible rings?", ["Saturn","Mars","Mercury","Earth"], 0, "The sixth planet."],
      ["What is the unit of force?", ["Joule","Newton","Watt","Pascal"], 1, "Named after a famous physicist."],
      ["Which vitamin does sunlight help produce?", ["A","B12","C","D"], 3, "Good for bones."],
      ["What is the powerhouse of the cell?", ["Nucleus","Ribosome","Mitochondria","Golgi body"], 2, "Produces ATP."]
    ],
    Hard: [
      ["What is the speed of light (km/s, approx.)?", ["30,000","150,000","300,000","3,000,000"], 2, "About 3 x 10^5."],
      ["Which particle has a negative charge?", ["Proton","Neutron","Electron","Photon"], 2, "Orbits the nucleus."],
      ["What is the atomic number of carbon?", ["4","6","8","12"], 1, "Same as its number of protons."],
      ["Which law states F = ma?", ["Newton's 1st","Newton's 2nd","Ohm's","Hooke's"], 1, "Second of three."],
      ["What is the pH of a neutral solution?", ["0","5","7","14"], 2, "Pure water."]
    ]
  },
  "Computers": {
    Easy: [
      ["What does CPU stand for?", ["Central Processing Unit","Computer Personal Unit","Central Program Utility","Core Processing Unit"], 0, "The brain of the computer."],
      ["Which device is used to type?", ["Mouse","Keyboard","Monitor","Speaker"], 1, "Has keys."],
      ["What does HTML stand for?", ["HyperText Markup Language","High Text Machine Language","Hyper Tool Multi Language","Home Text Markup Level"], 0, "Structures web pages."],
      ["Which is an output device?", ["Scanner","Mouse","Printer","Microphone"], 2, "Puts text on paper."],
      ["What is 1 byte equal to?", ["4 bits","8 bits","16 bits","32 bits"], 1, "A power of two."]
    ],
    Medium: [
      ["Which language styles web pages?", ["CSS","Python","C","SQL"], 0, "Cascading Style Sheets."],
      ["Which symbol starts a single-line comment in JavaScript?", ["#","//","--","%"], 1, "Two slashes."],
      ["What does RAM stand for?", ["Read Access Memory","Random Access Memory","Run All Memory","Rapid Action Module"], 1, "Volatile memory."],
      ["Which of these is an operating system?", ["Chrome","Linux","Python","Excel"], 1, "Has a penguin mascot."],
      ["In C, which function prints output?", ["scanf()","printf()","input()","echo()"], 1, "Part of stdio.h."]
    ],
    Hard: [
      ["What is the time complexity of binary search?", ["O(n)","O(log n)","O(n log n)","O(1)"], 1, "Halves the range each step."],
      ["Which data structure uses LIFO?", ["Queue","Stack","Array","Tree"], 1, "Like a pile of plates."],
      ["Which SQL command removes a table?", ["DELETE","REMOVE","DROP","CLEAR"], 2, "More final than DELETE."],
      ["What does DOM stand for?", ["Data Object Model","Document Object Model","Digital Order Mode","Display Output Method"], 1, "Tree of a web page."],
      ["Which is not a JavaScript data type?", ["String","Boolean","Float","Undefined"], 2, "JS uses Number instead."]
    ]
  }
};


/* ---------- Extra questions (merged into BANK) ---------- */
const EXTRA = {
  "General Knowledge": {
    Easy: [
      ["Which animal is known as the king of the jungle?", ["Tiger","Lion","Elephant","Bear"], 1, "It has a mane."],
      ["How many days are in a week?", ["5","6","7","8"], 2, "Monday to Sunday."],
      ["What is the national animal of India?", ["Lion","Tiger","Leopard","Elephant"], 1, "Has stripes."],
      ["Which festival is called the festival of lights?", ["Holi","Diwali","Eid","Pongal"], 1, "Celebrated with diyas."]
    ],
    Medium: [
      ["Which is the longest river in India?", ["Yamuna","Ganga","Brahmaputra","Godavari"], 1, "Flows through Varanasi."],
      ["Who is known as the Father of the Nation in India?", ["Nehru","Gandhi","Patel","Bose"], 1, "Led the Salt March."],
      ["What is the currency of Japan?", ["Won","Yuan","Yen","Ringgit"], 2, "Three letters."],
      ["Which is the largest planet in our solar system?", ["Saturn","Jupiter","Neptune","Earth"], 1, "Has a Great Red Spot."]
    ],
    Hard: [
      ["Who discovered America in 1492 (European voyage)?", ["Vasco da Gama","Columbus","Magellan","Cook"], 1, "Sailed for Spain."],
      ["Which country has the most time zones?", ["Russia","USA","France","China"], 2, "Counting overseas territories."],
      ["Who painted the Mona Lisa?", ["Michelangelo","Raphael","Da Vinci","Van Gogh"], 2, "Also designed flying machines."],
      ["What is the capital of Australia?", ["Sydney","Melbourne","Canberra","Perth"], 2, "Not the biggest city."]
    ]
  },
  "Science": {
    Easy: [
      ["Which gas do humans need to breathe?", ["Oxygen","Helium","Methane","Argon"], 0, "Makes up about 21% of air."],
      ["What force pulls objects to the ground?", ["Magnetism","Gravity","Friction","Tension"], 1, "An apple fell on Newton."],
      ["How many planets are in the solar system?", ["7","8","9","10"], 1, "Pluto is no longer counted."],
      ["Which part of the plant makes food?", ["Root","Stem","Leaf","Flower"], 2, "Green and flat."]
    ],
    Medium: [
      ["What is H2O commonly called?", ["Salt","Water","Acid","Ammonia"], 1, "Essential for life."],
      ["Which blood group is the universal donor?", ["A","B","AB","O negative"], 3, "Zero."],
      ["Which gas is most abundant in Earth's atmosphere?", ["Oxygen","Nitrogen","Carbon dioxide","Argon"], 1, "About 78%."],
      ["What is the hardest natural substance?", ["Iron","Quartz","Diamond","Granite"], 2, "Made of carbon."]
    ],
    Hard: [
      ["What is the chemical formula of table salt?", ["NaCl","KCl","CaCO3","NaOH"], 0, "Sodium plus chlorine."],
      ["Who proposed the theory of relativity?", ["Newton","Einstein","Bohr","Tesla"], 1, "E = mc²."],
      ["Which organelle carries out photosynthesis?", ["Mitochondria","Chloroplast","Vacuole","Lysosome"], 1, "Contains chlorophyll."],
      ["What is the SI unit of electric current?", ["Volt","Ohm","Ampere","Coulomb"], 2, "Named after a French physicist."]
    ]
  },
  "Computers": {
    Easy: [
      ["Which key deletes the character before the cursor?", ["Enter","Backspace","Tab","Shift"], 1, "Moves backward."],
      ["What is the brain of a smartphone's software called?", ["Browser","Operating system","Keyboard","Camera"], 1, "Android or iOS."],
      ["Which of these is a web browser?", ["Windows","Firefox","Python","Word"], 1, "Named after a red panda."],
      ["What does USB stand for?", ["Universal Serial Bus","United System Board","Unique Serial Base","Universal Signal Box"], 0, "A common port."]
    ],
    Medium: [
      ["Which HTML tag creates a hyperlink?", ["<link>","<a>","<href>","<url>"], 1, "Anchor."],
      ["What does SQL stand for?", ["Structured Query Language","Simple Question Logic","Sequential Query List","System Quick Language"], 0, "Used for databases."],
      ["Which loop runs at least once in C?", ["for","while","do-while","if"], 2, "The condition is checked last."],
      ["What is the binary of decimal 5?", ["100","101","110","111"], 1, "4 + 1."]
    ],
    Hard: [
      ["Which sorting algorithm has average O(n log n) and uses a pivot?", ["Bubble sort","Quick sort","Insertion sort","Selection sort"], 1, "Divide and conquer."],
      ["Which keyword declares a block-scoped variable in JavaScript?", ["var","let","def","dim"], 1, "Introduced in ES6, with const."],
      ["What does the C operator & return when placed before a variable?", ["Its value","Its address","Its size","Its type"], 1, "Used with scanf."],
      ["Which HTTP status code means Not Found?", ["200","301","404","500"], 2, "A famous error page."]
    ]
  }
};

/* ---------- More questions (merged into BANK) ---------- */
const EXTRA2 = {
  "General Knowledge": {
    Easy: [
      ["Which is the largest animal on Earth?", ["Elephant","Blue whale","Giraffe","Shark"], 1, "It lives in the ocean."],
      ["How many colours are in a rainbow?", ["5","6","7","8"], 2, "VIBGYOR."],
      ["Which is the national flower of India?", ["Rose","Lotus","Sunflower","Marigold"], 1, "It grows in ponds."],
      ["Which month has 28 or 29 days?", ["January","February","March","April"], 1, "The shortest month."],
      ["What do bees make?", ["Milk","Silk","Honey","Butter"], 2, "Sweet and golden."],
      ["From which direction does the Sun rise?", ["West","North","South","East"], 3, "Opposite of where it sets."],
      ["Which is the national bird of India?", ["Sparrow","Peacock","Parrot","Crow"], 1, "Famous for colourful feathers."],
      ["How many letters are in the English alphabet?", ["24","25","26","27"], 2, "A to Z."],
      ["Which animal gives us wool?", ["Cow","Sheep","Dog","Horse"], 1, "Says baa."],
      ["What is the capital of Gujarat?", ["Surat","Ahmedabad","Gandhinagar","Vadodara"], 2, "A planned city near Ahmedabad."],
      ["Which shape has three sides?", ["Square","Circle","Triangle","Pentagon"], 2, "Tri means three."]
    ],
    Medium: [
      ["Which is the largest state of India by area?", ["Madhya Pradesh","Rajasthan","Maharashtra","Uttar Pradesh"], 1, "Home to the Thar Desert."],
      ["Who was the first Prime Minister of India?", ["Sardar Patel","Jawaharlal Nehru","Lal Bahadur Shastri","Rajendra Prasad"], 1, "Took office in 1947."],
      ["Which is the smallest continent by area?", ["Europe","Antarctica","Australia","South America"], 2, "Also a country."],
      ["Which is the tallest mountain peak in the world?", ["K2","Kangchenjunga","Mount Everest","Lhotse"], 2, "On the Nepal-Tibet border."],
      ["Which country is known as the Land of the Rising Sun?", ["China","Japan","Thailand","South Korea"], 1, "Capital is Tokyo."],
      ["How many states does India have?", ["26","28","29","30"], 1, "Plus several union territories."],
      ["Who invented the telephone?", ["Edison","Bell","Marconi","Tesla"], 1, "Alexander Graham ___."],
      ["Which is the largest country in the world by area?", ["Canada","China","Russia","USA"], 2, "Spans Europe and Asia."],
      ["Which city is known as the Pink City of India?", ["Jodhpur","Jaipur","Udaipur","Agra"], 1, "Capital of Rajasthan."],
      ["Who wrote the Harry Potter series?", ["J.R.R. Tolkien","J.K. Rowling","Roald Dahl","Enid Blyton"], 1, "Initials J.K."],
      ["Which instrument has black and white keys?", ["Guitar","Piano","Flute","Drum"], 1, "Played by pressing keys."]
    ],
    Hard: [
      ["Which Mughal emperor built the Taj Mahal?", ["Akbar","Shah Jahan","Humayun","Aurangzeb"], 1, "Built it for Mumtaz Mahal."],
      ["In which year did World War II end?", ["1943","1944","1945","1946"], 2, "Atomic bombs were used that year."],
      ["What is the capital of Canada?", ["Toronto","Ottawa","Vancouver","Montreal"], 1, "Not the largest city."],
      ["Who was the first person to walk on the Moon?", ["Buzz Aldrin","Yuri Gagarin","Neil Armstrong","Michael Collins"], 2, "Apollo 11, 1969."],
      ["Which city hosted the first Asian Games in 1951?", ["Mumbai","Kolkata","New Delhi","Chennai"], 2, "The capital of India."],
      ["Which ancient wonder of the world still stands today?", ["Hanging Gardens","Great Pyramid of Giza","Colossus of Rhodes","Lighthouse of Alexandria"], 1, "Located in Egypt."],
      ["Who is traditionally credited with composing the Mahabharata?", ["Valmiki","Vyasa","Kalidasa","Tulsidas"], 1, "Also said to have compiled the Vedas."],
      ["Which is the deepest ocean trench?", ["Puerto Rico Trench","Java Trench","Mariana Trench","Tonga Trench"], 2, "In the western Pacific."],
      ["Who was the first Indian to win a Nobel Prize?", ["C.V. Raman","Rabindranath Tagore","Amartya Sen","Mother Teresa"], 1, "Won in Literature in 1913."],
      ["Which 1757 battle laid the foundation of British rule in India?", ["Panipat","Plassey","Buxar","Haldighati"], 1, "Fought in Bengal."],
      ["Timbuktu is a city in which country?", ["Mali","Egypt","Kenya","Nigeria"], 0, "In West Africa."]
    ]
  },
  "Science": {
    Easy: [
      ["What do we call animals that eat only plants?", ["Carnivores","Herbivores","Omnivores","Insectivores"], 1, "Cows are one."],
      ["Which planet is known as the Red Planet?", ["Venus","Mars","Jupiter","Mercury"], 1, "Named after the Roman god of war."],
      ["How many bones does an adult human have?", ["106","206","306","406"], 1, "A little over two hundred."],
      ["What is frozen water called?", ["Steam","Ice","Vapour","Dew"], 1, "Forms below 0°C."],
      ["Which organ helps us see?", ["Ear","Nose","Eye","Tongue"], 2, "Has a pupil."],
      ["What is the natural satellite of Earth?", ["Sun","Moon","Mars","Phobos"], 1, "Changes phases."],
      ["Which of these is a liquid at room temperature?", ["Iron","Water","Oxygen","Wood"], 1, "Essential for drinking."],
      ["Which of these does a magnet attract?", ["Wood","Plastic","Iron","Glass"], 2, "A metal used in nails."],
      ["Which of these animals is a mammal?", ["Frog","Shark","Bat","Eagle"], 2, "It flies but feeds milk to its young."],
      ["What is the study of living things called?", ["Geology","Biology","Astronomy","Chemistry"], 1, "Bio means life."],
      ["Which season is usually the hottest in India?", ["Winter","Summer","Spring","Autumn"], 1, "April to June."]
    ],
    Medium: [
      ["Which planet is closest to the Sun?", ["Venus","Mercury","Earth","Mars"], 1, "The smallest planet."],
      ["What is the chemical symbol for gold?", ["Go","Gd","Au","Ag"], 2, "From Latin aurum."],
      ["Which organ filters blood to make urine?", ["Liver","Kidney","Stomach","Pancreas"], 1, "Bean-shaped."],
      ["What is it called when water changes to vapour?", ["Condensation","Evaporation","Freezing","Sublimation"], 1, "Happens faster in heat."],
      ["Which gas do we breathe out more of than we breathe in?", ["Oxygen","Nitrogen","Carbon dioxide","Hydrogen"], 2, "A by-product of respiration."],
      ["What is the unit of electrical resistance?", ["Ohm","Volt","Ampere","Watt"], 0, "Named after Georg Simon."],
      ["Which type of energy does a moving object have?", ["Potential","Kinetic","Thermal","Nuclear"], 1, "From the Greek word for motion."],
      ["What is the largest organ of the human body?", ["Liver","Skin","Brain","Lungs"], 1, "Covers your whole body."],
      ["Which planet is the hottest in the solar system?", ["Mercury","Venus","Mars","Jupiter"], 1, "Thick clouds trap heat."],
      ["Which gas makes up most of the Sun?", ["Oxygen","Helium","Hydrogen","Carbon"], 2, "The lightest element."],
      ["Which organ is responsible for thinking and memory?", ["Heart","Brain","Liver","Spleen"], 1, "Protected by the skull."]
    ],
    Hard: [
      ["What is the chemical symbol for potassium?", ["P","Po","K","Pt"], 2, "From Latin kalium."],
      ["Which element has atomic number 1?", ["Helium","Hydrogen","Lithium","Oxygen"], 1, "The lightest element."],
      ["Who discovered penicillin?", ["Pasteur","Fleming","Jenner","Koch"], 1, "Discovered in 1928."],
      ["What is the SI unit of frequency?", ["Hertz","Decibel","Tesla","Farad"], 0, "Named after Heinrich."],
      ["Which blood cells carry oxygen?", ["White blood cells","Platelets","Red blood cells","Plasma"], 2, "Contain haemoglobin."],
      ["Which is the most abundant metal in Earth's crust?", ["Iron","Aluminium","Copper","Zinc"], 1, "Used in foil."],
      ["Which law says every action has an equal and opposite reaction?", ["Newton's 1st","Newton's 2nd","Newton's 3rd","Boyle's"], 2, "Rockets use it."],
      ["What is the chemical formula of methane?", ["CH4","C2H6","CO2","NH3"], 0, "One carbon, four hydrogens."],
      ["Which part of the eye controls how much light enters?", ["Cornea","Retina","Iris","Lens"], 2, "Gives the eye its colour."],
      ["Who created the periodic table?", ["Dalton","Mendeleev","Rutherford","Curie"], 1, "A Russian chemist."],
      ["What is the approximate age of the Earth?", ["4.5 million years","450 million years","4.5 billion years","45 billion years"], 2, "Billions, not millions."]
    ]
  },
  "Computers": {
    Easy: [
      ["Which device is used to point and click?", ["Keyboard","Mouse","Scanner","Printer"], 1, "Named after a small animal."],
      ["What does PC stand for?", ["Personal Computer","Public Computer","Power Chip","Portable Console"], 0, "Used at home."],
      ["Which of these is a storage device?", ["Monitor","Hard disk","Speaker","Mouse"], 1, "Stores files permanently."],
      ["Which symbol is used in email addresses?", ["#","@","&","%"], 1, "Pronounced 'at'."],
      ["What is the main circuit board of a computer called?", ["Motherboard","Keyboard","Dashboard","Switchboard"], 0, "Everything connects to it."],
      ["Which of these is a search engine?", ["Google","Windows","Linux","Excel"], 0, "You can 'google' something."],
      ["What does Wi-Fi provide?", ["Wireless internet","Power","Printing","Cooling"], 0, "No cables needed."],
      ["Which key do you hold to type capital letters?", ["Shift","Alt","Ctrl","Esc"], 0, "Hold it while typing."],
      ["Which shortcut copies on Windows?", ["Ctrl+V","Ctrl+C","Ctrl+X","Ctrl+Z"], 1, "C for copy."],
      ["Which unit measures file size?", ["Metre","Kilogram","Megabyte","Litre"], 2, "MB."],
      ["What is a bug in programming?", ["A virus","An error in code","A keyboard key","A type of file"], 1, "Programmers fix them."]
    ],
    Medium: [
      ["Which company created the Windows operating system?", ["Apple","Microsoft","Google","IBM"], 1, "Founded by Bill Gates."],
      ["What does URL stand for?", ["Uniform Resource Locator","Universal Remote Link","Unified Resource Line","User Request Layer"], 0, "A web address."],
      ["Which HTML tag creates the largest heading?", ["<h6>","<h1>","<head>","<title>"], 1, "Number one."],
      ["Which CSS property changes text colour?", ["font-color","text-color","color","fg"], 2, "Just one word."],
      ["What is the file extension of a Python file?", [".py",".pt",".pyt",".python"], 0, "Two letters."],
      ["Which number system uses only 0 and 1?", ["Decimal","Binary","Octal","Hexadecimal"], 1, "Base 2."],
      ["What does IP in 'IP address' stand for?", ["Internet Protocol","Internal Port","Input Process","Image Pixel"], 0, "Rules for sending data."],
      ["Which JavaScript keyword defines a function?", ["func","function","define","method"], 1, "Same as the word for a task."],
      ["Which memory keeps data when the power is off?", ["RAM","ROM","Cache","Register"], 1, "Read-only."],
      ["Which of these is a programming language?", ["HTTP","Java","JPEG","USB"], 1, "Also a type of coffee."],
      ["What does GUI stand for?", ["Graphical User Interface","General User Input","Global Unit Index","Graphic Utility Item"], 0, "Windows and icons."]
    ],
    Hard: [
      ["Which data structure uses FIFO?", ["Stack","Queue","Tree","Graph"], 1, "Like a line at a ticket counter."],
      ["What is the default port for HTTPS?", ["80","21","443","8080"], 2, "Four-four-three."],
      ["Which sorting algorithm repeatedly swaps adjacent elements?", ["Merge sort","Bubble sort","Quick sort","Heap sort"], 1, "Larger values 'bubble' up."],
      ["What does API stand for?", ["Application Programming Interface","Applied Program Integration","Automatic Process Input","Advanced Page Index"], 0, "Lets software talk to software."],
      ["In Git, which command saves changes to the local repository?", ["git push","git commit","git pull","git clone"], 1, "Creates a snapshot."],
      ["Which keyword is used for inheritance in Java?", ["implements","extends","inherits","super"], 1, "A class ___ another."],
      ["What is the result of 2 ** 3 in Python?", ["6","8","9","5"], 1, "Exponent."],
      ["Which SQL clause filters rows?", ["ORDER BY","GROUP BY","WHERE","JOIN"], 2, "Sets a condition."],
      ["What does the CSS rule 'display: flex' enable?", ["Flexible box layout","Animation","Font loading","Image zoom"], 0, "Aligns items in a row or column."],
      ["Which logic gate outputs 1 only if both inputs are 1?", ["OR","AND","XOR","NOT"], 1, "Both must be true."],
      ["Which hexadecimal digit equals decimal 15?", ["E","F","G","A"], 1, "Last digit of base 16."]
    ]
  }
};

/* Merge all extras, skipping any question whose text is already in the pool */
for (const extra of [EXTRA, EXTRA2])
  for (const c in extra) for (const d in extra[c]) {
    const seen = new Set(BANK[c][d].map(q => q[0]));
    extra[c][d].forEach(q => { if (!seen.has(q[0])) { BANK[c][d].push(q); seen.add(q[0]); } });
  }

/* ---------- Variables ---------- */
const TIME_LIMIT = 10;
const PENALTY = 0.25;
let playerName = "", score = 0, current = 0, timeLeft = TIME_LIMIT, countdown = null;
let questions = [], answered = false;
let lifelines = { fifty: false, hint: false, skip: false };

const $ = id => document.getElementById(id);

/* ---------- Pages ---------- */
function showPage(id) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  $(id).classList.add("active");
}

/* ---------- Helpers ---------- */
function shuffle(arr) {                       // Fisher-Yates
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function beep(freq, ms) {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const o = ctx.createOscillator();
    o.frequency.value = freq; o.connect(ctx.destination); o.start();
    setTimeout(() => { o.stop(); ctx.close(); }, ms);
  } catch (e) { /* audio unavailable */ }
}

/* ---------- Animation helpers ---------- */
function bumpScore() {
  const el = $("scoreLive");
  el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump");
}
function countUp(el, target, suffix) {
  const start = performance.now(), dur = 900;
  (function step(now) {
    const t = Math.min(1, (now - start) / dur);
    el.textContent = (target * t).toFixed(target % 1 ? 2 : 0).replace(/\.?0+$/, "") + suffix;
    if (t < 1) requestAnimationFrame(step);
  })(start);
}
function confetti() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const colors = ["#e8b100", "#2b3a8c", "#1f7a4d", "#b3322e", "#ff8fab"];
  for (let i = 0; i < 70; i++) {
    const c = document.createElement("div");
    c.className = "confetti";
    c.style.left = Math.random() * 100 + "vw";
    c.style.background = colors[i % colors.length];
    c.style.animationDuration = (2 + Math.random() * 2.5) + "s";
    c.style.animationDelay = Math.random() * 0.8 + "s";
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 5500);
  }
}


/* ---------- Question picker: 5 per round, no repeats until the pool is used up ---------- */
const QUESTIONS_PER_ROUND = 5;
function readSeen() {
  try { return JSON.parse(localStorage.getItem("quizSeen")) || {}; }
  catch (e) { return {}; }
}
function writeSeen(map) {
  try { localStorage.setItem("quizSeen", JSON.stringify(map)); } catch (e) { /* storage blocked */ }
}
function pickQuestions(cat, diff, n) {
  const key = cat + "|" + diff;
  const pool = BANK[cat][diff];
  const map = readSeen();
  const poolTexts = pool.map(q => q[0]);
  // only remember questions that still exist in the pool
  let used = (map[key] || []).filter(t => poolTexts.includes(t));

  let picked = shuffle(pool.filter(q => !used.includes(q[0]))).slice(0, n);
  if (picked.length < n) {
    // Pool exhausted: start a new cycle, but never repeat a question inside this round
    const taken = picked.map(q => q[0]);
    const refill = shuffle(pool.filter(q => !taken.includes(q[0]))).slice(0, n - picked.length);
    picked = picked.concat(refill);
    used = refill.map(q => q[0]);          // new cycle begins with the refilled questions
  } else {
    used = used.concat(picked.map(q => q[0]));
  }
  map[key] = used;
  writeSeen(map);
  return picked;                            // already in random order
}

/* ---------- Quiz flow ---------- */
function startQuiz() {
  questions = pickQuestions($("category").value, $("difficulty").value, QUESTIONS_PER_ROUND);
  score = 0; current = 0;
  lifelines = { fifty: false, hint: false, skip: false };
  ["fiftyBtn", "hintBtn", "skipBtn"].forEach(id => $(id).disabled = false);
  showPage("quiz");
  loadQuestion();
}

function loadQuestion() {
  answered = false;
  const [q, opts, , ] = questions[current];
  $("qCount").textContent = `Question ${current + 1} of ${questions.length}`;
  $("scoreLive").textContent = `Score ${score.toFixed(2).replace(/\.?0+$/, "")}`;
  $("progress").style.width = `${(current / questions.length) * 100}%`;
  $("question").textContent = q;
  $("question").style.animation = "none"; void $("question").offsetWidth; $("question").style.animation = "";
  $("hint").hidden = true;
  const box = $("options");
  box.innerHTML = "";
  opts.forEach((text, i) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "opt"; b.textContent = text;
    b.style.animationDelay = (i * 0.08) + "s";
    b.addEventListener("click", () => checkAnswer(i));
    box.appendChild(b);
  });
  startTimer();
}

function startTimer() {
  clearInterval(countdown);
  timeLeft = TIME_LIMIT;
  const t = $("timer");
  t.textContent = timeLeft; t.classList.remove("low");
  countdown = setInterval(() => {
    timeLeft--;
    t.textContent = timeLeft;
    t.classList.toggle("low", timeLeft <= 3);
    if (timeLeft <= 0) { clearInterval(countdown); checkAnswer(-1); }
  }, 1000);
}

function checkAnswer(index) {
  if (answered) return;
  answered = true;
  clearInterval(countdown);
  const correct = questions[current][2];
  const buttons = document.querySelectorAll(".opt");
  buttons.forEach(b => b.disabled = true);
  buttons[correct].classList.add("correct");
  if (index === correct) { score += 1; beep(660, 150); }
  else {
    if (index >= 0) { buttons[index].classList.add("wrong"); score -= PENALTY; }  // timeout = no penalty
    beep(180, 250);
  }
  $("scoreLive").textContent = `Score ${score.toFixed(2).replace(/\.?0+$/, "")}`;
  bumpScore();
  setTimeout(nextQuestion, 1200);
}

function nextQuestion() {
  current++;
  if (current >= questions.length) finishQuiz();
  else loadQuestion();
}

function finishQuiz() {
  clearInterval(countdown);
  const finalScore = Math.max(0, score);
  const pct = Math.round((finalScore / questions.length) * 100);
  const grade = pct >= 90 ? "A+" : pct >= 75 ? "A" : pct >= 60 ? "B" : pct >= 40 ? "C" : "F";
  $("resultLine").textContent = `${playerName}, you scored ${finalScore} / ${questions.length} (${pct}%)`;
  if (pct >= 75) setTimeout(confetti, 400);
  $("gradeLine").textContent = `Grade: ${grade}`;
  $("certName").textContent = playerName;
  $("certText").textContent = `scored ${pct}% (grade ${grade}) in the ${$("category").value} quiz, ${$("difficulty").value} level.`;
  $("certDate").textContent = new Date().toLocaleDateString();
  saveLeaderboard(finalScore, pct);
  loadLeaderboard();
  showPage("result");
  countUp($("gradeLine"), pct, "%");
  setTimeout(() => { $("gradeLine").textContent = `Grade: ${grade} (${pct}%)`; }, 950);
}

/* ---------- Lifelines ---------- */
function useFifty() {
  if (answered || lifelines.fifty) return;
  lifelines.fifty = true; $("fiftyBtn").disabled = true;
  const correct = questions[current][2];
  const wrong = shuffle([0, 1, 2, 3].filter(i => i !== correct)).slice(0, 2);
  const buttons = document.querySelectorAll(".opt");
  wrong.forEach(i => buttons[i].classList.add("gone"));
}
function useHint() {
  if (answered || lifelines.hint) return;
  lifelines.hint = true; $("hintBtn").disabled = true;
  $("hint").textContent = "Hint: " + questions[current][3];
  $("hint").hidden = false;
}
function useSkip() {
  if (answered || lifelines.skip) return;
  lifelines.skip = true; $("skipBtn").disabled = true;
  answered = true; clearInterval(countdown);
  nextQuestion();
}

/* ---------- Leaderboard (localStorage, top 5) ---------- */
function readBoard() {
  try { return JSON.parse(localStorage.getItem("quizLeaderboard")) || []; }
  catch (e) { return []; }
}
function saveLeaderboard(s, pct) {
  const board = readBoard();
  board.push({ name: playerName, score: s, pct, cat: $("category").value, level: $("difficulty").value });
  board.sort((a, b) => b.score - a.score);
  try { localStorage.setItem("quizLeaderboard", JSON.stringify(board.slice(0, 5))); } catch (e) { /* storage blocked */ }
}
function loadLeaderboard() {
  const board = readBoard();
  ["boardSetup", "boardResult"].forEach(id => {
    const ol = $(id);
    ol.innerHTML = "";
    if (!board.length) { ol.innerHTML = "<li class='muted'>No scores yet. Finish a quiz to appear here.</li>"; return; }
    board.forEach(e => {
      const li = document.createElement("li");
      li.textContent = `${e.name}: ${e.score} pts (${e.pct}%), ${e.cat}, ${e.level}`;
      ol.appendChild(li);
    });
  });
}

/* ---------- Login + theme ---------- */
function login() {
  const name = $("playerName").value.trim();
  if (!/^[A-Za-z][A-Za-z .'-]{1,19}$/.test(name)) {
    $("loginError").textContent = "Enter 2 to 20 letters for your name.";
    return;
  }
  $("loginError").textContent = "";
  playerName = name;
  showPage("setup");
}
function toggleTheme() {
  const dark = document.documentElement.dataset.theme !== "dark";
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  try { localStorage.setItem("quizTheme", dark ? "dark" : "light"); } catch (e) {}
}

/* ---------- Events ---------- */
$("loginBtn").addEventListener("click", login);
$("playerName").addEventListener("keydown", e => { if (e.key === "Enter") login(); });
$("startBtn").addEventListener("click", startQuiz);
$("fiftyBtn").addEventListener("click", useFifty);
$("hintBtn").addEventListener("click", useHint);
$("skipBtn").addEventListener("click", useSkip);
$("certBtn").addEventListener("click", () => showPage("certificate"));
$("backBtn").addEventListener("click", () => showPage("result"));
$("printBtn").addEventListener("click", () => window.print());
$("restartBtn").addEventListener("click", () => { loadLeaderboard(); showPage("setup"); });
$("themeBtn").addEventListener("click", toggleTheme);

try { if (localStorage.getItem("quizTheme") === "dark") document.documentElement.dataset.theme = "dark"; } catch (e) {}
loadLeaderboard();
