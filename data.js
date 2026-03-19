/**
 * Learning Empire - Word Banks & Data
 * Contains comprehensive word banks for English, Tamil, and Sinhala
 * across all grade tiers (Grade 1-3, 4-5, 6-9, 10-OL, A/L)
 */

const LANG_DATA = {
    // ========================================
    // ENGLISH WORD BANKS
    // ========================================
    english: {
        name: "English",
        flag: "🇬🇧",
        grades: {
            "grade1-3": {
                label: "Grade 1–3",
                words: {
                    animals: ["cat", "dog", "bird", "fish", "cow", "hen", "pig", "rat", "ant", "bee", "fox", "bat", "owl", "frog", "duck", "goat", "lion", "bear", "deer", "wolf", "horse", "sheep", "monkey", "rabbit", "turtle", "snake", "tiger", "mouse", "eagle", "whale"],
                    colors: ["red", "blue", "green", "yellow", "pink", "black", "white", "brown", "orange", "purple", "grey", "gold", "silver"],
                    numbers: ["one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "twenty", "hundred"],
                    family: ["mother", "father", "sister", "brother", "baby", "grandmother", "grandfather", "uncle", "aunt", "cousin", "son", "daughter"],
                    body: ["eye", "ear", "nose", "mouth", "hand", "foot", "head", "arm", "leg", "teeth", "hair", "face", "neck", "knee", "toe", "finger"],
                    food: ["rice", "bread", "milk", "egg", "apple", "banana", "water", "cake", "fish", "meat", "cookie", "juice", "soup", "cheese", "candy"],
                    objects: ["book", "pen", "bag", "ball", "cup", "box", "chair", "table", "door", "clock", "lamp", "toy", "spoon", "plate", "bed"],
                    nature: ["sun", "moon", "star", "tree", "flower", "rain", "cloud", "river", "sea", "hill", "grass", "leaf", "wind", "stone", "sky"],
                    actions: ["run", "sit", "eat", "read", "play", "jump", "sing", "draw", "walk", "swim", "sleep", "write", "dance", "cry", "laugh"],
                    places: ["home", "school", "shop", "park", "farm", "garden", "church", "temple", "market", "hospital", "zoo", "beach", "library"]
                },
                sentences: [
                    "The ___ is big.", "I see a ___.", "This is my ___.", "The ___ is red.",
                    "I like the ___.", "She has a ___.", "He can ___.", "We go to ___.",
                    "The ___ can fly.", "I eat ___.", "The ___ is small.", "Look at the ___."
                ],
                spellingPatterns: [
                    {word: "cat", wrong: ["kat", "cet", "caat"]},
                    {word: "dog", wrong: ["doog", "dag", "dogg"]},
                    {word: "sun", wrong: ["san", "sunn", "son"]},
                    {word: "fish", wrong: ["fich", "fesh", "phish"]},
                    {word: "bird", wrong: ["berd", "brid", "birrd"]},
                    {word: "tree", wrong: ["tre", "trea", "trie"]},
                    {word: "book", wrong: ["bok", "booc", "buk"]},
                    {word: "ball", wrong: ["bal", "boll", "baall"]},
                    {word: "milk", wrong: ["melk", "millk", "mlik"]},
                    {word: "rain", wrong: ["rane", "rein", "raen"]}
                ]
            },
            "grade4-5": {
                label: "Grade 4–5",
                words: {
                    adjectives: ["beautiful", "dangerous", "important", "wonderful", "difficult", "different", "interesting", "expensive", "enormous", "excellent", "horrible", "terrible", "delicious", "comfortable", "impossible", "incredible", "mysterious", "magnificent", "ordinary", "unusual"],
                    verbs: ["discover", "imagine", "protect", "celebrate", "announce", "compare", "describe", "explain", "improve", "organize", "prepare", "remember", "separate", "understand", "volunteer", "complete", "continue", "disappear", "encourage", "examine"],
                    nouns: ["adventure", "attention", "calendar", "community", "conversation", "decision", "education", "entertainment", "environment", "experience", "government", "information", "knowledge", "language", "medicine", "newspaper", "population", "temperature", "vacation", "vegetable"],
                    adverbs: ["quickly", "slowly", "carefully", "happily", "quietly", "loudly", "suddenly", "gently", "bravely", "politely", "honestly", "clearly", "eagerly", "finally", "frequently"]
                },
                grammarRules: [
                    {rule: "Use 'is' for singular", correct: "The cat is sleeping.", wrong: "The cat are sleeping."},
                    {rule: "Use 'are' for plural", correct: "The dogs are running.", wrong: "The dogs is running."},
                    {rule: "Past tense -ed", correct: "She walked to school.", wrong: "She walk to school."},
                    {rule: "Use 'an' before vowels", correct: "She ate an apple.", wrong: "She ate a apple."},
                    {rule: "Use 'a' before consonants", correct: "He has a book.", wrong: "He has an book."},
                    {rule: "Comparative -er", correct: "She is taller than me.", wrong: "She is more tall than me."},
                    {rule: "Superlative -est", correct: "He is the tallest boy.", wrong: "He is the most tall boy."},
                    {rule: "Present continuous", correct: "They are playing cricket.", wrong: "They is playing cricket."},
                    {rule: "Possessive 's", correct: "This is Sara's bag.", wrong: "This is Sara bag."},
                    {rule: "Correct pronoun", correct: "She gave it to him.", wrong: "She gave it to he."}
                ],
                sentenceTemplates: [
                    "The ___ children played in the ___.",
                    "My teacher ___ explained the lesson ___.",
                    "We should ___ take care of the ___.",
                    "The ___ festival was very ___.",
                    "___ students visited the ___ museum.",
                    "She ___ completed her ___ homework."
                ]
            },
            "grade6-9": {
                label: "Grade 6–9",
                words: {
                    vocabulary: ["abundant", "accommodate", "beneficial", "catastrophe", "chronological", "conscientious", "contemporary", "deteriorate", "distinguish", "elaborate", "enthusiastic", "fundamental", "guarantee", "hemisphere", "hypothesis", "illuminate", "inevitable", "legitimate", "meticulous", "negotiate", "oblivious", "peculiar", "redundant", "scrutinize", "substantial", "unanimous", "versatile", "vulnerable", "whimsical", "zealous"],
                    synonymPairs: [
                        ["happy", "joyful"], ["sad", "sorrowful"], ["big", "enormous"], ["small", "tiny"],
                        ["fast", "rapid"], ["slow", "sluggish"], ["smart", "intelligent"], ["brave", "courageous"],
                        ["angry", "furious"], ["calm", "tranquil"], ["old", "ancient"], ["new", "novel"],
                        ["hard", "difficult"], ["easy", "simple"], ["rich", "wealthy"]
                    ],
                    antonymPairs: [
                        ["hot", "cold"], ["light", "dark"], ["high", "low"], ["deep", "shallow"],
                        ["thick", "thin"], ["narrow", "wide"], ["smooth", "rough"], ["sharp", "blunt"],
                        ["honest", "dishonest"], ["polite", "rude"], ["generous", "selfish"], ["brave", "cowardly"],
                        ["ancient", "modern"], ["artificial", "natural"], ["permanent", "temporary"]
                    ],
                    idioms: [
                        {phrase: "Break the ice", meaning: "To start a conversation in a social setting"},
                        {phrase: "A piece of cake", meaning: "Something very easy"},
                        {phrase: "Hit the nail on the head", meaning: "To be exactly right"},
                        {phrase: "Under the weather", meaning: "Feeling sick or ill"},
                        {phrase: "Burn the midnight oil", meaning: "To work late into the night"},
                        {phrase: "Bite the bullet", meaning: "To face a difficult situation bravely"},
                        {phrase: "Cost an arm and a leg", meaning: "Very expensive"},
                        {phrase: "Let the cat out of the bag", meaning: "To reveal a secret"},
                        {phrase: "Once in a blue moon", meaning: "Very rarely"},
                        {phrase: "The ball is in your court", meaning: "It's your turn to take action"}
                    ]
                },
                comprehensionPassages: [
                    {
                        text: "The rainforest is home to millions of species of plants and animals. It plays a vital role in regulating the Earth's climate by absorbing carbon dioxide and producing oxygen. Unfortunately, deforestation threatens these precious ecosystems.",
                        questions: [
                            {q: "What does the rainforest absorb?", options: ["Oxygen", "Carbon dioxide", "Nitrogen", "Water"], answer: 1},
                            {q: "What threatens rainforests?", options: ["Animals", "Weather", "Deforestation", "Pollution"], answer: 2}
                        ]
                    },
                    {
                        text: "Sri Lanka, known as the Pearl of the Indian Ocean, has a rich cultural heritage. The island nation has been influenced by various civilizations throughout history. Its diverse landscapes include lush forests, pristine beaches, and ancient ruins.",
                        questions: [
                            {q: "What is Sri Lanka called?", options: ["Island of Gold", "Pearl of the Indian Ocean", "Emerald Isle", "Land of Lions"], answer: 1},
                            {q: "What is NOT mentioned as part of Sri Lanka's landscape?", options: ["Forests", "Beaches", "Deserts", "Ancient ruins"], answer: 2}
                        ]
                    }
                ]
            },
            "grade10-ol": {
                label: "Grade 10–O/L",
                words: {
                    advanced: ["ambiguous", "benevolent", "clandestine", "diligent", "ephemeral", "fallacious", "gregarious", "harbinger", "impeccable", "juxtapose", "kaleidoscope", "labyrinth", "magnanimous", "nonchalant", "omnipotent", "paradox", "quintessential", "resilient", "surreptitious", "tenacious", "ubiquitous", "venerable", "whimsical", "xenophobic", "yielding", "zealous", "audacious", "capricious", "deferential", "exuberant"],
                    literaryDevices: [
                        {device: "Simile", definition: "A comparison using 'like' or 'as'", example: "Her eyes sparkled like diamonds."},
                        {device: "Metaphor", definition: "A direct comparison without 'like' or 'as'", example: "Time is money."},
                        {device: "Personification", definition: "Giving human qualities to non-human things", example: "The wind whispered through the trees."},
                        {device: "Alliteration", definition: "Repetition of initial consonant sounds", example: "Peter Piper picked a peck of pickled peppers."},
                        {device: "Hyperbole", definition: "Exaggeration for emphasis", example: "I've told you a million times."},
                        {device: "Onomatopoeia", definition: "Words that imitate sounds", example: "The bees buzzed around the hive."},
                        {device: "Irony", definition: "Saying the opposite of what is meant", example: "A fire station burns down."},
                        {device: "Oxymoron", definition: "Two contradictory words together", example: "Deafening silence filled the room."}
                    ]
                },
                essayPhrases: [
                    "Furthermore, it can be argued that...",
                    "In contrast to this viewpoint...",
                    "Taking into consideration...",
                    "It is widely acknowledged that...",
                    "From a different perspective...",
                    "The evidence suggests that...",
                    "In conclusion, it is clear that...",
                    "However, one must also consider..."
                ]
            },
            "al": {
                label: "A/L Advanced",
                words: {
                    academic: ["ameliorate", "bifurcate", "capitulate", "disseminate", "extrapolate", "fluctuate", "hypothesize", "interpolate", "juxtaposition", "legitimize", "metamorphosis", "nomenclature", "ostracize", "pontificate", "quintessence", "rationalize", "synthesize", "transcendental", "unprecedented", "vicissitude", "anachronism", "bourgeoisie", "connoisseur", "dichotomy", "egalitarian"],
                    literaryAnalysis: [
                        "narrative perspective", "thematic development", "character arc",
                        "dramatic irony", "tragic flaw", "denouement", "allegory",
                        "stream of consciousness", "unreliable narrator", "foreshadowing",
                        "bildungsroman", "epistolary", "satire", "parody", "pastiche"
                    ],
                    criticalThinking: [
                        {prompt: "Analyze the impact of colonialism on language development in South Asia.", type: "essay"},
                        {prompt: "Compare and contrast the narrative techniques used in modern and classical literature.", type: "essay"},
                        {prompt: "Evaluate the role of media in shaping public opinion.", type: "essay"},
                        {prompt: "Discuss the significance of preserving indigenous languages.", type: "essay"}
                    ]
                }
            }
        }
    },

    // ========================================
    // TAMIL WORD BANKS (தமிழ்)
    // ========================================
    tamil: {
        name: "தமிழ்",
        flag: "🇱🇰",
        grades: {
            "grade1-3": {
                label: "தரம் 1–3",
                words: {
                    animals: [
                        {word: "பூனை", meaning: "cat"}, {word: "நாய்", meaning: "dog"}, {word: "பறவை", meaning: "bird"},
                        {word: "மீன்", meaning: "fish"}, {word: "பசு", meaning: "cow"}, {word: "கோழி", meaning: "hen"},
                        {word: "பன்றி", meaning: "pig"}, {word: "எலி", meaning: "rat"}, {word: "எறும்பு", meaning: "ant"},
                        {word: "குரங்கு", meaning: "monkey"}, {word: "முயல்", meaning: "rabbit"}, {word: "யானை", meaning: "elephant"},
                        {word: "சிங்கம்", meaning: "lion"}, {word: "புலி", meaning: "tiger"}, {word: "மான்", meaning: "deer"},
                        {word: "ஆடு", meaning: "goat"}, {word: "குதிரை", meaning: "horse"}, {word: "கரடி", meaning: "bear"},
                        {word: "ஆமை", meaning: "turtle"}, {word: "பாம்பு", meaning: "snake"}
                    ],
                    colors: [
                        {word: "சிவப்பு", meaning: "red"}, {word: "நீலம்", meaning: "blue"}, {word: "பச்சை", meaning: "green"},
                        {word: "மஞ்சள்", meaning: "yellow"}, {word: "கருப்பு", meaning: "black"}, {word: "வெள்ளை", meaning: "white"},
                        {word: "ஊதா", meaning: "purple"}, {word: "பழுப்பு", meaning: "brown"}, {word: "இளஞ்சிவப்பு", meaning: "pink"},
                        {word: "ஆரஞ்சு", meaning: "orange"}
                    ],
                    numbers: [
                        {word: "ஒன்று", meaning: "one"}, {word: "இரண்டு", meaning: "two"}, {word: "மூன்று", meaning: "three"},
                        {word: "நான்கு", meaning: "four"}, {word: "ஐந்து", meaning: "five"}, {word: "ஆறு", meaning: "six"},
                        {word: "ஏழு", meaning: "seven"}, {word: "எட்டு", meaning: "eight"}, {word: "ஒன்பது", meaning: "nine"},
                        {word: "பத்து", meaning: "ten"}
                    ],
                    family: [
                        {word: "அம்மா", meaning: "mother"}, {word: "அப்பா", meaning: "father"}, {word: "அக்கா", meaning: "elder sister"},
                        {word: "அண்ணா", meaning: "elder brother"}, {word: "தங்கை", meaning: "younger sister"}, {word: "தம்பி", meaning: "younger brother"},
                        {word: "பாட்டி", meaning: "grandmother"}, {word: "தாத்தா", meaning: "grandfather"},
                        {word: "மாமா", meaning: "uncle"}, {word: "அத்தை", meaning: "aunt"}
                    ],
                    food: [
                        {word: "சோறு", meaning: "rice"}, {word: "ரொட்டி", meaning: "bread"}, {word: "பால்", meaning: "milk"},
                        {word: "முட்டை", meaning: "egg"}, {word: "பழம்", meaning: "fruit"}, {word: "தண்ணீர்", meaning: "water"},
                        {word: "கேக்", meaning: "cake"}, {word: "இறைச்சி", meaning: "meat"}, {word: "தேநீர்", meaning: "tea"},
                        {word: "காய்கறி", meaning: "vegetable"}
                    ],
                    nature: [
                        {word: "சூரியன்", meaning: "sun"}, {word: "நிலா", meaning: "moon"}, {word: "நட்சத்திரம்", meaning: "star"},
                        {word: "மரம்", meaning: "tree"}, {word: "பூ", meaning: "flower"}, {word: "மழை", meaning: "rain"},
                        {word: "மேகம்", meaning: "cloud"}, {word: "ஆறு", meaning: "river"}, {word: "கடல்", meaning: "sea"},
                        {word: "மலை", meaning: "mountain"}
                    ]
                },
                sentences: [
                    "___ பெரியது.", "நான் ___ பார்க்கிறேன்.", "இது என்னுடைய ___.",
                    "___ சிவப்பு நிறம்.", "எனக்கு ___ பிடிக்கும்.", "அவள் ___ வைத்திருக்கிறாள்."
                ]
            },
            "grade4-5": {
                label: "தரம் 4–5",
                words: {
                    adjectives: [
                        {word: "அழகான", meaning: "beautiful"}, {word: "ஆபத்தான", meaning: "dangerous"},
                        {word: "முக்கியமான", meaning: "important"}, {word: "கடினமான", meaning: "difficult"},
                        {word: "சுவாரஸ்யமான", meaning: "interesting"}, {word: "விலையுயர்ந்த", meaning: "expensive"},
                        {word: "பயங்கரமான", meaning: "horrible"}, {word: "சுவையான", meaning: "delicious"},
                        {word: "வசதியான", meaning: "comfortable"}, {word: "அற்புதமான", meaning: "wonderful"}
                    ],
                    verbs: [
                        {word: "கண்டுபிடி", meaning: "discover"}, {word: "கற்பனை செய்", meaning: "imagine"},
                        {word: "பாதுகா", meaning: "protect"}, {word: "கொண்டாடு", meaning: "celebrate"},
                        {word: "விளக்கு", meaning: "explain"}, {word: "மேம்படுத்து", meaning: "improve"},
                        {word: "ஒழுங்குபடுத்து", meaning: "organize"}, {word: "தயாரி", meaning: "prepare"},
                        {word: "நினைவில் வை", meaning: "remember"}, {word: "புரிந்துகொள்", meaning: "understand"}
                    ]
                },
                grammarRules: [
                    {rule: "வினைச்சொல் பயன்பாடு", correct: "அவன் பள்ளிக்குச் செல்கிறான்.", wrong: "அவன் பள்ளிக்கு செல்கிறாள்."},
                    {rule: "பன்மை உருபு", correct: "மாணவர்கள் விளையாடுகிறார்கள்.", wrong: "மாணவர்கள் விளையாடுகிறான்."},
                    {rule: "வேற்றுமை உருபு", correct: "மரத்தின் கிளை.", wrong: "மரம் கிளை."},
                    {rule: "இறந்தகாலம்", correct: "அவள் படித்தாள்.", wrong: "அவள் படிக்கிறாள். (for past)"}
                ]
            },
            "grade6-9": {
                label: "தரம் 6–9",
                words: {
                    vocabulary: [
                        {word: "சுதந்திரம்", meaning: "freedom"}, {word: "கலாச்சாரம்", meaning: "culture"},
                        {word: "பாரம்பரியம்", meaning: "tradition"}, {word: "ஜனநாயகம்", meaning: "democracy"},
                        {word: "சுற்றுச்சூழல்", meaning: "environment"}, {word: "தொழில்நுட்பம்", meaning: "technology"},
                        {word: "அறிவியல்", meaning: "science"}, {word: "வரலாறு", meaning: "history"},
                        {word: "இலக்கியம்", meaning: "literature"}, {word: "பொருளாதாரம்", meaning: "economy"},
                        {word: "நீதி", meaning: "justice"}, {word: "சமூகம்", meaning: "society"},
                        {word: "கல்வி", meaning: "education"}, {word: "பண்பாடு", meaning: "civilization"},
                        {word: "மொழி", meaning: "language"}
                    ]
                }
            },
            "grade10-ol": {
                label: "தரம் 10–O/L",
                words: {
                    advanced: [
                        {word: "தத்துவம்", meaning: "philosophy"}, {word: "ஆன்மீகம்", meaning: "spirituality"},
                        {word: "மானுடவியல்", meaning: "anthropology"}, {word: "நுண்கலை", meaning: "fine arts"},
                        {word: "இயற்பியல்", meaning: "physics"}, {word: "வேதியியல்", meaning: "chemistry"},
                        {word: "உயிரியல்", meaning: "biology"}, {word: "கணிதம்", meaning: "mathematics"},
                        {word: "புவியியல்", meaning: "geography"}, {word: "அரசியல்", meaning: "politics"}
                    ]
                }
            },
            "al": {
                label: "A/L உயர்நிலை",
                words: {
                    academic: [
                        {word: "விமர்சனம்", meaning: "criticism"}, {word: "ஆய்வு", meaning: "research"},
                        {word: "கருதுகோள்", meaning: "hypothesis"}, {word: "முடிவுரை", meaning: "conclusion"},
                        {word: "சான்று", meaning: "evidence"}, {word: "வாதம்", meaning: "argument"},
                        {word: "தொகுப்பு", meaning: "synthesis"}, {word: "பகுப்பாய்வு", meaning: "analysis"}
                    ]
                }
            }
        }
    },

    // ========================================
    // SINHALA WORD BANKS (සිංහල)
    // ========================================
    sinhala: {
        name: "සිංහල",
        flag: "🇱🇰",
        grades: {
            "grade1-3": {
                label: "1–3 ශ්‍රේණිය",
                words: {
                    animals: [
                        {word: "පූසා", meaning: "cat"}, {word: "බල්ලා", meaning: "dog"}, {word: "කුරුල්ලා", meaning: "bird"},
                        {word: "මාළුවා", meaning: "fish"}, {word: "හරකා", meaning: "cow"}, {word: "කුකුළා", meaning: "hen"},
                        {word: "ඌරා", meaning: "pig"}, {word: "මීයා", meaning: "rat"}, {word: "කුහුඹුවා", meaning: "ant"},
                        {word: "වඳුරා", meaning: "monkey"}, {word: "හාවා", meaning: "rabbit"}, {word: "අලියා", meaning: "elephant"},
                        {word: "සිංහයා", meaning: "lion"}, {word: "කොටියා", meaning: "tiger"}, {word: "මුවා", meaning: "deer"},
                        {word: "එළුවා", meaning: "goat"}, {word: "අශ්වයා", meaning: "horse"}, {word: "වලසා", meaning: "bear"},
                        {word: "ඉබ්බා", meaning: "turtle"}, {word: "සර්පයා", meaning: "snake"}
                    ],
                    colors: [
                        {word: "රතු", meaning: "red"}, {word: "නිල්", meaning: "blue"}, {word: "කොළ", meaning: "green"},
                        {word: "කහ", meaning: "yellow"}, {word: "කළු", meaning: "black"}, {word: "සුදු", meaning: "white"},
                        {word: "දම්", meaning: "purple"}, {word: "දුඹුරු", meaning: "brown"}, {word: "රෝස", meaning: "pink"},
                        {word: "තැඹිලි", meaning: "orange"}
                    ],
                    numbers: [
                        {word: "එක", meaning: "one"}, {word: "දෙක", meaning: "two"}, {word: "තුන", meaning: "three"},
                        {word: "හතර", meaning: "four"}, {word: "පහ", meaning: "five"}, {word: "හය", meaning: "six"},
                        {word: "හත", meaning: "seven"}, {word: "අට", meaning: "eight"}, {word: "නවය", meaning: "nine"},
                        {word: "දහය", meaning: "ten"}
                    ],
                    family: [
                        {word: "අම්මා", meaning: "mother"}, {word: "තාත්තා", meaning: "father"}, {word: "අක්කා", meaning: "elder sister"},
                        {word: "අයියා", meaning: "elder brother"}, {word: "නංගී", meaning: "younger sister"}, {word: "මල්ලී", meaning: "younger brother"},
                        {word: "ආච්චි", meaning: "grandmother"}, {word: "සීයා", meaning: "grandfather"},
                        {word: "මාමා", meaning: "uncle"}, {word: "නැන්දා", meaning: "aunt"}
                    ],
                    food: [
                        {word: "බත්", meaning: "rice"}, {word: "පාන්", meaning: "bread"}, {word: "කිරි", meaning: "milk"},
                        {word: "බිත්තරය", meaning: "egg"}, {word: "පලතුරු", meaning: "fruits"}, {word: "වතුර", meaning: "water"},
                        {word: "කේක්", meaning: "cake"}, {word: "මස්", meaning: "meat"}, {word: "තේ", meaning: "tea"},
                        {word: "එළවළු", meaning: "vegetables"}
                    ],
                    nature: [
                        {word: "ඉර", meaning: "sun"}, {word: "හඳ", meaning: "moon"}, {word: "තරුව", meaning: "star"},
                        {word: "ගස", meaning: "tree"}, {word: "මල", meaning: "flower"}, {word: "වැස්ස", meaning: "rain"},
                        {word: "වලාකුළ", meaning: "cloud"}, {word: "ගඟ", meaning: "river"}, {word: "මුහුද", meaning: "sea"},
                        {word: "කන්ද", meaning: "mountain"}
                    ]
                },
                sentences: [
                    "___ ලොකුයි.", "මම ___ බලනවා.", "මේ මගේ ___.",
                    "___ රතු පාටයි.", "මට ___ කැමතියි.", "ඇය ___ තියෙනවා."
                ]
            },
            "grade4-5": {
                label: "4–5 ශ්‍රේණිය",
                words: {
                    adjectives: [
                        {word: "ලස්සන", meaning: "beautiful"}, {word: "භයානක", meaning: "dangerous"},
                        {word: "වැදගත්", meaning: "important"}, {word: "අමාරු", meaning: "difficult"},
                        {word: "රසවත්", meaning: "interesting"}, {word: "මිල අධික", meaning: "expensive"},
                        {word: "භයංකර", meaning: "horrible"}, {word: "රසකාරී", meaning: "delicious"},
                        {word: "පහසු", meaning: "comfortable"}, {word: "අපූරු", meaning: "wonderful"}
                    ],
                    verbs: [
                        {word: "සොයා ගන්නවා", meaning: "discover"}, {word: "සිතනවා", meaning: "imagine"},
                        {word: "ආරක්ෂා කරනවා", meaning: "protect"}, {word: "සමරනවා", meaning: "celebrate"},
                        {word: "පැහැදිලි කරනවා", meaning: "explain"}, {word: "වැඩිදියුණු කරනවා", meaning: "improve"},
                        {word: "සංවිධානය කරනවා", meaning: "organize"}, {word: "සූදානම් කරනවා", meaning: "prepare"},
                        {word: "මතක තියාගන්නවා", meaning: "remember"}, {word: "තේරුම් ගන්නවා", meaning: "understand"}
                    ]
                },
                grammarRules: [
                    {rule: "ක්‍රියා පද භාවිතය", correct: "ඔහු පාසලට යයි.", wrong: "ඔහු පාසලට යනවා යයි."},
                    {rule: "බහු වචන", correct: "ළමයි ක්‍රීඩා කරති.", wrong: "ළමයි ක්‍රීඩා කරයි."},
                    {rule: "විභක්ති ප්‍රත්‍යය", correct: "ගසේ අතු.", wrong: "ගස අතු."},
                    {rule: "අතීත කාලය", correct: "ඇය කියවුවාය.", wrong: "ඇය කියවනවා. (for past)"}
                ]
            },
            "grade6-9": {
                label: "6–9 ශ්‍රේණිය",
                words: {
                    vocabulary: [
                        {word: "නිදහස", meaning: "freedom"}, {word: "සංස්කෘතිය", meaning: "culture"},
                        {word: "සම්ප්‍රදාය", meaning: "tradition"}, {word: "ප්‍රජාතන්ත්‍රවාදය", meaning: "democracy"},
                        {word: "පරිසරය", meaning: "environment"}, {word: "තාක්ෂණය", meaning: "technology"},
                        {word: "විද්‍යාව", meaning: "science"}, {word: "ඉතිහාසය", meaning: "history"},
                        {word: "සාහිත්‍යය", meaning: "literature"}, {word: "ආර්ථිකය", meaning: "economy"},
                        {word: "යුක්තිය", meaning: "justice"}, {word: "සමාජය", meaning: "society"},
                        {word: "අධ්‍යාපනය", meaning: "education"}, {word: "ශිෂ්ටාචාරය", meaning: "civilization"},
                        {word: "භාෂාව", meaning: "language"}
                    ]
                }
            },
            "grade10-ol": {
                label: "10 ශ්‍රේණිය–O/L",
                words: {
                    advanced: [
                        {word: "දර්ශනය", meaning: "philosophy"}, {word: "ආධ්‍යාත්මිකත්වය", meaning: "spirituality"},
                        {word: "මානව විද්‍යාව", meaning: "anthropology"}, {word: "ලලිත කලාව", meaning: "fine arts"},
                        {word: "භෞතික විද්‍යාව", meaning: "physics"}, {word: "රසායන විද්‍යාව", meaning: "chemistry"},
                        {word: "ජීව විද්‍යාව", meaning: "biology"}, {word: "ගණිතය", meaning: "mathematics"},
                        {word: "භූගෝල විද්‍යාව", meaning: "geography"}, {word: "දේශපාලනය", meaning: "politics"}
                    ]
                }
            },
            "al": {
                label: "A/L උසස් පෙළ",
                words: {
                    academic: [
                        {word: "විචාරය", meaning: "criticism"}, {word: "පර්යේෂණය", meaning: "research"},
                        {word: "උපකල්පනය", meaning: "hypothesis"}, {word: "නිගමනය", meaning: "conclusion"},
                        {word: "සාක්ෂි", meaning: "evidence"}, {word: "තර්කය", meaning: "argument"},
                        {word: "සංශ්ලේෂණය", meaning: "synthesis"}, {word: "විශ්ලේෂණය", meaning: "analysis"}
                    ]
                }
            }
        }
    }
};

// ========================================
// EMOJI PICTURE BANK (for picture questions)
// ========================================
const PICTURE_BANK = {
    animals: {cat: "🐱", dog: "🐶", bird: "🐦", fish: "🐟", cow: "🐄", hen: "🐔", pig: "🐷", rat: "🐀", ant: "🐜", bee: "🐝", fox: "🦊", bat: "🦇", owl: "🦉", frog: "🐸", duck: "🦆", goat: "🐐", lion: "🦁", bear: "🐻", deer: "🦌", wolf: "🐺", horse: "🐴", sheep: "🐑", monkey: "🐵", rabbit: "🐰", turtle: "🐢", snake: "🐍", tiger: "🐯", mouse: "🐭", eagle: "🦅", whale: "🐳", elephant: "🐘"},
    food: {apple: "🍎", banana: "🍌", bread: "🍞", cake: "🎂", rice: "🍚", egg: "🥚", milk: "🥛", cheese: "🧀", candy: "🍬", cookie: "🍪", juice: "🧃", soup: "🍲", meat: "🍖", fish: "🐟", water: "💧", tea: "🍵"},
    nature: {sun: "☀️", moon: "🌙", star: "⭐", tree: "🌳", flower: "🌸", rain: "🌧️", cloud: "☁️", river: "🏞️", sea: "🌊", mountain: "🏔️", leaf: "🍃", wind: "💨"},
    objects: {book: "📖", pen: "🖊️", bag: "🎒", ball: "⚽", cup: "☕", chair: "🪑", clock: "🕐", lamp: "💡", toy: "🧸", bed: "🛏️", spoon: "🥄"},
    places: {school: "🏫", hospital: "🏥", park: "🏞️", beach: "🏖️", library: "📚", zoo: "🦁", church: "⛪", temple: "🛕", market: "🏪", farm: "🌾", home: "🏠"}
};

// Building assets for world builder
const BUILDING_EMOJIS = {
    hut: "🛖", house: "🏠", bigHouse: "🏡", school: "🏫", shop: "🏪",
    park: "🏞️", library: "📚", hospital: "🏥", church: "⛪", temple: "🛕",
    factory: "🏭", stadium: "🏟️", castle: "🏰", palace: "🏯", monument: "🗽",
    garden: "🌷", fountain: "⛲", bridge: "🌉", tower: "🗼", city: "🌆"
};

// Grade tier mapping for levels
const LEVEL_GRADE_MAP = [
    {minLevel: 1, maxLevel: 20, grade: "grade1-3"},
    {minLevel: 21, maxLevel: 40, grade: "grade4-5"},
    {minLevel: 41, maxLevel: 60, grade: "grade6-9"},
    {minLevel: 61, maxLevel: 80, grade: "grade10-ol"},
    {minLevel: 81, maxLevel: 100, grade: "al"}
];

// Building unlock progression
const BUILDING_PROGRESSION = [
    {level: 1, type: "hut", name: "Small Hut", cost: 0},
    {level: 3, type: "garden", name: "Garden", cost: 50},
    {level: 5, type: "bigHouse", name: "Big House", cost: 80},
    {level: 10, type: "house", name: "House", cost: 150},
    {level: 15, type: "park", name: "Park", cost: 250},
    {level: 20, type: "fountain", name: "Fountain", cost: 300},
    {level: 25, type: "shop", name: "Shop", cost: 400},
    {level: 30, type: "library", name: "Library", cost: 500},
    {level: 35, type: "temple", name: "Temple", cost: 600},
    {level: 40, type: "school", name: "School", cost: 700},
    {level: 45, type: "hospital", name: "Hospital", cost: 800},
    {level: 50, type: "church", name: "Church", cost: 900},
    {level: 55, type: "bridge", name: "Bridge", cost: 1000},
    {level: 60, type: "factory", name: "Village", cost: 1200},
    {level: 65, type: "stadium", name: "Stadium", cost: 1400},
    {level: 70, type: "tower", name: "Watch Tower", cost: 1600},
    {level: 75, type: "castle", name: "Castle", cost: 1800},
    {level: 80, type: "palace", name: "Town", cost: 2000},
    {level: 90, type: "monument", name: "Monument", cost: 2500},
    {level: 100, type: "city", name: "Empire City!", cost: 3000}
];

// Achievement definitions
const ACHIEVEMENTS = [
    {id: "first_level", name: "First Steps", desc: "Complete your first level", icon: "🎯", condition: (s) => s.levelsCompleted >= 1},
    {id: "ten_levels", name: "Explorer", desc: "Complete 10 levels", icon: "🗺️", condition: (s) => s.levelsCompleted >= 10},
    {id: "twenty_levels", name: "Village Builder", desc: "Complete 20 levels", icon: "🏘️", condition: (s) => s.levelsCompleted >= 20},
    {id: "fifty_levels", name: "Town Architect", desc: "Complete 50 levels", icon: "🏗️", condition: (s) => s.levelsCompleted >= 50},
    {id: "hundred_levels", name: "Empire Ruler", desc: "Complete all 100 levels", icon: "👑", condition: (s) => s.levelsCompleted >= 100},
    {id: "perfect_score", name: "Perfect!", desc: "Get 10/10 on a level", icon: "💯", condition: (s) => s.perfectLevels >= 1},
    {id: "ten_perfect", name: "Genius", desc: "Get 10 perfect scores", icon: "🧠", condition: (s) => s.perfectLevels >= 10},
    {id: "streak_5", name: "On Fire!", desc: "5 correct answers in a row", icon: "🔥", condition: (s) => s.bestStreak >= 5},
    {id: "streak_10", name: "Unstoppable", desc: "10 correct answers in a row", icon: "⚡", condition: (s) => s.bestStreak >= 10},
    {id: "speed_demon", name: "Speed Demon", desc: "Answer 5 questions in under 3 seconds each", icon: "💨", condition: (s) => s.fastAnswers >= 5},
    {id: "polyglot", name: "Polyglot", desc: "Play in all 3 languages", icon: "🌍", condition: (s) => s.languagesPlayed >= 3},
    {id: "coin_collector", name: "Rich!", desc: "Earn 1000 coins", icon: "💰", condition: (s) => s.totalCoins >= 1000},
    {id: "daily_player", name: "Dedicated", desc: "Complete 5 daily challenges", icon: "📅", condition: (s) => s.dailyChallenges >= 5},
    {id: "builder", name: "Master Builder", desc: "Build 10 structures", icon: "🏗️", condition: (s) => s.buildingsBuilt >= 10},
    {id: "star_collector", name: "Star Collector", desc: "Earn 50 stars", icon: "⭐", condition: (s) => s.totalStars >= 50}
];

// Daily challenge types
const DAILY_CHALLENGE_TYPES = [
    {type: "speed", name: "Speed Round", desc: "Answer 10 questions in 60 seconds!", timeLimit: 60},
    {type: "perfect", name: "Perfect Score", desc: "Get all 10 questions correct!", timeLimit: null},
    {type: "mixed", name: "Language Mix", desc: "Questions from all 3 languages!", timeLimit: 120},
    {type: "hard", name: "Challenge Mode", desc: "Extra hard questions!", timeLimit: 90},
    {type: "streak", name: "Streak Master", desc: "Keep your streak alive! One wrong answer ends it.", timeLimit: null}
];

// Weekly quiz challenge types
const WEEKLY_QUIZ_TYPES = [
    {type: "vocab_rush", name: "Vocabulary Rush", desc: "50 vocabulary questions in 5 minutes!", questions: 50, timeLimit: 300},
    {type: "grammar_gauntlet", name: "Grammar Gauntlet", desc: "30 grammar questions — how many can you get?", questions: 30, timeLimit: null},
    {type: "translation_trial", name: "Translation Trial", desc: "Translate 20 words across all languages!", questions: 20, timeLimit: 180},
    {type: "mixed_marathon", name: "Mixed Marathon", desc: "40 questions from all types and languages!", questions: 40, timeLimit: 360},
    {type: "listening_challenge", name: "Listening Challenge", desc: "20 listening questions — sharpen your ears!", questions: 20, timeLimit: 240}
];

// Export for use by other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { LANG_DATA, PICTURE_BANK, BUILDING_EMOJIS, LEVEL_GRADE_MAP, BUILDING_PROGRESSION, ACHIEVEMENTS, DAILY_CHALLENGE_TYPES, WEEKLY_QUIZ_TYPES };
}
