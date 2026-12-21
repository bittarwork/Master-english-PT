/* Exam-night grammar review built from the emergency review file. */
(function () {
  "use strict";

  const chapters = [
    {
      id: "sent",
      n: "1",
      title: "بناء الجملة والنفي",
      blurb: "الترتيب ثابت. بعد المساعد يرجع الفعل لأصله. النفي ما ينجمع مع نفي.",
      ideas: [
        "الترتيب: فاعل + فعل + مفعول + مكان + زمان.",
        "ظرف التكرار (always, usually, often, never) قبل الفعل الرئيسي وبعد be.",
        "لا تفصل الفعل عن مفعوله: I like English very much.",
        "سؤال عادي: مساعد + فاعل + V1. سؤال عن الفاعل: Who + فعل، بدون مساعد.",
        "بعد do / does / did / will الفعل V1. الـ s فقط في إثبات he/she/it.",
        "لا يجتمع نفيان: don't + nothing خطأ. hardly / never / rarely وحدها نفي."
      ],
      rules: [
        {
          t: "ترتيب الجملة",
          ps: [
            "الجملة الأساسية: Subject + Verb + Object/Complement + Adverb.",
            "المكان قبل الزمان: She studies English at home every day.",
            "Complement بعد أفعال الحالة be, seem, become, look, feel: He is a doctor / tired."
          ],
          ex: "She studies English at home every day."
        },
        {
          t: "مثبت، منفي، سؤال",
          rows: [
            ["مثبت", "S + V", "She works."],
            ["منفي", "S + auxiliary + not + V1", "She doesn't work."],
            ["Yes/No", "Auxiliary + S + V1", "Does she work?"],
            ["Wh", "Wh + auxiliary + S + V1", "Where does she work?"],
            ["سؤال عن الفاعل", "Wh + V بدون مساعد", "Who works here?"]
          ],
          trap: "Does she works? خطأ. الصح: Does she work?"
        },
        {
          t: "be / have / do: رئيسي أو مساعد؟",
          ps: [
            "إذا كان الفعل الوحيد ومعناه كامل، فهو رئيسي: She is a teacher. / They have a car. / He does his homework.",
            "إذا جاء بعده فعل آخر، فهو مساعد: She is teaching. / They have finished. / He doesn't know."
          ]
        },
        {
          t: "أدوات النفي",
          rows: [
            ["not / n't", "مع مساعد", "I don't know."],
            ["never", "نفي مطلق بلا not", "He never comes."],
            ["no + اسم", "= not any", "I have no time."],
            ["nobody / nothing / nowhere / none", "نفي بذاتها", "Nobody knows."],
            ["hardly / barely / scarcely / rarely / seldom", "نفي ضمني = تقريباً لا", "He hardly speaks."]
          ],
          trap: "I don't know nothing خطأ. الصح: I don't know anything أو I know nothing. وكلمة نفي ضمني تاخذ question tag مثبت، وتقلب الجملة إذا بدأت بها."
        }
      ]
    },
    {
      id: "tense",
      n: "2",
      title: "الأزمنة",
      blurb: "أعلى أولوية. الكلمة الدالة توجّهك، والمعنى يحسم إذا تعارضت.",
      ideas: [
        "عادة أو حقيقة أو جدول: Present Simple. الآن أو خطة شخصية قريبة: Present Continuous.",
        "أفعال الحالة لا تأتي مستمرة: know, like, want, need, believe, understand, love, hate, own.",
        "وقت محدد منتهٍ (yesterday, ago, last, in 2020): Past Simple. أثر الآن أو وقت غير محدد: Present Perfect.",
        "ago دائماً مع Past Simple. since = نقطة بداية. for = مدة، وتأتي مع Perfect أو مع Past Simple إذا المدة انتهت.",
        "الحدث الأقدم قبل حدث ماضٍ آخر: Past Perfect. by the time + ماضٍ → had + V3. by the time + حاضر → will have + V3.",
        "بعد when / before / after / as soon as / until / if / unless للمستقبل نستخدم الحاضر، لا will.",
        "will = قرار لحظي أو وعد أو توقع بلا دليل. going to = خطة سابقة أو توقع بدليل ظاهر.",
        "always مع Simple = عادة. always مع Continuous = انزعاج."
      ],
      rules: [
        {
          t: "الاثنا عشر زمناً",
          rows: [
            ["Present Simple", "عادة، حقيقة، جدول", "V1 / Vs", "always, every day"],
            ["Present Continuous", "الآن، مؤقت، ترتيب شخصي", "am/is/are + V-ing", "now, Look!, these days"],
            ["Present Perfect", "خبرة، نتيجة الآن، بدأ وما زال", "have/has + V3", "already, yet, just, since, for"],
            ["Present Perfect Cont.", "المدة حتى الآن", "have/has been + V-ing", "for, since, all day, how long"],
            ["Past Simple", "انتهى في وقت محدد", "V2", "yesterday, ago, last, in 2020"],
            ["Past Continuous", "كان مستمراً أو قوطع", "was/were + V-ing", "while, when"],
            ["Past Perfect", "الأقدم من حدثين ماضيين", "had + V3", "before, by the time, already"],
            ["Past Perfect Cont.", "مدة قبل حدث ماضٍ", "had been + V-ing", "for, since, before"],
            ["Future Simple", "قرار لحظي، وعد، توقع", "will + V1", "tomorrow, I think, probably"],
            ["Future Continuous", "سيكون جارياً في وقت محدد", "will be + V-ing", "this time tomorrow, at 8 tomorrow"],
            ["Future Perfect", "يكتمل قبل وقت مستقبلي", "will have + V3", "by June, by the time"],
            ["Future Perfect Cont.", "مدة حتى وقت مستقبلي", "will have been + V-ing", "by + for"]
          ],
          trap: "بعد don't / doesn't / didn't / did / does الفعل V1. Did he went? خطأ."
        },
        {
          t: "فروقات تُسأل كثيراً",
          ps: [
            "Water boils at 100°C حقيقة. The water is boiling الآن. The train leaves at 6 جدول. I am meeting him tonight ترتيب شخصي.",
            "I saw him yesterday وقت منتهٍ. I have seen him recently أثر أو وقت مفتوح. It's 10 am: I have had coffee this morning لأن الفترة لم تنتهِ.",
            "When I arrived, he left: غادر عند وصولي. When I arrived, he had left: كان قد غادر قبلي.",
            "I have read 3 books نتيجة وعدد. I have been reading all day مدة. I have known him for years لأن know فعل حالة.",
            "I'll close the window قرار الآن. I'm going to study medicine خطة. Look at the clouds! It's going to rain دليل.",
            "already / just بين have و V3. yet آخر الجملة في النفي والسؤال. still قبل الفعل الرئيسي، وبعد be، وفي النفي قبل المساعد: He still hasn't come."
          ],
          ex: "When he comes, call me.  /  By the time we arrived, the film had started."
        }
      ]
    },
    {
      id: "modal",
      n: "3",
      title: "الأفعال المساعدة Modal",
      blurb: "بعد الـ modal مصدر بدون to، وبدون s. الماضي المنطقي: modal + have + V3.",
      ideas: [
        "mustn't = ممنوع. don't have to / needn't = غير لازم، ومسموح ما تعمله.",
        "must استنتاج مؤكد، وعكسه can't = مستحيل. have to ليست للاستنتاج.",
        "must = إلزام من المتكلم. have to = قانون أو ظرف خارجي. الماضي had to، والمستقبل will have to.",
        "could = قدرة عامة في الماضي. نجاح في موقف واحد = was able to.",
        "should have + V3 = كان ينبغي ولم يحصل. needn't have + V3 = عملته وما كان له داعي.",
        "ought to و have to هما اللي بياخدوا to. الباقي: modal + V1."
      ],
      rules: [
        {
          t: "المعنى الآن",
          rows: [
            ["can", "قدرة أو إذن", "She can swim. / Can I come in?"],
            ["could / may", "إذن ألطف، may أرسمَى", "May I come in?"],
            ["must", "استنتاج مؤكد أو إلزام المتكلم", "He must be tired. / You must stop."],
            ["can't", "استنتاج: مستحيل", "He can't be at home."],
            ["mustn't", "منع", "You mustn't smoke here."],
            ["have to", "إلزام خارجي", "I have to work on Sundays."],
            ["don't have to", "عدم ضرورة", "You don't have to come."],
            ["should / ought to", "نصيحة", "You should see a doctor."],
            ["had better", "تحذير", "You'd better hurry."],
            ["may / might / could", "احتمال، might أضعف", "It might rain."],
            ["shall I / we", "عرض", "Shall I open the window?"]
          ]
        },
        {
          t: "Modal عن الماضي",
          rows: [
            ["must have + V3", "أكيد صار", "He must have forgotten."],
            ["can't / couldn't have + V3", "مستحيل صار", "She can't have known."],
            ["may / might / could have + V3", "ربما صار", "He might have left."],
            ["should have + V3", "كان ينبغي ولم يحدث", "You should have studied."],
            ["shouldn't have + V3", "ما كان ينبغي أن تفعله", "I shouldn't have said that."],
            ["needn't have + V3", "فعلته بلا داعي", "You needn't have come."],
            ["would have + V3", "نتيجة شرطية ماضية", "I would have helped."]
          ],
          trap: "He can to swim / She cans swim / He must goes كلها خطأ. You ought to go صحيحة لأن ought تاخذ to."
        }
      ]
    },
    {
      id: "cond",
      n: "4",
      title: "الشرط والتمني",
      blurb: "نوع الشرط يتحدد من الواقع: قانون، ممكن، خيال، أو ندم على الماضي.",
      ideas: [
        "Zero حقيقة: if + حاضر، حاضر. First ممكن: if + حاضر، will. Second خيال: if + ماضٍ، would. Third ندم: if + past perfect، would have + V3.",
        "لا تضع will أو would بعد if في الشرط العادي.",
        "If I were you مع كل الضمائر في الأسلوب الرسمي.",
        "unless = if not، ولا تجمعها مع not. in case = تحسّب، مو شرط. even if = النتيجة ما بتتغير.",
        "wish عن الحاضر: ماضٍ. عن الماضي: past perfect. عن انزعاج من غيرك: would. ما تقول I wish I would عن نفسك."
      ],
      rules: [
        {
          t: "أنواع الشرط",
          rows: [
            ["Zero", "قانون", "If + Present", "Present", "If you heat ice, it melts."],
            ["First", "ممكن لاحقاً", "If + Present", "will + V1", "If it rains, we will stay."],
            ["Second", "غير واقعي الآن", "If + Past", "would + V1", "If I had money, I would buy a car."],
            ["Third", "مستحيل، صار", "If + Past Perfect", "would have + V3", "If you had studied, you would have passed."],
            ["Mixed 3→2", "شرط ماضٍ، نتيجة الآن", "If + Past Perfect", "would + V1", "If I had studied medicine, I would be a doctor now."],
            ["Mixed 2→3", "صفة دائمة، نتيجة ماضية", "If + Past", "would have + V3", "If he were more careful, he wouldn't have crashed."]
          ],
          trap: "If it will rain خطأ. If I would have money خطأ. الاستثناء النادر: If you will = إذا تكرّمت، استعداد مو زمن."
        },
        {
          t: "unless / in case / wish",
          ps: [
            "Unless you hurry, you'll be late = If you don't hurry.",
            "as long as / provided that = بشرط أن.",
            "Take an umbrella in case it rains: خذها من الآن تحسّباً. if it rains: فقط إن أمطرت.",
            "I wish I had a bigger house حاضر غير واقعي. I wish I had studied ندم. I wish it would stop raining انزعاج من شيء خارجك. I wish I could fly قدرة.",
            "القلب الرسمي: Were I you / Had he known / Should you need help."
          ],
          trap: "Unless you don't study خطأ. I wish I would have خطأ. الصح: I wish I had."
        }
      ]
    },
    {
      id: "pass",
      n: "5",
      title: "المبني للمجهول",
      blurb: "المفعول يصير فاعلاً، والفعل يصير be + V3 بنفس الزمن. by إذا الفاعل مهم.",
      ideas: [
        "إذا في by + فاعل، أو الشيء ما بيعمل الفعل بنفسه، فكّر بالمجهول.",
        "by = الفاعل. with = الأداة.",
        "أفعال بلا مفعول لا تتحول: happen, occur, arrive, die, rise, seem, appear.",
        "have بمعنى يملك، و fit, suit, cost, weigh, resemble لا تُبنى للمجهول.",
        "في المجهول: make يصير be made to + V1."
      ],
      rules: [
        {
          t: "الصيغ",
          rows: [
            ["Present Simple", "am/is/are + V3", "English is spoken here."],
            ["Present Continuous", "am/is/are being + V3", "The road is being repaired."],
            ["Present Perfect", "has/have been + V3", "The work has been finished."],
            ["Past Simple", "was/were + V3", "The window was broken."],
            ["Past Continuous", "was/were being + V3", "The car was being washed."],
            ["Past Perfect", "had been + V3", "The letter had been sent."],
            ["Future", "will be + V3", "The result will be announced."],
            ["Future Perfect", "will have been + V3", "It will have been completed."],
            ["Modal", "modal + be + V3", "The form must be signed."],
            ["to-infinitive", "to be + V3", "He wants to be told."],
            ["V-ing", "being + V3", "I hate being ignored."],
            ["going to", "be going to be + V3", "The bridge is going to be built."]
          ],
          ex: "The door was opened by him with a key.",
          trap: "The accident was happened خطأ. A car is had by him خطأ. He was made work خطأ، الصح: He was made to work."
        },
        {
          t: "حالات خاصة",
          ps: [
            "نذكر by فقط إذا الفاعل مهم أو غير متوقع: Hamlet was written by Shakespeare. نحذفه إذا مجهول: My car was stolen.",
            "فعل بمفعولين: She gave me a gift → I was given a gift / A gift was given to me.",
            "يقال إن: It is said that he is rich = He is said to be rich.",
            "الأمر: The door should be opened."
          ]
        }
      ]
    },
    {
      id: "noun",
      n: "6",
      title: "أسماء، ضمائر، صفات، ظروف",
      blurb: "المعدود وغير المعدود، الأدوات، الصلة، والمقارنة. من أكثر أبواب الفراغات.",
      ideas: [
        "information, advice, news, furniture, homework, research, luggage, evidence غير معدودة. news فعلها مفرد.",
        "a/an حسب الصوت لا الكتابة: a university, an hour. the للمعروف والفريد وصيغة التفضيل.",
        "who فاعل عاقل، whom مفعول، which غير عاقل، whose ملكية، that لا تأتي بعد فاصلة ولا بعد حرف جر.",
        "صفة بعد be/look/seem. ظرف بعد فعل الحركة. good صفة، well ظرف.",
        "لا تجمع more مع -er ولا the most مع -est. too = زيادة سلبية. enough بعد الصفة وقبل الاسم.",
        "few / little سلبي. a few / a little إيجابي. both/either/neither لاثنين فقط، وبعد either/neither فعل مفرد."
      ],
      rules: [
        {
          t: "جمع ومعدود",
          ps: [
            "s, x, ch, sh, z, o → es. ساكن + y → ies. f/fe غالباً ves.",
            "شاذ: man/men, woman/women, child/children, foot/feet, tooth/teeth, mouse/mice, person/people.",
            "نفس الشكل: sheep, fish, deer, series, species. لاتيني: analysis/analyses, crisis/crises, phenomenon/phenomena, criterion/criteria.",
            "دائماً جمع: people, police, clothes, scissors, glasses, trousers.",
            "قطعة واحدة من غير المعدود: a piece of advice / information / furniture."
          ]
        },
        {
          t: "أدوات التعريف",
          ps: [
            "a قبل صوت ساكن، an قبل صوت متحرك: an honest man, a one-way ticket.",
            "the: ذكر سابق، شيء فريد (the sun)، الأعلى (the best, the only)، بحار وأنهار وسلاسل جبال، دول بصيغة جمع (the USA).",
            "بلا أداة: جمع أو غير معدود بمعنى عام، لغات، معظم الدول، وجبات، رياضات: Water is vital. She plays tennis."
          ]
        },
        {
          t: "ضمائر وصلة",
          rows: [
            ["فاعل", "I, you, he, she, it, we, they", "She works."],
            ["مفعول", "me, you, him, her, it, us, them", "I saw her."],
            ["ملكية + اسم", "my, your, his, her, its, our, their", "my book"],
            ["ملكية بلا اسم", "mine, yours, his, hers, ours, theirs", "The book is mine."],
            ["انعكاس", "myself, yourself, himself, itself...", "He cut himself."]
          ],
          trap: "its ملكية، it's = it is / it has. لا hisself ولا theirselves. My brother, who lives in Paris, ... لا that بعد الفاصلة. in which لا in that."
        },
        {
          t: "صفة، ظرف، مقارنة",
          ps: [
            "a careful driver صفة. He drives carefully ظرف. She looks happy صفة بعد look.",
            "fast, hard, late, early, daily نفس الشكل للصفة والظرف. hardly ≠ hard. lately ≠ late.",
            "قصير: taller than / the tallest. ينتهي بـ y: happier / the happiest. طويل: more beautiful / the most beautiful.",
            "شاذ: good/better/best, bad/worse/worst, far/farther/further, little/less/least, many-much/more/most.",
            "too + صفة + to: It's too hot to work. صفة + enough + to: old enough to drive. enough + اسم: enough time.",
            "so + صفة + that. such + (a/an) + صفة + اسم + that."
          ],
          trap: "more taller / the most tallest / more better كلها خطأ. the best student in the class."
        },
        {
          t: "الكمية",
          rows: [
            ["many / few / a few", "معدود جمع", "many books, few people, a few friends"],
            ["much / little / a little", "غير معدود", "much money, little time, a little hope"],
            ["some", "إثبات أو عرض", "some books / Would you like some tea?"],
            ["any", "نفي أو سؤال أو أيّ", "I don't have any. Any student can join."],
            ["both / either / neither", "اثنان فقط", "Neither answer is right."],
            ["all / any / none", "ثلاثة فأكثر", "None of the ten came."]
          ]
        }
      ]
    },
    {
      id: "prep",
      n: "7",
      title: "حروف الجر",
      blurb: "بعد حرف الجر: اسم أو ضمير أو V-ing. التراكيب الثابتة تُحفظ كما هي.",
      ideas: [
        "زمن: at ساعة و at night. on يوم وتاريخ. in شهر وسنة و in the morning.",
        "by = يكتمل قبل الموعد. until = يستمر حتى الموعد. since نقطة، for مدة، ago بعد المدة.",
        "arrive at مكان صغير، arrive in مدينة أو دولة. in a car، on the bus.",
        "between اثنين، among ثلاثة فأكثر. across على سطح، through داخل.",
        "أفعال بلا حرف: discuss, mention, enter, reach, marry, approach, attend.",
        "look at ينظر، look for يبحث، look after يرعى، look forward to + V-ing."
      ],
      rules: [
        {
          t: "زمن ومكان وحركة",
          rows: [
            ["at", "ساعة، night، نقطة", "at 5, at night, at school, at the door"],
            ["on", "يوم، تاريخ، سطح، باص", "on Monday, on the table, on the bus"],
            ["in", "شهر، سنة، داخل، مدينة", "in May, in 2020, in London, in a car"],
            ["by / until", "موعد نهائي / استمرار", "Finish by Friday. / Wait until 6."],
            ["into / onto / out of", "حركة لداخل أو لفوق أو لخارج", "walk into the room"],
            ["between / among", "اثنان / جماعة", "between you and me / among the students"]
          ],
          trap: "go home بلا to. in the morning ولكن at night."
        },
        {
          t: "بعد صفة أو فعل أو اسم",
          rows: [
            ["interested in / good at / afraid of", "صفة + حرف", "interested in learning"],
            ["responsible for / proud of / famous for", "صفة + حرف", "responsible for the delay"],
            ["depend on / belong to / consist of", "فعل + حرف", "belong to her"],
            ["succeed in / believe in / insist on", "فعل + حرف", "succeed in passing"],
            ["reason for / cause of / solution to", "اسم + حرف", "a solution to the problem"],
            ["increase in / demand for / effect on", "اسم + حرف", "the effect on health"],
            ["access to / need for / difference between", "اسم + حرف", "access to education"]
          ],
          trap: "discuss about خطأ. marry with خطأ. arrive at the airport / arrive in Paris. agree with شخص، agree to اقتراح، agree on موضوع."
        }
      ]
    },
    {
      id: "verb",
      n: "8",
      title: "أنماط الأفعال",
      blurb: "الفعل السابق هو اللي يقرر to أو ing. بعض الأفعال يتغير معناها.",
      ideas: [
        "enjoy, avoid, finish, mind, suggest, consider, admit, deny, keep, risk, imagine + V-ing.",
        "want, decide, hope, plan, promise, refuse, agree, manage, afford, expect + to V1.",
        "make / let / have + شخص + V1. في المجهول: be made to.",
        "to بعد look forward to / be used to / object to / in addition to حرف جر، فبعدها V-ing.",
        "الضمير يفصل الـ phrasal القابل للفصل: turn it down. look after / look for / deal with لا تنفصل."
      ],
      rules: [
        {
          t: "to أو ing",
          rows: [
            ["remember to", "يتذكر أن يفعل لاحقاً", "Remember to lock the door."],
            ["remember -ing", "يتذكر أنه فعل", "I remember locking it."],
            ["forget to", "ينسى أن يفعل", "I forgot to call."],
            ["forget -ing", "ينسى حدثاً صار", "I'll never forget meeting her."],
            ["stop to", "يتوقف كي يفعل", "He stopped to rest."],
            ["stop -ing", "يقلع عن", "He stopped smoking."],
            ["try to", "يبذل جهداً", "Try to open it."],
            ["try -ing", "يجرّب طريقة", "Try pressing the button."],
            ["regret to", "يأسف لإبلاغ خبر", "We regret to inform you."],
            ["regret -ing", "يندم على ما فعل", "I regret telling him."],
            ["mean to", "ينوي", "I meant to call."],
            ["mean -ing", "يستلزم", "It means waiting."]
          ],
          trap: "suggest to go خطأ. look forward to see خطأ. I'd like to go وليس I'd like going. can't help / it's worth / it's no use + V-ing."
        },
        {
          t: "أفعال مركبة وتعابير",
          ps: [
            "turn down يرفض أو يخفض، turn up يظهر، give up يترك، put off يؤجل، call off يلغي، carry out ينفّذ، find out يكتشف، set up يؤسّس، bring about يسبّب، come up with يبتكر، run out of ينفد، break down يتعطل.",
            "a number of + جمع. the number of + مفرد.",
            "as a result of, according to, in terms of, play a role in, take into account, be likely to, be bound to."
          ]
        }
      ]
    },
    {
      id: "link",
      n: "9",
      title: "أدوات الربط",
      blurb: "أول سؤال: بعدها جملة ولا اسم؟ وهل تبدأ جملة جديدة؟",
      ideas: [
        "because / although / while + جملة. because of / despite / during + اسم أو V-ing.",
        "despite of خطأ. Although his tiredness خطأ.",
        "however / therefore / moreover بداية جملة جديدة: نقطة أو فاصلة منقوطة قبلها، وفاصلة بعدها.",
        "so نتيجة بين جملتين. because سبب. لا تعكس السبب والنتيجة.",
        "in order to + V1 للغرض. so that + جملة غالباً مع can/will/could.",
        "while = أثناء + جملة، أو تضاد. since = منذ، أو لأن. as = لأن أو عندما أو كما، والسياق يحسم."
      ],
      rules: [
        {
          t: "السبب والتضاد والنتيجة",
          rows: [
            ["because / since / as", "سبب + جملة", "because he was ill"],
            ["because of / due to / owing to", "سبب + اسم", "because of the rain"],
            ["although / though / even though", "تضاد + جملة", "Although it was cold, we went."],
            ["despite / in spite of", "تضاد + اسم أو V-ing", "Despite the cold / In spite of being tired"],
            ["however / nevertheless", "تضاد، جملة جديدة", "It was cold. However, we went."],
            ["so", "نتيجة داخل الجملة", "He was late, so he missed the bus."],
            ["therefore / thus / consequently", "نتيجة، جملة جديدة", "He was late. Therefore, he missed it."],
            ["so that / in order to", "غرض: جملة / مصدر", "so that he can pass / in order to pass"]
          ],
          trap: "It rained, however we went خطأ. الصح: It rained. However, we went. Despite the fact that + جملة إذا بدك جملة بعد despite."
        },
        {
          t: "so / such والزمن",
          ps: [
            "so + صفة/ظرف + that: She was so tired that she slept.",
            "such + (a/an) + صفة + اسم + that: It was such a hard exam that many failed.",
            "during + اسم. while + جملة: during the lecture / while he was talking.",
            "By the time + جملة غالباً مع Perfect: By the time she arrived, we had left."
          ]
        }
      ]
    },
    {
      id: "advan",
      n: "10",
      title: "مقارنة وتراكيب متقدمة",
      blurb: "التوازي، القلب بعد النفي، والسببية have/get something done.",
      ideas: [
        "as + صفة أصلية + as. the + مقارنة، the + مقارنة = كلما.",
        "both ... and فعل جمع وبنية متوازية. either...or / neither...nor / not only...but also: الفعل مع الأقرب.",
        "neither ... nor الفعل مثبت لأن النفي داخل الأداة.",
        "موافقة: So + مساعد + فاعل. Neither + مساعد مثبت + فاعل. الماضي بلا مساعد → did.",
        "إذا بدأت الجملة بـ Never / Hardly / No sooner / Not only / Only after ينقلب المساعد قبل الفاعل.",
        "Hardly ... when. No sooner ... than. الاثنان مع Past Perfect.",
        "I had my car repaired = غيري أصلحها. I fixed my car = أنا أصلحتها."
      ],
      rules: [
        {
          t: "مقارنة وربط مزدوج",
          rows: [
            ["as ... as", "تساوٍ", "as tall as his father"],
            ["not as / so ... as", "أقل", "not as interesting as"],
            ["the more ..., the better", "كلما", "The more you study, the better you do."],
            ["colder and colder", "ازدياد تدريجي", "more and more difficult"],
            ["both ... and", "الاثنان، فعل جمع", "Both Ali and Sara are students."],
            ["either ... or", "أحدهما، فعل الأقرب", "Either he or I am wrong."],
            ["neither ... nor", "لا هذا ولا ذاك", "Neither he nor she knows."],
            ["not only ... but also", "ليس فقط", "Not only the students but also the teacher was late."]
          ],
          trap: "either...nor خطأ. not only...and also خطأ. both to read and writing خطأ لأن الطرفين لازم نفس النوع."
        },
        {
          t: "قلب وموافقة وسببية",
          ps: [
            "I like tea. So do I. / I don't like tea. Neither do I. / She is happy. So am I. / He went. So did I.",
            "Never have I seen such a view. Rarely does he complain. Only after he left did I realize.",
            "Hardly had I arrived when it rained. No sooner had he left than she called.",
            "Under no circumstances should you open it.",
            "have/get + شيء + V3: I had my car repaired. She got her hair cut.",
            "have + شخص + V1: I had him repair it. get + شخص + to V1: I got him to repair it.",
            "make + شخص + V1 إجبار. let + شخص + V1 سماح."
          ],
          trap: "Neither don't I خطأ. Hardly ... than خطأ. No sooner ... when خطأ."
        }
      ]
    },
    {
      id: "vocab",
      n: "11",
      title: "مفردات أكاديمية",
      blurb: "احفظ التضاد واتجاه السبب. الكلمة متعددة المعاني تُفهم من الجملة.",
      ideas: [
        "lead to / result in / bring about: السبب ثم النتيجة. result from / stem from: النتيجة ثم السبب.",
        "rise بلا مفعول (الأسعار ترتفع). raise بمفعول (هم يرفعون السعر).",
        "affect فعل. effect اسم. economic يخص الاقتصاد. economical موفّر.",
        "a number of جمع. the number of مفرد.",
        "immigrant وافد. emigrant مغادر. enroll يلتحق وعكسه withdraw."
      ],
      rules: [
        {
          t: "بحث وتقنية وإدارة",
          rows: [
            ["research / analyze / evidence", "بحث / يحلّل / دليل", "hypothesis فرضية، survey مسح"],
            ["enroll ≠ withdraw", "يلتحق / ينسحب", "attend يحضر ≠ miss"],
            ["acquire = obtain ≠ lose", "يكتسب", "assess يقيّم، require يتطلب"],
            ["invent / innovation / device", "يخترع / ابتكار / جهاز", "breakthrough اختراق علمي"],
            ["obsolete = outdated ≠ modern", "عفا عليه الزمن", "efficient كفؤ ≠ wasteful"],
            ["automatic ≠ manual", "آلي / يدوي", "virtual افتراضي ≠ real"],
            ["profit ≠ loss", "ربح / خسارة", "revenue دخل ≠ expenses"],
            ["employ ≠ dismiss", "يوظّف / يفصل", "bankrupt مفلس ≠ solvent"],
            ["inflation ≠ deflation", "تضخم / انكماش", "merge يندمج ≠ split"]
          ]
        },
        {
          t: "بيئة ومجتمع وتغيّر",
          rows: [
            ["renewable ≠ non-renewable", "متجدد", "conserve يحافظ ≠ waste / destroy"],
            ["harmful ≠ beneficial", "ضار / نافع", "emission انبعاث، drought جفاف، flood فيضان"],
            ["poverty ≠ wealth", "فقر / غنى", "unemployment بطالة ≠ employment"],
            ["prevent = avoid ≠ cause", "يمنع", "recover يتعافى ≠ relapse"],
            ["shortage = lack ≠ surplus", "نقص / فائض", "obstacle عقبة ≠ opportunity"],
            ["increase / rise ≠ decrease / fall", "يزداد / ينخفض", "improve ≠ worsen"],
            ["gradual ≠ sudden", "تدريجي / مفاجئ", "significant = considerable ≠ trivial"],
            ["expand ≠ shrink", "يتوسع / ينكمش", "stable مستقر ≠ unstable"]
          ]
        },
        {
          t: "كلمات بعدة معانٍ",
          ps: [
            "issue: قضية، أو يصدر وثيقة، أو عدد مجلة.",
            "address: عنوان، أو يعالج مشكلة، أو يخاطب جمهوراً.",
            "mean: يعني، أو بخيل، أو متوسط.",
            "charge: رسوم أو تهمة، أو يشحن، أو in charge of يتولى.",
            "present: حالي، أو هدية، أو يقدّم تقريراً.",
            "conduct: يجري بحثاً، أو سلوك، أو يقود.",
            "major: رئيسي، أو تخصص جامعي. fine: غرامة، أو بخير. right: صحيح، أو حق، أو يمين."
          ]
        }
      ]
    },
    {
      id: "word",
      n: "12",
      title: "تكوين الكلمة",
      blurb: "نوع الكلمة الناقصة يطلع من اللي قبلها وبعدها، مو من شكلها بس.",
      ideas: [
        "a/the/صفة ملكية قبل الفراغ ثم اسم بعده: غالباً صفة. الفراغ فاعل الجملة: اسم. بعد فعل حركة في آخر الجملة: ظرف.",
        "بعد be/seem/look: صفة. بعد very/too/so: صفة أو ظرف. بعد حرف جر: اسم أو V-ing. بعد modal: V1. بعد have: V3.",
        "-ing يسبّب الشعور (boring). -ed يشعر به (bored).",
        "نفي: un عام، in عام، im قبل b/m/p، il قبل l، ir قبل r، dis عكس، mis خطأ.",
        "friendly, lovely, lonely, likely, costly صفات رغم ly. الظرف: in a friendly way.",
        "economic نمو اقتصادي. economical موفّر."
      ],
      rules: [
        {
          t: "اللواحق والسوابق",
          rows: [
            ["اسم", "-tion, -ment, -ness, -ity, -er", "information, movement, happiness, ability"],
            ["فعل", "-ize, -ify, -ate, -en", "modernize, simplify, widen"],
            ["صفة", "-ful, -less, -ous, -able, -al, -ive", "careful, useless, reliable"],
            ["ظرف", "-ly", "carefully, successfully"],
            ["un- / in- / im-", "نفي", "unable, incorrect, impossible"],
            ["il- / ir-", "قبل l / قبل r", "illegal, irregular"],
            ["dis- / mis- / re-", "عكس / خطأ / مرة أخرى", "disagree, misunderstand, rewrite"]
          ]
        },
        {
          t: "عائلة الكلمة والموقع",
          rows: [
            ["success", "اسم", "The success of the plan"],
            ["successful", "صفة", "a successful plan / She is successful"],
            ["succeed", "فعل", "They succeed / can succeed"],
            ["successfully", "ظرف", "It ended successfully"],
            ["economy", "اسم", "the economy"],
            ["economic", "صفة: اقتصادي", "economic growth"],
            ["economical", "صفة: موفّر", "an economical car"]
          ],
          ex: "The film is boring. I am bored.",
          trap: "لا تختر الظرف بعد be، ولا الاسم بعد very، ولا المصدر بعد modal."
        }
      ]
    },
    {
      id: "blank",
      n: "13",
      title: "استراتيجية الفراغين",
      blurb: "الخيار لازم يصحّ بالفراغين معاً. ابدأ بالفراغ الأسهل واحذف.",
      ideas: [
        "اقرأ الجملة كاملة قبل الخيارات، وافهم المعنى بالعربي.",
        "حدّد نوع كل فراغ من اللي حوله: فعل، حرف، ربط، صفة.",
        "الفراغ الأسهل (زمن واضح أو حرف ثابت) يسقط خيارين أو ثلاثة.",
        "إذا صح نحوياً أكثر من خيار، المعنى يحسم.",
        "both ... and و not only ... but also: التوازي، نفس نوع الكلمة بالطرفين.",
        "لا تترك سؤالاً فاضي. احذف المستحيل واختر بين الباقي."
      ],
      rules: [
        {
          t: "إشارات سريعة",
          rows: [
            ["yesterday / ago / last / in 1999", "Past Simple", "She left two days ago."],
            ["since + نقطة", "غالباً Present Perfect", "وقد تعني لأن"],
            ["already / yet / just / so far", "Present Perfect", "Have you finished yet?"],
            ["by the time + ماضٍ", "Past Perfect بالجواب", "By the time he came, we had left."],
            ["by the time + حاضر", "Future Perfect", "By the time he comes, we will have left."],
            ["if + حاضر", "will + V1", "If you study, you will pass."],
            ["if + ماضٍ", "would + V1", "If I were rich, I would travel."],
            ["if + past perfect", "would have + V3", "If I had known, I would have told you."],
            ["enjoy / suggest / avoid", "+ V-ing", "suggest going"],
            ["want / decide / manage", "+ to V1", "decided to go"],
            ["Never / Hardly أول الجملة", "قلب", "Hardly had he arrived when..."]
          ],
          trap: "since ليست دائماً Perfect: Since it was late, we left = لأن. والكلمة الدالة مؤشر، والمعنى إذا عارضها هو الحكم."
        }
      ]
    },
    {
      id: "pair",
      n: "14",
      title: "فروقات تقع فيها الأخطاء",
      blurb: "هذي أزواج الامتحان الكلاسيكية. احفظ الاتجاه: مين بيعمل الفعل ومين بيستقبله.",
      ideas: [
        "say شيء (said to شخص). tell شخص + شيء.",
        "make ينتج نتيجة: decision, mistake, effort, progress. do يؤدي عملاً: homework, research, a favor.",
        "borrow يستعير من. lend يعير لـ.",
        "used to + V1 عادة ماضية. be used to + V-ing معتاد. get used to + V-ing يتعوّد.",
        "another + مفرد. other + جمع. others بلا اسم. the other المحدد.",
        "fewer معدود. less غير معدود. whose ملكية. who's = who is."
      ],
      rules: [
        {
          t: "الأزواج",
          rows: [
            ["despite / although", "اسم أو ing / جملة", "Despite the rain / Although it rained"],
            ["because / because of", "جملة / اسم", "Because he was ill / Because of illness"],
            ["during / while", "اسم / جملة", "during the class / while he was talking"],
            ["few / a few", "قليل جداً / بضعة، معدود", "Few passed / A few passed"],
            ["little / a little", "قليل جداً / يكفي، غير معدود", "little hope / a little hope"],
            ["rise / raise", "يرتفع وحده / يرفع شيئاً", "Prices rise. / They raised prices."],
            ["lie / lay", "يستلقي / يضع شيئاً", "He lies down. / She laid the book down."],
            ["hard / hardly", "بجد / بالكاد", "works hard / hardly works"],
            ["late / lately", "متأخر / مؤخراً", "came late / haven't seen him lately"],
            ["good / well", "صفة / ظرف", "a good singer / sings well"],
            ["affect / effect", "فعل يؤثر / اسم الأثر", "affects health / the effect of smoking"],
            ["advice / advise", "اسم غير معدود / فعل", "gave me advice / advised me to rest"],
            ["lose / loose", "يخسر / فضفاض", "lose keys / a loose shirt"],
            ["accept / except", "يقبل / ما عدا", "accept the offer / except Monday"],
            ["quiet / quite", "هادئ / تماماً أو إلى حد ما", "a quiet room / quite good"],
            ["its / it's", "ملكية / it is", "Its color / It's red"],
            ["than / then", "مقارنة / بعد ذلك", "bigger than / and then"],
            ["principal / principle", "رئيسي أو مدير / مبدأ", "the principal reason / a principle"],
            ["hear / listen to", "يسمع بلا قصد / ينصت", "I hear noise. / Listen to me."],
            ["look at / see / watch", "ينظر / يرى / يشاهد باهتمام", "look at the board / watch TV"]
          ]
        }
      ]
    }
  ];

  const bank = [];
  const seq = {};

  function add(ch, stem, answer, wrongs, why) {
    seq[ch] = (seq[ch] || 0) + 1;
    bank.push({
      id: ch + "-" + seq[ch],
      ch: ch,
      stem: stem,
      answer: answer,
      options: [answer].concat(wrongs),
      why: why
    });
  }

  add("sent", "Choose the sentence with the basic word order.", "She studies English at home every day.", ["She studies every day English at home.", "She English studies at home every day.", "Every day she studies at home English very."], "الترتيب: فعل + مفعول + مكان + زمان. الظرف ما يتقحم بين الفعل والمفعول.");
  add("sent", "He ____ late.", "is always", ["always is", "does always", "always does be"], "ظرف التكرار يأتي بعد be: He is always late.");
  add("sent", "He ____ the truth.", "never tells", ["tells never", "doesn't never tell", "never is tell"], "never قبل الفعل الرئيسي، وهي وحدها نفي. لا تجمعها مع doesn't.");
  add("sent", "Which sentence is correct?", "I like English very much.", ["I like very much English.", "I very like English.", "I like very English much."], "لا تفصل الفعل عن مفعوله بظرف.");
  add("sent", "____ she work on Fridays?", "Does", ["Do", "Is", "Has"], "Present simple مع she: Does + فاعل + V1.");
  add("sent", "Does she ____ here?", "work", ["works", "working", "worked"], "بعد does يرجع الفعل إلى V1. الـ s فقط في الإثبات.");
  add("sent", "Who ____ in this office?", "works", ["does work", "do works", "work"], "السؤال عن الفاعل بلا مساعد: Who works here?");
  add("sent", "Where ____ she work?", "does", ["do", "is", "works"], "سؤال Wh عن غير الفاعل: Wh + مساعد + فاعل + V1.");
  add("sent", "She ____ the answer.", "doesn't know", ["don't know", "not knows", "doesn't knows"], "he/she/it: doesn't + V1.");
  add("sent", "In 'They have finished', the verb have is ____.", "an auxiliary", ["a main verb meaning own", "a modal", "an adjective"], "have مساعد لأنه تبعه V3: finished. They have a car: have رئيسي بمعنى يملك.");
  add("sent", "In 'She is a teacher', the verb is is ____.", "a main verb", ["an auxiliary before V-ing", "a modal", "a past participle"], "is هنا الفعل الوحيد ويكمل المعنى. She is teaching: is مساعد.");
  add("sent", "Which sentence is correct?", "I don't know anything.", ["I don't know nothing.", "I know not nothing.", "I don't never know."], "ممنوع اجتماع نفيين. don't مع anything، أو know مع nothing.");
  add("sent", "He hardly ____ at meetings.", "speaks", ["doesn't speak", "not speaks", "speaks not"], "hardly نفي ضمني. لا تضف not.");
  add("sent", "I have ____ time today.", "no", ["not", "none", "any"], "no + اسم = not any: I have no time.");
  add("sent", "He never comes early, ____?", "does he", ["doesn't he", "isn't he", "won't he"], "never تنفي المعنى، فـ question tag يكون مثبتاً، والمساعد do.");
  add("sent", "He ____ come, although he promised.", "still hasn't", ["hasn't still", "already hasn't", "yet hasn't"], "في النفي still قبل المساعد: He still hasn't come.");

  add("tense", "She ____ tea every morning.", "drinks", ["drink", "is drinking", "has been drinking"], "every morning عادة، فـ Present Simple، ومع she نضيف s.");
  add("tense", "Water ____ at 100°C.", "boils", ["is boiling", "boil", "has boiled"], "حقيقة علمية ثابتة: Present Simple.");
  add("tense", "Listen! The baby ____.", "is crying", ["cries", "cry", "has cried"], "Listen! تعني الحدث يجري الآن: Present Continuous.");
  add("tense", "We arranged it yesterday. I ____ him tonight.", "am meeting", ["meet", "have met", "was meeting"], "ترتيب شخصي مؤكد وقريب: Present Continuous، مو الجدول الرسمي.");
  add("tense", "The train ____ at 6 according to the timetable.", "leaves", ["is leaving", "left", "has left"], "جدول رسمي: Present Simple حتى لو الوقت مستقبل.");
  add("tense", "He ____ his keys, and it annoys everyone.", "is always losing", ["always loses", "has always lost", "always is losing"], "always مع Continuous = انزعاج من عادة. always مع Simple = عادة محايدة.");
  add("tense", "I ____ him yesterday.", "saw", ["have seen", "have been seeing", "am seeing"], "yesterday وقت محدد منتهٍ: Past Simple. Present Perfect لا يأتي مع yesterday.");
  add("tense", "I ____ my keys and I still can't find them.", "have lost", ["lost", "had lost", "was losing"], "النتيجة ما زالت الآن ولا يوجد وقت منتهٍ: Present Perfect.");
  add("tense", "She ____ for three hours, and she is still at her desk.", "has been working", ["worked", "is working", "had worked"], "مدة مستمرة حتى الآن: Present Perfect Continuous.");
  add("tense", "I ____ him for ten years. He is an old friend.", "have known", ["have been knowing", "am knowing", "know since"], "know فعل حالة. المدة حتى الآن: have known، لا continuous.");
  add("tense", "Which sentence is correct?", "I have known him for years.", ["I have been knowing him for years.", "I am knowing him for years.", "I know him since years."], "أفعال الحالة لا تأتي مستمرة. since مع نقطة لا مع مدة.");
  add("tense", "By the time we arrived, the film ____.", "had started", ["started", "has started", "was started"], "الحدث الأقدم قبل وصولنا الماضي: Past Perfect.");
  add("tense", "I was sleeping when the phone ____.", "rang", ["was ringing", "had rung", "rings"], "الحدث القصير الذي يقطع: Past Simple. الطويل: Past Continuous.");
  add("tense", "When I arrived, he ____. The room was empty.", "had left", ["left", "has left", "was left"], "كان قد غادر قبل وصولي: Past Perfect. When I arrived, he left يعني غادر عند وصولي.");
  add("tense", "What does 'When I arrived, he left' mean?", "He left as I arrived; the actions follow each other.", ["He left before I arrived.", "He had been away for hours.", "He leaves whenever I arrive."], "الماضي البسيط للحدثين يعني التتابع. الأقدم يحتاج had left.");
  add("tense", "When he ____, call me.", "comes", ["will come", "came", "would come"], "جملة الزمن المستقبلية تبقى حاضراً: When he comes, call me.");
  add("tense", "Which sentence is correct?", "If it rains tomorrow, we will stay home.", ["If it will rain tomorrow, we will stay home.", "If it rains tomorrow, we would stay home.", "If it will rain, we stay."], "بعد if للمستقبل الحقيقي: حاضر في الشرط و will في الجواب.");
  add("tense", "'It's cold in here.' 'I ____ the window.'", "will close", ["am going to close", "close", "have closed"], "قرار لحظة الكلام: will. going to لخطة موضوعة من قبل.");
  add("tense", "Look at those clouds! It ____.", "is going to rain", ["will raining", "rains", "rained"], "دليل حاضر أمامك: going to. Look هي الإشارة.");
  add("tense", "I'm going to study medicine. This is ____.", "a plan I already have", ["a decision I take this second", "a habit", "a finished past event"], "going to هنا خطة سابقة. will للقرار اللحظي والوعد.");
  add("tense", "At 8 tomorrow I ____ to work.", "will be driving", ["will have driven", "drive", "am drive"], "حدث سيكون جارياً في وقت مستقبلي محدد: Future Continuous.");
  add("tense", "By June she ____.", "will have graduated", ["will graduate", "has graduated", "is graduating"], "يكتمل قبل وقت مستقبلي (by June): Future Perfect.");
  add("tense", "By the time he comes, we ____.", "will have left", ["left", "have left", "had left"], "by the time + حاضر = المستقبل لم يصر بعد، والنتيجة تكتمل قبله: will have + V3.");
  add("tense", "Have you finished ____?", "yet", ["already", "ago", "still"], "yet في نهاية السؤال أو النفي. already للإثبات.");
  add("tense", "She has ____ left. You missed her by a minute.", "just", ["yet", "ago", "still"], "just بين have و V3 وتعني قبل لحظات.");
  add("tense", "I lived in Aleppo ____ three years, then I moved in 2020.", "for", ["since", "ago", "during"], "for + مدة. هنا المدة انتهت في الماضي فالماضي البسيط صحيح. since تحتاج نقطة بداية.");
  add("tense", "I have lived here ____ 2020.", "since", ["for", "ago", "during"], "since + نقطة بداية، ومع أثر مستمر: Present Perfect.");
  add("tense", "She left two days ____.", "ago", ["since", "for", "already"], "ago يأتي بعد المدة ومع Past Simple فقط.");
  add("tense", "It's 10 a.m. I ____ two coffees this morning.", "have had", ["had", "have", "am having"], "this morning ما زالت مستمرة لأن الوقت صباح: Present Perfect.");
  add("tense", "Did he ____ to Paris last year?", "go", ["went", "gone", "goes"], "بعد Did الفعل V1: Did he go?");
  add("tense", "Which sentence stresses how many, not the duration?", "I have read three books this month.", ["I have been reading all day.", "I was reading at midnight.", "I read when I was a child."], "Present Perfect للنتيجة والعدد. Continuous للمدة.");
  add("tense", "He ____ in Cairo for five years before he moved to Damascus.", "had been living", ["has been living", "was live", "is living"], "مدة استمرت قبل حدث ماضٍ آخر: Past Perfect Continuous.");

  add("modal", "She ____ swim very well.", "can", ["can to", "cans", "can swimming"], "الـ modal + V1 بلا to وبلا s.");
  add("modal", "You ____ to see a doctor.", "ought", ["should", "must", "can"], "ought هو الـ modal الذي يأتي بعده to. should/must/can + V1 مباشرة.");
  add("modal", "He slept ten hours. He ____ be tired.", "can't", ["mustn't", "doesn't have to", "shouldn't to"], "استنتاج الاستحالة: can't. mustn't منع. don't have to عدم ضرورة.");
  add("modal", "You ____ park here. The sign says it is forbidden.", "mustn't", ["don't have to", "needn't", "can't have"], "ممنوع = mustn't. don't have to يعني غير مطلوب منك.");
  add("modal", "You ____ come if you are busy. It is optional.", "don't have to", ["mustn't", "can't", "shouldn't have"], "غير لازم ومسموح تغيّب: don't have to.");
  add("modal", "I ____ wear a uniform. It is a school rule.", "have to", ["must to", "should to", "can to"], "إلزام من نظام خارجي: have to. must أقرب لرأي المتكلم.");
  add("modal", "Look at his house and cars. He ____ be rich.", "must", ["has to", "can't", "mustn't"], "استنتاج مؤكد: must. has to ليست للاستنتاج.");
  add("modal", "You ____ have studied. The exam is over and you failed.", "should", ["must", "would", "may"], "ندم: كان ينبغي ولم يحدث = should have + V3.");
  add("modal", "You ____ have bought bread. We already had some, but you bought more.", "needn't", ["must", "should", "can't"], "عملته وما كان له داعي: needn't have + V3.");
  add("modal", "His phone is on the table. He ____ have forgotten it.", "must", ["can't", "should", "would"], "استنتاج مؤكد عن الماضي: must have + V3.");
  add("modal", "She was abroad with no signal. She ____ have received the message.", "can't", ["must", "should", "would"], "مستحيل في الماضي: can't have + V3.");
  add("modal", "He ____ read when he was four.", "could", ["can", "was able", "must have"], "قدرة عامة في الماضي: could. was able to تحتاج to، وتُستخدم لنجاح في موقف واحد.");
  add("modal", "The window was stuck, but he ____ to open it after ten minutes.", "was able", ["could", "can", "must"], "نجاح في حدث واحد محدد: was able to، حسب قاعدة الملف.");
  add("modal", "____ I come in? (formal permission)", "May", ["Must", "Should", "Shall we"], "الإذن الرسمي: May I. Shall I للعرض: هل أفعل أنا؟");
  add("modal", "You'd ____ hurry. The bus leaves in two minutes.", "better", ["should", "have", "rather to"], "had better = تحذير، وبعدها V1: You'd better hurry.");
  add("modal", "He ____ have missed the bus. I'm not sure.", "might", ["must", "can", "should"], "احتمال ضعيف في الماضي: might have + V3. must have أقوى من أن يناسب I'm not sure.");
  add("modal", "Which sentence is correct?", "You ought to go.", ["He can to swim.", "She cans swim.", "He must goes."], "ought to صحيحة. الباقي يكسر قاعدة modal + V1 بلا s وبلا to.");

  add("cond", "If you heat ice, it ____.", "melts", ["will melt", "would melt", "melted"], "Zero: حقيقة علمية. حاضر في الشرط وحاضر في الجواب.");
  add("cond", "If it rains tomorrow, we ____ at home.", "will stay", ["would stay", "stayed", "stay yesterday"], "First: احتمال حقيقي. if + حاضر، will + V1.");
  add("cond", "If I ____ you, I would accept the offer.", "were", ["am", "be", "will be"], "Second conditional رسمي: were مع كل الضمائر. If I were you.");
  add("cond", "If I had enough money, I ____ a car.", "would buy", ["will buy", "would have bought", "buy"], "خيال في الحاضر: would + V1. would have bought للماضي.");
  add("cond", "If you had studied, you ____ the exam.", "would have passed", ["would pass", "will pass", "had passed"], "Third: الشرط ماضٍ مستحيل. would have + V3.");
  add("cond", "Which sentence is correct?", "If it rains, we will cancel the trip.", ["If it will rain, we will cancel the trip.", "If it would rain, we cancel.", "If it rains, we would cancel the trip."], "لا will ولا would بعد if. الجواب الحقيقي للمستقبل: will.");
  add("cond", "If I ____ medicine, I would be a doctor now.", "had studied", ["studied", "study", "would study"], "Mixed 3→2: شرط ماضٍ (had + V3) ونتيجة حالية (would + V1 + now).");
  add("cond", "If he were more careful, he ____ the car.", "wouldn't have crashed", ["won't crash", "wouldn't crash", "didn't crash"], "Mixed 2→3: صفة حالية غير حقيقية، ونتيجة ماضية ما حصلت بهالشكل.");
  add("cond", "____ you hurry, you will be late.", "Unless", ["If not", "Except", "In case"], "unless = if not. Unless you hurry, you'll be late.");
  add("cond", "Which sentence is correct?", "Unless you study, you will fail.", ["Unless you don't study, you will fail.", "Unless you will study, you will fail.", "Unless you studied, you will fail."], "لا تجمع unless مع not، ولا تضع will في جملة الشرط.");
  add("cond", "Take an umbrella ____ it rains. Take it now, just to be safe.", "in case", ["if", "unless", "even"], "in case = تحسّب، تأخذ المظلة من الآن. if تعني لا تأخذها إلا إذا أمطرت.");
  add("cond", "I wish I ____ a bigger house. (I don't have one.)", "had", ["have", "would have", "will have"], "تمنٍ عن الحاضر غير الواقعي: wish + ماضٍ.");
  add("cond", "I wish I ____ harder last year.", "had studied", ["studied", "would study", "study"], "ندم على الماضي: wish + past perfect.");
  add("cond", "I wish it ____ raining. I'm tired of this weather.", "would stop", ["stops", "will stop", "had stop"], "انزعاج من شيء خارجك وتريد أن يتغير: wish + would.");
  add("cond", "Which sentence is correct?", "I wish I had more time.", ["I wish I would have more time.", "I wish I have more time.", "I wish I will have more time."], "لا would مع نفس الفاعل لهذا المعنى. الحاضر غير الواقعي: wish + ماضٍ.");
  add("cond", "____ I known about the delay, I would have told you.", "Had", ["Have", "Did", "Would"], "قلب رسمي: Had I known = If I had known.");
  add("cond", "I will go ____ it rains. Rain will not change my decision.", "even if", ["unless", "in case", "because of"], "even if = حتى لو، والنتيجة واحدة.");

  add("pass", "The meal ____ by the chef.", "was cooked", ["cooked", "was cooking", "has cooked"], "الماضي المجهول: was/were + V3، و by للفاعل.");
  add("pass", "English ____ in this office.", "is spoken", ["speaks", "is speaking", "spoken"], "Present Simple مجهول: am/is/are + V3.");
  add("pass", "The road ____ at the moment. Don't drive that way.", "is being repaired", ["is repaired", "is repairing", "repairs"], "الآن مستمر: is being + V3.");
  add("pass", "The work has already ____.", "been finished", ["finished", "being finished", "be finished"], "Present Perfect مجهول: has/have been + V3.");
  add("pass", "The car ____ when I walked past the garage.", "was being washed", ["was washing", "has washed", "was washed by itself"], "ماضٍ مستمر مجهول: was being + V3.");
  add("pass", "The result ____ tomorrow morning.", "will be announced", ["will announce", "will announced", "is announce"], "مستقبل مجهول: will be + V3.");
  add("pass", "This form must ____ before you leave.", "be signed", ["signed", "to be signed", "being signed"], "modal + be + V3. must لا يأخذ to.");
  add("pass", "Which sentence matches the passive gerund?", "I hate being ignored.", ["I hate been ignored.", "I hate be ignored.", "I hate being ignore."], "بعد الفعل الذي يأخذ V-ing، المجهول هو being + V3.");
  add("pass", "He wants ____ the truth.", "to be told", ["to tell", "being told", "told"], "المصدر المجهول: to be + V3. هو يريد أن يُخبَر، لا أن يخبر.");
  add("pass", "The accident ____ at midnight.", "happened", ["was happened", "was happening by", "is happened"], "happen لازم. لا مبني للمجهول.");
  add("pass", "The door was opened by him ____ a key.", "with", ["by", "from", "of"], "by للفاعل وقد ذُكر. with للأداة.");
  add("pass", "She gave me a gift. Which passive is correct?", "I was given a gift.", ["I was given to a gift.", "A gift was given me to.", "I gave was a gift."], "المفعول الشخص يصير فاعلاً: I was given a gift. أو A gift was given to me.");
  add("pass", "Which sentence is correct?", "He has a car.", ["A car is had by him.", "A car has been had.", "He is had a car."], "have بمعنى يملك لا تُبنى للمجهول.");
  add("pass", "They forced him to work all night. He ____ all night.", "was made to work", ["was made work", "made to work", "was let work"], "make في المعلوم بلا to، وفي المجهول: be made to + V1.");
  add("pass", "Hamlet was written ____ Shakespeare.", "by", ["with", "from", "of"], "الفاعل المهم بعد by.");
  add("pass", "People say he is rich. Which sentence matches?", "He is said to be rich.", ["He is said be rich.", "He said to be rich.", "It says him to be rich."], "reporting: He is said to be rich = It is said that he is rich.");

  add("noun", "She gave me a useful ____.", "piece of advice", ["advice", "advices", "an advice"], "advice غير معدود. القطعة: a piece of advice.");
  add("noun", "The news ____ surprising.", "is", ["are", "were", "have"], "news مفرد دائماً رغم شكلها.");
  add("noun", "I need ____ information about the course.", "some", ["an", "many", "these"], "information غير معدود: some information، لا a/an ولا many.");
  add("noun", "We'll be back in ____ hour.", "an", ["a", "the", "one"], "h في hour صامتة، فالصوت متحرك: an hour.");
  add("noun", "She studies at ____ university in Berlin.", "a", ["an", "a an", "an a"], "university تبدأ بصوت /j/ الساكن: a university. الفخ الشائع an.");
  add("noun", "I saw a man outside. ____ man was very tall.", "The", ["A", "An", "—"], "الذكر الثاني لشيء محدد: the.");
  add("noun", "____ is essential for life.", "Water", ["The water", "A water", "An water"], "غير معدود بمعنى عام: بلا أداة.");
  add("noun", "The man ____ called this morning is my uncle.", "who", ["which", "whom", "whose"], "فاعل عاقل: who. whom للمفعول.");
  add("noun", "The man ____ I met is a doctor. (formal object)", "whom", ["which", "whose", "what"], "مفعول عاقل في الأسلوب الرسمي: whom.");
  add("noun", "The girl ____ bag was stolen started crying.", "whose", ["who", "which", "that"], "whose للملكية وبعدها اسم مباشرة.");
  add("noun", "My brother, ____ lives in Paris, is a pilot.", "who", ["that", "which", "whom"], "صلة غير محددة بعد فاصلة: who لا that.");
  add("noun", "The city ____ I was born is small.", "in which", ["in that", "which in", "at that"], "that لا تأتي بعد حرف جر. in which أو where.");
  add("noun", "This book is ____.", "mine", ["my", "me", "myself"], "ضمير الملكية بلا اسم بعده: mine.");
  add("noun", "He cut ____ while he was cooking.", "himself", ["hisself", "him", "his"], "الفاعل هو المفعول: himself. لا hisself.");
  add("noun", "The cat licked ____ paw.", "its", ["it's", "it", "its'"], "its ملكية. it's = it is.");
  add("noun", "He drives ____.", "carefully", ["careful", "care", "carefuly"], "بعد فعل الحركة ظرف: carefully.");
  add("noun", "She looks ____ today.", "happy", ["happily", "happiness", "more happily"], "look فعل حالة، وبعده صفة لا ظرف.");
  add("noun", "This painting is ____ that one.", "more beautiful than", ["beautifuller than", "more beautifuller than", "the most beautiful than"], "الصفة الطويلة: more + صفة + than. لا -er ولا more مع -er.");
  add("noun", "He is ____ student in the class.", "the best", ["the better", "best", "the most best"], "صيغة التفضيل تحتاج the، و good → the best. لا most مع best.");
  add("noun", "It's ____ hot to work outside.", "too", ["enough", "so", "very"], "too + صفة + to = زيادة تمنع الفعل.");
  add("noun", "He is old ____ to drive.", "enough", ["too", "so", "such"], "enough بعد الصفة: old enough to.");
  add("noun", "____ students passed, so the teacher was upset.", "Few", ["A few", "Little", "A little"], "few + جمع معدود = قليل جداً بمعنى سلبي. a few = بضعة إيجابي.");
  add("noun", "I have ____ money. I can't even buy a ticket.", "little", ["a little", "few", "a few"], "little + غير معدود = شبه معدوم. a little = قليل لكنه يكفي.");
  add("noun", "Neither answer ____ correct.", "is", ["are", "have", "were"], "neither + اسم مفرد، والفعل مفرد.");
  add("noun", "I invited ten people. ____ of them came.", "None", ["Neither", "Either", "Both"], "ثلاثة فأكثر: none. neither / both / either لاثنين فقط.");
  add("noun", "It was ____ cold day that we stayed in.", "such a", ["so", "so a", "such"], "such + a + صفة + اسم. so + صفة بلا اسم: so cold.");
  add("noun", "She was ____ tired that she fell asleep.", "so", ["such", "such a", "too"], "so + صفة + that.");
  add("noun", "The police ____ outside.", "are", ["is", "was", "has"], "police جمع دائماً.");
  add("noun", "One ____ is not enough. We need clearer criteria.", "criterion", ["criteria", "criterium", "criterias"], "criterion مفرد، criteria جمع.");

  add("prep", "The class starts ____ 5 pm.", "at", ["on", "in", "by"], "الساعة: at.");
  add("prep", "The meeting is ____ Monday morning.", "on", ["at", "in", "by"], "يوم، وحتى يوم + جزء من اليوم: on Monday morning.");
  add("prep", "She was born ____ 2001.", "in", ["on", "at", "since"], "السنة والشهر: in.");
  add("prep", "I don't like walking alone ____ night.", "at", ["in", "on", "by"], "at night استثناء. in the morning / afternoon / evening.");
  add("prep", "I usually read ____ the morning.", "in", ["at", "on", "by"], "جزء اليوم: in the morning. الليل: at night.");
  add("prep", "She has lived here ____ 2019.", "since", ["for", "ago", "during"], "since + نقطة بداية.");
  add("prep", "She has lived here ____ six years.", "for", ["since", "ago", "by"], "for + مدة.");
  add("prep", "Please finish the report ____ Friday. Friday is the deadline.", "by", ["until", "since", "during"], "by = يكتمل العمل قبل الموعد أو عنده. until للاستمرار.");
  add("prep", "I will wait ____ 6. Don't leave before me.", "until", ["by", "since", "ago"], "until = الحالة تستمر إلى تلك النقطة.");
  add("prep", "We arrived ____ the airport two hours early.", "at", ["in", "to", "on"], "arrive at لمكان صغير أو مبنى. arrive in لمدينة أو دولة.");
  add("prep", "We arrived ____ Paris at noon.", "in", ["at", "to", "on"], "مدينة: arrive in.");
  add("prep", "She is interested ____ learning Arabic.", "in", ["on", "at", "to"], "interested in + اسم أو V-ing.");
  add("prep", "He is very good ____ maths.", "at", ["in", "on", "of"], "good at / bad at.");
  add("prep", "Success depends ____ preparation.", "on", ["of", "in", "at"], "depend on / rely on.");
  add("prep", "This bag belongs ____ me.", "to", ["for", "at", "with"], "belong to.");
  add("prep", "The committee consists ____ five members.", "of", ["from", "with", "in"], "consist of = يتكوّن من.");
  add("prep", "Which sentence is correct?", "Let's discuss the problem.", ["Let's discuss about the problem.", "Let's discuss on the problem.", "Let's discuss for the problem."], "discuss بلا حرف جر.");
  add("prep", "Which sentence is correct?", "She married him in 2020.", ["She married with him in 2020.", "She married to him in 2020.", "She married of him in 2020."], "marry بلا حرف جر.");
  add("prep", "I look forward to ____ you next month.", "meeting", ["meet", "to meet", "met"], "to هنا حرف جر، وبعدها V-ing.");
  add("prep", "There is no easy solution ____ this problem.", "to", ["of", "for", "about"], "solution to حسب الملف.");
  add("prep", "The reason ____ the delay was the storm.", "for", ["of", "to", "about"], "reason for. cause of.");
  add("prep", "The cause ____ the fire is still unknown.", "of", ["for", "to", "about"], "cause of. لا تخلطها مع reason for.");
  add("prep", "The new tax had a direct effect ____ prices.", "on", ["in", "to", "of"], "effect / impact on.");
  add("prep", "We sat ____ the car and later ____ the bus.", "in / on", ["on / in", "at / at", "in / in"], "in a car. on the bus / train / plane.");
  add("prep", "This secret is ____ you and me.", "between", ["among", "through", "across"], "between لاثنين. among لجماعة.");
  add("prep", "He was standing ____ the crowd of students.", "among", ["between", "through", "into"], "ثلاثة فأكثر غير محددين: among.");
  add("prep", "Drive ____ the tunnel, then walk ____ the bridge.", "through / across", ["across / through", "over / into", "along / onto"], "through داخل حيز كالنفق. across من طرف إلى طرف على سطح كالجسر.");
  add("prep", "I agree ____ Sara, but I don't agree ____ her proposal.", "with / to", ["to / with", "on / with", "with / on"], "agree with شخص. agree to اقتراح. agree on موضوع.");
  add("prep", "Which sentence is correct?", "Go home now.", ["Go to home now.", "Go at home now.", "Go in home now."], "home هنا ظرف، بلا to.");

  add("verb", "I enjoy ____ on Fridays.", "reading", ["to read", "read", "to reading"], "enjoy + V-ing.");
  add("verb", "He decided ____ the job.", "to leave", ["leaving", "leave", "to leaving"], "decide + to V1.");
  add("verb", "She suggested ____ early.", "leaving", ["to leave", "leave", "to leaving"], "suggest / recommend / avoid / enjoy / finish / mind + V-ing، لا to.");
  add("verb", "The joke made him ____.", "laugh", ["to laugh", "laughing", "laughed"], "make + شخص + V1 بلا to.");
  add("verb", "He ____ to stay late. He had no choice.", "was made", ["was made him", "made", "let"], "المجهول: be made to + V1.");
  add("verb", "She let me ____ early.", "go", ["to go", "going", "went"], "let + شخص + V1 بلا to.");
  add("verb", "She asked me ____ outside.", "to wait", ["wait", "waiting", "waited"], "ask / tell / allow / advise + شخص + to V1.");
  add("verb", "Remember ____ the door before you leave. Don't forget.", "to lock", ["locking", "lock", "locked"], "remember to = مهمة لم تُفعل بعد.");
  add("verb", "I remember ____ the door. I can still see myself doing it.", "locking", ["to lock", "lock", "locked"], "remember + V-ing = ذكرى فعل حصل.");
  add("verb", "He stopped ____ two years ago. He is healthier now.", "smoking", ["to smoke", "smoke", "to smoking"], "stop + V-ing = أقلع عن العادة.");
  add("verb", "He stopped ____ a short rest, then continued driving.", "to have", ["having", "have", "had"], "stop to = توقف كي يفعل شيئاً آخر.");
  add("verb", "I regret ____ him the secret.", "telling", ["to tell", "tell", "told"], "regret + V-ing = ندم على ما فعل.");
  add("verb", "We regret ____ you that the flight is cancelled.", "to inform", ["informing", "inform", "informed"], "regret to = يأسف لإبلاغ خبر رسمي الآن.");
  add("verb", "I'd like ____ with you.", "to go", ["going", "go", "to going"], "would like / would love / would prefer + to V1.");
  add("verb", "The music is too loud. Please ____.", "turn it down", ["turn down it", "it turn down", "turn it to down"], "المفعول ضمير في phrasal قابل للفصل: بين الفعل والحرف.");
  add("verb", "Which sentence is correct?", "She looks after her mother.", ["She looks her mother after.", "She looks after to her mother.", "She after looks her mother."], "look after لا ينفصل.");
  add("verb", "The old city is worth ____.", "visiting", ["to visit", "visit", "to visiting"], "it's worth / it's no use / can't help + V-ing.");
  add("verb", "He succeeded ____ passing the exam.", "in", ["on", "at", "to"], "succeed in + V-ing.");
  add("verb", "I am used to ____ up early.", "getting", ["get", "got", "be get"], "be used to + V-ing = معتاد الآن. used to + V1 = عادة ماضية.");
  add("verb", "They ____ the meeting because the speaker was ill.", "called off", ["called up", "turned down", "came up with"], "call off = يلغي. put off = يؤجل. turn down = يرفض.");
  add("verb", "We ____ fuel in the middle of the desert.", "ran out of", ["ran out", "broke down of", "took over"], "run out of + اسم = نفد منا.");

  add("link", "____ he was tired, he kept working.", "Although", ["Despite", "Because of", "Despite of"], "although + جملة فيها فاعل وفعل. despite + اسم.");
  add("link", "____ the rain, we went out.", "Despite", ["Although", "Because", "Even though"], "despite + اسم. although / even though + جملة.");
  add("link", "____ being tired, he finished the report.", "In spite of", ["Although", "Even though", "Despite of"], "in spite of + V-ing. لا despite of ولا in spite + جملة مباشرة.");
  add("link", "We stayed in ____ the rain.", "because of", ["because", "although", "so"], "because of + اسم.");
  add("link", "We stayed in ____ it was raining.", "because", ["because of", "despite", "during"], "because + جملة.");
  add("link", "Which sentence is correct?", "It was cold. However, we went out.", ["It was cold, however we went out.", "It was cold however, we went out.", "Despite, it was cold we went out."], "however تبدأ جملة جديدة: نقطة أو فاصلة منقوطة قبلها، وفاصلة بعدها.");
  add("link", "He was late, ____ he missed the bus.", "so", ["because", "although", "despite"], "so نتيجة. because تعكس الاتجاه: التأخر هو السبب.");
  add("link", "He was late. ____, he missed the bus.", "Therefore", ["Because", "Although", "Despite"], "therefore نتيجة في جملة جديدة.");
  add("link", "He studies hard ____ pass.", "in order to", ["so that", "for", "in order that"], "in order to + V1. so that / in order that + جملة.");
  add("link", "He studies so that he ____ pass.", "can", ["passing", "to pass", "passed"], "so that + جملة، وغالباً can أو will أو could.");
  add("link", "I almost fell asleep ____ the lecture.", "during", ["while", "although", "because"], "during + اسم.");
  add("link", "I almost fell asleep ____ he was talking.", "while", ["during", "despite", "because of"], "while + جملة.");
  add("link", "It was ____ a hard exam that many students failed.", "such", ["so", "too", "very"], "such a + صفة + اسم + that.");
  add("link", "____ you are here, help me with these boxes.", "Since", ["During", "For", "Still"], "since هنا = لأن / بما أن، لا منذ.");
  add("link", "Which pair is correct?", "Due to the storm, the flight was cancelled.", ["Due to it stormed, the flight was cancelled.", "Because of it was stormy, we left.", "Although the storm, we left."], "due to / because of + اسم. although + جملة كاملة.");

  add("advan", "He is ____ tall as his father.", "as", ["so", "more", "too"], "التساوي: as + صفة أصلية + as. so تأتي في النفي: not so tall as.");
  add("advan", "This book is not ____ interesting as that one.", "as", ["more", "too", "very"], "not as + صفة + as = أقل. more تحتاج than.");
  add("advan", "The ____ you study, the better you do.", "more", ["most", "much", "many"], "the + مقارنة، the + مقارنة: The more ..., the better ...");
  add("advan", "It's getting ____.", "colder and colder", ["more colder", "the colder", "coldest and coldest"], "ازدياد تدريجي للصفة القصيرة: colder and colder. للطويلة: more and more difficult.");
  add("advan", "Both Ali and Sara ____ in the same class.", "are", ["is", "was", "has"], "both ... and فعل جمع.");
  add("advan", "Either he or I ____ wrong.", "am", ["are", "is", "be"], "either ... or: الفعل يوافق الأقرب، وهنا I → am.");
  add("advan", "Neither he nor she ____ the answer.", "knows", ["know", "don't know", "doesn't knows"], "الفعل مثبت لأن النفي في neither/nor، ويوافق she: knows.");
  add("advan", "Not only the students but also the teacher ____ late.", "was", ["were", "are", "have"], "الفعل مع الأقرب: the teacher مفرد → was.");
  add("advan", "She enjoys both ____.", "reading and writing", ["to read and writing", "reading and to write", "to reading and write"], "التوازي: الطرفان نفس النوع.");
  add("advan", "'I like tea.' '____.'", "So do I.", ["So I do.", "Neither do I.", "So am I."], "الموافقة على إثبات: So + مساعد + فاعل. So I do تأكيد عن نفس الشخص لا موافقة.");
  add("advan", "'I don't like tea.' '____.'", "Neither do I.", ["Neither don't I.", "So do I.", "I don't too."], "الموافقة على نفي: Neither + مساعد مثبت + فاعل.");
  add("advan", "'She went home early.' '____.'", "So did I.", ["So do I.", "So have I.", "Neither did I."], "الماضي البسيط بلا مساعد: did.");
  add("advan", "Never ____ such a view.", "have I seen", ["I have seen", "did I saw", "I saw"], "نفي في أول الجملة يقلب المساعد: Never have I seen.");
  add("advan", "Which sentence is correct?", "Hardly had I arrived when it rained.", ["Hardly had I arrived than it rained.", "Hardly I had arrived when it rained.", "No sooner had I arrived when it rained."], "Hardly ... when. No sooner ... than. والاثنان مع had.");
  add("advan", "No sooner ____ than she called.", "had he left", ["he had left", "did he leave", "has he left"], "No sooner + had + فاعل + V3 + than.");
  add("advan", "What does 'I had my car repaired' mean?", "Someone else repaired it for me.", ["I repaired it myself.", "I repaired another person's car.", "The car repaired itself."], "have + شيء + V3 = تطلب أن يفعله غيرك.");
  add("advan", "I got him ____ the car.", "to repair", ["repair", "repaired", "repairing"], "get + شخص + to V1. have + شخص + V1 بلا to.");
  add("advan", "Under no circumstances ____ that door.", "should you open", ["you should open", "should you to open", "you must to open"], "القلب بعد Under no circumstances: مساعد + فاعل.");
  add("advan", "Only after he left ____ the truth.", "did I realize", ["I realized", "I did realize", "had I realize"], "Only after + جملة، ثم قلب: did + فاعل + V1.");

  add("vocab", "Students who want to join the course must ____ by Sunday.", "enroll", ["withdraw", "graduate", "assess"], "enroll in = يلتحق. withdraw = ينسحب، وهو العكس.");
  add("vocab", "The opposite of enroll is ____.", "withdraw", ["attend", "acquire", "require"], "withdraw ينسحب من البرنامج.");
  add("vocab", "This machine is ____. Nobody uses this model anymore.", "obsolete", ["efficient", "virtual", "manual"], "obsolete = outdated، عفا عليه الزمن. عكسه modern.");
  add("vocab", "Prices ____ sharply last winter.", "rose", ["raised", "arose a tax", "increased them"], "rise بلا مفعول: الأسعار ترتفع وحدها. الماضي rose.");
  add("vocab", "The company ____ its prices in March.", "raised", ["rose", "risen", "arose"], "raise بمفعول: هم رفعوا الأسعار. الماضي raised.");
  add("vocab", "Smoking ____ your health.", "affects", ["effects", "affect", "effect"], "affect فعل. مع smoking المفرد: affects.");
  add("vocab", "The ____ of smoking can be serious.", "effect", ["affect", "affects", "effective"], "effect اسم بمعنى الأثر.");
  add("vocab", "Years of smoking can ____ lung disease.", "lead to", ["result from", "stem from", "arise from"], "lead to: السبب أولاً ثم النتيجة. result from بالعكس.");
  add("vocab", "His illness ____ years of smoking.", "results from", ["leads to", "brings about", "causes to"], "المرض نتيجة، والتدخين مصدر: result from / stem from.");
  add("vocab", "Solar power is a ____ source of energy.", "renewable", ["harmful", "endangered", "depleted"], "renewable متجدد. عكسه non-renewable.");
  add("vocab", "Someone who comes to live in a new country is an ____.", "immigrant", ["emigrant", "employer", "emission"], "immigrant وافد إلى البلد. emigrant مغادر من بلده.");
  add("vocab", "There is a serious ____ of clean water.", "shortage", ["surplus", "habitat", "budget"], "shortage = نقص. surplus = فائض.");
  add("vocab", "____ students are absent today.", "A number of", ["The number of", "Much", "Little"], "a number of = عدد منهم، والفعل جمع. the number of = الرقم نفسه، والفعل مفرد.");
  add("vocab", "The number of students ____ increasing.", "is", ["are", "have", "were"], "the number of مفرد.");
  add("vocab", "We saw strong ____ growth last year.", "economic", ["economical", "economy", "economics car"], "economic = متعلق بالاقتصاد. economical = موفّر.");
  add("vocab", "This car is ____. It uses very little fuel.", "economical", ["economic", "economy", "economist"], "economical = موفّر في الاستهلاك.");
  add("vocab", "In 'We must address the problem', address means ____.", "deal with", ["write a home address", "a magazine issue", "a formal speech only"], "address the problem = يعالج المشكلة.");
  add("vocab", "The change was ____, not sudden.", "gradual", ["rapid", "trivial", "unstable"], "gradual تدريجي. عكسه sudden. significant عكسه trivial.");
  add("vocab", "The company made a ____, not a loss.", "profit", ["budget", "deadline", "merger"], "profit ربح. عكسه loss.");
  add("vocab", "These old laws ____ wildlife. We should protect it instead.", "harm", ["conserve", "preserve", "sustain"], "السياق: العكس من الحماية. harm يضر. conserve / preserve يحافظ.");

  add("word", "The ____ of the plan depends on funding.", "success", ["successful", "succeed", "successfully"], "بعد the وقبل of نحتاج اسماً: success.");
  add("word", "It was a ____ plan.", "successful", ["success", "succeed", "successfully"], "بين a والاسم صفة: a successful plan.");
  add("word", "The project ended ____.", "successfully", ["successful", "success", "succeed"], "يصف الفعل ended، فهو ظرف.");
  add("word", "If we prepare well, we will ____.", "succeed", ["success", "successful", "successfully"], "بعد will فعل أصلي: succeed.");
  add("word", "The lecture was ____, so I felt ____.", "boring / bored", ["bored / boring", "boring / boring", "bored / bored"], "-ing يسبّب الشعور. -ed يصف من يشعر.");
  add("word", "Finishing today is ____. There is not enough time.", "impossible", ["unpossible", "dispossible", "impossiblely"], "نفي قبل p: im- لا un-.");
  add("word", "It is ____ to drive without a licence.", "illegal", ["unlegal", "inlegal", "dislegal"], "قبل l: il-.");
  add("word", "His attendance has been ____ this month.", "irregular", ["unregular", "inregular", "disregular"], "قبل r: ir-.");
  add("word", "Which sentence is correct?", "She spoke in a friendly way.", ["She spoke friendlyly.", "She spoke friendlily.", "She spoke friendly."], "friendly صفة رغم ly. الظرف عبارة: in a friendly way.");
  add("word", "____ growth slowed down in 2024.", "Economic", ["Economical", "Economy", "Economically"], "النمو الاقتصادي: economic growth. Economically ظرف.");
  add("word", "He ____ the instructions and did the opposite.", "misunderstood", ["understood again", "disunderstood", "ununderstood"], "mis- = بشكل خاطئ.");
  add("word", "She is ____ to attend. She is abroad.", "unable", ["disable", "inable", "misable"], "نفي able: unable. disable فعل بمعنى يعطّل.");
  add("word", "By ____ every day, he passed.", "studying", ["study", "to study", "studied"], "بعد حرف الجر By: V-ing.");
  add("word", "This tool is extremely ____.", "useful", ["use", "usefully", "usefulness"], "extremely قبل صفة. usefully ظرف، usefulness اسم.");
  add("word", "She has ____ her first research paper.", "completed", ["complete", "completing", "completes"], "has + V3.");
  add("word", "They want to ____ the old system.", "modernize", ["modern", "modernly", "modernness"], "بعد to فعل. -ize تصنع فعلاً من الصفة.");

  add("blank", "Although he ____ tired, he ____ working until midnight.", "was / kept", ["is / keep", "was / keep", "despite / kept"], "Although + جملة ماضية: was. بعد he فعل ماضٍ ثانٍ متوافق: kept.");
  add("blank", "____ the heavy rain, the match ____ cancelled.", "Because of / was", ["Because / was", "Although / was", "Because of / were"], "Because of + اسم. match مفرد: was cancelled. Although تحتاج جملة لا اسماً.");
  add("blank", "I look forward ____ ____ you at the conference.", "to / meeting", ["to / meet", "for / meeting", "to / to meet"], "look forward to + V-ing. to هنا حرف جر.");
  add("blank", "Neither the teacher nor the students ____ the answer, and nobody ____ spoken yet.", "know / has", ["knows / have", "know / have", "knows / has"], "أقرب فاعل للفعل الأول students جمع: know. nobody مفرد: has.");
  add("blank", "By the time she ____, we ____.", "arrived / had left", ["had arrived / left", "arrived / have left", "arrives / had left"], "by the time + ماضٍ بسيط، والحدث الأقدم Past Perfect.");
  add("blank", "If I ____ you, I ____ that job.", "were / would accept", ["was / will accept", "am / would accept", "were / would have accepted"], "Second: were، والجواب would + V1. would have للشرط الثالث.");
  add("blank", "You ____ park here; it is forbidden. You ____ come tomorrow if you are busy.", "mustn't / don't have to", ["don't have to / mustn't", "can't / must", "mustn't / mustn't"], "الأول منع. الثاني عدم ضرورة لأن الجملة تقول if you are busy.");
  add("blank", "She is interested ____ ____ Arabic literature.", "in / studying", ["in / to study", "on / studying", "at / study"], "interested in + V-ing.");
  add("blank", "The number of applicants ____ every year, but a number of them ____ the deadline.", "increases / miss", ["increase / misses", "increases / misses", "increase / miss"], "the number مفرد. a number of + جمع.");
  add("blank", "She ____ have ____ the email. It is still in the drafts folder.", "can't / sent", ["must / sent", "should / send", "can't / send"], "مستحيل أنها أرسلته: can't have + V3. must have يعني أنها أرسلته فعلاً.");
  add("blank", "____ the high price, it sells well. ____, some reviews are negative.", "Despite / However", ["Although / However", "Because / However", "Despite of / So"], "Despite + اسم. However جملة جديدة فيها تضاد آخر.");
  add("blank", "We need to ____ a decision and ____ more research.", "make / do", ["do / make", "make / make", "do / do"], "make a decision. do research.");
  add("blank", "Hardly ____ we ____ when the alarm rang.", "had / started", ["did / start", "had / start", "have / started"], "Hardly had + فاعل + V3 ... when.");
  add("blank", "No sooner ____ the lecture ____ than the lights went out.", "had / started", ["did / start", "had / start", "has / started"], "No sooner had + فاعل + V3 ... than.");
  add("blank", "Not only ____ he lie, ____ he also stole the money.", "did / but", ["did / and", "had / but", "was / and"], "Not only + قلب (did + فاعل + V1) وبعدها but also.");

  add("pair", "He works ____, but he ____ speaks in meetings.", "hard / hardly", ["hardly / hard", "hard / hard", "hardly / hardly"], "hard = بجد. hardly = بالكاد، نفي ضمني.");
  add("pair", "She arrived ____. I haven't seen her ____.", "late / lately", ["lately / late", "late / late", "lately / lately"], "late = متأخر. lately = مؤخراً، وغالباً مع Present Perfect.");
  add("pair", "She is a ____ singer and she sings ____.", "good / well", ["well / good", "good / good", "well / well"], "good صفة قبل الاسم. well ظرف بعد الفعل. well صفة فقط بمعنى بخير.");
  add("pair", "I ____ a pen from him, and he ____ me one.", "borrowed / lent", ["lent / borrowed", "borrowed / borrowed", "lent / lent"], "borrow from يستعير. lend يعير لشخص.");
  add("pair", "He ____ me the truth and then ____ goodbye.", "told / said", ["said / told", "told / told", "said / said"], "tell + شخص + كلام. say + كلام، بلا مفعول شخص مباشر.");
  add("pair", "I can ____ noise outside, but I never ____ to it.", "hear / listen", ["listen / hear", "hear / hear", "listen / listen"], "hear بلا قصد. listen to إنصات. listen يحتاج to.");
  add("pair", "This shirt is too ____. Don't ____ it on the bus.", "loose / lose", ["lose / loose", "loose / loose", "lose / lose"], "loose صفة = فضفاض. lose فعل = يضيع.");
  add("pair", "He ____ me to rest and gave me some good ____.", "advised / advice", ["advised / advices", "advice / advise", "advise / advice"], "advise فعل ماضٍ advised. advice اسم غير معدود.");
  add("pair", "The ____ reason is cost. Fairness is a basic ____.", "principal / principle", ["principle / principal", "principal / principal", "principle / principle"], "principal = رئيسي. principle = مبدأ.");
  add("pair", "Everyone came ____ Sara. She couldn't accept the invitation.", "except", ["accept", "expect", "aspect"], "except = ما عدا. accept = يقبل.");
  add("pair", "The room is ____ and the result is ____ good.", "quiet / quite", ["quite / quiet", "quiet / quiet", "quite / quite"], "quiet = هادئ. quite = إلى حد ما أو تماماً.");
  add("pair", "____ bag is this? ____ sitting over there.", "Whose / Who's", ["Who's / Whose", "Whose / Whose", "Who's / Who's"], "whose ملكية. who's = who is.");
  add("pair", "I finished this book. Give me ____ book.", "another", ["other", "others", "the others"], "another + مفرد غير محدد. other + جمع. others بلا اسم.");
  add("pair", "Some students prefer tea. ____ prefer coffee.", "Others", ["Another", "Other", "The other book"], "others = آخرون، ضمير بلا اسم.");
  add("pair", "I ____ smoke, but I quit. Now I ____ getting up early.", "used to / am used to", ["am used to / used to", "used to / used to", "use to / am use to"], "used to + V1 عادة انتهت. be used to + V-ing معتاد حالياً.");
  add("pair", "Prices ____ every year, and this company ____ them again last week.", "rise / raised", ["raise / rose", "rise / rose", "raise / raised"], "prices rise بلا مفعول. company raised them بمفعول.");
  add("pair", "He ____ on the sofa now. Yesterday she ____ the books on the desk.", "lies / laid", ["lays / lain", "lies / layed", "laid / lies"], "lie يستلقي: lies الآن. lay يضع: الماضي laid.");
  add("pair", "There is ____ traffic today and there are ____ cars in the centre.", "less / fewer", ["fewer / less", "less / less", "fewer / fewer"], "less لغير المعدود traffic. fewer للمعدود cars.");
  add("pair", "Please ____ the board, then ____ this short video.", "look at / watch", ["watch / look at", "see / look", "watch / see at"], "look at يتجه بنظره. watch يشاهد باهتمام. see يرى بلا تركيز مقصود.");
  add("pair", "I ____ him to arrive at 8, so I will ____ him at the station.", "expect / wait for", ["wait / expect", "hope / expect for", "expect for / wait"], "expect + شخص + to = يتوقع. wait for + شخص = ينتظره. hope لا تأخذ شخصاً ثم to بهذا الشكل.");

  window.GRAMMAR = {
    chapters: chapters,
    questions: bank,
    priority: [
      { id: "tense", t: "1. الأزمنة و since / for / ago", d: "وقت منتهٍ ماضٍ بسيط. أثر الآن present perfect. بعد when للمستقبل حاضر." },
      { id: "modal", t: "2. mustn't و don't have to", d: "ممنوع غير غير لازم. must استنتاج وعكسه can't." },
      { id: "cond", t: "3. الشرط الثلاثة + wish", d: "حاضر+will، ماضٍ+would، had+would have. لا will بعد if." },
      { id: "link", t: "4. Despite / Although / Because of", d: "جملة أو اسم. despite of خطأ. however جملة جديدة." },
      { id: "prep", t: "5. حروف الجر الثابتة", d: "at/on/in، depend on، solution to، discuss بلا about." },
      { id: "verb", t: "6. ing بعد الحرف و look forward to", d: "suggest going. to هنا حرف جر: to seeing." },
      { id: "pass", t: "7. المجهول إذا شفت by", d: "be + V3. happen لا يُبنى للمجهول. with للأداة." }
    ]
  };
})();
