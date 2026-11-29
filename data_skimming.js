const skimmingData = [
    // ==========================================
    // 1. DATA & NUMBER SCANNING (10 Tasks - Find the shape)
    // ==========================================
    {
        prompt: "Find the exact year the initial environmental legislation was passed.",
        target: "1994",
        text: "The industrial revolution brought unprecedented economic growth, but it also introduced severe ecological consequences. Urban smog became a daily reality for millions of citizens, leading to chronic respiratory issues. In response to mounting public pressure, the government finally intervened. Although early drafts of the bill were heavily contested by factory owners, the sweeping environmental legislation was officially passed in 1994, fundamentally changing manufacturing protocols."
    },
    {
        prompt: "Find the percentage of modern consumers who prioritize sustainable packaging.",
        target: "68%",
        text: "Modern retail has undergone a massive paradigm shift in the last decade. Shoppers are no longer driven solely by price and convenience. Recent market analysis reveals that 68% of modern consumers actively look for sustainable, biodegradable packaging when purchasing household goods. This trend has forced major corporations to completely rethink their supply chains and invest heavily in eco-friendly alternatives to single-use plastics."
    },
    {
        prompt: "Find the total distance of the annual butterfly migration.",
        target: "3,000",
        text: "Every spring, the majestic monarch butterflies undertake an incredible journey across the continent. Biologists have tracked their flight patterns using lightweight sensors attached to their wings. They discovered that the total distance of this annual migration is over 3,000 miles, ending in the warm, densely packed pine forests of central Mexico where they spend the winter."
    },
    {
        prompt: "Find the exact weight of the newly launched satellite.",
        target: "450kg",
        text: "The space agency recently deployed a new weather monitoring device into low Earth orbit. Designed to track severe oceanic storms, the newly launched satellite represents a major technological leap. Despite its highly advanced sensory capabilities and robust solar panels, it is remarkably lightweight, with an exact weight of only 450kg upon liftoff."
    },
    {
        prompt: "Find the number of participants in the medical trial.",
        target: "12,000",
        text: "Testing a new vaccine requires extensive clinical trials to ensure absolute public safety. The pharmaceutical company spent three years gathering a diverse group of volunteers across multiple continents. By the final phase, the number of participants had reached exactly 12,000, making it the largest and most comprehensive medical trial in the organization's history."
    },
    {
        prompt: "Find the year the royal tomb was originally discovered.",
        target: "1922",
        text: "The Valley of the Kings holds some of the most spectacular archaeological wonders of the ancient world. While many resting places were violently robbed in antiquity, the undisturbed tomb of King Tutankhamun remained hidden beneath the desert sand for centuries. It was finally uncovered in 1922, revealing a breathtaking collection of golden artifacts and perfectly preserved chariots."
    },

    // ==========================================
    // 2. PROPER NOUN SCANNING (10 Tasks - Find the Capitals)
    // ==========================================
    {
        prompt: "Find the name of the Swedish botanist who developed this system.",
        target: "Linnaeus",
        text: "The classification of plant and animal species was incredibly chaotic during the 17th century. Different countries used entirely different naming conventions, making international scientific collaboration almost impossible. This confusion was finally resolved by Carl Linnaeus, a brilliant botanist who introduced the binomial nomenclature system. By giving every species a two-part Latin name, he created a universal language."
    },
    {
        prompt: "Find the name of the island where the unique bird species was discovered.",
        target: "Madagascar",
        text: "Evolutionary biology relies heavily on studying isolated ecosystems. When animals are cut off from mainland predators, they often develop highly unusual physical traits. A perfect example of this phenomenon was documented by a team of researchers exploring Madagascar in the early 20th century. They discovered a species of flightless bird that had evolved an elongated beak."
    },
    {
        prompt: "Find the name of the corporation responsible for the data leak.",
        target: "OmniTech",
        text: "Data privacy has become the most pressing civil rights issue of the digital age. Millions of users blindly accept terms and conditions without realizing how their personal information is harvested and monetized. Public outrage reached a boiling point last year when OmniTech suffered a catastrophic security breach, exposing the private emails and financial records of over fifty million users."
    },
    {
        prompt: "Find the name of the river valley where the early civilization flourished.",
        target: "Mekong",
        text: "The development of early agricultural societies relied heavily on proximity to reliable water sources. In Southeast Asia, ancient farming communities thrived in the incredibly fertile Mekong river valley. The predictable annual flooding provided nutrient-rich soil, allowing these early civilizations to harvest rice multiple times a year and support rapidly expanding populations."
    },
    {
        prompt: "Find the European city where the historic humanitarian treaty was signed.",
        target: "Geneva",
        text: "Following the devastating global conflicts of the early 20th century, international leaders recognized the urgent need for a unified diplomatic framework. Delegates from across the world gathered in the neutral city of Geneva to draft a historic treaty. This massive document finally established formal humanitarian rules for the ethical treatment of prisoners of war."
    },
    {
        prompt: "Find the name of the space telescope that captured the deep-field images.",
        target: "Hubble",
        text: "Our understanding of the universe's sheer scale was fundamentally altered in the 1990s. Astronomers pointed a powerful orbital lens at a seemingly empty patch of dark space for several consecutive days. The resulting deep-field images captured by Hubble revealed thousands of entirely new galaxies, proving that the universe was infinitely larger than previously calculated."
    },
    {
        prompt: "Find the surname of the famous architect who designed the twisted museum.",
        target: "Gehry",
        text: "Modern architecture frequently pushes the boundaries of structural engineering and visual aesthetics. The famous art museum in Spain is widely considered a masterpiece of contemporary design. Designed by Frank Gehry, the building features a highly unusual exterior composed of twisting titanium panels that brilliantly reflect the sunlight and completely defy traditional geometric shapes."
    },
    {
        prompt: "Find the surname of the CEO who unexpectedly stepped down.",
        target: "Torres",
        text: "The technology sector was heavily shaken by sudden corporate restructuring last week. Following a prolonged period of disappointing financial quarters and fierce internal disagreements regarding artificial intelligence, Elena Torres unexpectedly stepped down from her position as chief executive. The board of directors is currently scrambling to find a suitable replacement to stabilize the company's plummeting stock value."
    },
    {
        prompt: "Find the name of the mountain range where the rare species is found.",
        target: "Andes",
        text: "Altitude heavily dictates the types of flora and fauna that can survive in extreme environments. High above the tree line, a incredibly rare species of short-haired fox manages to thrive despite the freezing temperatures. Found exclusively in the rugged Andes mountain range, this resilient predator has developed uniquely thick footpads to walk silently across jagged, icy rocks."
    },
    {
        prompt: "Find the name of the ancient empire that built the massive aqueducts.",
        target: "Byzantine",
        text: "Mastering the flow of fresh water was the absolute key to sustaining massive ancient populations. Long before modern plumbing, brilliant classical engineers constructed sprawling networks of stone channels to transport water across vast valleys. The spectacular aqueducts built by the Byzantine empire stand today as a testament to their unrivaled mastery of urban hydrology and civic planning."
    },

    // ==========================================
    // 3. PIVOT & CONTRAST SCANNING (10 Tasks - Find the Trap)
    // ==========================================
    {
        prompt: "Find the transition word that signals a shift from a positive result to a negative reality.",
        target: "nevertheless",
        text: "The new agricultural policies initially brought a massive surge in crop yields, which successfully stabilized the local economy. Farmers reported record-breaking profits during the first three harvests, leading to widespread celebration. Nevertheless, the heavy reliance on chemical fertilizers slowly poisoned the groundwater, creating an absolute ecological crisis for the following generation."
    },
    {
        prompt: "Find the transition word that introduces a completely opposite argument.",
        target: "conversely",
        text: "Many sociologists argue that the rapid rise of remote work has deeply improved employee mental health by eliminating the daily commute. Workers save money and enjoy a vastly superior work-life balance. Conversely, strict corporate managers insist that working from home entirely destroys team cohesion and severely limits spontaneous workplace creativity."
    },
    {
        prompt: "Find the transition word used to suggest a different, secondary option.",
        target: "alternatively",
        text: "To combat severe urban congestion, the local council has proposed introducing a heavy toll for any cars entering the central business district. This would immediately force citizens to utilize the city's bus network. Alternatively, the government could spend those funds constructing dedicated underground cycle paths, making non-motorized transport highly appealing and remarkably safe."
    },
    {
        prompt: "Find the transition word that breaks the expected outcome.",
        target: "however",
        text: "The startup company launched their new application with a massive, multi-million dollar marketing campaign. They secured endorsements from high-profile celebrities and dominated social media algorithms for a solid month. However, the app suffered from terrible technical bugs upon release, causing millions of frustrated users to delete it within the very first week."
    },
    {
        prompt: "Find the transition word that shows an action occurred despite the negative facts.",
        target: "nonetheless",
        text: "The expedition team was warned repeatedly about the incredibly hostile weather conditions approaching the summit. Their supplies were dwindling, and two members were already suffering from severe frostbite. Nonetheless, the determined team pushed forward through the blinding blizzard, ultimately reaching the highest peak just before the sun completely set."
    },
    {
        prompt: "Find the transition word used to directly compare two totally different things.",
        target: "whereas",
        text: "Understanding dietary habits requires analyzing both cultural history and geography. In heavily landlocked, mountainous regions, traditional meals primarily consist of preserved meats and dense root vegetables out of sheer necessity. Whereas, coastal communities have historically enjoyed incredibly varied diets rich in fresh marine fish, seaweed, and light seasonal fruits."
    },
    {
        prompt: "Find the small transition word that acts like 'but' to contradict the previous point.",
        target: "yet",
        text: "Artificial intelligence has achieved remarkable milestones in data processing and mathematical calculation. The modern algorithms can sift through millions of legal documents in absolute seconds, outperforming any human lawyer. Yet, these highly advanced systems remain entirely incapable of experiencing genuine human empathy or understanding deeply nuanced emotional context during a conversation."
    },
    {
        prompt: "Find the transition word that introduces a concession or a 'despite this' statement.",
        target: "although",
        text: "The expansion of the international airport was deemed absolutely vital for the region's economic future. The mayor argued it would bring thousands of lucrative tourism jobs to the struggling town. Although the financial promises were highly attractive, the local residents vehemently protested the expansion, fearing catastrophic noise pollution and plummeting residential property values."
    },
    {
        prompt: "Find the transition word that shows one action replacing another.",
        target: "instead",
        text: "Traditional academic grading systems heavily prioritize stressful, written examinations at the end of the semester. Students are forced to frantically memorize massive amounts of data just to pass. Progressive universities are now completely abandoning this outdated format. Instead, they are evaluating students based on continuous practical projects and collaborative group presentations throughout the entire year."
    },
    {
        prompt: "Find the transition word indicating an action continues no matter what the circumstances are.",
        target: "regardless",
        text: "The controversial tax reform bill faced massive public backlash and severe criticism from independent economists. Protesters marched through the capital for three consecutive weeks, demanding the immediate resignation of the prime minister. Regardless of the overwhelming public anger, the ruling political party forcefully pushed the legislation through parliament late on a Friday evening."
    },

    // ==========================================
    // 4. COLLOCATION SCANNING (10 Tasks - Summary Completion Prep)
    // ==========================================
    {
        prompt: "Find the specific adjective used in the text to describe the city's 'infrastructure'.",
        target: "crumbling",
        text: "The city council currently faces an impossible budget crisis. While wealthy citizens demand the construction of new public parks and modern sports facilities, the existing utilities are in a state of absolute disrepair. The mayor has firmly stated that the city must prioritize fixing its crumbling infrastructure, such as broken water pipes and collapsed bridges, before spending taxpayer money on luxury projects."
    },
    {
        prompt: "Find the exact verb that explains what the chlorine does to the 'bacteria'.",
        target: "neutralizes",
        text: "To ensure absolute public safety, the municipal water supply undergoes a rigorous and highly monitored purification process. Before reaching residential homes, the raw water is pumped through massive carbon filters to remove physical debris. Finally, a highly specific dose of chlorine is added, which effectively neutralizes any remaining harmful bacteria without endangering human health."
    },
    {
        prompt: "Find the specific noun that 'this vital resource' refers to.",
        target: "groundwater",
        text: "The rapid expansion of vast, water-intensive agricultural mega-farms in the desert requires heavily drilling deep into ancient subterranean aquifers. As massive industrial pumps extract millions of gallons daily, the natural underground reservoirs are failing to replenish. The rapid depletion of this vital groundwater threatens to completely collapse the regional farming economy within a decade."
    },
    {
        prompt: "Find the exact adjective used to describe the modern consumer 'demand'.",
        target: "insatiable",
        text: "The fast fashion industry is responsible for generating mountains of toxic textile waste every single year. Brands constantly release new clothing lines every week to heavily encourage impulsive purchasing. This highly aggressive marketing creates an insatiable demand among young shoppers, who feel intense social pressure to constantly update their wardrobes with cheap, disposable garments."
    },
    {
        prompt: "Find the verb that explains what the industrial mining does to natural 'resources'.",
        target: "depletes",
        text: "The rapid expansion of the electric vehicle market has created an enormous global scramble for rare earth metals. Lithium and cobalt are absolutely critical for manufacturing modern car batteries. However, extracting these materials requires highly aggressive industrial mining, which rapidly depletes finite natural resources and leaves massive, toxic craters in the surrounding ecosystem."
    },
    {
        prompt: "Find the adjective describing the 'impact' of the newly discovered invention.",
        target: "profound",
        text: "When Alexander Fleming accidentally discovered penicillin in his unwashed laboratory dishes, he did not immediately realize the historical magnitude of his mistake. This simple mold produced a natural substance that effortlessly killed deadly infectious bacteria. This singular medical breakthrough had a profound impact on global human survival, ultimately saving hundreds of millions of lives."
    },
    {
        prompt: "Find the verb detailing what the strict new law does to corporate 'innovation'.",
        target: "stifles",
        text: "Regulating the artificial intelligence sector is a highly delicate balancing act for modern governments. If lawmakers implement virtually no rules, rogue companies might develop highly dangerous, biased algorithms. On the other hand, if the government introduces overly aggressive legal restrictions, it completely stifles innovation and forces brilliant domestic engineers to relocate their startups to other countries."
    },
    {
        prompt: "Find the adjective used to describe the massive cultural 'shift'.",
        target: "paradigm",
        text: "The transition from traditional physical media to digital streaming services did not happen overnight. It was a gradual evolution driven by increasing internet speeds and smartphone accessibility. However, this technological leap represented a total paradigm shift in how humanity consumes art, completely destroying the global profitability of traditional video rental stores within a single decade."
    },
    {
        prompt: "Find the verb explaining what the medication does to muscular 'tension'.",
        target: "alleviates",
        text: "Chronic lower back pain is one of the most common medical complaints among modern office workers. Sitting stationary in poorly designed chairs for eight hours heavily strains the spinal column. While strong prescription medication temporarily alleviates the deep muscular tension, it does absolutely nothing to fix the underlying posture issues causing the actual physical damage."
    },
    {
        prompt: "Find the adjective describing the ecological 'consequences' of the disaster.",
        target: "irreversible",
        text: "When the massive offshore oil rig suffered a catastrophic structural failure, millions of gallons of crude oil violently erupted into the ocean. Volunteer crews worked tirelessly for months trying to clean the blackened beaches and rescue suffocating seabirds. Sadly, marine biologists confirmed that the toxic spill caused irreversible consequences to the delicate deep-water coral reefs."
    },
    {
        prompt: "Find the verb detailing what the empirical data does to the scientist's 'theory'.",
        target: "validates",
        text: "For decades, theoretical physicists heavily debated the potential existence of invisible gravitational waves rippling through space. It remained a purely mathematical concept until highly sensitive orbital lasers finally detected a microscopic ripple caused by colliding black holes. This stunning physical evidence completely validates Einstein's original theory, entirely reshaping our modern understanding of classical physics."
    },

    // ==========================================
    // 5. REFERENCE SCANNING (20 Tasks - The "This/These" Trap)
    // ==========================================
    {
        prompt: "Find the specific noun that the phrase 'this ambitious project' refers to.",
        target: "dam",
        text: "The government recently announced plans to construct a massive hydroelectric dam across the primary river. Although it promised an era of clean, sustainable energy, local environmentalists protested almost immediately. They argued that this ambitious project would inevitably flood thousands of acres of ancient forest and permanently destroy the habitats of rare wildlife."
    },
    {
        prompt: "Find the specific noun that 'these severe symptoms' refers to.",
        target: "migraines",
        text: "Prolonged exposure to the blue light emitted by digital screens severely disrupts the brain's natural sleep cycles. Patients who work long office hours frequently report experiencing intense migraines and chronic dry eye. If these severe symptoms are repeatedly ignored, doctors warn that they can lead to long-term visual impairment and psychological exhaustion."
    },
    {
        prompt: "Find the specific noun that 'this ancient practice' refers to.",
        target: "meditation",
        text: "Modern psychiatrists are increasingly incorporating traditional mindfulness techniques into cognitive behavioral therapy. Daily meditation has been clinically proven to lower blood pressure and significantly reduce baseline anxiety levels. Remarkably, this ancient practice physically alters the neural pathways of the human brain, allowing patients to process highly stressful emotional situations with absolute calm."
    },
    {
        prompt: "Find the specific noun that 'these synthetic materials' refers to.",
        target: "plastics",
        text: "The invention of lightweight, highly durable packaging revolutionized the global food transport industry in the mid-twentieth century. However, because highly versatile plastics are completely non-biodegradable, they accumulate indefinitely in the natural environment. Today, microscopic fragments of these synthetic materials have been detected in the deepest ocean trenches and even within human bloodstreams."
    },
    {
        prompt: "Find the specific noun that 'this radical approach' refers to.",
        target: "taxation",
        text: "To combat the spiraling public health crisis of childhood obesity, several progressive nations have introduced a strict financial penalty on heavily processed, sugary foods. The revenue generated by this aggressive taxation is then utilized to heavily subsidize fresh fruits and vegetables. Public health experts argue that this radical approach is the only mathematically viable solution."
    },
    {
        prompt: "Find the specific noun that 'these nocturnal creatures' refers to.",
        target: "bats",
        text: "Despite their terrifying reputation in popular folklore, highly misunderstood fruit bats play an absolutely vital role in maintaining tropical ecosystems. They act as the primary pollinator for dozens of rare jungle plants. Furthermore, these nocturnal creatures consume millions of crop-destroying mosquitoes every single night, saving local farmers thousands of dollars in chemical pesticides."
    },
    {
        prompt: "Find the specific noun that 'these fragile ecosystems' refers to.",
        target: "reefs",
        text: "Rising oceanic temperatures are triggering a devastating biological phenomenon known as coral bleaching. When the surrounding water becomes too warm, the highly stressed coral violently expels the symbiotic algae living in its tissues, turning completely white. If temperatures do not drop quickly, these fragile coral reefs starve to death, destroying the habitat of thousands of fish."
    },
    {
        prompt: "Find the specific noun that 'this controversial policy' refers to.",
        target: "conscription",
        text: "Facing a severe decline in voluntary military recruitment, the struggling government unexpectedly reintroduced mandatory conscription for all young adults. Citizens over the age of eighteen were suddenly legally required to serve two years in the armed forces. Unsurprisingly, this controversial policy triggered massive student protests and fierce debates regarding fundamental human rights."
    },
    {
        prompt: "Find the specific noun that 'these invisible forces' refers to.",
        target: "currents",
        text: "The global climate is heavily regulated by massive, slow-moving underwater ocean currents that transport warm tropical water toward the freezing polar regions. If melting glacial ice disrupts the delicate salt balance of the ocean, the circulation will completely halt. The sudden collapse of these invisible forces would violently plunge northern Europe into a deep freeze."
    },
    {
        prompt: "Find the specific noun that 'this fundamental right' refers to.",
        target: "privacy",
        text: "In the modern digital landscape, aggressive tech corporations endlessly track user behavior to serve highly targeted advertisements. Many legal scholars argue that total digital privacy must be legally protected under the international constitution. Stripping citizens of this fundamental right opens the door to terrifying corporate manipulation and unprecedented government surveillance."
    },
    {
        prompt: "Find the specific noun that 'these toxic emissions' refers to.",
        target: "fumes",
        text: "The heavy reliance on diesel-powered delivery trucks heavily pollutes the dense air of the central business district. Pedestrians and cyclists are constantly subjected to inhaling thick, black exhaust fumes while navigating the busy city streets. Prolonged daily exposure to these toxic emissions is directly linked to a sharp regional increase in chronic childhood asthma."
    },
    {
        prompt: "Find the specific noun that 'this devastating event' refers to.",
        target: "drought",
        text: "The agricultural sector in the southern provinces completely collapsed after three consecutive years without a single drop of rain. The unprecedented drought caused millions of crops to wither and deeply cracked the dry, barren earth. The massive financial fallout from this devastating event forced thousands of desperate rural families to permanently migrate to the capital."
    },
    {
        prompt: "Find the specific noun that 'these vulnerable communities' refers to.",
        target: "villages",
        text: "As global sea levels continue to subtly rise, low-lying coastal villages are facing an imminent existential threat. High tides now regularly flood traditional residential streets, contaminating the local fresh drinking water with salt. Relocating these vulnerable communities inland is highly expensive and permanently destroys their traditional fishing-based cultural heritage."
    },
    {
        prompt: "Find the specific noun that 'this innovative technology' refers to.",
        target: "blockchain",
        text: "The financial sector is rapidly being transformed by the integration of highly secure, decentralized digital ledgers. By using complex mathematical encryption, the blockchain allows users to transfer massive amounts of money internationally without ever relying on a traditional bank. Consequently, this innovative technology threatens to completely disrupt the monopoly of legacy financial institutions."
    },
    {
        prompt: "Find the specific noun that 'this historical artifact' refers to.",
        target: "manuscript",
        text: "Deep within the heavily guarded archives of the national library, an incredibly rare, hand-written medieval manuscript was finally uncovered by a visiting scholar. Written entirely in an extinct dialect, the delicate parchment details the lost medicinal recipes of a forgotten empire. Translating this historical artifact could fundamentally rewrite our understanding of ancient medical science."
    },
    {
        prompt: "Find the specific noun that 'these essential nutrients' refers to.",
        target: "vitamins",
        text: "A heavily processed modern diet fundamentally lacks the highly complex biological compounds required for optimal cellular function. Fresh leafy greens and bright citrus fruits are packed densely with natural vitamins and vital organic antioxidants. Failing to regularly consume these essential nutrients severely compromises the human immune system, inviting chronic fatigue and illness."
    },
    {
        prompt: "Find the specific noun that 'this alarming trend' refers to.",
        target: "obesity",
        text: "The rapid global expansion of incredibly cheap, ultra-processed fast food has heavily impacted public health statistics. Medical professionals report that severe childhood obesity has more than tripled in developing nations over the last two decades. Reversing this alarming trend requires highly aggressive governmental intervention and the complete banning of junk food advertisements targeting minors."
    },
    {
        prompt: "Find the specific noun that 'these aggressive predators' refers to.",
        target: "wolves",
        text: "To restore the deeply unbalanced ecological hierarchy of the national park, wildlife biologists highly controversially reintroduced a small pack of native wolves. Without them, the local deer population had exploded, overgrazing the forest and causing severe soil erosion. The successful reintroduction of these aggressive predators instantly stabilized the numbers and saved the local vegetation."
    },

    // ==========================================
    // 6. SYNONYM SCANNING (20 Tasks - Vocabulary Matching)
    // ==========================================
    {
        prompt: "Find the synonym for 'dangerous' or 'risky'.",
        target: "hazardous",
        text: "The disposal of electronic waste is a growing global crisis. When old computers and smartphones are thrown into standard landfills, the heavy metals inside them begin to degrade. Lead, mercury, and cadmium slowly leak into the surrounding soil. These incredibly hazardous materials eventually seep into underground water reservoirs, poisoning the local drinking supply."
    },
    {
        prompt: "Find the synonym for 'worldwide' or 'universal'.",
        target: "global",
        text: "The transition to renewable energy cannot be achieved by a single nation working alone. Air pollution and greenhouse gases do not respect international borders. Therefore, developing a sustainable economic framework requires massive, unprecedented global cooperation. Wealthy nations must be willing to share advanced solar and wind technology with developing countries."
    },
    {
        prompt: "Find the synonym for 'tiredness' or 'exhaustion'.",
        target: "fatigue",
        text: "The modern corporate work environment demands constant connectivity. Employees are expected to answer emails late at night and during their weekends, blurring the line between professional and personal time. This relentless schedule inevitably leads to severe mental fatigue, which actually decreases overall productivity and destroys creative problem-solving."
    },
    {
        prompt: "Find the synonym for 'farming' or 'crop-growing'.",
        target: "agriculture",
        text: "Water scarcity is arguably the greatest threat facing humanity in the coming decades. While residential water use is a concern, the vast majority of fresh water is consumed by commercial agriculture. Traditional irrigation methods are highly inefficient, with millions of gallons lost to evaporation under the hot sun."
    },
    {
        prompt: "Find the synonym for 'necessary' or 'vital'.",
        target: "essential",
        text: "When attempting to learn a complex second language as an adult, passive listening is simply not enough. You cannot become fluent solely by watching foreign movies with subtitles. It is absolutely essential to force yourself into uncomfortable, live speaking situations where your brain must actively build sentences under pressure."
    },
    {
        prompt: "Find the synonym for 'plentiful' or 'copious'.",
        target: "abundant",
        text: "The deep-sea hydrothermal vents present one of the most hostile environments on the entire planet. Surrounded by boiling water and absolute darkness, scientists expected to find a completely dead zone. Instead, they discovered an incredibly abundant ecosystem of highly strange crabs and giant tube worms thriving on the toxic chemicals."
    },
    {
        prompt: "Find the synonym for 'old-fashioned' or 'outdated'.",
        target: "obsolete",
        text: "The rapid integration of sophisticated artificial intelligence into the creative industry is fundamentally reshaping digital art. Graphic designers who rely purely on manual drawing techniques are finding their core skills increasingly obsolete. To remain relevant in the modern job market, artists must rapidly learn to command and manipulate these complex AI generation tools."
    },
    {
        prompt: "Find the synonym for 'complex' or 'complicated'.",
        target: "intricate",
        text: "The successful construction of the ancient mechanical clock completely baffled modern archaeologists. Found deeply buried inside a sunken Roman ship, the heavy bronze device contained over thirty perfectly interlocked gears. Reconstructing this highly intricate mechanism proved that classical engineers possessed a mathematical genius far beyond what history textbooks previously claimed."
    },
    {
        prompt: "Find the synonym for 'enough' or 'adequate'.",
        target: "sufficient",
        text: "The defense attorney presented a highly emotional argument regarding the young defendant's difficult childhood. While the jury was visibly moved by the tragic story, the judge reminded them of their strict legal duty. Sympathy alone is not sufficient to acquit a suspect; the verdict must be based entirely on the hard physical evidence."
    },
    {
        prompt: "Find the synonym for 'fake' or 'artificial'.",
        target: "synthetic",
        text: "The demand for cheap, highly fashionable clothing relies heavily on the massive production of inexpensive polyester fabrics. Because these incredibly cheap garments are woven from heavily processed synthetic fibers, they shed millions of toxic micro-plastics directly into the municipal water supply every single time they are washed in a standard machine."
    },
    {
        prompt: "Find the synonym for 'important' or 'critical'.",
        target: "crucial",
        text: "The early development of strong social skills heavily dictates a child's future academic success. During kindergarten, toddlers learn to share physical resources and quietly resolve minor interpersonal conflicts without adult intervention. This early unstructured playtime is absolutely crucial for developing the foundational emotional intelligence required for adult professional relationships."
    },
    {
        prompt: "Find the synonym for 'native' or 'original'.",
        target: "indigenous",
        text: "When aggressive European settlers rapidly colonized the isolated island, they intentionally brought several breeds of domestic cats with them. Unfortunately, these highly efficient foreign predators escaped into the wild and began hunting the small, flightless local birds. Within a single decade, half of the deeply unique indigenous bird species were hunted to total extinction."
    },
    {
        prompt: "Find the synonym for 'harmful' or 'damaging'.",
        target: "detrimental",
        text: "Many ambitious students heavily rely on highly caffeinated energy drinks to violently force themselves to stay awake during stressful exam periods. While this temporarily boosts their late-night focus, sacrificing deep REM sleep is incredibly detrimental to long-term memory consolidation, ultimately causing them to forget the very facts they stayed up to study."
    },
    {
        prompt: "Find the synonym for 'widespread' or 'everywhere'.",
        target: "ubiquitous",
        text: "The invention of the incredibly cheap, highly reliable microchip fundamentally altered modern human behavior. Originally reserved for massive military supercomputers, these tiny electronic brains have deeply infiltrated almost every aspect of daily civilian life. Today, highly advanced computing power is completely ubiquitous, quietly operating inside our wristwatches, refrigerators, and personal vehicles."
    },
    {
        prompt: "Find the synonym for 'unpredictable' or 'inconsistent'.",
        target: "erratic",
        text: "The financial stock market operates on a deeply complex web of human emotion and cold algorithmic trading. When unexpected political scandals suddenly break on social media, the resulting panic causes highly erratic fluctuations in massive corporate stock values, wiping out billions of dollars of theoretical global wealth in mere minutes."
    },
    {
        prompt: "Find the synonym for 'speed up' or 'hasten'.",
        target: "accelerate",
        text: "The natural breakdown of thick plastic waste normally takes hundreds of years in a dark underground landfill. However, progressive scientists recently engineered a highly specialized biological enzyme that essentially eats the dense polymer chains. When sprayed on massive garbage piles, this brilliant chemical dramatically acts to accelerate the degradation process to a mere few weeks."
    },
    {
        prompt: "Find the synonym for 'decrease' or 'reduce'.",
        target: "diminish",
        text: "The intense daily physical demands of professional gymnastics heavily tax the human skeletal system. Even with rigorous daily stretching and highly advanced physical therapy, a professional athlete's incredible muscular flexibility will inevitably begin to heavily diminish by their mid-twenties, forcing them into highly premature, forced retirement."
    },
    {
        prompt: "Find the synonym for 'clear' or 'obvious'.",
        target: "apparent",
        text: "The initial marketing data from the highly expensive advertising campaign was intensely confusing to the corporate board. They spent millions of dollars promoting the new luxury product, yet regional sales remained completely stagnant. It quickly became highly apparent that the complex commercials entirely failed to clearly explain what the complex product actually did."
    },
    {
        prompt: "Find the synonym for 'strong' or 'sturdy'.",
        target: "robust",
        text: "Designing infrastructure for the active earthquake zone requires heavily advanced architectural mathematics. Buildings cannot be rigidly stiff, or they will violently snap during the heavy tremors. Instead, engineers must construct highly robust internal steel skeletons that are deeply designed to quietly sway and absorb the massive kinetic energy of the moving earth."
    },
    {
        prompt: "Find the synonym for 'strict' or 'rigid'.",
        target: "stringent",
        text: "To heavily combat the rising epidemic of international money laundering, the global banking commission introduced new financial legislation. Wealthy clients are no longer permitted to silently open anonymous offshore accounts. Banks must now adhere to highly stringent identity verification protocols, ensuring that every massive financial transfer is deeply traced and legally documented."
    },
    // ==========================================
    // FOUNDATIONS: DATA & NUMBER SCANNING (Band 6)
    // ==========================================
    {
        prompt: "Find the recommended number of hours of sleep per night.",
        target: "8",
        text: "Doctors usually tell people that sleep is very important. Most adults need about 8 hours of sleep every single night to stay healthy. If you do not sleep enough, your brain will feel very tired the next day."
    },
    {
        prompt: "Find the percentage of plastic that is actually put into the correct bins.",
        target: "45%",
        text: "Recycling is a simple way to protect the environment. However, many people still throw their rubbish into the wrong bins. In fact, only about 45% of the plastic we use is recycled properly by ordinary citizens."
    },
    {
        prompt: "Find the average number of minutes people spend traveling to work.",
        target: "40",
        text: "Traffic in the city center is getting worse every year. Because the roads are so busy, the average worker now spends 40 minutes sitting on a bus or train just to get to their office in the morning."
    },
    {
        prompt: "Find the year when the worst forest fires happened.",
        target: "2019",
        text: "Climate change is making the weather much hotter and drier. The summer of 2019 was unusually hot, which caused the worst forest fires in the country's history. Thousands of trees were completely burned down in just one week."
    },
    {
        prompt: "Find the number of words needed for a basic conversation.",
        target: "600",
        text: "Learning a new language can seem like a very scary task. But language teachers say you only need to know about 600 common words to have a basic conversation with a native speaker while traveling abroad."
    },

    // ==========================================
    // FOUNDATIONS: PROPER NOUN SCANNING (Band 6)
    // ==========================================
    {
        prompt: "Find the name of the planet scientists want to visit next.",
        target: "Mars",
        text: "Space exploration has become very popular again. In the near future, the international space agency plans to send a group of brave astronauts to Mars. They hope to discover if water ever existed there."
    },
    {
        prompt: "Find the surname of the person who invented the telephone.",
        target: "Bell",
        text: "Communication changed forever during the industrial revolution. When Alexander Graham Bell finally invented the first working telephone, people could suddenly speak to their friends and family over very long distances."
    },
    {
        prompt: "Find the country where the kangaroo lives naturally.",
        target: "Australia",
        text: "Many unique animals can only be found in one specific place on Earth. For example, wild kangaroos live naturally in Australia and nowhere else. They have very strong legs that allow them to jump incredibly far."
    },
    {
        prompt: "Find the name of the famous art museum in Paris.",
        target: "Louvre",
        text: "Tourism is a huge part of the European economy. Millions of tourists travel to Paris every single year just to visit the Louvre, which is a massive museum that holds many famous historical paintings and statues."
    },
    {
        prompt: "Find the name of the healthy diet from Southern Europe.",
        target: "Mediterranean",
        text: "Eating the right food is the best way to live a long life. Doctors often recommend the Mediterranean diet because it includes lots of healthy olive oil, fresh fish, and green vegetables, instead of heavy red meat."
    },

    // ==========================================
    // FOUNDATIONS: PIVOT & CONTRAST SCANNING (Band 6)
    // ==========================================
    {
        prompt: "Find the word that introduces a negative point after a positive one.",
        target: "however",
        text: "Electric cars are very quiet and do not pollute the air in cities. They are much better for the environment than gas cars. However, they are still far too expensive for many normal working families to buy."
    },
    {
        prompt: "Find the transition word that means 'even though'.",
        target: "although",
        text: "Fast food restaurants are very popular because they are cheap and convenient for busy people. Although hamburgers and fries taste very good, eating them every day will quickly make a person gain a lot of weight."
    },
    {
        prompt: "Find the word showing that one action is replacing another action.",
        target: "instead",
        text: "Many young people do not watch traditional television programs anymore. Instead, they spend their evenings watching short, funny videos on their smartphones or playing video games with their friends online."
    },
    {
        prompt: "Find the word that shows an action continues despite a problem.",
        target: "nevertheless",
        text: "The local weather forecast predicted heavy rain and strong, dangerous winds for the entire weekend. Nevertheless, the outdoor football match was not canceled, and thousands of dedicated fans still came to watch."
    },
    {
        prompt: "Find the word that introduces a bad alternative result.",
        target: "otherwise",
        text: "University students must make sure they save their written work frequently on the computer. Otherwise, they might lose their entire final essay if the electricity suddenly goes out during a bad storm."
    },

    // ==========================================
    // FOUNDATIONS: COLLOCATION SCANNING (Band 6)
    // ==========================================
    {
        prompt: "Find the adjective used to describe the 'traffic'.",
        target: "heavy",
        text: "Living in the city center is very convenient because you are close to many shops and restaurants. But the heavy traffic makes it very difficult to drive to work in the morning, which makes people feel stressed."
    },
    {
        prompt: "Find the exact adjective used to describe the 'exercise'.",
        target: "regular",
        text: "To lose weight safely, you should eat a lot less sugar. You also need to do regular exercise, such as jogging in the park or swimming in a pool, at least three times a week to keep your heart strong."
    },
    {
        prompt: "Find the adjective used to describe the school 'rules'.",
        target: "strict",
        text: "The headmaster wanted to improve the behavior of the students at the high school. He introduced very strict rules about wearing uniforms properly to make sure all the children looked smart and professional."
    },
    {
        prompt: "Find the verb that explains what the team must do to the 'problem'.",
        target: "solve",
        text: "The computer system suddenly stopped working on Monday morning. The company manager asked his best technology team to solve the problem before the end of the week, so the business would not lose any more money."
    },
    {
        prompt: "Find the exact verb that explains what the chemicals do to the 'damage'.",
        target: "cause",
        text: "Factory owners must be very careful with how they dispose of their waste water. Dangerous industrial chemicals can cause terrible damage to the local river, killing the fish and poisoning the drinking water."
    },

    // ==========================================
    // FOUNDATIONS: REFERENCE SCANNING (Band 6)
    // ==========================================
    {
        prompt: "Find the specific noun that 'this material' refers to.",
        target: "plastic",
        text: "Modern supermarkets use a lot of plastic to wrap fresh fruit and vegetables to keep them clean. Unfortunately, this material takes hundreds of years to break down in nature, creating a lot of pollution."
    },
    {
        prompt: "Find the specific noun that 'this extra practice' refers to.",
        target: "homework",
        text: "School teachers usually give students a lot of homework at the end of the day. They hope that this extra practice will help the children remember the difficult math and science lessons for their final exams."
    },
    {
        prompt: "Find the specific noun that 'this industry' refers to.",
        target: "tourism",
        text: "Many beautiful small island countries rely completely on tourism to make money. If this industry suddenly stops because of a global crisis, the local people will not have any jobs or income to support their families."
    },
    {
        prompt: "Find the specific noun that 'these animals' refers to.",
        target: "dogs",
        text: "Some people train special guide dogs to help blind people walk safely through busy streets. These animals are incredibly smart and can remember the way home without any help from humans."
    },
    {
        prompt: "Find the specific noun that 'this network' refers to.",
        target: "internet",
        text: "The invention of the internet completely changed the modern world forever. Today, this network allows anyone with a computer to share pictures, watch movies, and send messages instantly to friends overseas."
    },
    {
        prompt: "Find the specific noun that 'this sweet ingredient' refers to.",
        target: "sugar",
        text: "Food companies often add a large amount of sugar to their fruit juices to make them taste better for kids. Sadly, this sweet ingredient is very bad for children's teeth and causes them to gain a lot of weight."
    },
    {
        prompt: "Find the specific noun that 'these vehicles' refers to.",
        target: "cars",
        text: "In the near future, almost everyone will probably drive electric cars instead of traditional gas ones. Because these vehicles use batteries, they will help keep the city air clean and reduce noise pollution."
    },
    {
        prompt: "Find the specific noun that 'this healthy habit' refers to.",
        target: "exercise",
        text: "Medical doctors agree that daily exercise is the absolute best way to avoid heart disease. Furthermore, this healthy habit can make you feel happier, sleep better at night, and feel much less stressed at work."
    },
    {
        prompt: "Find the specific noun that 'these devices' refers to.",
        target: "smartphones",
        text: "Teenagers today seem completely addicted to their mobile smartphones. They constantly use these devices to talk to their friends, play video games, and even do their schoolwork while riding the bus."
    },
    {
        prompt: "Find the specific noun that 'this language' refers to.",
        target: "English",
        text: "Many international businesses now require all their workers to speak English fluently. If you can speak this language well, it is much easier to travel safely and find a high-paying job in another country."
    },

    // ==========================================
    // FOUNDATIONS: SYNONYM SCANNING (Band 6)
    // ==========================================
    {
        prompt: "Find the synonym for 'hard' or 'tough'.",
        target: "difficult",
        text: "Learning to play the piano is very difficult at the beginning. You have to practice every single day to make your fingers move correctly and read the music notes at the same time."
    },
    {
        prompt: "Find the synonym for 'advantages' or 'good points'.",
        target: "benefits",
        text: "Riding a bicycle to work instead of driving has many health benefits. It makes your heart much stronger and helps you lose weight without needing to pay for an expensive gym membership."
    },
    {
        prompt: "Find the synonym for 'important' or 'necessary'.",
        target: "essential",
        text: "Drinking enough fresh water is absolutely essential during the hot summer months. If you do not drink enough water, you will quickly become very tired and could even get sick from the heat."
    },
    {
        prompt: "Find the synonym for 'danger' or 'risk'.",
        target: "threat",
        text: "Air pollution from factories and cars is a major threat to human health in big cities. Breathing dirty air every day can cause bad lung diseases, especially in young children and older people."
    },
    {
        prompt: "Find the synonym for 'make' or 'produce'.",
        target: "generate",
        text: "Wind turbines are very tall machines with large blades. When the wind blows strongly, the blades spin around quickly and generate clean electricity for the nearby towns without creating any smoke."
    },
    {
        prompt: "Find the synonym for 'fast' or 'quick'.",
        target: "rapid",
        text: "The population of the capital city has seen a rapid increase over the last ten years as people move from farms. Because of this fast growth, it is very hard to find a cheap apartment."
    },
    {
        prompt: "Find the synonym for 'big' or 'huge'.",
        target: "massive",
        text: "Building a new international airport requires a massive amount of money and empty land. The government must be absolutely sure that many people will use it before they start the building project."
    },
    {
        prompt: "Find the synonym for 'decrease' or 'go down'.",
        target: "drop",
        text: "During the cold winter months, the temperature can drop below zero degrees very quickly after the sun sets. People must remember to wear thick coats to stay warm when they go outside at night."
    },
    {
        prompt: "Find the synonym for 'common' or 'normal'.",
        target: "typical",
        text: "A typical working day in a Japanese office usually starts at nine o'clock in the morning. However, many dedicated workers do not go home until eight or nine o'clock at night."
    },
    {
        prompt: "Find the synonym for 'help' or 'support'.",
        target: "assist",
        text: "The main job of a hospital nurse is to carefully assist the doctors during medical operations. They also give medicine to the patients and make sure they are comfortable while they recover."
    },
    // ==========================================
    // WILDLIFE PACK: DATA & NUMBER SCANNING
    // ==========================================
    {
        prompt: "Find the maximum weight of an adult male African elephant in kilograms.",
        target: "6,000",
        text: "The African elephant is the largest land animal currently living on Earth. Adult males can reach a towering shoulder height of up to four meters. When fully grown, their total body mass can hit an astonishing 6,000 kilograms. This massive bulk requires them to consume hundreds of pounds of roots, grasses, and fruit every single day just to survive the harsh dry seasons."
    },
    {
        prompt: "Find the top sprinting speed of a cheetah in kilometers per hour.",
        target: "120",
        text: "The cheetah is universally recognized as the fastest land mammal in existence. Its entire anatomy is built for explosive acceleration, featuring a highly flexible spine and non-retractable claws for grip. During a hunt, a healthy adult cheetah can reach a maximum top speed of roughly 120 kilometers per hour, though it can only maintain this intense sprint for about twenty seconds before overheating."
    },
    {
        prompt: "Find the estimated natural lifespan of a wild sea turtle.",
        target: "80",
        text: "Marine biologists have long been fascinated by the incredible longevity of ocean reptiles. Unlike many terrestrial animals that age rapidly, the green sea turtle ages at a remarkably slow biological pace. If they manage to avoid commercial fishing nets and plastic pollution, the estimated lifespan of a healthy sea turtle can easily exceed 80 years in the open ocean."
    },
    {
        prompt: "Find the exact distance the emperor penguins travel in miles.",
        target: "10,000",
        text: "The annual migration patterns of Antarctic seabirds are among the most brutal endurance tests in nature. To find open water during the freezing winter months, emperor penguins must march across vast sheets of solid ice. Scientists using satellite tags discovered that over a single year, a penguin might travel an incredible 10,000 miles to hunt for fish and return to its breeding colony."
    },
    {
        prompt: "Find the estimated number of wild snow leopards remaining.",
        target: "4,000",
        text: "The elusive snow leopard is one of the most difficult big cats to study in the wild. Because they inhabit the incredibly hostile, freezing altitudes of the Central Asian mountains, tracking them relies heavily on motion-sensor cameras. Current conservation data sadly estimates that only about 4,000 of these beautiful predators remain alive, making them highly vulnerable to extinction."
    },

    // ==========================================
    // WILDLIFE PACK: PROPER NOUN SCANNING
    // ==========================================
    {
        prompt: "Find the name of the rainforest where the poison dart frog lives.",
        target: "Amazon",
        text: "The incredibly vibrant poison dart frog is famous for its highly toxic skin. Native exclusively to the dense, deeply humid jungles of the Amazon basin, indigenous hunters historically used the frog's deadly biological secretions to tip their blowdarts. Today, aggressive agricultural deforestation heavily threatens their highly specialized natural habitat."
    },
    {
        prompt: "Find the surname of the famous primatologist who studied chimpanzees.",
        target: "Goodall",
        text: "Our modern understanding of primate intelligence was fundamentally revolutionized in the 1960s. Rather than studying animals in sterile laboratory cages, Jane Goodall famously spent decades living alongside wild chimpanzees in the African jungle. Her groundbreaking research proved that chimpanzees could actively make and use tools, completely shattering the belief that only humans possessed this ability."
    },
    {
        prompt: "Find the name of the isolated islands famous for their giant tortoises.",
        target: "Galapagos",
        text: "Evolutionary biology relies heavily on studying geographically isolated ecosystems. When animals are cut off from mainland predators, they often develop highly unusual physical traits over thousands of years. A perfect example of this phenomenon can be found on the remote Galapagos islands, where massive, ancient tortoises evolved to survive for months without fresh drinking water."
    },
    {
        prompt: "Find the name of the African national park known for the wildebeest migration.",
        target: "Serengeti",
        text: "Every single year, over one million grazing herbivores undertake a highly dangerous, cyclical journey across the African savanna. Driven purely by the seasonal rains, massive herds of wildebeest and zebra travel across the Serengeti national park in search of fresh green grass. This incredible mass movement constantly attracts hundreds of hungry lions and crocodiles."
    },
    {
        prompt: "Find the name of the island inhabited by the world's largest lizard.",
        target: "Komodo",
        text: "Apex predators come in many terrifying biological forms. While mammals dominate most continents, a highly unique reptilian predator rules a tiny, volcanic region of Indonesia. Found entirely on the rugged island of Komodo, this massive, venomous monitor lizard can easily hunt and kill large water buffalo by tracking them for miles using its incredibly sensitive, forked tongue."
    },

    // ==========================================
    // WILDLIFE PACK: PIVOT & CONTRAST SCANNING
    // ==========================================
    {
        prompt: "Find the transition word that contrasts the public fear of sharks with reality.",
        target: "however",
        text: "Hollywood movies heavily portray great white sharks as mindless, aggressive killing machines that actively hunt human swimmers. This sensationalized media causes widespread public panic at coastal beaches during the summer. However, marine statistics clearly prove that humans are far more likely to be struck by lightning than to ever be bitten by a wild shark."
    },
    {
        prompt: "Find the transition word showing what bears do instead of hunting active prey.",
        target: "instead",
        text: "Despite possessing incredibly massive claws and the physical strength to crush a deer, the brown bear is actually a surprisingly lazy hunter. Chasing fast-moving animals wastes far too much valuable cellular energy. Instead, they prefer to quietly forage the forest floor, consuming massive amounts of wild berries, insects, and seasonal nuts to build fat for the winter."
    },
    {
        prompt: "Find the transition word showing the herd survived despite the terrible conditions.",
        target: "nevertheless",
        text: "The sudden arrival of heavy snow deeply buried the valley's vegetation under three feet of solid ice. The local elk population was entirely unable to dig through the frozen crust to reach their normal food supply, leading to rapid starvation. Nevertheless, the majority of the adult herd managed to survive the brutal winter by stripping the bitter bark off the surrounding pine trees."
    },
    {
        prompt: "Find the transition word used to contrast eagles with daytime hunting birds.",
        target: "conversely",
        text: "Hawks and eagles are highly adapted for daytime hunting, utilizing incredibly sharp eyesight to spot tiny mice hidden in the grass from miles up in the sky. Their eyes rely heavily on bright sunlight to process fast movements. Conversely, nocturnal owls have evolved specialized facial discs that perfectly funnel microscopic sounds into their ears, allowing them to hunt in total, pitch-black darkness."
    },
    {
        prompt: "Find the transition word introducing a concession about the lion's laziness.",
        target: "although",
        text: "The male African lion is universally recognized as the undisputed king of the savanna, boasting a terrifying roar and a deeply intimidating physical presence. Although they possess the muscle mass to easily kill large prey, adult males are notoriously inactive. They prefer to sleep in the shade for up to twenty hours a day, leaving the physically exhausting hunting entirely to the faster females."
    },

    // ==========================================
    // WILDLIFE PACK: COLLOCATION SCANNING
    // ==========================================
    {
        prompt: "Find the specific adjective used to describe the polar bear's 'habitat'.",
        target: "shrinking",
        text: "The polar bear is perfectly adapted to survive on floating sheets of oceanic ice. They use these solid platforms to silently ambush seals swimming below the freezing water. Unfortunately, rapid global warming is causing the arctic ice to melt at an unprecedented rate. This shrinking habitat is violently forcing the starving bears to swim dangerously long distances to find solid land."
    },
    {
        prompt: "Find the exact verb that describes how the leopard attacks its 'prey'.",
        target: "ambushes",
        text: "Unlike cheetahs, which rely purely on explosive sprinting speed on open ground, the leopard is a master of absolute stealth. Its heavily spotted coat renders it virtually invisible in the dappled light of the thick jungle canopy. The leopard patiently sits in high branches and silently ambushes its prey from above, killing it instantly before dragging the heavy body back up into the tree."
    },
    {
        prompt: "Find the adjective describing the chameleon's 'camouflage'.",
        target: "perfect",
        text: "To avoid being eaten by highly visual predators like birds and snakes, many small reptiles have evolved specialized skin cells that can physically alter their chemical color. The chameleon can actively match the exact green and brown patterns of the branch it is sitting on. This perfect camouflage allows it to safely hide in plain sight while hunting for passing insects."
    },
    {
        prompt: "Find the exact verb that explains what illegal logging does to 'biodiversity'.",
        target: "threatens",
        text: "The incredibly lush rainforests of Southeast Asia contain the highest concentration of distinct animal species on the entire planet. Sadly, the highly profitable timber industry is aggressively cutting down these ancient trees to manufacture cheap furniture. This relentless, illegal logging deeply threatens the fragile biodiversity of the region, pushing beautiful animals like the orangutan toward imminent extinction."
    },
    {
        prompt: "Find the specific adjective used to describe the coral reef 'ecosystem'.",
        target: "delicate",
        text: "Coral reefs are often called the rainforests of the sea because they support a massive variety of colorful marine life. The coral itself is actually a colony of millions of tiny living animals building a hard calcium shell. Because they are highly sensitive to minor temperature changes and chemical pollution, this delicate ecosystem is incredibly difficult to repair once it becomes damaged."
    },

    // ==========================================
    // WILDLIFE PACK: REFERENCE SCANNING
    // ==========================================
    {
        prompt: "Find the specific noun that 'this massive mammal' refers to.",
        target: "whale",
        text: "The blue whale relies exclusively on eating millions of tiny oceanic krill to sustain its enormous body mass. Despite having absolutely no physical teeth, it brilliantly filters the seawater using thick, bristle-like baleen plates located inside its massive mouth. Due to aggressive historical overhunting in the twentieth century, this massive mammal was almost driven to complete extinction before global bans were strictly enforced."
    },
    {
        prompt: "Find the specific noun that 'these intelligent primates' refers to.",
        target: "orangutans",
        text: "Deep in the heavily forested islands of Borneo, wild orangutans exhibit remarkably advanced cognitive abilities. Researchers have repeatedly observed them breaking branches to measure the depth of rivers before attempting to cross them, and holding large leaves over their heads as temporary umbrellas during heavy rainstorms. Tragically, these intelligent primates are rapidly losing their homes to expanding palm oil plantations."
    },
    {
        prompt: "Find the specific noun that 'this silent hunter' refers to.",
        target: "owl",
        text: "The barn owl possesses highly specialized, soft feathers that completely absorb the aerodynamic noise of its wings flapping in the wind. This incredible evolutionary adaptation allows the bird to fly over open fields without making a single sound. By the time a mouse finally hears this silent hunter approaching from the dark sky above, it is already far too late to escape."
    },
    {
        prompt: "Find the specific noun that 'these venomous reptiles' refers to.",
        target: "rattlesnakes",
        text: "In the incredibly harsh deserts of the American southwest, rattlesnakes rely heavily on highly advanced thermal sensors located near their nostrils. These biological heat-detecting pits allow them to perfectly track the warm bodies of passing rodents, even in absolute darkness. Because they cannot chew their food, these venomous reptiles must swallow their paralyzed prey completely whole."
    },
    {
        prompt: "Find the specific noun that 'this social insect' refers to.",
        target: "bee",
        text: "The survival of global agriculture is deeply dependent on the humble honey bee. As they fly from blossom to blossom gathering sweet nectar, they accidentally transfer pollen grains, allowing human crops to reproduce and grow fruit. Without the tireless daily labor of this social insect, scientists estimate that global food production would rapidly collapse within a matter of years."
    },

    // ==========================================
    // WILDLIFE PACK: SYNONYM SCANNING
    // ==========================================
    {
        prompt: "Find the synonym for 'deadly' or 'fatal'.",
        target: "lethal",
        text: "The inland taipan is widely considered the most dangerous snake in the world. Unlike larger pythons that slowly crush their victims, the taipan relies entirely on chemical warfare. A single bite from this highly aggressive serpent contains enough highly lethal neurotoxin to easily paralyze and kill over one hundred adult humans in less than forty-five minutes."
    },
    {
        prompt: "Find the synonym for 'at risk' or 'in danger'.",
        target: "endangered",
        text: "The illegal poaching of the black rhinoceros is driven entirely by the deeply flawed cultural belief that their horns possess magical medical properties. Because these heavy horns are actually made of basic keratin—the exact same biological material as human fingernails—the medicine is completely useless. Nonetheless, the high black-market price keeps these majestic animals severely endangered."
    },
    {
        prompt: "Find the synonym for 'meat-eater'.",
        target: "carnivore",
        text: "The saltwater crocodile is a terrifyingly patient prehistoric survivor. It can hold its breath underwater for over an hour, silently waiting near the muddy riverbank for a thirsty animal to approach the water. Once in striking range, this massive apex carnivore explodes out of the water, crushing its victim with a bite force stronger than a tyrannosaurus rex."
    },
    {
        prompt: "Find the synonym for 'active at night'.",
        target: "nocturnal",
        text: "To avoid the intensely burning heat of the daytime desert sun, many small mammals have evolved to strictly sleep deep underground during the afternoon. The fennec fox is a perfectly adapted nocturnal predator, emerging from its cool burrow only after the sun sets, utilizing its massive, dish-like ears to listen for insects moving in the cold midnight sand."
    },
    {
        prompt: "Find the specific noun used for a 'group' or 'family' of wolves.",
        target: "pack",
        text: "Wolves are highly successful hunters primarily because they operate with absolute, military-like coordination. A single wolf cannot take down a massive, angry moose alone. Instead, the entire pack works collectively to isolate a weak animal, systematically exhausting the prey through a long, relentless chase before moving in together for the final, coordinated kill."
    },
    // ==========================================
    // EXPANSION PACK 1: DATA & NUMBER SCANNING (10 Tasks)
    // ==========================================
    {
        prompt: "Find the exact year the world's first underground passenger railway opened.",
        target: "1863",
        text: "By the mid-nineteenth century, central London was paralyzed by horse-drawn carriages and severe street gridlock. After years of parliamentary debate over whether tunnels would collapse beneath historic buildings, engineers finally dug shallow trenches along major roads. When the Metropolitan Railway opened in 1863, nearly thirty-eight thousand curious commuters rode the steam-powered trains on the very first day."
    },
    {
        prompt: "Find the percentage of land plants that form partnerships with underground fungi.",
        target: "90%",
        text: "Beneath the forest floor lies a microscopic trading network that challenges traditional ideas of plant competition. Thread-like fungi called mycorrhizae attach themselves to the roots of roughly 90% of all land plant species. In this biological exchange, trees supply the fungi with carbon-rich sugars while the fungi harvest scarce soil minerals like phosphorus."
    },
    {
        prompt: "Find the distance in kilometers that the replica canoe sailed from Hawaii to Tahiti.",
        target: "4,000",
        text: "Long before magnetic compasses reached the Pacific, Polynesian wayfinders crossed vast oceans by reading star paths and subtle wave swells. To prove these ancient voyages were deliberate, Hawaiian cultural revivalists built a traditional double-hulled canoe in the 1970s. Guided without a single modern instrument, the crew sailed over 4,000 kilometers from Hawaii to Tahiti."
    },
    {
        prompt: "Find the exact year the rectangular barcode's earliest circular patent was granted.",
        target: "1952",
        text: "Manual price stamping and hand-typed cash registers once made running a large supermarket extraordinarily slow. Inspired by Morse code lines drawn in beach sand, two young engineers imagined an automated optical label that scanners could read instantly. Although they received a patent for a circular bull's-eye design in 1952, commercial lasers did not yet exist to read it."
    },
    {
        prompt: "Find the speed in kilometers per hour of metal debris orbiting Earth.",
        target: "27,000",
        text: "Decades of rocket launches have left behind an invisible ring of defunct satellites and jagged metal fragments in Low Earth Orbit. Because these objects race around the planet at speeds exceeding 27,000 kilometers per hour, even a tiny fleck of dried paint carries enough kinetic energy to crack a spacecraft window."
    },
    {
        prompt: "Find the approximate number of spectators the ancient Greek theater could seat.",
        target: "14,000",
        text: "Carved into a wooded hillside in southern Greece during the fourth century BCE, the open-air theater of Epidaurus remains famous for its remarkable acoustics. Built with fifty-five semicircular rows of limestone benches, the venue was designed to hold roughly 14,000 spectators while naturally filtering out low-frequency wind and crowd murmurs."
    },
    {
        prompt: "Find the exact year of the catastrophic Indonesian volcanic eruption.",
        target: "1883",
        text: "After two centuries of quiet, the volcanic island of Krakatoa in the Sunda Strait erupted with four colossal explosions in 1883. The blast generated the loudest sound ever recorded in modern history and sent an atmospheric pressure wave circling the globe seven separate times. Undersea telegraph cables carried news of the disaster to Europe within hours."
    },
    {
        prompt: "Find the year deep-sea hydrothermal vents were first discovered.",
        target: "1977",
        text: "For generations, marine biologists assumed that all complex life on Earth depended ultimately on sunlight and surface photosynthesis. That foundational rule was overturned in 1977 when oceanographers exploring the Galápagos Rift in a deep-sea submersible found giant tube worms and white crabs thriving around scalding mineral vents in total darkness."
    },
    {
        prompt: "Find the exact year the Dutch East India Company was founded.",
        target: "1602",
        text: "Financing two-year spice voyages to Southeast Asia in the sixteenth century was extraordinarily risky, as storms and piracy frequently destroyed entire fleets. To end destructive rivalry among domestic merchants, the Dutch government persuaded competing firms to merge in 1602, creating the first publicly traded multinational corporation."
    },
    {
        prompt: "Find the year the Arctic global seed vault officially opened.",
        target: "2008",
        text: "Regional seed banks preserve vital crop genetics for future plant breeders, yet they remain vulnerable to power outages, natural disasters, and armed conflict. To create an indestructible backup facility high above sea-level rise, conservationists opened a deep mountain vault in Norway in 2008 capable of keeping seeds frozen for centuries."
    },

    // ==========================================
    // EXPANSION PACK 1: PROPER NOUN SCANNING (10 Tasks)
    // ==========================================
    {
        prompt: "Find the name of the volcano near where Roman builders sourced their volcanic ash.",
        target: "Vesuvius",
        text: "Ancient Roman piers and harbor breakwaters have withstood relentless Mediterranean waves for over two thousand years, far outlasting modern steel-reinforced concrete. Builders achieved this longevity by combining quicklime with pozzolana, a reactive volcanic ash quarried near Mount Vesuvius, creating a self-healing mineral chemistry that seals microscopic cracks automatically."
    },
    {
        prompt: "Find the African capital city where the termite-inspired office complex was built.",
        target: "Harare",
        text: "Cooling glass skyscrapers in hot climates places an immense burden on urban electrical grids. Inspired by how savanna termite mounds maintain steady internal temperatures, architect Mick Pearce constructed the Eastgate Centre in Harare without any conventional air-conditioning plant. Heavy masonry absorbs daytime warmth, which automated fans flush out with cool night air."
    },
    {
        prompt: "Find the name of the ancient Greek site famous for its acoustic limestone benches.",
        target: "Epidaurus",
        text: "Modern open-air stadiums frequently suffer from muddy echoes that require expensive electronic speaker arrays. Acoustic researchers studying the fourth-century theater at Epidaurus discovered that its corrugated rows of limestone seats act as a natural filter, suppressing distracting low-frequency background noise while reflecting crisp human speech cleanly toward the back rows."
    },
    {
        prompt: "Find the name of the Greek island where the ancient astronomical computer was found.",
        target: "Antikythera",
        text: "In 1900, sponge divers sheltering from a Mediterranean storm discovered a Roman-era shipwreck off the small island of Antikythera. Among the marble statues hauled to the surface was a corroded lump of bronze gears that 3D X-ray scanning later revealed to be an astonishing analog computer built to predict eclipses and planetary orbits."
    },
    {
        prompt: "Find the name of the Norwegian archipelago that houses the global seed vault.",
        target: "Svalbard",
        text: "Located roughly one thousand kilometers from the North Pole, the remote archipelago of Svalbard was chosen for practical geological reasons. Its frozen sandstone mountains sit far from active fault lines, and the surrounding permafrost ensures that stored agricultural seeds remain safely dormant even if mechanical refrigeration systems ever fail."
    },
    {
        prompt: "Find the Chinese city that spent billions reconnecting lakes as a sponge city pilot.",
        target: "Wuhan",
        text: "Covering urban soil with impermeable asphalt causes destructive flash floods whenever climate-driven cloudbursts overwhelm underground drains. In a major pilot project, authorities in Wuhan invested billions to restore filled-in lakes and build green drainage corridors, noticeably reducing standing water during heavy monsoon downpours compared to neighboring conventional districts."
    },
    {
        prompt: "Find the historic name of the fortified Asian port established by the Dutch in 1619.",
        target: "Batavia",
        text: "Unlike ordinary commercial firms, the Dutch East India Company held royal authority to maintain a private army, mint coins, and negotiate treaties across Asia. In 1619, governor-general Jan Pieterszoon Coen established the fortified port of Batavia—known today as Jakarta—as the administrative headquarters of this expansive maritime trading empire."
    },
    {
        prompt: "Find the northern Japanese island known for its snowy winter climate.",
        target: "Hokkaido",
        text: "Climate and geography vary dramatically across the length of the Japanese archipelago. While southern islands enjoy mild, subtropical winters, freezing Siberian winds dump meters of dry powder snow across Hokkaido every January. This reliable snowfall has transformed rural mountain towns into major international hubs for winter tourism and alpine sports."
    },
    {
        prompt: "Find the Australian island state where the 1924 compulsory voting bill originated.",
        target: "Tasmania",
        text: "Australia's distinctive electoral system evolved through bold reforms introduced during the nineteenth and early twentieth centuries. Following a sharp drop in federal turnout in 1922, a senator from Tasmania introduced a brief bill requiring enrolled citizens to attend polling stations, permanently lifting national participation above ninety percent."
    },
    {
        prompt: "Find the historic Japanese city renowned for its millennium-old wooden pagodas.",
        target: "Kyoto",
        text: "Despite sitting atop four active tectonic plates, Japan's traditional five-story wooden pagodas have survived catastrophic earthquakes virtually unscathed for centuries. Across Nara and Kyoto, master temple carpenters used nail-free interlocking timber joints and suspended central pillars that flex and absorb seismic shockwaves rather than snapping rigidly."
    },

    // ==========================================
    // EXPANSION PACK 1: PIVOT & CONTRAST SCANNING (10 Tasks)
    // ==========================================
    {
        prompt: "Find the transition word that shifts from early skepticism to real-world success.",
        target: "nevertheless",
        text: "When engineers first proposed running steam locomotives through underground tunnels beneath London, critics warned that buildings would collapse and passengers would suffocate in coal smoke. Parliamentary committees delayed funding for over a decade due to safety fears. Nevertheless, the Metropolitan Railway opened to massive public enthusiasm and fundamentally reshaped modern urban commuting."
    },
    {
        prompt: "Find the transition word that introduces an opposite viewpoint on urban density.",
        target: "conversely",
        text: "Proponents of high-density apartment towers argue that compact neighborhoods reduce car dependence, lower winter heating bills, and preserve surrounding rural farmland. Conversely, critics contend that crowding thousands of residents into tall blocks drives up noise pollution, eliminates private gardens, and strains municipal water infrastructure."
    },
    {
        prompt: "Find the transition word used to present a different policy option.",
        target: "alternatively",
        text: "To address shrinking tax revenues caused by an aging population, governments can raise the official retirement age so healthy seniors remain in the workforce longer. This approach immediately eases pressure on national pension budgets. Alternatively, policymakers can offer generous childcare subsidies to encourage young couples to have larger families."
    },
    {
        prompt: "Find the transition word that introduces a major drawback of vertical farming.",
        target: "however",
        text: "Indoor vertical farms allow cities to harvest crisp leafy greens year-round using ninety percent less water than conventional fields. Because produce grows minutes away from supermarkets, long-distance trucking emissions drop sharply. However, powering thousands of artificial LED grow lights consumes immense electricity, making indoor crops too expensive for staple grains."
    },
    {
        prompt: "Find the transition word showing that a building succeeded despite a scientific error.",
        target: "nonetheless",
        text: "Later biological field measurements revealed that savanna termite mounds actually ventilate themselves using shifting outside wind currents rather than simple rising chimney drafts. Architects had misunderstood the exact insect mechanism when designing the Eastgate Centre. Nonetheless, the passive concrete building still cut cooling energy usage by ninety percent."
    },
    {
        prompt: "Find the transition word directly contrasting two different potato farming traditions.",
        target: "whereas",
        text: "Genetic diversity provides agriculture with a vital natural shield against sudden plant blights and extreme weather. Andean farmers historically cultivated thousands of distinct potato varieties across different mountain altitudes, whereas nineteenth-century Irish tenant farmers relied almost entirely on a single high-yielding clone that collapsed when fungal blight arrived."
    },
    {
        prompt: "Find the short transition word that contradicts the previous claim about choice.",
        target: "yet",
        text: "Classical economic models assume that giving shoppers dozens of product variations guarantees higher satisfaction and stronger sales. Supermarkets spend fortunes expanding their shelves to offer every imaginable flavor and brand. Yet, controlled field experiments consistently show that excessive options trigger mental fatigue and cause many buyers to walk away empty-handed."
    },
    {
        prompt: "Find the transition word introducing a concession about smartphone bans.",
        target: "although",
        text: "Removing mobile phones from school classrooms has produced measurable gains in student attention spans and standardized reading scores. Although some parents worry about losing instant contact with their children during the day, most schools maintain clear front-office phone lines for genuine family emergencies."
    },
    {
        prompt: "Find the transition word showing that one ecological strategy replaced another.",
        target: "instead",
        text: "After cane toads multiplied into the hundreds of millions across tropical northern Australia, biologists realized that completely eradicating the toxic amphibians was impossible. Instead, conservationists developed conditioned taste aversion programs, dropping mildly nauseating toad sausages ahead of the invasion front so native predators learn to avoid eating adult toads."
    },
    {
        prompt: "Find the transition word meaning 'in spite of' before a noun phrase.",
        target: "despite",
        text: "Octopuses possess roughly five hundred million neurons, unscrew childproof jars in laboratory tanks, and carry coconut shells across the seabed as portable shelters. Despite their remarkably short lifespans of only one to two years, these soft-bodied invertebrates display cognitive flexibility rivaling that of many mammals and birds."
    },

    // ==========================================
    // EXPANSION PACK 1: COLLOCATION SCANNING (10 Tasks)
    // ==========================================
    {
        prompt: "Find the specific adjective used to describe the 'pavements' in sponge cities.",
        target: "porous",
        text: "Transforming a flood-prone city into a water-absorbing landscape requires replacing sealed concrete surfaces with natural drainage zones. Urban planners swap traditional asphalt sidewalks for porous pavements that allow heavy rainwater to trickle directly into gravel layers below, replenishing underground aquifers rather than overwhelming storm sewers."
    },
    {
        prompt: "Find the exact verb explaining what cultural burning does to wildfire 'intensity'.",
        target: "mitigates",
        text: "Across northern Australia's tropical savannas, Aboriginal ranger groups ignite gentle, patchy fires during the cool early dry season when morning dew keeps flames low. Satellite monitoring confirms that clearing dry leaf litter early in the year significantly mitigates the intensity of destructive late-season wildfires."
    },
    {
        prompt: "Find the specific adjective used to describe long-term 'insomnia'.",
        target: "chronic",
        text: "Bright blue wavelengths emitted by smartphone screens trick specialized light receptors in the human eye into believing it is still midday. Delaying the evening release of melatonin shrinks restorative deep sleep, and doctors warn that repeated late-night scrolling frequently leads to chronic insomnia and metabolic stress."
    },
    {
        prompt: "Find the exact adjective describing the soil's absorption 'capacity'.",
        target: "finite",
        text: "Green infrastructure such as sunken parks and roadside rain gardens dramatically lowers street flooding during moderate summer storms. Urban hydrologists caution, however, that natural soil has a finite capacity to absorb water; once fully saturated during a multi-day typhoon, excess rainfall must still be channeled through underground drains."
    },
    {
        prompt: "Find the specific adjective used to describe the deep-sea 'ecosystems'.",
        target: "fragile",
        text: "Commercial mining corporations are developing robotic crawlers to harvest copper, cobalt, and zinc from mineral chimneys along the ocean floor. Marine ecologists warn that dredging heavy machinery across the seabed could permanently obliterate fragile ecosystems containing unique heat-tolerant species before scientists even finish cataloging them."
    },
    {
        prompt: "Find the exact verb explaining what high temperatures do to steel 'corrosion'.",
        target: "accelerates",
        text: "Coastal bridges and offshore wind turbines require specialized protective coatings to survive harsh marine environments. Engineers must inspect suspension cables frequently because the combination of salty sea spray and humid summer heat rapidly accelerates corrosion inside exposed metal joints."
    },
    {
        prompt: "Find the specific adjective used to describe the new banking 'regulations'.",
        target: "stringent",
        text: "Following a series of high-profile cyberattacks that exposed millions of customer records, international financial authorities overhauled their digital security framework. Commercial banks must now comply with stringent regulations requiring multi-factor encryption and immediate public reporting of any suspected data breach."
    },
    {
        prompt: "Find the exact adjective describing the modern 'pace' of AI adoption.",
        target: "unprecedented",
        text: "Previous industrial revolutions unfolded gradually over multiple generations, giving vocational schools time to adapt their training programs. By contrast, generative software tools have spread across global offices at an unprecedented pace, forcing policymakers to rethink mid-career retraining almost overnight."
    },
    {
        prompt: "Find the specific adjective used to describe real 'wages'.",
        target: "stagnant",
        text: "In many developed economies, housing prices and university tuition fees have climbed far faster than general inflation over the past twenty years. Combined with stagnant wages for entry-level graduates, these rising living costs have led millions of young adults to delay buying homes or starting families."
    },
    {
        prompt: "Find the exact verb explaining what sensationalism does to public 'trust'.",
        target: "erodes",
        text: "Digital news outlets compete fiercely for clicks in an overcrowded social media landscape, often publishing exaggerated headlines before verifying basic facts. Media scholars warn that prioritizing viral outrage over accurate reporting steadily erodes public trust in democratic journalism."
    },

    // ==========================================
    // EXPANSION PACK 1: REFERENCE SCANNING (10 Tasks)
    // ==========================================
    {
        prompt: "Find the specific noun that 'this ancient material' refers to.",
        target: "concrete",
        text: "Engineers at MIT recently solved the mystery of why two-thousand-year-old Roman harbor breakwaters still stand intact beneath crashing waves. By hot-mixing quicklime with volcanic ash, ancient builders trapped reactive mineral flecks inside their concrete. Whenever seawater seeps into a crack, this ancient material dissolves and crystallizes to seal itself automatically."
    },
    {
        prompt: "Find the specific noun that 'this frozen layer' refers to.",
        target: "permafrost",
        text: "Deep beneath the Arctic tundra lies a thick subterranean crust of permafrost that has remained solid for thousands of years, locking away vast stores of organic carbon. As polar summers grow warmer, this frozen layer is beginning to thaw, threatening northern roads and releasing potent methane gas into the atmosphere."
    },
    {
        prompt: "Find the specific noun that 'these specialized viruses' refers to.",
        target: "bacteriophages",
        text: "With drug-resistant superbugs rendering standard antibiotics less effective, Western clinics are reviving century-old treatments using bacteriophages. Unlike broad-spectrum chemical pills that wipe out helpful gut microbes, these specialized viruses hunt only a single harmful bacterial strain and vanish naturally once the infection clears."
    },
    {
        prompt: "Find the specific noun that 'this vital hormone' refers to.",
        target: "melatonin",
        text: "Every evening as daylight fades, the human brain begins secreting melatonin to lower core body temperature and prepare the body for restorative sleep. Unfortunately, glowing LED screens late at night suppress this vital hormone, leaving urban workers groggy and unfocused the next morning."
    },
    {
        prompt: "Find the specific noun that 'these microscopic organisms' refers to.",
        target: "plankton",
        text: "Drifting across the sunlit upper layers of the ocean, billions of plant-like plankton form the indispensable base of the entire marine food web. In addition to feeding everything from krill to giant whales, these microscopic organisms generate roughly half of the breathable oxygen on Earth."
    },
    {
        prompt: "Find the specific noun that 'these industrious rodents' refers to.",
        target: "beavers",
        text: "Satellite studies of major western wildfires revealed that river valleys inhabited by beavers burned three times less severely than undammed creeks. By weaving branches and mud into stepped dams, these industrious rodents spread water sideways across floodplains, creating lush green firebreaks that shelter wildlife during droughts."
    },
    {
        prompt: "Find the specific noun that 'these orbital instruments' refers to.",
        target: "satellites",
        text: "Modern meteorology, maritime navigation, and global financial timestamps all depend quietly on networks of commercial satellites circling Earth. As private mega-constellations crowd Low Earth Orbit, ground controllers must constantly monitor collision warnings to protect these orbital instruments from high-speed space junk."
    },
    {
        prompt: "Find the specific noun that 'these massive machines' refers to.",
        target: "turbines",
        text: "Offshore wind farms harness steady ocean gales using towering steel turbines whose blades span longer than a commercial airliner's wings. Although installing these massive machines in deep coastal waters requires specialized ships and heavy upfront investment, they generate clean electricity day and night."
    },
    {
        prompt: "Find the specific noun that 'this living structure' refers to.",
        target: "coral",
        text: "Beneath shallow tropical waves, millions of tiny marine polyps secrete hard calcium skeletons to build vast reefs of coral. Because this living structure relies on temperature-sensitive symbiotic algae for food, even a brief marine heatwave can trigger widespread bleaching and ecosystem collapse."
    },
    {
        prompt: "Find the specific noun that 'these preventative injections' refers to.",
        target: "vaccines",
        text: "Over the past century, routine childhood vaccines have eradicated smallpox and nearly eliminated polio across the globe. By training the human immune system to recognize harmless fragments of a pathogen, these preventative injections save millions of lives annually while sharply reducing hospital costs."
    },

    // ==========================================
    // EXPANSION PACK 1: SYNONYM SCANNING (10 Tasks)
    // ==========================================
    {
        prompt: "Find the synonym for 'rare' or 'in short supply'.",
        target: "scarce",
        text: "Because fresh water is extraordinarily scarce across arid inland basins, modern farmers are abandoning open irrigation ditches that lose half their flow to evaporation. Switching to buried drip-irrigation pipes delivers precise moisture directly to crop roots while preserving shrinking underground aquifers."
    },
    {
        prompt: "Find the synonym for 'tough' or 'able to recover quickly'.",
        target: "resilient",
        text: "Traditional nail-free Japanese timber joinery allows ancient five-story pagodas to flex and sway during violent seismic shaking. By absorbing kinetic energy rather than resisting it rigidly, these resilient wooden frames have outlasted countless modern brick and concrete structures."
    },
    {
        prompt: "Find the synonym for 'self-governing' or 'independent'.",
        target: "autonomous",
        text: "In 1962, French geologist Michel Siffre spent two months living alone inside a pitch-black Alpine cave without clocks or sunlight. Because his sleep-wake cycle continued smoothly without external cues, the experiment proved that the human body operates an autonomous internal clock."
    },
    {
        prompt: "Find the synonym for 'ancient' or 'very old-fashioned'.",
        target: "archaic",
        text: "For half a century, scholars believed the clay tablets unearthed at Knossos recorded a completely lost pre-Greek language. When British architect Michael Ventris finally cracked the Linear B script in 1952, he astonished historians by proving the symbols actually represented an archaic form of Greek."
    },
    {
        prompt: "Find the synonym for 'profitable' or 'money-making'.",
        target: "lucrative",
        text: "At the close of the sixteenth century, European merchants raced to break Portugal's monopoly over the Asian spice trade. Because nutmeg and cloves fetched astronomical prices in Amsterdam and London, financing a successful ocean voyage proved extraordinarily lucrative despite the constant threat of storms."
    },
    {
        prompt: "Find the synonym for 'widespread' or 'spreading everywhere'.",
        target: "pervasive",
        text: "Algorithmic recommendation feeds have become a pervasive feature of everyday teenage life, shaping everything from musical taste to political opinions. Psychologists warn that endless personalized content makes it increasingly difficult for young users to disconnect and focus on long-form reading."
    },
    {
        prompt: "Find the synonym for 'unstable' or 'liable to change rapidly'.",
        target: "volatile",
        text: "Nations whose public budgets depend heavily on exporting crude oil or raw minerals often struggle with sudden boom-and-bust cycles. Because global commodity markets are notoriously volatile, economists advise resource-rich governments to save windfall profits inside diversified sovereign wealth funds."
    },
    {
        prompt: "Find the synonym for 'compulsory' or 'required by law'.",
        target: "mandatory",
        text: "Since 1924, attending a polling station on federal election day has been mandatory for all enrolled adult citizens in Australia. Paired with convenient Saturday voting and widespread early-voting centers, the policy has maintained national turnout near ninety percent for a full century."
    },
    {
        prompt: "Find the synonym for 'practical' or 'workable'.",
        target: "feasible",
        text: "For four years, structural engineers feared that the sweeping, freehand concrete roof shells of the Sydney Opera House could never be built safely. Only when architect Jørn Utzon realized every shell could be sliced from a single imaginary sphere did standardized prefabrication become feasible."
    },
    {
        prompt: "Find the synonym for 'harmful' or 'damaging'.",
        target: "detrimental",
        text: "Epidemiological studies of long-term night-shift workers consistently reveal elevated rates of heart disease and metabolic disorders. Forcing human organs to digest food and stay alert during biological rest hours is deeply detrimental to long-term cardiovascular health."
    },
    // ==========================================
    // EXPANSION PACK 2: DATA & NUMBER SCANNING (10 Tasks)
    // ==========================================
    {
        prompt: "Find the exact year the first commercial smartphone with a touchscreen was released.",
        target: "2007",
        text: "Mobile communication evolved gradually from bulky car phones in the 1980s to compact flip phones capable of sending short text messages. However, the industry experienced a sudden revolution in 2007 when the first mainstream touchscreen smartphone combined a web browser, digital camera, and music player into a single pocket-sized device."
    },
    {
        prompt: "Find the percentage of global merchandise transported by ocean cargo ships.",
        target: "80%",
        text: "While commercial aviation dominates international passenger travel, the physical goods filling modern supermarkets rely almost entirely on maritime logistics. Trade analysts estimate that over 80% of all global merchandise—ranging from grain and timber to microchips—travels across the oceans aboard massive container vessels."
    },
    {
        prompt: "Find the height in meters of the world's tallest freestanding broadcasting tower.",
        target: "634",
        text: "Modern Japanese engineers frequently adapt centuries-old wooden pagoda techniques to protect towering contemporary skyscrapers from earthquakes. Standing 634 meters tall, the Tokyo Skytree incorporates an independent central concrete core inspired by ancient temple pillars, allowing the structure to absorb up to half of violent seismic shockwaves."
    },
    {
        prompt: "Find the exact year the Iwakura Mission departed from Yokohama.",
        target: "1871",
        text: "Following the collapse of the Tokugawa shogunate, Meiji reformers urgently sought to modernize Japan's legal, industrial, and educational institutions. In an extraordinary diplomatic gamble, nearly half of the nation's top cabinet ministers boarded a steamship in 1871 to spend two years inspecting factories, schools, and parliaments across America and Europe."
    },
    {
        prompt: "Find the number of individual cane toads originally brought to Queensland in 1935.",
        target: "102",
        text: "Before synthetic pesticides became widespread, agricultural officials in northern Australia searched abroad for a natural predator to control destructive sugarcane beetles. Despite urgent warnings from domestic naturalists, a government entomologist returned from Hawaii in 1935 with 102 giant South American cane toads, inadvertently triggering one of history's worst ecological invasions."
    },
    {
        prompt: "Find the percentage of global carbon emissions linked to conventional cement production.",
        target: "8%",
        text: "Decarbonizing the construction sector remains one of the toughest hurdles in modern climate policy. Heating limestone in massive industrial kilns and frequently replacing aging steel-reinforced infrastructure means that conventional cement manufacturing accounts for roughly 8% of all global carbon dioxide emissions each year."
    },
    {
        prompt: "Find the exact year the Suez Canal officially opened to maritime traffic.",
        target: "1869",
        text: "For centuries, merchant ships sailing between Europe and Asia were forced to navigate the treacherous, storm-swept southern tip of Africa. That exhausting detour ended in 1869 with the completion of the Suez Canal, an artificial waterway across Egypt that instantly slashed transatlantic and Asian shipping times by weeks."
    },
    {
        prompt: "Find the approximate number of spoken languages currently existing worldwide.",
        target: "7,000",
        text: "Human linguistic diversity represents an extraordinary archive of cultural history and local environmental knowledge. Linguists estimate that roughly 7,000 distinct languages are still spoken across the globe today, though nearly half face severe extinction risks as younger generations shift toward dominant global tongues."
    },
    {
        prompt: "Find the exact year the Sydney Opera House was officially opened.",
        target: "1973",
        text: "Although Danish architect Jørn Utzon won the international design competition for Sydney Harbour in 1957, solving the complex geometry of the soaring concrete roof shells delayed construction for years. After bitter political disputes and soaring lottery-funded budgets, the completed venue was finally opened by Queen Elizabeth II in 1973."
    },
    {
        prompt: "Find the temperature in degrees Celsius used to keep seeds dormant inside the Arctic vault.",
        target: "-18",
        text: "Inside a frozen sandstone mountain in Norway, three cavernous storage halls safeguard backup seed packets from gene banks around the world. Mechanical refrigeration keeps the chambers at a steady -18 degrees Celsius, the optimal temperature for preserving agricultural genetics for hundreds of years."
    },

    // ==========================================
    // EXPANSION PACK 2: PROPER NOUN SCANNING (10 Tasks)
    // ==========================================
    {
        prompt: "Find the name of the ancient Bronze Age palace excavated on Crete.",
        target: "Knossos",
        text: "At the dawn of the twentieth century, British archaeologist Arthur Evans unearthed thousands of sun-dried clay tablets beneath the ruins of Knossos on the Mediterranean island of Crete. Covered in neat rows of unfamiliar symbols, the tablets preserved administrative inventories of bronze chariot wheels, olive oil, and grain."
    },
    {
        prompt: "Find the surname of the physicist who first modeled the space debris chain reaction.",
        target: "Kessler",
        text: "As commercial mega-constellations crowd Low Earth Orbit, ground controllers face an escalating risk of high-speed satellite collisions. Warning back in 1978 that a single impact could ignite a self-sustaining cascade of shrapnel, NASA astrophysicist Donald Kessler predicted a scenario that could trap humanity beneath an impenetrable cloud of orbital junk."
    },
    {
        prompt: "Find the name of the Japanese island where Dutch merchants traded during national seclusion.",
        target: "Dejima",
        text: "For over two centuries under the Tokugawa shogunate, Japan strictly curtailed foreign contact to maintain domestic political stability. Throughout this entire era, Dutch East India Company merchants remained the only Europeans permitted to conduct trade, operating from a small, fan-shaped artificial island named Dejima in Nagasaki Bay."
    },
    {
        prompt: "Find the name of the Micronesian island home to master navigator Mau Piailug.",
        target: "Satawal",
        text: "When Hawaiian cultural revivalists built a traditional double-hulled voyaging canoe in 1975, no local navigator still retained the complete non-instrument skill set. To prove ancient Pacific voyages were intentional, the crew recruited Mau Piailug from the tiny island of Satawal, who guided them to Tahiti using only stars and ocean swells."
    },
    {
        prompt: "Find the surname of the electrical draftsman who created the modern London Underground map.",
        target: "Beck",
        text: "Early transit maps attempted to trace subway tunnels over exact street geography, resulting in tangled, unreadable diagrams as lines multiplied. In 1931, an electrical draftsman named Harry Beck abandoned geographic scale in favor of a clean, color-coded schematic modeled on circuit boards—a visual standard now copied by metro systems worldwide."
    },
    {
        prompt: "Find the name of the ancient Greek shrine in Japan that is rebuilt every twenty years.",
        target: "Ise",
        text: "Traditional Japanese timber architecture was engineered to be partially disassembled so decayed beams could be swapped out without demolishing surrounding walls. This modular philosophy reaches its ultimate expression at Ise Grand Shrine, which is ritually dismantled and reconstructed from scratch on an adjacent site every two decades."
    },
    {
        prompt: "Find the surname of the French pharmacist who popularized potatoes in Europe.",
        target: "Parmentier",
        text: "When Spanish ships first carried Andean potatoes to Europe, peasants suspected the unfamiliar tubers caused disease and fed them only to livestock. Determined to prevent recurring famines, military pharmacist Antoine-Augustin Parmentier hosted elite all-potato banquets and stationed royal guards around a Paris potato patch to make the crop appear irresistibly valuable."
    },
    {
        prompt: "Find the name of the icy Jovian moon considered a candidate for subsurface microbial life.",
        target: "Europa",
        text: "The discovery that deep-sea hydrothermal vents support thriving ecosystems without sunlight has transformed how astronomers search for extraterrestrial biology. Because chemosynthesis requires only liquid water, rock, and internal planetary heat, scientists now view the ice-covered subsurface ocean of Jupiter's moon Europa as a prime target for future robotic probes."
    },
    {
        prompt: "Find the name of the British river where a five-year beaver flood trial took place.",
        target: "Otter",
        text: "Hunted to local extinction in Britain roughly four centuries ago, beavers are now being studied as low-cost natural flood defenses. During a five-year monitored trial along the River Otter in Devon, university hydrologists confirmed that stepped beaver ponds significantly delayed and lowered peak winter flood surges above a vulnerable village."
    },
    {
        prompt: "Find the name of the South American country that pioneered bold black food warning labels.",
        target: "Chile",
        text: "Colorful front-of-pack slogans frequently disguise excessive sodium, refined sugar, and industrial additives inside packaged snacks. To help hurried supermarket shoppers make healthier choices, Chile introduced mandatory black octagonal warning labels on ultra-processed foods, quickly reducing sugary drink purchases and prompting manufacturers to reformulate recipes."
    },

    // ==========================================
    // EXPANSION PACK 2: PIVOT & CONTRAST SCANNING (10 Tasks)
    // ==========================================
    {
        prompt: "Find the transition word shifting from the benefits of solar geoengineering to its dangers.",
        target: "however",
        text: "Computer simulations suggest that injecting reflective sulfate particles into the upper atmosphere could lower global temperatures rapidly at a relatively modest financial cost. This emergency shield could theoretically slow polar ice-sheet collapse. However, tampering with stratospheric chemistry risks unpredictably disrupting seasonal Asian monsoons and threatening regional food supplies."
    },
    {
        prompt: "Find the transition word contrasting open-plan office goals with actual employee behavior.",
        target: "conversely",
        text: "Corporate executives originally adopted wall-free open-plan offices to lower real estate expenses and spark spontaneous face-to-face brainstorming across departments. Conversely, workplace studies reveal that employees seated in noisy open rooms put on noise-canceling headphones and send significantly more emails to avoid constant interruptions."
    },
    {
        prompt: "Find the transition word that introduces a second, different approach to funding conservation.",
        target: "alternatively",
        text: "Cash-strapped national parks in developing regions often struggle to finance anti-poaching patrols and habitat restoration from domestic taxes alone. Some governments sell high-fee hunting permits to raise emergency conservation revenue. Alternatively, investing in non-lethal photographic safaris can generate sustainable long-term income without removing healthy wildlife."
    },
    {
        prompt: "Find the transition word showing that open-label placebos worked despite full honesty.",
        target: "nevertheless",
        text: "For decades, medical ethicists assumed that harnessing the placebo effect was impossible because it required doctors to actively deceive patients. In recent clinical trials, researchers explicitly informed chronic pain sufferers that their capsules contained no active drug. Nevertheless, participants who took the honest sugar pills still reported measurable symptom relief."
    },
    {
        prompt: "Find the transition word showing that ancient concrete survived despite harsh conditions.",
        target: "nonetheless",
        text: "Saltwater rapidly corrodes the internal steel rebar inside modern coastal piers, forcing civil engineers to repair or replace contemporary bridges every few decades. Ancient Roman harbor walls faced identical relentless Mediterranean waves without modern synthetic sealants. Nonetheless, their hot-mixed volcanic concrete has remained structurally sound for two millennia."
    },
    {
        prompt: "Find the transition word directly contrasting two types of spatial language.",
        target: "whereas",
        text: "Vocabulary subtly shapes how speakers track their physical surroundings throughout the day. English speakers typically rely on body-centered terms like left and right to describe locations, whereas speakers of the Australian Guugu Yimithirr language use absolute compass points—north, south, east, and west—even inside windowless rooms."
    },
    {
        prompt: "Find the short transition word that contradicts the high efficiency of clothing rentals.",
        target: "yet",
        text: "Designer clothing rental subscriptions promise to curb fast-fashion waste by circulating a single winter coat or evening gown among dozens of different wearers. On paper, sharing garments dramatically cuts textile manufacturing. Yet, environmental audits show that frequent express shipping and intensive dry-cleaning between rentals can rival the carbon footprint of buying new clothes."
    },
    {
        prompt: "Find the transition word introducing a concession about robotic surgery costs.",
        target: "although",
        text: "Computer-assisted surgical robots eliminate natural human hand tremors, enabling smaller incisions and markedly faster hospital recovery times. Although multi-million-dollar acquisition fees initially restrict these machines to wealthy urban hospitals, falling hardware costs are gradually expanding access to regional clinics."
    },
    {
        prompt: "Find the transition word showing that one urban strategy is replacing demolition.",
        target: "instead",
        text: "For generations, real estate developers routinely demolished aging brick factories and vacant office blocks to build gleaming glass apartments in their place. Recognizing that tearing down sound concrete wastes massive amounts of embodied carbon, progressive cities are now halting unnecessary demolition. Instead, architects are creatively converting historic shells into modern residential lofts."
    },
    {
        prompt: "Find the transition word indicating an effect happens no matter what the weather is.",
        target: "regardless",
        text: "Intermittent renewable sources such as rooftop solar panels and coastal wind turbines depend heavily on cloud cover and shifting seasonal breezes. Geothermal power stations tap natural thermal reservoirs locked deep beneath Earth's crust, generating steady zero-carbon electricity twenty-four hours a day regardless of surface weather conditions."
    },

    // ==========================================
    // EXPANSION PACK 2: COLLOCATION SCANNING (10 Tasks)
    // ==========================================
    {
        prompt: "Find the specific adjective used to describe 'consent' in opt-out organ donation.",
        target: "presumed",
        text: "To address chronic shortages of life-saving transplant organs, several European nations have replaced voluntary donor registries with an automatic opt-out framework. Under this policy of presumed consent, every adult citizen is treated as a willing donor unless they formally record an objection during their lifetime."
    },
    {
        prompt: "Find the exact verb explaining what mangrove roots do to storm surge 'energy'.",
        target: "dissipate",
        text: "Clearing tropical mangrove forests to build coastal resorts removes one of nature's most effective barriers against extreme weather. Marine ecologists emphasize that dense, tangled mangrove roots naturally dissipate the destructive energy of cyclone storm surges while trapping vast stores of coastal carbon."
    },
    {
        prompt: "Find the specific adjective used to describe 'carbon' locked inside old concrete.",
        target: "embodied",
        text: "When calculating the climate footprint of a new apartment tower, architects no longer look solely at winter heating and summer air-conditioning bills. They also measure embodied carbon—the total greenhouse gas emissions generated during mining, steel smelting, and concrete manufacturing before anyone even moves in."
    },
    {
        prompt: "Find the exact adjective describing the 'bias' inherited by hiring algorithms.",
        target: "demographic",
        text: "Large corporations increasingly deploy machine learning software to filter thousands of incoming job applications within seconds. However, because these screening models are trained on historical corporate hiring records, they frequently inherit and amplify past demographic bias against underrepresented applicants."
    },
    {
        prompt: "Find the specific verb explaining what microplastics do inside marine 'food chains'.",
        target: "accumulate",
        text: "Every domestic laundry cycle of synthetic polyester clothing sheds hundreds of thousands of microscopic plastic threads that slip straight past municipal sewage filters. Once washed into coastal waters, these durable fibers are swallowed by tiny plankton and steadily accumulate up the marine food chain."
    },
    {
        prompt: "Find the exact adjective used to describe 'growth' that is measured purely by GDP.",
        target: "raw",
        text: "Economists increasingly caution that relying solely on Gross Domestic Product gives governments a distorted picture of national prosperity. Focusing exclusively on raw growth ignores widening income inequality, unpaid household caregiving, and the irreversible depletion of domestic forests and groundwater."
    },
    {
        prompt: "Find the specific verb explaining what citizens' assemblies do to political 'deadlocks'.",
        target: "break",
        text: "Short election cycles and fierce party polarization frequently paralyze parliaments when confronting contentious long-term issues like constitutional reform. By gathering everyday residents selected by lottery to deliberate calmly with independent experts, citizens' assemblies have helped break legislative deadlocks in Ireland and France."
    },
    {
        prompt: "Find the exact adjective describing the 'hazards' posed by abandoned e-scooters.",
        target: "tripping",
        text: "Shared electric scooters offer urban commuters a fast, zero-emission bridge between train stations and downtown offices. Nevertheless, riders who leave vehicles scattered across narrow footpaths create serious tripping hazards for visually impaired pedestrians and wheelchair users."
    },
    {
        prompt: "Find the specific verb explaining what right-to-repair laws do to built-in 'fragility'.",
        target: "dismantle",
        text: "Gluing batteries permanently inside smartphones and restricting official spare parts forces consumers to discard slightly aged electronics every few years. Consumer advocates argue that strict right-to-repair legislation is essential to dismantle this built-in fragility and curb global e-waste."
    },
    {
        prompt: "Find the exact adjective used to describe 'fuel' synthesized from used cooking oil.",
        target: "sustainable",
        text: "Because heavy lithium batteries cannot yet power long-haul commercial jets across oceans, airlines are investing in drop-in alternatives that work inside existing turbines. Synthesizing sustainable aviation fuel from agricultural waste and used cooking oil can cut lifecycle flight emissions without redesigning entire aircraft fleets."
    },

    // ==========================================
    // EXPANSION PACK 2: REFERENCE SCANNING (10 Tasks)
    // ==========================================
    {
        prompt: "Find the specific noun that 'this subtle strategy' refers to.",
        target: "nudging",
        text: "Rather than relying exclusively on heavy fines or strict legal bans, modern policymakers increasingly apply behavioral economics—known as nudging—to guide everyday habits. By automatically enrolling workers into retirement plans or placing fresh fruit at eye level, this subtle strategy shifts public behavior while preserving personal freedom."
    },
    {
        prompt: "Find the specific noun that 'these shared systems' refers to.",
        target: "microgrids",
        text: "When a severe wildfire topples a single high-voltage transmission pylon, distant rural towns can be plunged into multi-day blackouts. To strengthen local resilience, engineers are linking rooftop solar arrays and neighborhood batteries into community microgrids. During grid emergencies, these shared systems can disconnect seamlessly to keep local clinics powered."
    },
    {
        prompt: "Find the specific noun that 'this natural reservoir' refers to.",
        target: "soil",
        text: "Decades of deep mechanical plowing and bare winter fields have stripped vast quantities of organic carbon from agricultural soil. By adopting no-till planting and winter cover crops, regenerative farmers rebuild this natural reservoir, simultaneously mitigating climate warming and helping fields hold more rainwater during droughts."
    },
    {
        prompt: "Find the specific noun that 'these elevated corridors' refers to.",
        target: "overpasses",
        text: "Expanding multi-lane freeways slice across ancient animal migration routes, causing millions of fatal wildlife collisions every year. To reconnect fragmented forests, civil engineers are building vegetated wildlife overpasses across busy highways. Camera traps confirm that these elevated corridors slash vehicle crashes while restoring genetic diversity."
    },
    {
        prompt: "Find the specific noun that 'this metallic waste' refers to.",
        target: "brine",
        text: "Coastal desalination plants force seawater through microscopic membranes to supply arid cities with steady, rainfall-independent drinking water. However, the process leaves behind concentrated, super-salty brine mixed with chemical antiscalants. Pumping this metallic waste back into shallow bays can suffocate local seagrass meadows and shellfish."
    },
    {
        prompt: "Find the specific noun that 'these coastal forests' refers to.",
        target: "mangroves",
        text: "Lining tropical estuaries with tangled, salt-tolerant roots, coastal mangroves protect low-lying fishing villages from devastating typhoon waves. Tragically, expanding shrimp farms have cleared vast stretches of these coastal forests, leaving shorelines exposed to rapid erosion and storm flooding."
    },
    {
        prompt: "Find the specific noun that 'this architectural puzzle' refers to.",
        target: "kigumi",
        text: "Because iron was historically scarce and prone to rusting in humid climates, Japanese temple carpenters perfected kigumi—the art of locking massive cedar beams together without a single metal nail. During violent earthquakes, this architectural puzzle bends and absorbs kinetic energy rather than snapping rigidly."
    },
    {
        prompt: "Find the specific noun that 'these thermal networks' refers to.",
        target: "pipes",
        text: "Across Northern Europe, municipal district heating replaces millions of individual gas boilers with insulated underground pipes that distribute hot water to entire neighborhoods. By capturing waste warmth from factories and data centers, these thermal networks dramatically lower winter carbon emissions."
    },
    {
        prompt: "Find the specific noun that 'this cognitive skill' refers to.",
        target: "code-switching",
        text: "Sociolinguists have demonstrated that children raised with regional dialects effortlessly master code-switching—using formal standard grammar in professional settings while retaining local speech at home. Encouraging this cognitive skill in classrooms prepares students for national careers without erasing their cultural roots."
    },
    {
        prompt: "Find the specific noun that 'these digital archives' refers to.",
        target: "libraries",
        text: "Far from becoming obsolete in the smartphone era, modern public libraries have evolved into vital community hubs offering free Wi-Fi, quiet exam rooms, and adult computer classes. Cutting funding for these digital archives disproportionately harms low-income students and isolated seniors."
    },

    // ==========================================
    // EXPANSION PACK 2: SYNONYM SCANNING (10 Tasks)
    // ==========================================
    {
        prompt: "Find the synonym for 'worsen' or 'make more severe'.",
        target: "exacerbate",
        text: "Expanding multi-lane highways into congested downtown cores rarely solves commuter gridlock for long. Transport economists observe that adding extra lanes quickly attracts thousands of additional private cars, which can actually exacerbate peak-hour traffic jams and urban air pollution."
    },
    {
        prompt: "Find the synonym for 'gap' or 'unfair difference'.",
        target: "disparity",
        text: "Satellite heat-mapping across major metropolitan areas consistently reveals a stark disparity in neighborhood tree cover. While affluent leafy suburbs stay relatively cool during summer heatwaves, lower-income industrial districts coated in dark asphalt suffer dangerously elevated nighttime temperatures."
    },
    {
        prompt: "Find the synonym for 'unclear' or 'open to multiple meanings'.",
        target: "ambiguous",
        text: "Legal scholars emphasize that contracts governing artificial intelligence liability must be drafted with extreme precision. When regulatory language remains ambiguous, courts struggle to determine whether the software developer, vehicle manufacturer, or human owner is responsible after an automated crash."
    },
    {
        prompt: "Find the synonym for 'practical' or 'realistic'.",
        target: "pragmatic",
        text: "Preserving crumbling ancient monuments often forces conservationists to abandon purist building theories. Taking a pragmatic approach, structural engineers occasionally insert hidden stainless-steel rods inside fragile stone arches to prevent total collapse during earthquakes."
    },
    {
        prompt: "Find the synonym for 'reduce' or 'cut short'.",
        target: "curtail",
        text: "To prevent over-tourism from eroding fragile medieval streets and driving up local rents, several European heritage cities have introduced daily visitor caps. Officials hope that timed entry passes will curtail peak-season crowds while preserving steady year-round income for residents."
    },
    {
        prompt: "Find the synonym for 'confirm' or 'back up with evidence'.",
        target: "corroborate",
        text: "Early claims that forest trees generously share nutrients through underground fungal webs relied heavily on small greenhouse experiments. Skeptical ecologists now argue that far more long-term field trials in mature woodlands are needed to corroborate the extent of real-world tree cooperation."
    },
    {
        prompt: "Find the synonym for 'tiny' or 'too small to matter'.",
        target: "negligible",
        text: "During clinical safety testing, researchers carefully compare every reported side effect in the treatment group against patients receiving an inactive sugar pill. Fortunately, the newly developed malaria vaccine produced only negligible mild symptoms while delivering strong long-term immunity."
    },
    {
        prompt: "Find the synonym for 'hidden' or 'built-in'.",
        target: "inherent",
        text: "Relying exclusively on a single high-yielding crop clone maximizes short-term farm profits during mild weather. However, agronomy historians warn that monoculture carries an inherent biological vulnerability, as a single novel fungal blight can wipe out an entire nation's harvest."
    },
    {
        prompt: "Find the synonym for 'clear' or 'easy to see through'.",
        target: "transparent",
        text: "When corporations deploy automated algorithms to screen job applicants or approve home mortgages, rejected citizens rarely learn why they were turned down. Civil rights groups are demanding transparent auditing rules so independent experts can inspect automated decision systems for hidden bias."
    },
    {
        prompt: "Find the synonym for 'unavoidable' or 'certain to happen'.",
        target: "inevitable",
        text: "As global life expectancies climb while national birth rates fall below replacement levels, demographic shifts are reshaping public budgets worldwide. Economists note that some form of pension and retirement reform is virtually inevitable to keep healthcare systems financially solvent."
    },
    // ==========================================
    // EXPANSION PACK 3: DATA & NUMBER SCANNING (10 Tasks)
    // ==========================================
    {
        prompt: "Find the exact year the world's first public steam passenger railway opened in England.",
        target: "1825",
        text: "Before the nineteenth century, transporting heavy coal and timber inland relied on slow horse-drawn wagons and narrow canal barges. That logistical bottleneck changed permanently in 1825 when the Stockton and Darlington Railway opened in northern England, proving that steam locomotives could haul both freight and paying passengers reliably."
    },
    {
        prompt: "Find the percentage of Earth's freshwater locked inside glaciers and ice caps.",
        target: "69%",
        text: "Although oceans cover more than seventy percent of our planet, saltwater cannot be used directly for drinking or crop irrigation. Hydrologists note that roughly 69% of Earth's total freshwater supply is frozen inside polar ice sheets and mountain glaciers, leaving only a tiny fraction readily accessible in rivers and lakes."
    },
    {
        prompt: "Find the length in kilometers of the undersea Channel Tunnel linking Britain and France.",
        target: "50",
        text: "Engineers had dreamed of connecting Britain to mainland Europe by rail since the early nineteenth century, yet digging beneath a busy shipping lane proved extraordinarily difficult. Completed in 1994, the Channel Tunnel stretches roughly 50 kilometers beneath the seabed, allowing high-speed passenger trains to cross between London and Paris in just over two hours."
    },
    {
        prompt: "Find the exact year Alexander Fleming discovered penicillin.",
        target: "1928",
        text: "Prior to the mid-twentieth century, a minor gardening scratch or routine dental infection could quickly prove fatal. The turning point arrived by accident in 1928 when Scottish bacteriologist Alexander Fleming returned from holiday to find a stray patch of mold dissolving bacteria inside an unwashed laboratory dish."
    },
    {
        prompt: "Find the number of days a camel can typically survive without drinking water in winter.",
        target: "30",
        text: "Desert mammals have evolved remarkable physiological adaptations to cope with extreme heat and scarce rainfall. Contrary to popular myth, camels do not store liquid water inside their humps; instead, their efficient kidneys and fluctuating body temperatures allow them to travel for up to 30 days without drinking during cooler winter months."
    },
    {
        prompt: "Find the percentage of global food crops that depend partly on animal pollination.",
        target: "75%",
        text: "While staple grains such as wheat, rice, and maize are pollinated primarily by wind, the colorful fruits and vegetables that supply vital human micronutrients rely heavily on insects. Agricultural researchers estimate that roughly 75% of leading global food crops benefit directly from bees, butterflies, and other wild pollinators."
    },
    {
        prompt: "Find the exact year the first modern Olympic Games were held in Athens.",
        target: "1896",
        text: "Inspired by archaeological excavations at ancient Olympia, French educator Pierre de Coubertin campaigned tirelessly to revive international athletic competition as a symbol of peaceful cooperation. His vision became reality in 1896 when athletes from fourteen nations gathered in Athens for the first modern Olympic Games."
    },
    {
        prompt: "Find the maximum depth in meters of the world's deepest known ocean trench.",
        target: "11,000",
        text: "Despite mapping the surface of Mars in fine detail, humanity has explored only a small fraction of Earth's deepest ocean basins. Plunging nearly 11,000 meters beneath the western Pacific, the Mariana Trench experiences crushing water pressures more than a thousand times greater than at sea level."
    },
    {
        prompt: "Find the exact year the World Wide Web was released to the general public.",
        target: "1991",
        text: "Originally created at a European physics laboratory to help scientists share research documents across incompatible computers, hypertext networking quickly outgrew academia. After British computer scientist Tim Berners-Lee made the World Wide Web publicly available in 1991, global commerce, journalism, and education were transformed within a single decade."
    },
    {
        prompt: "Find the number of hours of daily exercise astronauts perform to prevent muscle loss.",
        target: "2",
        text: "Living aboard an orbiting space station frees astronauts from the pull of gravity, yet weightlessness rapidly weakens human bones and cardiovascular strength. To stay healthy enough to walk again upon returning to Earth, crew members must complete roughly 2 hours of specialized resistance and treadmill exercise every single day."
    },

    // ==========================================
    // EXPANSION PACK 3: PROPER NOUN SCANNING (10 Tasks)
    // ==========================================
    {
        prompt: "Find the name of the ancient Silk Road trading city famous for its turquoise domes.",
        target: "Samarkand",
        text: "For over a millennium, overland caravans carried Chinese silk, Indian spices, and Middle Eastern glassware across the vast steppes of Central Asia. Positioned at the crossroads of these lucrative routes, the oasis city of Samarkand grew into a dazzling center of astronomy, architecture, and scholarly exchange."
    },
    {
        prompt: "Find the surname of the chemist who pioneered X-ray images of DNA's double helix.",
        target: "Franklin",
        text: "The race to uncover the three-dimensional structure of human DNA during the early 1950s relied heavily on painstaking laboratory photography. Working at King's College London, British chemist Rosalind Franklin captured the crucial X-ray diffraction image known as Photograph 51, which revealed the molecule's helical shape."
    },
    {
        prompt: "Find the name of the South American desert known as the driest non-polar place on Earth.",
        target: "Atacama",
        text: "Blocked from moisture by both coastal currents and towering mountain peaks, parts of northern Chile have gone decades without a single measurable shower. Because the air above the Atacama Desert is extraordinarily dry and free of light pollution, international astronomers have built some of the world's largest radio telescopes there."
    },
    {
        prompt: "Find the name of the ancient Roman city preserved under volcanic ash in 79 CE.",
        target: "Pompeii",
        text: "Most archaeological sites reveal only the slow decay of abandoned ruins, making everyday ancient life difficult to reconstruct. When Mount Vesuvius erupted suddenly in 79 CE, however, thick layers of volcanic ash buried the bustling town of Pompeii, preserving bakeries, street signs, and frescoes intact for modern historians."
    },
    {
        prompt: "Find the surname of the astronomer who first observed Jupiter's largest moons.",
        target: "Galilei",
        text: "Until the early seventeenth century, European scholars widely accepted the classical view that every celestial body orbited directly around Earth. In 1610, Italian astronomer Galileo Galilei pointed an improved telescope toward Jupiter and observed four bright moons circling the planet, providing decisive evidence against the old Earth-centered model."
    },
    {
        prompt: "Find the name of the Scottish island group famous for its Neolithic stone villages.",
        target: "Orkney",
        text: "Long before the Egyptian pyramids were completed, Stone Age farming communities in northern Britain built remarkably durable coastal settlements. On the windswept archipelago of Orkney, a severe winter storm in 1850 stripped away sand dunes to uncover Skara Brae, a five-thousand-year-old village complete with stone beds and drainage channels."
    },
    {
        prompt: "Find the name of the Nordic nation that generates nearly all its power from hydro and geothermal sources.",
        target: "Iceland",
        text: "Transitioning an entire national grid away from imported coal and oil remains a formidable hurdle for most industrialized states. Blessed with fast-flowing glacial rivers and active volcanic heat, Iceland now generates virtually one hundred percent of its electricity and domestic heating from renewable hydroelectric and geothermal stations."
    },
    {
        prompt: "Find the surname of the nurse whose statistical charts reformed military hospitals.",
        target: "Nightingale",
        text: "During the Crimean War, far more soldiers died from preventable infections inside filthy military wards than from battlefield wounds. Organizing strict sanitation routines and illustrating mortality rates with pioneering circular diagrams, Florence Nightingale persuaded British lawmakers to overhaul hospital hygiene and laid the foundations of modern nursing."
    },
    {
        prompt: "Find the name of the African river that flows northward into the Mediterranean Sea.",
        target: "Nile",
        text: "For thousands of years, predictable seasonal flooding transformed a narrow strip of desert into one of the most fertile agricultural corridors in antiquity. Flowing northward across northeastern Africa, the Nile deposited rich dark silt along its banks each autumn, sustaining the monumental civilization of ancient Egypt."
    },
    {
        prompt: "Find the name of the Australian city planned from scratch as the national capital.",
        target: "Canberra",
        text: "When the six Australian colonies federated in 1901, fierce rivalry between Sydney and Melbourne prevented either metropolis from being named the federal capital. As a diplomatic compromise, planners designed the inland garden city of Canberra from scratch, officially opening its parliament building in 1927."
    },

    // ==========================================
    // EXPANSION PACK 3: PIVOT & CONTRAST SCANNING (10 Tasks)
    // ==========================================
    {
        prompt: "Find the transition word shifting from the benefits of night trains to their financial hurdle.",
        target: "however",
        text: "Overnight sleeper trains allow travelers to depart one European capital in the evening and wake up in another without paying for a hotel room. Because electric rail emits far less carbon than aviation, demand among climate-conscious passengers has surged. However, high cross-border track fees still make many sleeper tickets pricier than budget flights."
    },
    {
        prompt: "Find the transition word introducing an opposite perspective on public broadcasting.",
        target: "conversely",
        text: "Supporters of publicly funded broadcasters argue that steady state grants allow journalists to produce thorough investigative reports without chasing sensational clicks. Conversely, critics contend that mandatory television license fees force citizens to subsidize news programming they rarely watch or disagree with."
    },
    {
        prompt: "Find the transition word used to offer a second way to protect coastal towns.",
        target: "alternatively",
        text: "Rising sea levels and stronger cyclones are forcing coastal municipalities to rethink how they defend low-lying residential streets. Some councils construct massive concrete seawalls to hold back storm surges. Alternatively, planners can restore natural coastal mangroves and salt marshes that absorb wave energy while supporting local fisheries."
    },
    {
        prompt: "Find the transition word showing that citizens' assemblies succeeded despite skepticism.",
        target: "nevertheless",
        text: "When Ireland first proposed using a randomly selected panel of one hundred ordinary citizens to debate complex constitutional reforms, many veteran politicians dismissed the idea as naive. Critics doubted that everyday residents could master dense legal testimony over a few weekends. Nevertheless, the assembly delivered clear, widely respected recommendations."
    },
    {
        prompt: "Find the transition word showing that a habit persisted despite clear health warnings.",
        target: "nonetheless",
        text: "Public health agencies have spent decades printing graphic medical warnings on cigarette cartons and banning tobacco commercials across television and radio. Virtually every adult smoker understands the severe long-term risk of lung and heart disease. Nonetheless, millions of people continue to smoke daily due to the powerful grip of nicotine addiction."
    },
    {
        prompt: "Find the transition word directly contrasting two different ways of generating electricity.",
        target: "whereas",
        text: "Modern power grids must constantly balance electricity supply with fluctuating household demand throughout the day. Rooftop solar panels produce abundant clean power only during sunny midday hours, whereas deep geothermal plants tap underground thermal reservoirs to supply steady electricity day and night."
    },
    {
        prompt: "Find the short transition word that contradicts the convenience of digital subscriptions.",
        target: "yet",
        text: "Monthly subscription plans remove steep upfront purchase prices, letting consumers stream millions of songs or use professional design software for a modest fee. Automatic cloud updates also eliminate the hassle of buying new discs every year. Yet, over a five-year period, recurring payments often cost far more than owning a product outright."
    },
    {
        prompt: "Find the transition word introducing a concession about automated medical scans.",
        target: "although",
        text: "Machine learning software can scan thousands of chest X-rays in minutes, flagging microscopic tumors that exhausted clinicians might overlook late at night. Although these diagnostic tools show impressive accuracy in clinical trials, hospitals still require qualified human doctors to review every result before prescribing treatment."
    },
    {
        prompt: "Find the transition word showing that one farming method is replacing heavy plowing.",
        target: "instead",
        text: "For generations, industrial farms relied on deep mechanical plowing every autumn to turn over the earth and clear leftover stalks. Agronomists now recognize that frequent tilling exposes organic matter to air, releasing stored carbon and drying out the soil. Instead, regenerative growers plant winter cover crops directly into undisturbed ground."
    },
    {
        prompt: "Find the transition word meaning 'in spite of' before a noun phrase.",
        target: "despite",
        text: "Major international sporting events require host cities to spend billions constructing specialized stadiums, athlete villages, and upgraded transit lines. Despite frequent budget overruns and the risk of abandoned venues afterward, national leaders still compete fiercely for the global prestige of hosting the Olympic Games."
    },

    // ==========================================
    // EXPANSION PACK 3: COLLOCATION SCANNING (10 Tasks)
    // ==========================================
    {
        prompt: "Find the specific adjective used to describe the 'workload' of modern teachers.",
        target: "heavy",
        text: "While stationing mental health counselors inside secondary schools is widely praised, education unions warn against asking classroom teachers to act as clinical therapists. Most educators already manage a heavy workload of lesson planning, grading, and parent meetings, leaving little capacity for specialized medical duties."
    },
    {
        prompt: "Find the exact verb explaining what urban trees do to summer 'temperatures'.",
        target: "lower",
        text: "Dark asphalt highways and concrete office blocks absorb solar radiation all afternoon, trapping intense heat inside dense residential neighborhoods long after sunset. Expanding shaded street canopies and pocket parks can noticeably lower local temperatures while cutting household air-conditioning bills."
    },
    {
        prompt: "Find the specific adjective used to describe 'pay' that is revealed openly.",
        target: "transparent",
        text: "Historically, discouraging employees from discussing their wages allowed unfair gender gaps to persist unnoticed for decades. Adopting transparent pay bands on every job advertisement helps build workplace trust and forces organizations to base promotions on objective performance."
    },
    {
        prompt: "Find the exact verb explaining what bioluminescence does to deep-sea 'prey'.",
        target: "attract",
        text: "Hundreds of meters beneath the ocean surface, sunlight vanishes completely, forcing marine animals to evolve unusual survival tactics. Several species of deep-sea jellyfish and anglerfish generate their own faint blue bioluminescence to attract curious prey directly within striking range."
    },
    {
        prompt: "Find the specific adjective used to describe 'data' that is verified by real-world observation.",
        target: "empirical",
        text: "Economic theories often sound persuasive inside university lecture halls, yet real-world consumer behavior rarely follows neat mathematical assumptions. Before rolling out a nationwide housing tax, policymakers must rely on empirical data gathered from smaller regional pilot trials."
    },
    {
        prompt: "Find the exact verb explaining what poor sleep does to reaction 'times'.",
        target: "impairs",
        text: "Long urban commutes and late-night screen habits have left a growing share of working adults chronically short of rest. Medical researchers emphasize that sleeping fewer than six hours a night severely impairs reaction times, raising the likelihood of serious highway collisions."
    },
    {
        prompt: "Find the specific adjective used to describe 'access' to scientific journals.",
        target: "equitable",
        text: "Moving academic publishing away from reader paywalls toward open-access websites allows doctors and students worldwide to read publicly funded discoveries for free. However, universities must still negotiate fair fee waivers to ensure equitable access for underfunded researchers who want to publish their own findings."
    },
    {
        prompt: "Find the exact adjective describing the 'gap' between rich and poor neighborhoods.",
        target: "widening",
        text: "Rising urban property values have transformed many historic inner-city districts into affluent hubs of specialty cafés and luxury apartments. Sociologists warn that this widening gap between wealthy postcodes and underfunded outer suburbs threatens long-term social cohesion."
    },
    {
        prompt: "Find the specific verb explaining what early schooling does to developmental 'gaps'.",
        target: "narrows",
        text: "Providing universal, high-quality preschool programs delivers measurable benefits long before children enter primary school. Longitudinal studies confirm that structured early literacy and play significantly narrows developmental gaps between toddlers from affluent and disadvantaged households."
    },
    {
        prompt: "Find the exact adjective used to describe 'fuel' made from coal, oil, or gas.",
        target: "fossil",
        text: "Transitioning national power grids away from coal and natural gas requires massive upgrades to high-voltage transmission lines and battery storage. Although renewable installation costs have fallen dramatically, fossil fuel plants still supply a large share of backup electricity during calm, cloudy winter weeks."
    },

    // ==========================================
    // EXPANSION PACK 3: REFERENCE SCANNING (10 Tasks)
    // ==========================================
    {
        prompt: "Find the specific noun that 'this natural barrier' refers to.",
        target: "ozone",
        text: "High in the Earth's stratosphere sits a delicate layer of ozone that absorbs harmful ultraviolet radiation from the sun before it reaches the surface. When industrial aerosol sprays began thinning this natural barrier during the 1980s, nations swiftly signed the Montreal Protocol to ban the damaging chemicals."
    },
    {
        prompt: "Find the specific noun that 'these shared spaces' refers to.",
        target: "gardens",
        text: "Across dense apartment districts, local councils are converting neglected concrete lots into community vegetable gardens. Beyond supplying residents with fresh herbs and tomatoes, these shared spaces foster everyday friendships between elderly retirees and young families."
    },
    {
        prompt: "Find the specific noun that 'this seasonal shift' refers to.",
        target: "monsoon",
        text: "Agriculture across South Asia depends heavily on the annual summer monsoon, which delivers roughly eighty percent of the region's yearly rainfall within a few months. Because millions of farms rely on predictable timing, any climate-driven disruption to this seasonal shift threatens regional food security."
    },
    {
        prompt: "Find the specific noun that 'these quiet structures' refers to.",
        target: "tunnels",
        text: "Expanding multi-lane highways slice through woodland habitats, causing millions of fatal animal collisions each year. To reconnect fragmented forests safely, engineers are building vegetated wildlife overpasses and underground tunnels beneath busy roads. Camera traps confirm that these quiet structures allow deer and amphibians to cross without danger."
    },
    {
        prompt: "Find the specific noun that 'this ancient craft' refers to.",
        target: "weaving",
        text: "In remote mountain villages, elderly artisans still practice traditional hand-loomed weaving using natural plant dyes harvested from local roots and bark. Because mass-produced factory textiles sell for a fraction of the price, cultural foundations are funding apprenticeships to keep this ancient craft alive."
    },
    {
        prompt: "Find the specific noun that 'these floating platforms' refers to.",
        target: "glaciers",
        text: "Warming polar currents are steadily eroding the underside of massive coastal glaciers across Antarctica and Greenland. As these floating platforms fracture and slide faster into the sea, global ocean levels are projected to rise noticeably over the coming century."
    },
    {
        prompt: "Find the specific noun that 'this compact device' refers to.",
        target: "smartwatch",
        text: "By tracking overnight heart rates, daily step counts, and blood oxygen levels continuously, the modern smartwatch has brought basic health monitoring onto millions of wrists. While doctors caution against obsessing over minor fluctuations, this compact device has already alerted numerous wearers to irregular heartbeats."
    },
    {
        prompt: "Find the specific noun that 'these silent ships' refers to.",
        target: "vessels",
        text: "Maritime engineers are currently trialing crewless, battery-powered cargo vessels along short Scandinavian coastal routes. By eliminating onboard living quarters and diesel engines, these silent ships cut port emissions while reducing collisions caused by human fatigue."
    },
    {
        prompt: "Find the specific noun that 'this practical skill' refers to.",
        target: "swimming",
        text: "In island nations surrounded by beaches and rivers, teaching primary school children basic swimming is treated as an essential public safety priority. Beyond preventing accidental summer drownings, this practical skill introduces young people to a lifelong, low-impact form of exercise."
    },
    {
        prompt: "Find the specific noun that 'these microscopic threads' refers to.",
        target: "fibers",
        text: "Every domestic laundry cycle of synthetic fleece or polyester releases thousands of invisible plastic fibers into household wastewater. Because standard sewage plants cannot trap all of these microscopic threads, they eventually flow into rivers and accumulate inside marine food webs."
    },

    // ==========================================
    // EXPANSION PACK 3: SYNONYM SCANNING (10 Tasks)
    // ==========================================
    {
        prompt: "Find the synonym for 'persuasive' or 'convincing'.",
        target: "compelling",
        text: "Sleep researchers have assembled a compelling body of clinical evidence showing that pushing high school start times back by forty-five minutes improves teenage alertness and attendance. Despite logistical hurdles with bus timetables, more school districts are now adopting later morning bells."
    },
    {
        prompt: "Find the synonym for 'prevent' or 'discourage'.",
        target: "deter",
        text: "Installing well-lit pedestrian pathways and visible speed cameras near primary schools can effectively deter reckless drivers from speeding through residential zones. Road safety studies confirm that consistent enforcement lowers collision rates far more reliably than occasional police patrols."
    },
    {
        prompt: "Find the synonym for 'keep' or 'hold onto'.",
        target: "retain",
        text: "Companies that offer flexible hybrid schedules and clear career progression find it far easier to retain experienced staff than rigid competitors. Lowering employee turnover saves organizations substantial recruitment expenses while preserving valuable institutional knowledge."
    },
    {
        prompt: "Find the synonym for 'early' or 'initial'.",
        target: "preliminary",
        text: "Although preliminary trials of the new solid-state battery show impressive charging speeds in controlled laboratory conditions, automotive engineers caution that mass production remains several years away. Further testing is required to verify safety during extreme winter temperatures."
    },
    {
        prompt: "Find the synonym for 'support' or 'publicly recommend'.",
        target: "advocate",
        text: "Urban hydrologists increasingly advocate a hybrid approach to flood defense that pairs natural water-absorbing parks with upgraded underground storm sewers. Combining both strategies ensures cities can handle everyday rainstorms as well as extreme multi-day typhoons."
    },
    {
        prompt: "Find the synonym for 'small' or 'slight'.",
        target: "marginal",
        text: "While the new advertising campaign cost several million dollars, quarterly retail figures showed only a marginal increase in overall store visits. Board members consequently voted to redirect future marketing budgets toward improving online customer service."
    },
    {
        prompt: "Find the synonym for 'thorough' or 'complete'.",
        target: "comprehensive",
        text: "Before approving commercial deep-sea mining permits in international waters, marine biologists are demanding a comprehensive environmental assessment. Without detailed baseline maps of seabed ecosystems, regulators cannot predict how sediment plumes will affect surrounding fisheries."
    },
    {
        prompt: "Find the synonym for 'make easier' or 'assist'.",
        target: "facilitate",
        text: "Standardizing digital medical records across regional hospitals can facilitate faster emergency treatment when a patient is admitted far from home. Doctors can immediately view known drug allergies and past prescriptions without waiting for paper files to be faxed."
    },
    {
        prompt: "Find the synonym for 'barrier' or 'hurdle'.",
        target: "obstacle",
        text: "For many low-income undergraduates, the soaring cost of city rent—rather than tuition fees alone—has become the primary obstacle to completing a university degree. Expanding affordable on-campus dormitories could help talented rural students stay enrolled."
    },
    {
        prompt: "Find the synonym for 'ease' or 'make less severe'.",
        target: "alleviate",
        text: "Targeted housing subsidies and expanded commuter rail links can help alleviate the severe cost-of-living pressure facing essential workers in major capitals. When nurses and teachers can afford to live near their workplaces, public services remain far more stable."
    }
];