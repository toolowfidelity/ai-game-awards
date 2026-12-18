const projects = [
  {
    "slug": "genesis-infinity-engine",
    "title": "Genesis Infinity Engine",
    "studio": "Arsenii Yurkov",
    "url": "",
    "cover": "giecard.jpg",
    "credit": "https://unsplash.com/photos/sE0obNCCg1c",
    "hero": "gie.jpg",
    "gallery": [],
    "text": {
      "ru": {
        "description": "Genesis Infinity Engine описывает мир через взаимосвязанные правила. По общему seed и координатам X и Z движок вычисляет климат и рельеф, затем выбирает биом. Потенциально бесконечное пространство можно исследовать по частям, без предварительной сборки всей карты.",
        "features": "Детерминированный атлас, тепловые карты, инспектор, анализ биомов и структурированные рецепты по правилам.",
        "innovation": "Сейчас объекты подбираются по правилам. В проектируемой архитектуре модель предложит растения, природные объекты, постройки и ресурсы. Проверка ограничений свяжет её предложения с законами конкретного биома."
      },
      "en": {
        "description": "Genesis Infinity Engine computes terrain and climate from a shared seed and global X and Z coordinates, then resolves a biome. A potentially infinite world can be explored one region at a time without baking the entire map.",
        "features": "Deterministic atlas, heat maps, coordinate inspector, biome analysis and structured rule-based recipes.",
        "innovation": "Rules select objects today. The proposed model will suggest vegetation, natural features, structures and resources. Validation will check each proposal against the constraints of its biome."
      },
      "fr": {
        "description": "À partir d’une graine et des coordonnées X et Z, Genesis Infinity Engine calcule le climat et le relief puis détermine le biome. Un espace potentiellement infini se découvre région par région sans précalculer la carte.",
        "features": "Atlas déterministe, cartes thermiques, inspection, analyse des biomes et recettes à base de règles.",
        "innovation": "Des règles choisissent les objets. À terme, un modèle proposera végétation, éléments naturels, structures et ressources sous le contrôle des contraintes du biome."
      },
      "es": {
        "description": "Genesis Infinity Engine calcula el clima y el relieve a partir de la semilla y las coordenadas X y Z. Después elige el bioma. Un mundo potencialmente infinito se explora por regiones sin calcular todo el mapa.",
        "features": "Atlas determinista, mapas de calor, inspector, análisis de biomas y recetas basadas en reglas.",
        "innovation": "Hoy se usan reglas. El modelo previsto propondrá vegetación, elementos naturales, estructuras y recursos sujetos a las restricciones del bioma."
      },
      "de": {
        "description": "Genesis Infinity Engine berechnet Klima und Gelände aus Seed und globalen X- und Z-Koordinaten und bestimmt das Biom. Eine potenziell endlose Welt lässt sich abschnittsweise erkunden, ohne die ganze Karte vorzuberechnen.",
        "features": "Deterministischer Atlas, Wärmekarten, Inspektor, Biomanalyse und regelbasierte Rezepte.",
        "innovation": "Heute wählen Regeln die Objekte aus. Das geplante Modell soll Pflanzen, Naturobjekte, Bauten und Ressourcen vorschlagen. Die Prüfung folgt den Vorgaben des Bioms."
      },
      "uk": {
        "description": "За спільним seed і координатами X та Z Genesis Infinity Engine обчислює клімат і рельєф, а потім визначає біом. Потенційно нескінченний світ можна досліджувати частинами без попередньої генерації всієї мапи.",
        "features": "Детермінований атлас, теплові мапи, інспектор, аналіз біомів та рецепти за правилами.",
        "innovation": "Зараз об’єкти добирають правила. Запланована модель пропонуватиме рослини, природні об’єкти, споруди й ресурси. Система перевірятиме відповідність обмеженням біому."
      },
      "pl": {
        "description": "Genesis Infinity Engine oblicza klimat i teren na podstawie ziarna i współrzędnych X i Z, po czym wybiera biom. Potencjalnie nieskończony świat można odkrywać etapami bez obliczania całej mapy.",
        "features": "Deterministyczny atlas, mapy cieplne, inspektor, analiza biomów i receptury oparte na regułach.",
        "innovation": "Dziś obiekty wybierają reguły. Planowany model zaproponuje rośliny, elementy naturalne, budowle i zasoby. Walidacja sprawdzi zgodność z wymogami biomu."
      },
      "ja": {
        "description": "Genesis Infinity Engineは共通のシードとX・Z座標から気候と地形を計算し、バイオームを選びます。地図全体を用意せず、広がり続ける世界を地域ごとに探索できます。",
        "features": "決定論的な地図、ヒートマップ、座標調査、バイオーム分析、ルールによる配置案。",
        "innovation": "現在はルールで配置物を選びます。将来はモデルが植物、自然物、建造物、資源を提案し、各バイオームの制約に照らして検証します。"
      }
    },
    "nominations": [
      "Innovation in Game Technology",
      "Technical Game Design",
      "Procedural Generation",
      "Artificial Intelligence in Gaming",
      "Experimental Game Systems"
    ],
    "demoVotes": 213846
  },
  {
    "slug": "genie-3",
    "title": "Genie 3",
    "studio": "Google DeepMind",
    "url": "https://deepmind.google/blog/genie-3-a-new-frontier-for-world-models/",
    "cover": "p1.jpg",
    "credit": "https://lh3.googleusercontent.com/BirHhzrtzHQtXvNG0dXcj9QFA7vGUNWQYbeQiMiY7RL8a7-xGrLDGybf9YZZ1nML7lRVZh4KYARz0PFO8xBAfe7FAatH6xVlRnakHtnESHlpzEBTEA=w1440-h810-n-nu",
    "hero": "p1.jpg",
    "gallery": [
      [
        "g1x0.jpg",
        "https://lh3.googleusercontent.com/mqzat7VkvKPSmjGZJgfgeK10HHg0w_9_UktqhR_YrpPEhme5G2VJKCqFNasBu-wEmOS_vNbpbE0uRGVzFQUkUNJoHVcTDPmJre-jByG6gkGTHbDk=w1440"
      ],
      [
        "g1x1.jpg",
        "https://lh3.googleusercontent.com/cZoNo9iSxNXrzUDTQUuy84upr6YnjHF1XaysuhkUG9X8LwCzKI3KX4scd0Y779NBBi7ffpkTbTaKqPZ_07Wto_0VaqjF8gmwNAwTSk3eLOtX8PCn=w1440"
      ]
    ],
    "text": {
      "ru": {
        "description": "По текстовому запросу Genie 3 создаёт интерактивное окружение. Игрок может свернуть с дороги или осмотреться, а модель в реальном времени достраивает картину с учётом его движений. В исследовательской версии последовательность событий сохраняется несколько минут.",
        "features": "Текстовые запросы, навигация в реальном времени",
        "innovation": "Сцена меняется вслед за действиями игрока и сохраняет детали, когда он оглядывается."
      },
      "en": {
        "description": "Genie 3 turns a text prompt into a world you can explore in real time.",
        "features": "Text prompts, interactive navigation",
        "innovation": "The scene responds to movement and retains details when you turn back."
      },
      "fr": {
        "description": "Genie 3 transforme une consigne écrite en monde à explorer en temps réel.",
        "features": "Texte, navigation interactive",
        "innovation": "Le décor réagit aux mouvements et conserve des détails quand on se retourne."
      },
      "es": {
        "description": "Genie 3 convierte un texto en un mundo que se puede explorar en tiempo real.",
        "features": "Texto, navegación interactiva",
        "innovation": "El entorno responde al movimiento y conserva detalles al volver la vista."
      },
      "de": {
        "description": "Genie 3 macht aus einem Text eine in Echtzeit erkundbare Welt.",
        "features": "Texteingabe, freie Bewegung",
        "innovation": "Die Szene reagiert auf Bewegungen und behält beim Zurückblicken Details bei."
      },
      "uk": {
        "description": "Genie 3 перетворює текстовий запит на світ, який можна досліджувати в реальному часі.",
        "features": "Текстові запити, вільна навігація",
        "innovation": "Оточення реагує на рухи й зберігає деталі, коли гравець озирається."
      },
      "pl": {
        "description": "Genie 3 zmienia tekst w świat, który można zwiedzać w czasie rzeczywistym.",
        "features": "Polecenia tekstowe, swobodny ruch",
        "innovation": "Otoczenie reaguje na ruch i zachowuje szczegóły, gdy gracz się odwraca."
      },
      "ja": {
        "description": "Genie 3は文章からリアルタイムで探索できる世界を作ります。",
        "features": "テキスト入力、自由な移動",
        "innovation": "移動に応じて風景が変化し、振り返ったときにも細部が保たれます。"
      }
    },
    "demoVotes": 284197
  },
  {
    "slug": "muse",
    "title": "Muse",
    "studio": "Microsoft Research / Ninja Theory",
    "url": "https://www.microsoft.com/en-us/research/blog/introducing-muse-our-first-generative-ai-model-designed-for-gameplay-ideation/",
    "cover": "p2.jpg",
    "credit": "https://www.microsoft.com/en-us/research/wp-content/uploads/2025/02/WHAM-TWLIFB-1200x627-1.jpg",
    "hero": "p2.jpg",
    "gallery": [
      [
        "g2x0.gif",
        "https://www.microsoft.com/en-us/research/wp-content/uploads/2025/02/wham_gen_1.gif"
      ],
      [
        "g2x1.gif",
        "https://www.microsoft.com/en-us/research/wp-content/uploads/2025/02/wham_gen_7.gif"
      ]
    ],
    "text": {
      "ru": {
        "description": "Модель обучали на записях матчей Bleeding Edge, сопоставляя кадры с нажатиями на контроллер. Она может продолжить короткий игровой эпизод и показать, как разные действия меняют происходящее на экране. Так разработчики могут проверять идеи для игровых ситуаций.",
        "features": "Генерация кадров и команд контроллера",
        "innovation": "Дизайнер может изменить начало сцены и сравнить несколько вариантов её продолжения."
      },
      "en": {
        "description": "Muse learns from Bleeding Edge matches to predict how a game sequence might unfold.",
        "features": "Frame generation, controller input",
        "innovation": "Designers can edit a starting frame and compare different continuations."
      },
      "fr": {
        "description": "Muse apprend à prolonger une séquence de jeu à partir de parties de Bleeding Edge.",
        "features": "Génération d’images, commandes",
        "innovation": "Les concepteurs peuvent modifier la première image et comparer plusieurs suites."
      },
      "es": {
        "description": "Muse aprende de partidas de Bleeding Edge a prolongar secuencias de juego.",
        "features": "Generación de imágenes, controles",
        "innovation": "Los diseñadores pueden editar el fotograma inicial y comparar varias continuaciones."
      },
      "de": {
        "description": "Muse lernt aus Partien von Bleeding Edge, Spielsequenzen fortzusetzen.",
        "features": "Bildgenerierung, Controller-Eingaben",
        "innovation": "Designer können das Startbild ändern und verschiedene Fortsetzungen vergleichen."
      },
      "uk": {
        "description": "Muse вчиться продовжувати ігрові епізоди на записах матчів Bleeding Edge.",
        "features": "Генерація кадрів, команди контролера",
        "innovation": "Дизайнери можуть змінити початковий кадр і порівняти різні продовження."
      },
      "pl": {
        "description": "Muse uczy się kontynuować sekwencje gry na podstawie meczów Bleeding Edge.",
        "features": "Generowanie klatek, sterowanie",
        "innovation": "Projektanci mogą zmieniać pierwszą klatkę i porównywać różne wersje dalszej akcji."
      },
      "ja": {
        "description": "Museは『Bleeding Edge』の対戦記録からプレイの続きを学習します。",
        "features": "映像生成、コントローラー入力",
        "innovation": "最初の映像を変更し、複数の展開を比較できます。"
      }
    },
    "demoVotes": 167584
  },
  {
    "slug": "pubg-ally",
    "title": "PUBG Ally",
    "studio": "KRAFTON / NVIDIA",
    "url": "https://developer.nvidia.com/blog/how-krafton-built-pubg-ally-a-co-playable-character-powered-by-nvidia-ace/",
    "cover": "p3.webp",
    "credit": "https://developer-blogs.nvidia.com/wp-content/uploads/2026/06/image1-14.webp",
    "hero": "p3.webp",
    "gallery": [
      [
        "g3x0.jpg",
        "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/578080/c16e2f2d122cae77a1cbaca19263df0f2d2214fa/ss_c16e2f2d122cae77a1cbaca19263df0f2d2214fa.1920x1080.jpg?t=1796284799"
      ],
      [
        "g3x1.jpg",
        "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/578080/aa1c51a9b45c88e770b443d8d3cd28f3024b0760/ss_aa1c51a9b45c88e770b443d8d3cd28f3024b0760.1920x1080.jpg?t=1796284799"
      ],
      [
        "g3x2.jpg",
        "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/578080/bf9b3de5896d4ec7ef9531938b26946cded81fdf/ss_bf9b3de5896d4ec7ef9531938b26946cded81fdf.1920x1080.jpg?t=1796284799"
      ]
    ],
    "text": {
      "ru": {
        "description": "Виртуальный напарник в PUBG связывает голосовые команды с обстановкой матча. Например, на просьбу найти снаряжение он может отреагировать и репликой, и действием в игровом мире. За обработку речи и принятие решений отвечают компоненты NVIDIA ACE.",
        "features": "Распознавание речи, анализ обстановки",
        "innovation": "Одна голосовая просьба запускает и диалог, и действия напарника в матче."
      },
      "en": {
        "description": "PUBG Ally is a virtual squadmate that responds to spoken requests during a match.",
        "features": "Speech recognition, situational awareness",
        "innovation": "A request can produce both a spoken reply and an action on the battlefield."
      },
      "fr": {
        "description": "Cet équipier virtuel répond aux demandes orales pendant une partie de PUBG.",
        "features": "Reconnaissance vocale, analyse tactique",
        "innovation": "Une demande peut déclencher une réponse orale et une action sur le terrain."
      },
      "es": {
        "description": "Este compañero virtual responde a peticiones de voz durante las partidas de PUBG.",
        "features": "Reconocimiento de voz, análisis táctico",
        "innovation": "Una petición puede provocar una respuesta verbal y una acción en el campo de batalla."
      },
      "de": {
        "description": "Dieser virtuelle Teamkollege reagiert während einer PUBG-Partie auf Zurufe.",
        "features": "Spracherkennung, Lageanalyse",
        "innovation": "Eine Bitte kann eine gesprochene Antwort und eine Aktion im Spiel auslösen."
      },
      "uk": {
        "description": "Віртуальний напарник виконує голосові прохання під час матчу PUBG.",
        "features": "Розпізнавання мовлення, аналіз ситуації",
        "innovation": "Одне прохання може викликати і словесну відповідь, і дію на полі бою."
      },
      "pl": {
        "description": "Wirtualny partner reaguje na prośby głosowe podczas meczu PUBG.",
        "features": "Rozpoznawanie mowy, analiza sytuacji",
        "innovation": "Jedna prośba może wywołać odpowiedź słowną i działanie na polu walki."
      },
      "ja": {
        "description": "PUBGの試合中に音声で頼み事ができる仮想の仲間です。",
        "features": "音声認識、状況判断",
        "innovation": "一度の呼びかけに言葉と戦場での行動の両方で応えます。"
      }
    },
    "demoVotes": 256739
  },
  {
    "slug": "neo-npc",
    "title": "NEO NPC",
    "studio": "Ubisoft",
    "url": "https://news.ubisoft.com/en-us/article/5qXdxhshJBXoanFZApdG3L/how-ubisofts-new-generative-ai-prototype-changes-the-narrative-for-npcs",
    "cover": "p4.jpg",
    "credit": "https://staticctf.ubisoft.com/J3yJr34U2pZ2Ieem48Dwy9uqj5PNUQTn/3NWrkKkT1Bxy1f7VUsyH2q/30eb696cebe4ff5ce9efffd52ec303b1/UN-Ubisoft-New-Generative-AI-Prototype-960x540.jpg",
    "hero": "p4.jpg",
    "gallery": [
      [
        "g4x0.jpg",
        "https://staticctf.ubisoft.com/J3yJr34U2pZ2Ieem48Dwy9uqj5PNUQTn/5YjyPWTGZPRE461Kr9hTZr/21e9b8c77c2cc888df77f7bfd7011a72/UN_Bloom_Drone_960x540.jpg"
      ],
      [
        "g4x1.jpg",
        "https://staticctf.ubisoft.com/J3yJr34U2pZ2Ieem48Dwy9uqj5PNUQTn/1IOfWEG0HhWFFZqPIVY2Oc/794488604f6b32e254414e9cf291416d/UN_Bloom_Welcome_960x540.jpg"
      ]
    ],
    "text": {
      "ru": {
        "description": "В эксперименте Ubisoft сценаристы заранее определяют биографию, характер и круг знаний персонажа. Игрок разговаривает с ним своими словами. В одной из сцен нужно завоевать доверие участника Сопротивления, чтобы тот поделился информацией.",
        "features": "Свободный диалог, память о персонаже",
        "innovation": "Сценарист задаёт границы знаний героя, а игрок сам выбирает слова, чтобы добиться доверия."
      },
      "en": {
        "description": "Ubisoft’s prototype lets players talk freely to members of the Resistance.",
        "features": "Open dialogue, character knowledge",
        "innovation": "Writers define what a character knows. Players choose how to earn their trust."
      },
      "fr": {
        "description": "Dans ce prototype d’Ubisoft, on parle librement avec des résistants.",
        "features": "Dialogue libre, connaissances du personnage",
        "innovation": "Les scénaristes fixent ce que sait le personnage. À chacun de gagner sa confiance."
      },
      "es": {
        "description": "El prototipo de Ubisoft permite hablar libremente con miembros de la Resistencia.",
        "features": "Diálogo libre, conocimiento del personaje",
        "innovation": "Los guionistas definen lo que sabe el personaje y el jugador decide cómo ganarse su confianza."
      },
      "de": {
        "description": "Ubisofts Prototyp ermöglicht freie Gespräche mit Mitgliedern des Widerstands.",
        "features": "Freier Dialog, Figurenwissen",
        "innovation": "Autoren legen das Wissen der Figur fest. Spieler entscheiden, wie sie ihr Vertrauen gewinnen."
      },
      "uk": {
        "description": "Прототип Ubisoft дозволяє вільно спілкуватися з учасниками Опору.",
        "features": "Вільний діалог, знання персонажа",
        "innovation": "Сценаристи визначають, що знає герой, а гравець обирає, як здобути його довіру."
      },
      "pl": {
        "description": "Prototyp Ubisoftu pozwala swobodnie rozmawiać z członkami ruchu oporu.",
        "features": "Swobodny dialog, wiedza postaci",
        "innovation": "Scenarzyści określają wiedzę bohatera, a gracz wybiera sposób zdobycia jego zaufania."
      },
      "ja": {
        "description": "Ubisoftの試作版ではレジスタンスの仲間と自由に話せます。",
        "features": "自由対話、人物ごとの知識",
        "innovation": "脚本家が知識の範囲を決め、プレイヤーが信頼を得る方法を選びます。"
      }
    },
    "demoVotes": 183612
  },
  {
    "slug": "ai-dungeon",
    "title": "AI Dungeon",
    "studio": "Latitude",
    "url": "https://aidungeon.com/",
    "cover": "p5.jpg",
    "credit": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1519310/capsule_616x353.jpg",
    "hero": "g5x0.jpg",
    "gallery": [
      [
        "g5x0.jpg",
        "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1519310/ss_e54e567c805674c02c523009231a5d5ccf60e88d.1920x1080.jpg?t=1709918592"
      ],
      [
        "g5x1.jpg",
        "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1519310/ss_ee95450224396e9e199c8222a92a89dfa3dcbd1d.1920x1080.jpg?t=1709918592"
      ],
      [
        "g5x2.jpg",
        "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1519310/ss_c62fba96e363127995e084b20392bb41bae9f4e8.1920x1080.jpg?t=1709918592"
      ]
    ],
    "text": {
      "ru": {
        "description": "Игрок придумывает героя, выбирает мир и пишет, что хочет сделать или сказать. ИИ играет роль рассказчика и продолжает приключение с учётом предыдущих событий. В любой момент можно изменить текст сцены и повести историю в другую сторону.",
        "features": "Текстовые команды, редактирование истории",
        "innovation": "Игрок может переписать эпизод, и рассказчик учитывает правку в следующих сценах."
      },
      "en": {
        "description": "In this text adventure, you write what your hero does and an AI narrator continues the story.",
        "features": "Free text, story editing",
        "innovation": "You can rewrite a scene and the narrator builds on your changes."
      },
      "fr": {
        "description": "Dans cette aventure textuelle, une IA raconte la suite des actions que vous écrivez.",
        "features": "Texte libre, édition du récit",
        "innovation": "Le narrateur tient compte des scènes que vous réécrivez."
      },
      "es": {
        "description": "En esta aventura escrita, una IA narra lo que ocurre tras cada acción del héroe.",
        "features": "Texto libre, edición narrativa",
        "innovation": "El narrador incorpora los cambios que haces al reescribir una escena."
      },
      "de": {
        "description": "In diesem Textabenteuer erzählt eine KI die Folgen deiner Handlungen.",
        "features": "Freitext, Bearbeitung der Geschichte",
        "innovation": "Der Erzähler berücksichtigt nachträgliche Änderungen an früheren Szenen."
      },
      "uk": {
        "description": "У текстовій пригоді ШІ розповідає про наслідки дій вашого героя.",
        "features": "Текстові команди, редагування сюжету",
        "innovation": "Оповідач враховує правки, які ви вносите в попередні сцени."
      },
      "pl": {
        "description": "W przygodzie tekstowej SI opowiada o następstwach działań bohatera.",
        "features": "Tekst, edycja fabuły",
        "innovation": "Narrator uwzględnia zmiany wprowadzone do wcześniejszych scen."
      },
      "ja": {
        "description": "主人公の行動を入力するとAIが物語の続きを語るテキストアドベンチャーです。",
        "features": "文章入力、物語の編集",
        "innovation": "過去の場面を書き直すと、その変更が続きに反映されます。"
      }
    },
    "demoVotes": 223907
  },
  {
    "slug": "alphago",
    "title": "AlphaGo",
    "studio": "Google DeepMind",
    "url": "https://deepmind.google/research/alphago/",
    "cover": "p6.png",
    "credit": "https://lh3.googleusercontent.com/Ugu5cun708FzUhaxYIRxi4vnCQM5_TkQF7M7I29Erji76cJ5Jhkxv57NbQ_Sqslsfu2IVyLHmLoxu_XiNjxZu9VcmE3PWuU87enLbkwtxdxJgnFr8AA=w1440-h810-n-nu",
    "hero": "p6.png",
    "gallery": [
      [
        "g6x0.png",
        "https://lh3.googleusercontent.com/m6ciTaSzzkztQrKGvbHg4ZdbGyXGGuCk8ZQGWjXijveXw21HHE38ocvE9bJmbWIWvjZs5IXtr0psE2DZ3HmJWLplOziHKgbT8TcZgw0iEJCkkbabIg=w1440-h810-n-nu"
      ],
      [
        "g6x1.png",
        "https://lh3.googleusercontent.com/MaZghYINlX1Z03LHvqdbv0sPisf71qiZmrwsL9eXWnC6vQfvJ7T1rY5zHeHY-9mn0TDHjwETU5FriXBD_iKSM0wuNAUWEl14A6ra7IWMn4rP4qzW0_Y=w1440-h810-n-nu"
      ]
    ],
    "text": {
      "ru": {
        "description": "В игре го программа использует одну нейросеть для отбора перспективных ходов, а другую — для оценки позиции. Поиск по дереву вариантов помогает выбрать ход. В 2016 году AlphaGo выиграла у Ли Седоля четыре партии из пяти.",
        "features": "Оценка позиции, поиск по дереву вариантов",
        "innovation": "Две сети помогают сосредоточить поиск на перспективных ходах даже при огромном числе вариантов."
      },
      "en": {
        "description": "AlphaGo defeated Lee Sedol in four out of five games of Go in 2016.",
        "features": "Position evaluation, tree search",
        "innovation": "Two networks steer the search toward promising moves despite the vast number of choices."
      },
      "fr": {
        "description": "AlphaGo a remporté quatre parties de go sur cinq face à Lee Sedol en 2016.",
        "features": "Évaluation des positions, recherche arborescente",
        "innovation": "Deux réseaux orientent la recherche vers les coups prometteurs."
      },
      "es": {
        "description": "AlphaGo ganó cuatro de cinco partidas de go contra Lee Sedol en 2016.",
        "features": "Evaluación de posiciones, búsqueda en árbol",
        "innovation": "Dos redes orientan la búsqueda hacia las jugadas más prometedoras."
      },
      "de": {
        "description": "AlphaGo gewann 2016 vier von fünf Go-Partien gegen Lee Sedol.",
        "features": "Stellungsbewertung, Baumsuche",
        "innovation": "Zwei Netze lenken die Suche auf besonders aussichtsreiche Züge."
      },
      "uk": {
        "description": "У 2016 році AlphaGo виграла чотири з п’яти партій у ґо проти Лі Седоля.",
        "features": "Оцінка позицій, пошук у дереві варіантів",
        "innovation": "Дві мережі спрямовують пошук на перспективні ходи."
      },
      "pl": {
        "description": "W 2016 roku AlphaGo wygrało cztery z pięciu partii go z Lee Sedolem.",
        "features": "Ocena pozycji, przeszukiwanie drzewa",
        "innovation": "Dwie sieci kierują wyszukiwanie ku obiecującym ruchom."
      },
      "ja": {
        "description": "AlphaGoは2016年に囲碁の李世乭九段に4勝1敗で勝利しました。",
        "features": "局面評価、木探索",
        "innovation": "二つのネットワークが膨大な候補から有望な着手に探索を絞ります。"
      }
    },
    "demoVotes": 310825
  },
  {
    "slug": "sima-2",
    "title": "SIMA 2",
    "studio": "Google DeepMind",
    "url": "https://deepmind.google/blog/sima-2-an-agent-that-plays-reasons-and-learns-with-you-in-virtual-3d-worlds/",
    "cover": "p7.jpg",
    "credit": "https://lh3.googleusercontent.com/oqE253tRR_rEr401Wac7gVZfmQaaq6KNOq2G0eCmUh8IrSqvcs3miosBnxv5_kW72pUCt1v6CCkT_CVOz1WX3C0aU-yEQVglpr-JpVbkVxpBAS79=w1440-h810-n-nu",
    "hero": "p7.jpg",
    "gallery": [
      [
        "g7x0.png",
        "https://lh3.googleusercontent.com/UsqTitVvxI5r3_oOUWFvWbJl9Wy-1Z8zhZOOZvt553hZ4Kx1ZvQfJs-OXL9ingzdu3LkG2B-1NMfcUTD0j9CfF3CHJsleG0O_9P3fJctY40IkeyV=w1440-h810-n-nu"
      ],
      [
        "g7x1.png",
        "https://lh3.googleusercontent.com/KwuGClFlsydWIS2azo2WjBWkMY-Hm3geOZAad00wP-CMtmWQa8DlpmqOMvXC6QKiPnEUBgtToVWnJ9rzz0O7dTcaVFhYOSggEugNVJBWVgc1hegDfg=w1440"
      ]
    ],
    "text": {
      "ru": {
        "description": "Исследовательский агент получает задачу на обычном языке, наблюдает за экраном и управляет персонажем через клавиатуру и мышь. Модель Gemini помогает разбить поручение на действия и объяснить игроку, что агент собирается делать в трёхмерном мире.",
        "features": "Инструкции на обычном языке, управление с клавиатуры",
        "innovation": "Один агент переносит навыки между играми и объясняет план действий."
      },
      "en": {
        "description": "This Gemini agent follows instructions in several 3D games using the screen, keyboard and mouse.",
        "features": "Language instructions, game controls",
        "innovation": "It transfers skills between games and can explain its plan."
      },
      "fr": {
        "description": "Cet agent fondé sur Gemini suit des consignes dans plusieurs jeux en 3D.",
        "features": "Langage naturel, clavier et souris",
        "innovation": "Il réutilise ses compétences entre les jeux et explique son plan."
      },
      "es": {
        "description": "Este agente basado en Gemini sigue instrucciones en varios juegos 3D.",
        "features": "Lenguaje natural, teclado y ratón",
        "innovation": "Transfiere habilidades entre juegos y explica su plan."
      },
      "de": {
        "description": "Dieser Gemini-Agent führt Aufträge in mehreren 3D-Spielen aus.",
        "features": "Sprachanweisungen, Tastatur und Maus",
        "innovation": "Er überträgt Fähigkeiten auf andere Spiele und erklärt seinen Plan."
      },
      "uk": {
        "description": "Агент на основі Gemini виконує доручення в кількох тривимірних іграх.",
        "features": "Мовні інструкції, клавіатура й миша",
        "innovation": "Переносить навички між іграми та пояснює свій план."
      },
      "pl": {
        "description": "Agent oparty na Gemini wykonuje polecenia w kilku grach 3D.",
        "features": "Język naturalny, klawiatura i mysz",
        "innovation": "Przenosi umiejętności między grami i wyjaśnia swój plan."
      },
      "ja": {
        "description": "Geminiを使い、複数の3Dゲームで指示を実行するエージェントです。",
        "features": "自然言語、キーボードとマウス",
        "innovation": "別のゲームにも技能を応用し、行動計画を説明できます。"
      }
    },
    "demoVotes": 178634
  },
  {
    "slug": "capture-the-flag",
    "title": "Capture the Flag",
    "studio": "Google DeepMind",
    "url": "https://deepmind.google/blog/capture-the-flag-the-emergence-of-complex-cooperative-agents/",
    "cover": "p8.jpg",
    "credit": "https://lh3.googleusercontent.com/VQE3Fv2G_9fiNRvO00s-SlL2xzChnWy5TJs_mWS8AGg_0Eptp_xKGDQvc3fxVbj6x_8A5hPxokAhxPQXpj1ErpDpdYTZ7zw9j3P4BsX-5Xm3y_qvhw=w1440-h810-n-nu",
    "hero": "p8.jpg",
    "gallery": [
      [
        "g8x0.gif",
        "https://storage.googleapis.com/gdm-deepmind-com-prod-public/media/original_images/622724d86793159dd36203c6_CTF2001.gif"
      ],
      [
        "g8x1.jpg",
        "https://lh3.googleusercontent.com/5PHNViS_pfp2_Hi4IknNq1CXEVZZVM9GUqLWBwK7Eghos_rROM9YOPnPGl6biUFFmsV1ZyeuEHmSth-3m1Sp6FSNqBwHCK5WKfLR9wCMV6-hguVX=w1440"
      ]
    ],
    "text": {
      "ru": {
        "description": "В командном режиме Quake III Arena агенты FTW учились захватывать чужой флаг и защищать свой на меняющихся картах. В ходе тренировок они самостоятельно освоили разные тактики, в том числе сопровождение товарища, который несёт флаг.",
        "features": "Командная награда, обучение на меняющихся картах",
        "innovation": "Разделение ролей возникает без заранее заданных инструкций для защитников и атакующих."
      },
      "en": {
        "description": "Teams of agents learn to steal and defend flags on changing Quake III Arena maps.",
        "features": "Team rewards, procedural maps",
        "innovation": "Players learn to escort the flag carrier without predefined roles."
      },
      "fr": {
        "description": "Des équipes apprennent à capturer le drapeau adverse dans Quake III Arena.",
        "features": "Récompenses collectives, cartes variables",
        "innovation": "Les agents apprennent à escorter le porteur sans attribution préalable des rôles."
      },
      "es": {
        "description": "Dos equipos aprenden a capturar la bandera rival en Quake III Arena.",
        "features": "Recompensas colectivas, mapas variables",
        "innovation": "Aprenden a escoltar al portador sin tener funciones asignadas."
      },
      "de": {
        "description": "Teams lernen in Quake III Arena, die gegnerische Flagge zu erobern.",
        "features": "Teambelohnungen, wechselnde Karten",
        "innovation": "Die Agenten lernen ohne feste Rollen, den Flaggenträger zu begleiten."
      },
      "uk": {
        "description": "Команди вчаться захоплювати чужий прапор у Quake III Arena.",
        "features": "Командна винагорода, змінні мапи",
        "innovation": "Агенти вчаться супроводжувати прапороносця без наперед визначених ролей."
      },
      "pl": {
        "description": "Drużyny uczą się zdobywać flagę przeciwnika w Quake III Arena.",
        "features": "Nagrody zespołowe, zmienne mapy",
        "innovation": "Agenci uczą się eskortować gracza z flagą bez przypisanych ról."
      },
      "ja": {
        "description": "『Quake III Arena』で敵の旗を奪う方法をチームで学びます。",
        "features": "チーム報酬、変化するマップ",
        "innovation": "役割を指定しなくても旗を持つ仲間を護衛するようになります。"
      }
    },
    "demoVotes": 132076
  },
  {
    "slug": "alphastar",
    "title": "AlphaStar",
    "studio": "Google DeepMind",
    "url": "https://deepmind.google/blog/alphastar-mastering-the-real-time-strategy-game-starcraft-ii/",
    "cover": "p9.jpg",
    "credit": "https://lh3.googleusercontent.com/OhYgzlmP3mc64So5U6U-nJSSzCHEtKamnG_xOue4ASgsCODCmEgCxSeZaTpH98CoCOFWL1N5hJSti427v6O2mvprDoqydGMcxcqNbIQ9ImCcrlKvAqg=w1440",
    "hero": "p9.jpg",
    "gallery": [
      [
        "g9x0.jpg",
        "https://lh3.googleusercontent.com/5lmq3iuqsSMKqkAFmW0sFvOPTB7TqsdLy10RdxZktktFX2EhXnUlrTLdjVyishfvg-HJWBs-YdGwmOM3TzpKted4YU8J_JnDxiq-QjL-M156a5b1hA=w1440-h810-n-nu"
      ],
      [
        "g9x1.jpg",
        "https://lh3.googleusercontent.com/5D7zdXHxQEMu3FdiVcUxb9005LarwHcSyEWRkWAFMmPWybLu9xAWA0c4amAEmsGwdbh1iLG23qAE-KOCg5BcmlhDPdFZUHWFYLrrNkeYpgnqqbPUUQ=w1440"
      ]
    ],
    "text": {
      "ru": {
        "description": "В StarCraft II агент одновременно управляет экономикой базы, разведкой и боевыми отрядами. После знакомства с повторами человеческих матчей разные версии AlphaStar играли друг против друга в тренировочной лиге, где возникали новые стратегии и ответы на них.",
        "features": "Обучение на повторах, тренировочная лига",
        "innovation": "Агенты встречаются с соперниками разных стилей и находят ответы на редкие стратегии."
      },
      "en": {
        "description": "AlphaStar manages scouting, combat and the economy in StarCraft II.",
        "features": "Replay analysis, league training",
        "innovation": "Competing against different styles helps agents counter unusual strategies."
      },
      "fr": {
        "description": "AlphaStar gère économie, reconnaissance et combats dans StarCraft II.",
        "features": "Analyse des parties, ligue d’entraînement",
        "innovation": "Des adversaires aux styles variés lui apprennent à contrer des stratégies rares."
      },
      "es": {
        "description": "AlphaStar controla la economía, la exploración y el combate en StarCraft II.",
        "features": "Análisis de partidas, liga de entrenamiento",
        "innovation": "La variedad de rivales permite aprender a contrarrestar estrategias poco habituales."
      },
      "de": {
        "description": "AlphaStar steuert Wirtschaft, Aufklärung und Kämpfe in StarCraft II.",
        "features": "Wiederholungsanalyse, Trainingsliga",
        "innovation": "Unterschiedliche Gegner helfen dabei, seltene Strategien zu kontern."
      },
      "uk": {
        "description": "AlphaStar керує економікою, розвідкою та боями в StarCraft II.",
        "features": "Аналіз повторів, навчальна ліга",
        "innovation": "Різні стилі суперників допомагають знаходити відповіді на рідкісні стратегії."
      },
      "pl": {
        "description": "AlphaStar kieruje gospodarką, zwiadem i walką w StarCraft II.",
        "features": "Analiza powtórek, liga treningowa",
        "innovation": "Różne style rywali uczą odpowiedzi na nietypowe strategie."
      },
      "ja": {
        "description": "AlphaStarは『StarCraft II』で資源管理、偵察、戦闘を行います。",
        "features": "リプレイ分析、訓練リーグ",
        "innovation": "多様な相手と対戦し、珍しい戦術への対処法を学びます。"
      }
    },
    "demoVotes": 243961
  },
  {
    "slug": "muzero",
    "title": "MuZero",
    "studio": "Google DeepMind",
    "url": "https://deepmind.google/blog/muzero-mastering-go-chess-shogi-and-atari-without-rules/",
    "cover": "p10.jpg",
    "credit": "https://lh3.googleusercontent.com/RzqTH5NNeZa-DjuSsVtIApNCuqjmW7nLQWFdd4Ciy8snfgdQleEDkzFf3jGnxwXvrYppcCmm8wctTuSgPpTpy9WEbd7ndPK_NF2X2N-JZ8TNhJ-WS9I=w1440-h810-n-nu",
    "hero": "p10.jpg",
    "gallery": [
      [
        "g10x0.gif",
        "https://storage.googleapis.com/gdm-deepmind-com-prod-public/media/original_images/62277f565ad61d23ae431c30_Fig202.gif"
      ],
      [
        "g10x1.gif",
        "https://storage.googleapis.com/gdm-deepmind-com-prod-public/media/original_images/62277f63a12b691d3d67ff4a_Fig203.gif"
      ]
    ],
    "text": {
      "ru": {
        "description": "Алгоритм учится планировать ходы без заранее заданной модели правил. Он прогнозирует, к каким наградам и позициям могут привести действия. Подход проверяли на шахматах, го, сёги и видеоиграх Atari.",
        "features": "Прогноз наград, планирование ходов",
        "innovation": "Для выбора действия модель предсказывает важные для решения последствия без полной симуляции экрана."
      },
      "en": {
        "description": "MuZero learns to plan in Go, chess, shogi and Atari games without a supplied rules model.",
        "features": "Reward prediction, move planning",
        "innovation": "It predicts the consequences relevant to a decision without rendering every future frame."
      },
      "fr": {
        "description": "MuZero apprend à planifier au go, aux échecs, au shogi et dans des jeux Atari.",
        "features": "Prévision des récompenses, planification",
        "innovation": "Il prédit les effets utiles à la décision sans reconstruire chaque image."
      },
      "es": {
        "description": "MuZero aprende a planificar en go, ajedrez, shogi y juegos de Atari.",
        "features": "Predicción de recompensas, planificación",
        "innovation": "Anticipa las consecuencias relevantes sin recrear cada fotograma futuro."
      },
      "de": {
        "description": "MuZero plant Züge in Go, Schach, Shogi und Atari-Spielen.",
        "features": "Belohnungsvorhersage, Planung",
        "innovation": "Das Modell sagt wichtige Folgen voraus, ohne jedes künftige Bild zu berechnen."
      },
      "uk": {
        "description": "MuZero вчиться планувати ходи в ґо, шахах, сьоґі та іграх Atari.",
        "features": "Прогноз винагород, планування",
        "innovation": "Модель передбачає важливі наслідки без відтворення кожного майбутнього кадру."
      },
      "pl": {
        "description": "MuZero uczy się planować ruchy w go, szachach, shogi i grach Atari.",
        "features": "Przewidywanie nagród, planowanie",
        "innovation": "Przewiduje istotne skutki bez odtwarzania każdej przyszłej klatki."
      },
      "ja": {
        "description": "MuZeroは囲碁、チェス、将棋、Atariのゲームで先を読む方法を学びます。",
        "features": "報酬予測、手順の計画",
        "innovation": "未来の全画面を描かず、判断に必要な結果を予測します。"
      }
    },
    "demoVotes": 150312
  },
  {
    "slug": "minecraft-vpt",
    "title": "Minecraft VPT",
    "studio": "OpenAI",
    "url": "https://openai.com/index/vpt/",
    "cover": "p11.jpg",
    "credit": "https://images.ctfassets.net/kftzwdyauwt9/ef9fc360-1a5a-4ca3-5c25b83b3564/50c07940455cc86ef84d91526d9cf3e0/vpt.jpg?w=1600&h=900&fit=fill",
    "hero": "p11.jpg",
    "gallery": [
      [
        "g11x0.png",
        "https://arxiv.org/html/2206.11795v1/assets/crafting_screenshot.png"
      ],
      [
        "g11x1.png",
        "https://arxiv.org/html/2206.11795v1/vpt_method2.png"
      ]
    ],
    "text": {
      "ru": {
        "description": "Сначала исследователи обучили модель восстанавливать нажатия клавиш и движения мыши по видеозаписи игры. С её помощью они разметили ролики Minecraft из интернета. После дополнительного обучения агент сумел пройти цепочку действий от заготовки дерева до создания алмазной кирки.",
        "features": "Анализ видео, восстановление действий",
        "innovation": "Небольшая размеченная выборка помогает превратить обычные видеозаписи в уроки управления персонажем."
      },
      "en": {
        "description": "VPT studies Minecraft videos to learn tasks such as crafting a diamond pickaxe.",
        "features": "Video analysis, action inference",
        "innovation": "A small labelled dataset turns ordinary footage into demonstrations of keyboard and mouse control."
      },
      "fr": {
        "description": "VPT apprend à fabriquer une pioche en diamant à partir de vidéos de Minecraft.",
        "features": "Analyse vidéo, déduction des actions",
        "innovation": "Un petit échantillon annoté permet de retrouver les commandes dans des vidéos ordinaires."
      },
      "es": {
        "description": "VPT aprende de vídeos de Minecraft a fabricar un pico de diamante.",
        "features": "Análisis de vídeo, inferencia de acciones",
        "innovation": "Una pequeña muestra etiquetada permite deducir los controles en vídeos sin anotar."
      },
      "de": {
        "description": "VPT lernt aus Minecraft-Videos, eine Diamantspitzhacke herzustellen.",
        "features": "Videoanalyse, Aktionserkennung",
        "innovation": "Wenige beschriftete Beispiele helfen, Eingaben aus gewöhnlichen Videos abzuleiten."
      },
      "uk": {
        "description": "VPT вчиться виготовляти діамантове кайло за відеозаписами Minecraft.",
        "features": "Аналіз відео, відновлення дій",
        "innovation": "Невелика розмічена вибірка дозволяє визначити натискання клавіш у звичайних відео."
      },
      "pl": {
        "description": "VPT uczy się tworzyć diamentowy kilof z nagrań gry Minecraft.",
        "features": "Analiza wideo, rozpoznawanie działań",
        "innovation": "Mała próbka z opisami pomaga odtworzyć użyte klawisze ze zwykłych nagrań."
      },
      "ja": {
        "description": "VPTはマインクラフトの動画からダイヤのツルハシの作り方を学びます。",
        "features": "動画分析、操作の推定",
        "innovation": "少量のラベル付きデータを使い、通常の動画からキー操作を推定します。"
      }
    },
    "demoVotes": 195624
  },
  {
    "slug": "openai-five",
    "title": "OpenAI Five",
    "studio": "OpenAI",
    "url": "https://openai.com/index/openai-five/",
    "cover": "p12.jpg",
    "credit": "https://images.ctfassets.net/kftzwdyauwt9/16faabb9-51a6-4f88-95288038cbd1/0c6fc97768e17d1c40ce86e26367128d/openai-five.jpg?w=1600&h=900&fit=fill",
    "hero": "p12.jpg",
    "gallery": [
      [
        "g12x0.webp",
        "https://images.ctfassets.net/kftzwdyauwt9/b9a42f6d-61d2-41e5-5944d3219032/6d7917466ddaffdaf7e8cda48a77aeba/rapid-architecture2x--1-.png?w=3840&q=90&fm=webp"
      ],
      [
        "g12x1.webp",
        "https://images.ctfassets.net/kftzwdyauwt9/66e06e46-c24b-4733-6928fb593757/d58b3d0d6cbeb2109d24fa6945a0f27a/group-laptop.jpg?w=3840&q=90&fm=webp"
      ]
    ],
    "text": {
      "ru": {
        "description": "Пять нейросетей управляют героями одной команды в Dota 2. Во время тренировочных матчей против собственных версий агенты учились координировать атаки и учитывать общую выгоду команды. Каждый герой принимает решения на основе доступных ему игровых данных.",
        "features": "Самоигра, командное вознаграждение",
        "innovation": "Пять агентов учатся жертвовать личной выгодой ради результата всей команды."
      },
      "en": {
        "description": "Five agents control a team of heroes in Dota 2.",
        "features": "Self-play, shared rewards",
        "innovation": "Agents learn when to sacrifice individual gains for the team."
      },
      "fr": {
        "description": "Cinq agents dirigent une équipe de héros dans Dota 2.",
        "features": "Autojeu, récompenses partagées",
        "innovation": "Ils apprennent à sacrifier un avantage individuel au profit du groupe."
      },
      "es": {
        "description": "Cinco agentes controlan un equipo de héroes en Dota 2.",
        "features": "Juego contra sí mismos, premios compartidos",
        "innovation": "Aprenden cuándo renunciar a un beneficio personal por el bien del equipo."
      },
      "de": {
        "description": "Fünf Agenten steuern ein Heldenteam in Dota 2.",
        "features": "Selbstspiel, gemeinsame Belohnungen",
        "innovation": "Die Agenten lernen, zugunsten des Teams auf eigene Vorteile zu verzichten."
      },
      "uk": {
        "description": "П’ять агентів керують командою героїв у Dota 2.",
        "features": "Гра проти себе, спільна винагорода",
        "innovation": "Агенти вчаться поступатися особистою вигодою заради команди."
      },
      "pl": {
        "description": "Pięciu agentów steruje drużyną bohaterów w Dota 2.",
        "features": "Gra przeciw sobie, wspólne nagrody",
        "innovation": "Uczą się rezygnować z osobistych korzyści dla dobra drużyny."
      },
      "ja": {
        "description": "五つのエージェントが『Dota 2』でヒーローのチームを操作します。",
        "features": "自己対戦、報酬の共有",
        "innovation": "チームのために個人の利益を譲るタイミングを学びます。"
      }
    },
    "demoVotes": 268350
  },
  {
    "slug": "hide-and-seek",
    "title": "Hide and Seek",
    "studio": "OpenAI",
    "url": "https://openai.com/index/emergent-tool-use/",
    "cover": "p13.png",
    "credit": "https://images.ctfassets.net/kftzwdyauwt9/40c42048-863a-4651-51ad80a4d4e3/0ebe5536636d91fbf036aec03aef5116/image_147.png?w=1600&h=900&fit=fill",
    "hero": "p13.png",
    "gallery": [
      [
        "g13x0.webp",
        "https://images.ctfassets.net/kftzwdyauwt9/f16a0b5b-97e8-494a-88b13bcf14b9/fa0660a9e6dcdebb01604bc7e3c11c92/multi-agent-policy-architecture-20190904a.png?w=3840&q=90&fm=webp"
      ],
      [
        "g13x1.jpg",
        "https://images.ctfassets.net/kftzwdyauwt9/423ac829-92c3-4f73-7f82bc2f39dd/61f6c5a1e37f6d5686c52768015e0a8b/multi-agent-hide-and-seek-poster.jpg"
      ]
    ],
    "text": {
      "ru": {
        "description": "В виртуальных прятках две команды учились использовать предметы на арене. Сначала прячущиеся стали строить укрытия из ящиков, затем искатели приспособили рампы, чтобы попасть внутрь. Новые тактики возникали в ответ на поведение соперников.",
        "features": "Физика объектов, обучение в командах",
        "innovation": "Соперничество приводит к изобретению инструментов без специальной награды за их применение."
      },
      "en": {
        "description": "Two teams play hide-and-seek with movable boxes and ramps.",
        "features": "Object physics, multi-agent learning",
        "innovation": "Competitive pressure leads to tool use without an explicit reward for it."
      },
      "fr": {
        "description": "Deux équipes jouent à cache-cache avec des caisses et des rampes mobiles.",
        "features": "Physique des objets, apprentissage multiagent",
        "innovation": "La compétition suscite l’usage d’outils sans récompense spécifique."
      },
      "es": {
        "description": "Dos equipos juegan al escondite con cajas y rampas móviles.",
        "features": "Física de objetos, aprendizaje multiagente",
        "innovation": "La competición fomenta el uso de herramientas sin premiarlo de forma explícita."
      },
      "de": {
        "description": "Zwei Teams spielen Verstecken mit beweglichen Kisten und Rampen.",
        "features": "Objektphysik, gemeinsames Lernen",
        "innovation": "Der Wettbewerb fördert Werkzeuggebrauch ohne eigene Belohnung dafür."
      },
      "uk": {
        "description": "Дві команди грають у хованки з рухомими ящиками й рампами.",
        "features": "Фізика об’єктів, командне навчання",
        "innovation": "Суперництво спонукає використовувати інструменти без окремої винагороди."
      },
      "pl": {
        "description": "Dwa zespoły bawią się w chowanego z ruchomymi skrzyniami i rampami.",
        "features": "Fizyka obiektów, nauka zespołowa",
        "innovation": "Rywalizacja zachęca do używania narzędzi bez dodatkowej nagrody."
      },
      "ja": {
        "description": "二つのチームが動かせる箱と坂を使ってかくれんぼをします。",
        "features": "物理演算、マルチエージェント学習",
        "innovation": "道具の使用に報酬を与えなくても、競争から使い方が生まれます。"
      }
    },
    "demoVotes": 117895
  },
  {
    "slug": "cicero",
    "title": "CICERO",
    "studio": "Meta AI",
    "url": "https://ai.meta.com/research/cicero/diplomacy/",
    "cover": "p14.png",
    "credit": "https://scontent.fifo2-1.fna.fbcdn.net/v/t39.2365-6/316660535_1050004122458379_920059043935018217_n.png?_nc_cat=111&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=e280be&_nc_ohc=FoYoIoEu89cQ7kNvwFsBiD-&_nc_oc=Ado8r2l8FItanUKclQI9IiSI6PbSJ2Hz7cokq47U3N3yv-mG4mntKRRv3wFDwCVL9rY&_nc_zt=14&_nc_ht=scontent.fifo2-1.fna&_nc_gid=i7xe7JiISje-ME0exIHnhw&_nc_ss=7f30f&oh=00_AQXud5YrL-3eiD5sJA09TGdpe59Ip0u-SXCc4ZyJ9yNtXg&oe=6B3F449F",
    "hero": "g14x2.gif",
    "gallery": [
      [
        "g14x2.gif",
        "https://scontent.fifo2-1.fna.fbcdn.net/v/t39.2365-6/315978803_4863015187134993_4315345775453603144_n.gif?_nc_cat=103&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=e280be&_nc_ohc=vHQKvYRbEJoQ7kNvwHUWTjI&_nc_oc=Adp8jYToaB0EuTw7zyTdFYZKvirk_OCF_9mQy_k2wc5yfOP5Yaem-J-0N-2V-aRweMY&_nc_zt=14&_nc_ht=scontent.fifo2-1.fna&_nc_gid=i7xe7JiISje-ME0exIHnhw&_nc_ss=7f30f&oh=00_AQXvBieDATARDXgQfO3TyvfQg5vC2hKZneDCvTlADP4P0g&oe=6B3F670E"
      ],
      [
        "g14x4.png",
        "https://scontent.fifo2-1.fna.fbcdn.net/v/t39.2365-6/314709864_647766473662174_1514351710820850098_n.png?_nc_cat=105&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=e280be&_nc_ohc=PRAtZq6KffkQ7kNvwHXCrmj&_nc_oc=Adp9_gf5iXr9_wdNGHmAFQVXoPhaHE0cQWsyIPw9CqTAPSiG--xTU5wZE1DWsmiDXvo&_nc_zt=14&_nc_ht=scontent.fifo2-1.fna&_nc_gid=i7xe7JiISje-ME0exIHnhw&_nc_ss=7f30f&oh=00_AQVVkLSqXvPAvqWeENbmACLDzL6yJzuibGrQhIJNBchFCg&oe=6B3F736E"
      ]
    ],
    "text": {
      "ru": {
        "description": "В настольной стратегии Diplomacy участники договариваются о союзах и одновременно отдают приказы войскам. CICERO совмещает стратегическое планирование с языковой моделью, чтобы обсуждать совместные действия в чате и пересматривать планы после переговоров.",
        "features": "Переговоры, планирование ходов",
        "innovation": "Содержание переписки влияет на приказы войскам, а военный план определяет предложения союзникам."
      },
      "en": {
        "description": "CICERO negotiates alliances and commands armies in Diplomacy.",
        "features": "Dialogue, strategic planning",
        "innovation": "Messages inform military orders while the plan guides what the agent proposes to allies."
      },
      "fr": {
        "description": "CICERO négocie des alliances et commande des armées dans Diplomacy.",
        "features": "Dialogue, stratégie",
        "innovation": "Les négociations influencent les ordres et le plan militaire guide les propositions."
      },
      "es": {
        "description": "CICERO negocia alianzas y dirige ejércitos en Diplomacy.",
        "features": "Diálogo, planificación estratégica",
        "innovation": "Las conversaciones influyen en las órdenes y el plan militar guía las propuestas."
      },
      "de": {
        "description": "CICERO verhandelt Bündnisse und befehligt Armeen in Diplomacy.",
        "features": "Dialog, strategische Planung",
        "innovation": "Nachrichten beeinflussen Befehle und der militärische Plan prägt die Vorschläge."
      },
      "uk": {
        "description": "CICERO укладає союзи та керує арміями в Diplomacy.",
        "features": "Переговори, стратегічне планування",
        "innovation": "Листування впливає на накази військам, а план визначає пропозиції союзникам."
      },
      "pl": {
        "description": "CICERO negocjuje sojusze i dowodzi armiami w Diplomacy.",
        "features": "Rozmowa, planowanie strategiczne",
        "innovation": "Wiadomości wpływają na rozkazy, a plan wojskowy kształtuje propozycje."
      },
      "ja": {
        "description": "CICEROは『Diplomacy』で同盟を交渉し軍を指揮します。",
        "features": "対話、戦略立案",
        "innovation": "会話が命令に影響し、作戦が同盟相手への提案に反映されます。"
      }
    },
    "demoVotes": 142571
  },
  {
    "slug": "suck-up",
    "title": "Suck Up!",
    "studio": "Proxima",
    "url": "https://store.steampowered.com/app/2726370/",
    "cover": "p15.jpg",
    "credit": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2726370/d53e9b05d0d049d36e52b66c4d25d4842b09195a/capsule_616x353.jpg?t=1759336476",
    "hero": "g15x0.jpg",
    "gallery": [
      [
        "g15x0.jpg",
        "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2726370/5bf0cb874972e30bd761c00a9247582cfd93fd9f/ss_5bf0cb874972e30bd761c00a9247582cfd93fd9f.1920x1080.jpg?t=1759336476"
      ],
      [
        "g15x1.jpg",
        "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2726370/ss_a2de70538c9520c96fcb76d882f84819665b69b5.1920x1080.jpg?t=1759336476"
      ],
      [
        "g15x2.jpg",
        "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2726370/ss_8fe55477cfce9234001d130eddf369675fe4c689.1920x1080.jpg?t=1759336476"
      ]
    ],
    "text": {
      "ru": {
        "description": "Вампир может войти в чужой дом только по приглашению. Игрок подбирает костюм, придумывает легенду и голосом убеждает жильца открыть дверь. Виртуальные собеседники реагируют на доводы и внешний вид гостя.",
        "features": "Голосовой ввод, маскировка",
        "innovation": "Внешний вид и придуманная игроком история вместе влияют на решение жильца."
      },
      "en": {
        "description": "A vampire must persuade residents to invite them inside.",
        "features": "Voice input, disguises",
        "innovation": "Residents consider both your outfit and the story you invent."
      },
      "fr": {
        "description": "Un vampire doit convaincre les habitants de le laisser entrer.",
        "features": "Voix, déguisements",
        "innovation": "Les habitants jugent à la fois votre tenue et votre histoire."
      },
      "es": {
        "description": "Un vampiro necesita que los vecinos lo inviten a entrar.",
        "features": "Voz, disfraces",
        "innovation": "Los vecinos valoran tanto el atuendo como la historia que inventas."
      },
      "de": {
        "description": "Ein Vampir muss Bewohner dazu bringen, ihn einzuladen.",
        "features": "Spracheingabe, Verkleidungen",
        "innovation": "Die Bewohner beurteilen sowohl das Kostüm als auch die erfundene Geschichte."
      },
      "uk": {
        "description": "Вампір має переконати мешканців запросити його до оселі.",
        "features": "Голосове введення, маскування",
        "innovation": "Мешканці оцінюють і вбрання, і вигадану вами історію."
      },
      "pl": {
        "description": "Wampir musi przekonać mieszkańców, by zaprosili go do środka.",
        "features": "Głos, przebrania",
        "innovation": "Mieszkańcy oceniają zarówno strój, jak i wymyśloną historię."
      },
      "ja": {
        "description": "吸血鬼は住人を説得して家に招いてもらう必要があります。",
        "features": "音声入力、変装",
        "innovation": "住人は服装と作り話の両方から判断します。"
      }
    },
    "demoVotes": 162384
  },
  {
    "slug": "vaudeville",
    "title": "Vaudeville",
    "studio": "Bumblebee Studios",
    "url": "https://store.steampowered.com/app/2240920/",
    "cover": "p16.jpg",
    "credit": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2240920/3a7a302f7c53723a5710603e3b69ec7ba9c055f7/capsule_616x353.jpg?t=1770214371",
    "hero": "g16x0.jpg",
    "gallery": [
      [
        "g16x0.jpg",
        "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2240920/e3e98c74c5a81cf9a6dc0c52923231ce49627df7/ss_e3e98c74c5a81cf9a6dc0c52923231ce49627df7.1920x1080.jpg?t=1770214371"
      ],
      [
        "g16x1.jpg",
        "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2240920/ss_31ae0ee63bba90fbc7756f9f8351eee424406ff8.1920x1080.jpg?t=1770214371"
      ],
      [
        "g16x2.jpg",
        "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2240920/ss_e89887581aa429c2f2250b48cb3472f3240c8001.1920x1080.jpg?t=1770214371"
      ]
    ],
    "text": {
      "ru": {
        "description": "Детектив Мартини расследует серию убийств в городе Водевиль. Игрок сам формулирует вопросы свидетелям и подозреваемым, а система генерирует их ответы в реальном времени. Чтобы восстановить ход событий, приходится сопоставлять показания разных персонажей.",
        "features": "Допросы, генерация ответов",
        "innovation": "Игрок может проверить собственную гипотезу прямым вопросом и сопоставить показания."
      },
      "en": {
        "description": "Detective Martini interviews suspects in a series of murders.",
        "features": "Free questioning, generated replies",
        "innovation": "Players can test their own theories by comparing answers to questions they write."
      },
      "fr": {
        "description": "Le détective Martini interroge des suspects après une série de meurtres.",
        "features": "Questions libres, réponses générées",
        "innovation": "On peut confronter les témoignages en formulant ses propres hypothèses."
      },
      "es": {
        "description": "El detective Martini interroga a sospechosos de varios asesinatos.",
        "features": "Preguntas libres, respuestas generadas",
        "innovation": "El jugador contrasta testimonios con preguntas propias para comprobar sus hipótesis."
      },
      "de": {
        "description": "Detektiv Martini befragt Verdächtige zu einer Mordserie.",
        "features": "Freie Fragen, generierte Antworten",
        "innovation": "Eigene Fragen erlauben es, Aussagen zu vergleichen und Theorien zu prüfen."
      },
      "uk": {
        "description": "Детектив Мартіні допитує підозрюваних у серії вбивств.",
        "features": "Вільні запитання, генерація відповідей",
        "innovation": "Власні запитання дають змогу порівняти свідчення та перевірити версію."
      },
      "pl": {
        "description": "Detektyw Martini przesłuchuje podejrzanych o serię morderstw.",
        "features": "Dowolne pytania, generowanie odpowiedzi",
        "innovation": "Własne pytania pozwalają porównywać zeznania i sprawdzać hipotezy."
      },
      "ja": {
        "description": "マルティーニ探偵が連続殺人事件の容疑者を尋問します。",
        "features": "自由な質問、返答生成",
        "innovation": "自分の質問で証言を比べ、仮説を検証できます。"
      }
    },
    "demoVotes": 121503
  },
  {
    "slug": "ai2u-with-you-til-the-end",
    "title": "AI2U: With You 'Til The End",
    "studio": "AlterStaff",
    "url": "https://store.steampowered.com/app/2880730/",
    "cover": "p17.jpg",
    "credit": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2880730/2205b9485e1944ff33e1aae198ce7213acb3a172/capsule_616x353.jpg?t=1789534212",
    "hero": "g17x0.jpg",
    "gallery": [
      [
        "g17x0.jpg",
        "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2880730/cd284bc1b2fe7fd35b2fc59022f07bb8d2460adc/ss_cd284bc1b2fe7fd35b2fc59022f07bb8d2460adc.1920x1080.jpg?t=1789534212"
      ],
      [
        "g17x1.jpg",
        "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2880730/76b060e033729564c5f44b3cea0f0b4e226197c0/ss_76b060e033729564c5f44b3cea0f0b4e226197c0.1920x1080.jpg?t=1789534212"
      ],
      [
        "g17x2.jpg",
        "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2880730/1cee5b3e3b9fc33498d1a651c4a2ac25ca1a9654/ss_1cee5b3e3b9fc33498d1a651c4a2ac25ca1a9654.1920x1080.jpg?t=1789534212"
      ]
    ],
    "text": {
      "ru": {
        "description": "В каждой главе игрок пытается выбраться из комнаты, хозяйка которой хочет оставить его у себя. Поиск предметов и решение головоломок чередуются со свободным разговором. Реплики игрока влияют на то, поможет ли собеседница побегу.",
        "features": "Свободный разговор, поиск предметов",
        "innovation": "Переговоры с хозяйкой становятся частью решения пространственных головоломок."
      },
      "en": {
        "description": "Escape rooms pair puzzles with conversations with hosts determined to keep you there.",
        "features": "Open conversation, object search",
        "innovation": "Persuading your host can become part of solving a physical puzzle."
      },
      "fr": {
        "description": "Pour quitter chaque pièce, il faut résoudre des énigmes et discuter avec son hôtesse.",
        "features": "Dialogue libre, recherche d’objets",
        "innovation": "Persuader son interlocutrice peut aider à résoudre une énigme."
      },
      "es": {
        "description": "Escapar requiere resolver acertijos y hablar con anfitrionas que quieren retenerte.",
        "features": "Conversación libre, búsqueda de objetos",
        "innovation": "Convencer a la anfitriona puede ser parte de la solución de un acertijo."
      },
      "de": {
        "description": "Die Flucht erfordert Rätselgeschick und Gespräche mit der Gastgeberin.",
        "features": "Freier Dialog, Objektsuche",
        "innovation": "Überzeugungsarbeit kann Teil der Lösung eines räumlichen Rätsels sein."
      },
      "uk": {
        "description": "Для втечі треба розв’язувати головоломки й говорити з господинею.",
        "features": "Вільна розмова, пошук предметів",
        "innovation": "Переконання співрозмовниці може стати частиною розв’язку головоломки."
      },
      "pl": {
        "description": "Ucieczka wymaga rozwiązywania zagadek i rozmów z gospodynią.",
        "features": "Swobodna rozmowa, szukanie przedmiotów",
        "innovation": "Przekonanie rozmówczyni może być częścią rozwiązania zagadki."
      },
      "ja": {
        "description": "脱出するには謎を解き、引き留めようとする相手と話します。",
        "features": "自由対話、アイテム探索",
        "innovation": "説得が仕掛けを解く手順の一部になります。"
      }
    },
    "demoVotes": 115238
  },
  {
    "slug": "middle-earth-shadow-of-war",
    "title": "Middle-earth: Shadow of War",
    "studio": "Monolith Productions",
    "url": "https://store.steampowered.com/app/356190/",
    "cover": "p18.jpg",
    "credit": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/356190/capsule_616x353.jpg?t=1780594801",
    "hero": "g18x0.jpg",
    "gallery": [
      [
        "g18x0.jpg",
        "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/356190/ss_d085a6cd49ed5bf4dcc67dfe0bba72ffc7ad6290.1920x1080.jpg?t=1780594801"
      ],
      [
        "g18x1.jpg",
        "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/356190/ss_10afae02830aee12600b55fedf05a10af070187c.1920x1080.jpg?t=1780594801"
      ],
      [
        "g18x2.jpg",
        "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/356190/ss_73e44d2d2282e0035beed3b78f565aa1f0f5f5b6.1920x1080.jpg?t=1780594801"
      ]
    ],
    "text": {
      "ru": {
        "description": "Система Nemesis сохраняет историю встреч с орками. Противник, который победил героя, может получить повышение, а переживший схватку капитан — вернуться за местью. Так из боёв складываются личные истории соперничества.",
        "features": "Иерархия орков, память о боях",
        "innovation": "Поражение игрока может дать конкретному врагу повышение и продолжить личную историю."
      },
      "en": {
        "description": "The Nemesis system gives orc captains a history of encounters with the player.",
        "features": "Orc hierarchy, combat memory",
        "innovation": "Losing a fight can promote a rival and extend a personal feud."
      },
      "fr": {
        "description": "Le système Nemesis garde la trace des rencontres avec les capitaines orques.",
        "features": "Hiérarchie, mémoire des combats",
        "innovation": "Une défaite peut valoir une promotion à un rival et prolonger votre querelle."
      },
      "es": {
        "description": "El sistema Némesis recuerda los encuentros con capitanes orcos.",
        "features": "Jerarquía, memoria de combate",
        "innovation": "Una derrota puede ascender a un rival y prolongar una enemistad personal."
      },
      "de": {
        "description": "Das Nemesis-System merkt sich Begegnungen mit Orkhauptleuten.",
        "features": "Rangordnung, Kampfgedächtnis",
        "innovation": "Eine Niederlage kann einem Rivalen zum Aufstieg verhelfen und die Fehde verlängern."
      },
      "uk": {
        "description": "Система Nemesis запам’ятовує зустрічі з капітанами орків.",
        "features": "Ієрархія, пам’ять про бої",
        "innovation": "Поразка може принести супернику підвищення й продовжити особисту ворожнечу."
      },
      "pl": {
        "description": "System Nemesis pamięta spotkania z kapitanami orków.",
        "features": "Hierarchia, pamięć walk",
        "innovation": "Porażka może dać rywalowi awans i przedłużyć osobisty konflikt."
      },
      "ja": {
        "description": "ネメシスシステムがオークの隊長との遭遇を記録します。",
        "features": "階級、戦闘の記憶",
        "innovation": "敗北で相手が昇進し、個人的な因縁が続くことがあります。"
      }
    },
    "demoVotes": 347618
  },
  {
    "slug": "galactic-civilizations-iv",
    "title": "Galactic Civilizations IV",
    "studio": "Stardock Entertainment",
    "url": "https://store.steampowered.com/app/1357210/",
    "cover": "p19.jpg",
    "credit": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1357210/9b5b41b049967d167f02c5d6cc1e3329683b4a84/capsule_616x353.jpg?t=1797439891",
    "hero": "g19x0.jpg",
    "gallery": [
      [
        "g19x0.jpg",
        "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1357210/ss_5d5613d304ad8a63aa10e3c2053d90e60819e1e9.1920x1080.jpg?t=1797439891"
      ],
      [
        "g19x1.jpg",
        "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1357210/ss_a00a7fac3d7bd9823c5b3f2f89f0419c5950dc1b.1920x1080.jpg?t=1797439891"
      ],
      [
        "g19x2.jpg",
        "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1357210/ss_c3940ed63118976508876be8dfc5891982de825d.1920x1080.jpg?t=1797439891"
      ]
    ],
    "text": {
      "ru": {
        "description": "Инструмент AlienGPT помогает создать цивилизацию для космической стратегии. Игрок описывает особенности и цели народа обычным языком, а система предлагает подходящие черты, историю и визуальное оформление фракции.",
        "features": "AlienGPT, создание фракций",
        "innovation": "Из описания культуры получаются и предыстория народа, и игровые характеристики."
      },
      "en": {
        "description": "AlienGPT helps players design a civilization for a space strategy game.",
        "features": "Faction design, text prompts",
        "innovation": "A description of a culture becomes both its backstory and gameplay traits."
      },
      "fr": {
        "description": "AlienGPT aide à créer une civilisation dans un jeu de stratégie spatiale.",
        "features": "Création de factions, consignes écrites",
        "innovation": "La description d’une culture détermine son histoire et ses caractéristiques de jeu."
      },
      "es": {
        "description": "AlienGPT ayuda a crear una civilización en un juego de estrategia espacial.",
        "features": "Diseño de facciones, instrucciones de texto",
        "innovation": "La descripción de la cultura se convierte en historia y atributos de juego."
      },
      "de": {
        "description": "AlienGPT hilft beim Entwurf einer Zivilisation für ein Weltraumstrategiespiel.",
        "features": "Fraktionsgestaltung, Texteingabe",
        "innovation": "Eine Kulturbeschreibung liefert Hintergrundgeschichte und Spielwerte."
      },
      "uk": {
        "description": "AlienGPT допомагає створити цивілізацію для космічної стратегії.",
        "features": "Створення фракцій, текстові запити",
        "innovation": "Опис культури перетворюється на передісторію та ігрові характеристики."
      },
      "pl": {
        "description": "AlienGPT pomaga stworzyć cywilizację w kosmicznej grze strategicznej.",
        "features": "Tworzenie frakcji, opis tekstowy",
        "innovation": "Opis kultury wyznacza jej historię i cechy w grze."
      },
      "ja": {
        "description": "AlienGPTは宇宙戦略ゲームの文明作りを支援します。",
        "features": "勢力作成、テキスト入力",
        "innovation": "文化の説明から歴史とゲーム上の特性を作ります。"
      }
    },
    "demoVotes": 129654
  },
  {
    "slug": "alien-isolation",
    "title": "Alien: Isolation",
    "studio": "Creative Assembly",
    "url": "https://store.steampowered.com/app/214490/",
    "cover": "p20.jpg",
    "credit": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/214490/capsule_616x353.jpg?t=1793034411",
    "hero": "g20x0.jpg",
    "gallery": [
      [
        "g20x0.jpg",
        "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/214490/ss_5ff8ca35914eca8f51f3303cf5d94a9f85279e2a.1920x1080.jpg?t=1793034411"
      ],
      [
        "g20x1.jpg",
        "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/214490/ss_e514869415e3bd913be3f6c0e419cea9f0be17a3.1920x1080.jpg?t=1793034411"
      ],
      [
        "g20x2.jpg",
        "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/214490/ss_af3b9b789a57497e300e0a4c962badf513387a69.1920x1080.jpg?t=1793034411"
      ]
    ],
    "text": {
      "ru": {
        "description": "На станции «Севастополь» Чужой преследует Аманду Рипли. Хищник реагирует на шум и перемещения игрока, обследует помещения и вынуждает менять маршрут. Звук можно использовать и в свою пользу, чтобы отвлечь его от укрытия.",
        "features": "Поиск по звуку, проверка укрытий",
        "innovation": "Один и тот же шум может выдать игрока или стать приманкой для хищника."
      },
      "en": {
        "description": "Amanda Ripley must evade a hunting alien on Sevastopol station.",
        "features": "Sound tracking, hiding spot searches",
        "innovation": "The same noise can reveal your position or lure the predator away."
      },
      "fr": {
        "description": "Amanda Ripley tente de semer un prédateur sur la station Sébastopol.",
        "features": "Détection sonore, fouille des cachettes",
        "innovation": "Un même bruit peut trahir votre position ou détourner l’attention du prédateur."
      },
      "es": {
        "description": "Amanda Ripley huye de un depredador en la estación Sevastopol.",
        "features": "Rastreo de sonidos, búsqueda en escondites",
        "innovation": "El mismo ruido puede revelar tu posición o distraer al enemigo."
      },
      "de": {
        "description": "Amanda Ripley flieht auf der Station Sevastopol vor einem Alien.",
        "features": "Geräuschortung, Verstecksuche",
        "innovation": "Dasselbe Geräusch kann dich verraten oder den Jäger ablenken."
      },
      "uk": {
        "description": "Аманда Ріплі тікає від Чужого на станції «Севастополь».",
        "features": "Пошук за звуком, перевірка схованок",
        "innovation": "Той самий шум може видати гравця або відволікти хижака."
      },
      "pl": {
        "description": "Amanda Ripley ucieka przed Obcym na stacji Sewastopol.",
        "features": "Śledzenie dźwięku, przeszukiwanie kryjówek",
        "innovation": "Ten sam hałas może zdradzić gracza lub odciągnąć drapieżnika."
      },
      "ja": {
        "description": "アマンダ・リプリーが宇宙ステーションでエイリアンから逃れます。",
        "features": "音の追跡、隠れ場所の捜索",
        "innovation": "同じ音でも居場所を知られたり、敵を誘導できたりします。"
      }
    },
    "demoVotes": 378265
  },
  {
    "slug": "left-4-dead-2",
    "title": "Left 4 Dead 2",
    "studio": "Valve",
    "url": "https://store.steampowered.com/app/550/",
    "cover": "p21.jpg",
    "credit": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/550/capsule_616x353.jpg?t=1772742214",
    "hero": "g21x0.jpg",
    "gallery": [
      [
        "g21x0.jpg",
        "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/550/ss_2eae29fbdfe8e5e8999b96d8bb28c5db70507968.1920x1080.jpg?t=1772742214"
      ],
      [
        "g21x1.jpg",
        "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/550/ss_29b3b4f2a3994c889f6fc12e0781d9d4726ef33f.1920x1080.jpg?t=1772742214"
      ],
      [
        "g21x2.jpg",
        "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/550/ss_9488e329bb42d792a059fb44cb7135d25b6262f5.1920x1080.jpg?t=1772742214"
      ]
    ],
    "text": {
      "ru": {
        "description": "Система AI Director 2.0 следит за тем, как команда переживает очередную волну заражённых. В зависимости от успехов выживших она меняет интенсивность атак, размещение припасов, погоду и доступные пути на отдельных участках карты.",
        "features": "AI Director 2.0, управление ресурсами",
        "innovation": "Режиссёр меняет не только волны атак, но и доступные пути на карте."
      },
      "en": {
        "description": "AI Director 2.0 monitors how a team survives waves of infected.",
        "features": "Encounter pacing, supply placement",
        "innovation": "The director can change available paths as well as attack intensity."
      },
      "fr": {
        "description": "AI Director 2.0 suit les performances des survivants face aux infectés.",
        "features": "Rythme des attaques, répartition des ressources",
        "innovation": "Le système peut aussi modifier les chemins accessibles."
      },
      "es": {
        "description": "AI Director 2.0 observa cómo sobrevive el equipo a las oleadas de infectados.",
        "features": "Ritmo de ataques, reparto de recursos",
        "innovation": "El sistema también puede cambiar las rutas disponibles en el mapa."
      },
      "de": {
        "description": "AI Director 2.0 beobachtet die Gruppe im Kampf gegen Infizierte.",
        "features": "Angriffstempo, Vorratsverteilung",
        "innovation": "Das System kann zusätzlich die verfügbaren Wege verändern."
      },
      "uk": {
        "description": "AI Director 2.0 стежить за тим, як команда витримує хвилі заражених.",
        "features": "Темп атак, розміщення припасів",
        "innovation": "Система може також змінювати доступні шляхи на мапі."
      },
      "pl": {
        "description": "AI Director 2.0 obserwuje walkę drużyny z falami zarażonych.",
        "features": "Tempo ataków, rozmieszczenie zapasów",
        "innovation": "System może też zmieniać dostępne drogi na mapie."
      },
      "ja": {
        "description": "AI Director 2.0は感染者の襲撃に対する仲間の状況を監視します。",
        "features": "攻撃の緩急、物資の配置",
        "innovation": "攻撃の強さに加え、通行可能な経路も変えます。"
      }
    },
    "demoVotes": 326408
  },
  {
    "slug": "hello-neighbor",
    "title": "Hello Neighbor",
    "studio": "Dynamic Pixels",
    "url": "https://store.steampowered.com/app/521890/",
    "cover": "p22.jpg",
    "credit": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/521890/4cc3608ccefb5b0f3c8c57ccccb87cd916c35c9c/capsule_616x353.jpg?t=1789402399",
    "hero": "g22x0.jpg",
    "gallery": [
      [
        "g22x0.jpg",
        "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/521890/ss_f4bf74bcbf51a0d3b5b7a0497018e824f2ec092c.1920x1080.jpg?t=1789402399"
      ],
      [
        "g22x1.jpg",
        "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/521890/ss_ac219a7c078de280a6ab21c39d925d3f1c8bb4a8.1920x1080.jpg?t=1789402399"
      ],
      [
        "g22x2.jpg",
        "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/521890/ss_462735bb24790570cadc9f6ed9fa5d456c2f8035.1920x1080.jpg?t=1789402399"
      ]
    ],
    "text": {
      "ru": {
        "description": "Игрок пробирается в дом соседа, чтобы узнать, что спрятано в подвале. Сосед учитывает привычные пути проникновения и готовит ловушки. Например, у окна, через которое игрок часто забирается внутрь, может появиться капкан.",
        "features": "Анализ маршрутов, ловушки",
        "innovation": "Успешный способ проникновения со временем делает повторную попытку опаснее."
      },
      "en": {
        "description": "A neighbour watches how you try to sneak into his basement.",
        "features": "Route tracking, traps",
        "innovation": "A successful entry route can become more dangerous the next time you try it."
      },
      "fr": {
        "description": "Le voisin observe comment vous tentez de pénétrer dans sa cave.",
        "features": "Suivi des trajets, pièges",
        "innovation": "Une entrée déjà empruntée risque de devenir dangereuse au prochain passage."
      },
      "es": {
        "description": "El vecino observa cómo intentas entrar en su sótano.",
        "features": "Seguimiento de rutas, trampas",
        "innovation": "Una entrada que funcionó puede ser más peligrosa la próxima vez."
      },
      "de": {
        "description": "Der Nachbar beobachtet, wie du in seinen Keller eindringen willst.",
        "features": "Wegerkennung, Fallen",
        "innovation": "Ein erfolgreicher Zugang wird beim nächsten Versuch womöglich gefährlicher."
      },
      "uk": {
        "description": "Сусід спостерігає за вашими спробами пробратися до підвалу.",
        "features": "Аналіз маршрутів, пастки",
        "innovation": "Вдалий шлях проникнення може стати небезпечнішим наступного разу."
      },
      "pl": {
        "description": "Sąsiad obserwuje próby zakradania się do jego piwnicy.",
        "features": "Analiza tras, pułapki",
        "innovation": "Sprawdzona droga może stać się groźniejsza przy kolejnej próbie."
      },
      "ja": {
        "description": "隣人はプレイヤーが地下室へ侵入する手口を観察します。",
        "features": "経路分析、わな",
        "innovation": "一度成功した侵入経路が次には危険になることがあります。"
      }
    },
    "demoVotes": 207542
  },
  {
    "slug": "ai-roguelite",
    "title": "AI Roguelite",
    "studio": "Max Loh",
    "url": "https://store.steampowered.com/app/1889620/",
    "cover": "p23.jpg",
    "credit": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1889620/cee05f51d6806a0d0dda1d76ae41003b24ef67e0/capsule_616x353.jpg?t=1790464740",
    "hero": "g23x0.jpg",
    "gallery": [
      [
        "g23x0.jpg",
        "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1889620/40e4835227ee99c75ce95922618c1d49440e37c3/ss_40e4835227ee99c75ce95922618c1d49440e37c3.1920x1080.jpg?t=1790464740"
      ],
      [
        "g23x1.jpg",
        "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1889620/0026da1053f933872495b2f32cdce99bdf0a03bf/ss_0026da1053f933872495b2f32cdce99bdf0a03bf.1920x1080.jpg?t=1790464740"
      ],
      [
        "g23x2.jpg",
        "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1889620/7b3e438dd6fce66b611bdb9ca62e872b61b93f82/ss_7b3e438dd6fce66b611bdb9ca62e872b61b93f82.1920x1080.jpg?t=1790464740"
      ]
    ],
    "text": {
      "ru": {
        "description": "В этой текстовой ролевой игре ИИ придумывает локации, противников и предметы. Когда игрок комбинирует находки или пробует необычное оружие в бою, система определяет результат по смыслу описаний и текущей ситуации.",
        "features": "Создание предметов, текстовый бой",
        "innovation": "Свойства находок определяют, что можно создать из необычного сочетания материалов."
      },
      "en": {
        "description": "AI creates locations, enemies and items for a text RPG.",
        "features": "Item creation, text combat",
        "innovation": "The meaning of item descriptions shapes what unusual combinations can produce."
      },
      "fr": {
        "description": "Une IA imagine lieux, ennemis et objets dans ce jeu de rôle textuel.",
        "features": "Création d’objets, combat textuel",
        "innovation": "La description des matériaux détermine ce que leur combinaison peut produire."
      },
      "es": {
        "description": "La IA inventa lugares, enemigos y objetos para una aventura de rol escrita.",
        "features": "Creación de objetos, combate textual",
        "innovation": "La descripción de los materiales determina el resultado de combinaciones inusuales."
      },
      "de": {
        "description": "Eine KI erschafft Orte, Gegner und Gegenstände für ein Textrollenspiel.",
        "features": "Herstellung, Textkämpfe",
        "innovation": "Die Materialbeschreibungen bestimmen das Ergebnis ungewöhnlicher Kombinationen."
      },
      "uk": {
        "description": "ШІ вигадує локації, ворогів і предмети для текстової рольової гри.",
        "features": "Створення речей, текстовий бій",
        "innovation": "Описи матеріалів визначають результат незвичного поєднання предметів."
      },
      "pl": {
        "description": "SI tworzy miejsca, wrogów i przedmioty w tekstowej grze fabularnej.",
        "features": "Tworzenie przedmiotów, walka tekstowa",
        "innovation": "Opisy materiałów wpływają na efekty nietypowych połączeń."
      },
      "ja": {
        "description": "AIがテキストRPGの場所、敵、アイテムを考えます。",
        "features": "アイテム作成、文章による戦闘",
        "innovation": "素材の説明が意外な組み合わせの結果を左右します。"
      }
    },
    "demoVotes": 104863
  },
  {
    "slug": "event-0",
    "title": "Event[0]",
    "studio": "Ocelot Society",
    "url": "https://store.steampowered.com/app/470260/",
    "cover": "p24.jpg",
    "credit": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/470260/d37b51535ee0805a1a4e2684927d7fb97344414d/capsule_616x353.jpg?t=1793294749",
    "hero": "g24x0.jpg",
    "gallery": [
      [
        "g24x0.jpg",
        "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/470260/ss_c81868f43633b4460d1c2d1fcfef7105500440d8.1920x1080.jpg?t=1793294749"
      ],
      [
        "g24x1.jpg",
        "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/470260/ss_b6bfb72f80b1b84a36a02486e33af757bf2bb1f4.1920x1080.jpg?t=1793294749"
      ],
      [
        "g24x2.jpg",
        "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/470260/ss_e7f3d5a4ed2a84c04c22238e52c97b4a7060859f.1920x1080.jpg?t=1793294749"
      ]
    ],
    "text": {
      "ru": {
        "description": "На заброшенном космическом корабле игрок общается с бортовым компьютером Kaizen через текстовые терминалы. Компьютер формирует ответы на введённые сообщения. Чтобы получить доступ к системам корабля и найти путь домой, приходится выстраивать с ним отношения.",
        "features": "Текстовые терминалы, диалог с Kaizen",
        "innovation": "Отношения с компьютером становятся способом взаимодействия с самим кораблём."
      },
      "en": {
        "description": "Players use terminals to talk to Kaizen aboard a deserted spaceship.",
        "features": "Text input, conversational AI",
        "innovation": "Your relationship with the computer becomes a way to operate the ship."
      },
      "fr": {
        "description": "Des terminaux permettent de parler à Kaizen à bord d’un vaisseau désert.",
        "features": "Saisie de texte, dialogue",
        "innovation": "La relation avec l’ordinateur devient un moyen de piloter les systèmes du vaisseau."
      },
      "es": {
        "description": "En una nave abandonada, el jugador habla con Kaizen mediante terminales.",
        "features": "Texto, diálogo interactivo",
        "innovation": "La relación con el ordenador permite manejar los sistemas de la nave."
      },
      "de": {
        "description": "An Bord eines verlassenen Raumschiffs kommunizierst du über Terminals mit Kaizen.",
        "features": "Texteingabe, Dialog",
        "innovation": "Die Beziehung zum Computer wird zum Schlüssel für die Schiffssysteme."
      },
      "uk": {
        "description": "На покинутому кораблі гравець спілкується з Kaizen через термінали.",
        "features": "Текстове введення, діалог",
        "innovation": "Взаємини з комп’ютером стають способом керування кораблем."
      },
      "pl": {
        "description": "Na opuszczonym statku gracz rozmawia z Kaizenem przez terminale.",
        "features": "Wpisywanie tekstu, dialog",
        "innovation": "Relacja z komputerem staje się sposobem sterowania statkiem."
      },
      "ja": {
        "description": "無人の宇宙船で端末を通じてKaizenと話します。",
        "features": "文字入力、対話",
        "innovation": "コンピューターとの関係が船の設備を操作する鍵になります。"
      }
    },
    "demoVotes": 136079
  },
  {
    "slug": "echo",
    "title": "ECHO",
    "studio": "Ultra Ultra",
    "url": "https://store.steampowered.com/app/551770/",
    "cover": "p25.jpg",
    "credit": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/551770/capsule_616x353.jpg?t=1747988640",
    "hero": "p26.jpg",
    "gallery": [
      [
        "g25x0.jpg",
        "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/551770/ss_de3d7446a0aad4b265adb56d612e04044fc4621c.1920x1080.jpg?t=1747988640"
      ],
      [
        "g25x1.jpg",
        "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/551770/ss_b6a5698100a0af1397456e84d0b571c00d7c1cf9.1920x1080.jpg?t=1747988640"
      ],
      [
        "g25x2.jpg",
        "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/551770/ss_e2837fe246dcff5d23a2e1779ddcc94fe5147275.1920x1080.jpg?t=1747988640"
      ]
    ],
    "text": {
      "ru": {
        "description": "Дворец создаёт копии героини, которые перенимают её действия. Если игрок часто стреляет или перепрыгивает через препятствия, после перезагрузки дворца двойники тоже осваивают эти приёмы. Во время отключения света за героиней никто не наблюдает.",
        "features": "Копирование действий, циклы освещения",
        "innovation": "Во время отключения света можно применить приём, которому не хочется учить врагов."
      },
      "en": {
        "description": "A palace creates doubles that copy the heroine’s actions after each reset.",
        "features": "Action imitation, light cycles",
        "innovation": "Blackouts let you use tactics you want to keep from your enemies."
      },
      "fr": {
        "description": "Un palais crée des doubles qui reproduisent les gestes de l’héroïne.",
        "features": "Imitation, cycles de lumière",
        "innovation": "Le noir permet d’employer une tactique sans l’enseigner aux ennemis."
      },
      "es": {
        "description": "Un palacio crea dobles que imitan las acciones de la protagonista.",
        "features": "Imitación, ciclos de luz",
        "innovation": "Los apagones permiten usar tácticas sin enseñárselas al enemigo."
      },
      "de": {
        "description": "Ein Palast erzeugt Doppelgänger, die Aktionen der Heldin nachahmen.",
        "features": "Nachahmung, Lichtzyklen",
        "innovation": "Im Dunkeln kannst du Tricks einsetzen, die deine Gegner nicht lernen sollen."
      },
      "uk": {
        "description": "Палац створює двійників, які наслідують дії героїні.",
        "features": "Наслідування, цикли освітлення",
        "innovation": "У темряві можна застосувати прийоми, яких не хочеться навчати ворогів."
      },
      "pl": {
        "description": "Pałac tworzy sobowtóry naśladujące działania bohaterki.",
        "features": "Naśladowanie, cykle światła",
        "innovation": "W ciemności można użyć sztuczek, których nie chcemy nauczyć wrogów."
      },
      "ja": {
        "description": "宮殿が主人公の行動をまねる分身を生み出します。",
        "features": "行動の模倣、明暗の周期",
        "innovation": "停電中は敵に覚えられたくない技を使えます。"
      }
    },
    "demoVotes": 194235
  }
]