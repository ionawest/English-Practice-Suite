const ideasData = [
    {
        prompt: "Public transport should be completely free of charge. To what extent do you agree or disagree?",
        bucketA_label: "Agree (Make it Free)",
        bucketB_label: "Disagree (Charge Fares)",
        arguments: [
            { text: "Removing fares encourages commuters to leave their cars at home, drastically reducing urban smog.", type: "A" },
            { text: "It ensures low-income families have equal access to distant employment and educational opportunities.", type: "A" },
            { text: "Without ticket revenue, local councils cannot afford to maintain or upgrade the aging rail network.", type: "B" },
            { text: "Free networks frequently become overcrowded and attract anti-social behavior during late hours.", type: "B" },
            { text: "TRAP: Air travel is heavily subsidized by the government in many developing nations.", type: "Trap" },
            { text: "TRAP: People should buy electric cars to protect the environment from toxic carbon emissions.", type: "Trap" }
        ]
    },
    {
        prompt: "Artificial intelligence and robots will soon replace many human jobs. Is this a positive or negative development?",
        bucketA_label: "Positive Development",
        bucketB_label: "Negative Development",
        arguments: [
            { text: "Machines can take over dangerous manual labor, preventing severe workplace injuries and fatalities.", type: "A" },
            { text: "Automation drastically lowers production costs, making essential goods much cheaper for consumers.", type: "A" },
            { text: "Mass displacement of unskilled workers will trigger severe spikes in global poverty and inequality.", type: "B" },
            { text: "A loss of traditional employment robs many individuals of their sense of purpose and daily routine.", type: "B" },
            { text: "TRAP: Children should learn how to code from a very young age in primary school.", type: "Trap" },
            { text: "TRAP: Science fiction movies often exaggerate how smart robots will actually become in the future.", type: "Trap" }
        ]
    },
    {
        prompt: "Some people think governments should heavily tax unhealthy food. Others believe citizens should be free to eat whatever they want. Discuss both views.",
        bucketA_label: "Support Junk Food Tax",
        bucketB_label: "Support Freedom of Choice",
        arguments: [
            { text: "A financial penalty naturally deters consumers from purchasing highly processed, sugary items.", type: "A" },
            { text: "The revenue generated can be used to subsidize fresh organic vegetables for poorer communities.", type: "A" },
            { text: "It disproportionately punishes low-income households who rely on cheap meals to survive.", type: "B" },
            { text: "Governments should not act as strict parents dictating the personal dietary habits of adult citizens.", type: "B" },
            { text: "TRAP: Fast food wrappers are a major contributor to non-biodegradable plastic waste in the ocean.", type: "Trap" },
            { text: "TRAP: People should exercise for at least thirty minutes every single day to avoid heart disease.", type: "Trap" }
        ]
    },
    {
        prompt: "Many students take a gap year to travel or work before starting university. What are the advantages and disadvantages of this?",
        bucketA_label: "Advantages",
        bucketB_label: "Disadvantages",
        arguments: [
            { text: "Traveling abroad allows teenagers to gain independence and broadens their cultural horizons.", type: "A" },
            { text: "Working for twelve months gives students practical professional skills before they choose a degree.", type: "A" },
            { text: "A prolonged break from formal education can cause students to completely lose their academic discipline.", type: "B" },
            { text: "It is incredibly expensive, often putting an unfair and highly stressful financial burden on parents.", type: "B" },
            { text: "TRAP: University tuition fees have doubled in many Western countries over the last decade.", type: "Trap" },
            { text: "TRAP: High school teachers should be paid a higher salary to deal with stressful classrooms.", type: "Trap" }
        ]
    },
    {
        prompt: "More people are migrating to cities than ever before. What are the causes of this, and what problems does it bring?",
        bucketA_label: "Causes of Migration",
        bucketB_label: "Problems it Brings",
        arguments: [
            { text: "Metropolitan centers offer vastly superior career opportunities and significantly higher starting salaries.", type: "A" },
            { text: "Cities concentrate world-class infrastructure, including specialized hospitals and prestigious universities.", type: "A" },
            { text: "A sudden influx of residents puts immense strain on housing, triggering skyrocketing rent prices.", type: "B" },
            { text: "Overpopulation inevitably leads to severe traffic congestion and a sharp decline in regional air quality.", type: "B" },
            { text: "TRAP: Farming is an incredibly difficult profession that requires waking up long before sunrise.", type: "Trap" },
            { text: "TRAP: People should spend more time visiting national parks during their summer holidays.", type: "Trap" }
        ]
    },
    {
        prompt: "Many countries are moving towards a cashless society. Do the advantages outweigh the disadvantages?",
        bucketA_label: "Advantages (Pro-Digital)",
        bucketB_label: "Disadvantages (Keep Cash)",
        arguments: [
            { text: "It significantly reduces petty street crime, as citizens no longer carry physical wallets to steal.", type: "A" },
            { text: "Digital tracking makes it incredibly difficult for large corporations and criminals to evade taxes.", type: "A" },
            { text: "An entirely digital system completely excludes the elderly who struggle to use modern smartphones.", type: "B" },
            { text: "If a natural disaster disables the power grid, the entire regional economy immediately collapses.", type: "B" },
            { text: "TRAP: Cryptocurrencies like Bitcoin are highly volatile and incredibly risky financial investments.", type: "Trap" },
            { text: "TRAP: Online shopping is completely destroying small, family-owned businesses on the high street.", type: "Trap" }
        ]
    },
    {
        prompt: "Governments spend billions on space exploration. Some argue this money should be spent on fixing problems on Earth. Discuss both views.",
        bucketA_label: "Support Space Exploration",
        bucketB_label: "Focus on Earth's Problems",
        arguments: [
            { text: "Orbital research has led to invaluable technological breakthroughs, including GPS and water purifiers.", type: "A" },
            { text: "Discovering habitable planets may ultimately be necessary to ensure the long-term survival of humanity.", type: "A" },
            { text: "It is morally unjustifiable to fund rocket launches while millions of people lack clean drinking water.", type: "B" },
            { text: "The exorbitant funds allocated to NASA could instantly eradicate global poverty if redirected properly.", type: "B" },
            { text: "TRAP: Astronauts suffer from severe bone density loss after spending months in zero gravity.", type: "Trap" },
            { text: "TRAP: Aliens have likely already visited Earth but national governments are hiding the evidence.", type: "Trap" }
        ]
    },
    {
        prompt: "Students should be required to wear uniforms to school. To what extent do you agree or disagree?",
        bucketA_label: "Agree (Pro-Uniform)",
        bucketB_label: "Disagree (Anti-Uniform)",
        arguments: [
            { text: "It instantly eradicates peer pressure and bullying related to wearing expensive designer clothing.", type: "A" },
            { text: "Wearing a formal outfit helps mentally prepare teenagers for the discipline of a professional workplace.", type: "A" },
            { text: "Forcing everyone to dress identically severely stifles childhood creativity and personal self-expression.", type: "B" },
            { text: "Purchasing specialized school blazers and ties places an unnecessary financial burden on poor families.", type: "B" },
            { text: "TRAP: Many private schools have significantly better academic results than public government schools.", type: "Trap" },
            { text: "TRAP: Teachers should also be required to pass a strict academic test every five years.", type: "Trap" }
        ]
    },
    {
        prompt: "Some people think zoos are cruel and should be closed. Others think they are useful to protect rare animals. Discuss both views.",
        bucketA_label: "Zoos are Cruel",
        bucketB_label: "Zoos are Useful",
        arguments: [
            { text: "Confining naturally nomadic animals to small concrete enclosures causes severe psychological distress.", type: "A" },
            { text: "Many commercial parks prioritize entertaining paying tourists rather than prioritizing animal welfare.", type: "A" },
            { text: "Carefully managed breeding programs have successfully saved multiple species from total extinction.", type: "B" },
            { text: "They provide a safe educational environment where children can learn to respect the natural world.", type: "B" },
            { text: "TRAP: Keeping a domestic dog or cat in a small city apartment is highly unfair to the pet.", type: "Trap" },
            { text: "TRAP: Deforestation in the Amazon is the primary reason why tropical species are dying out.", type: "Trap" }
        ]
    },
    {
        prompt: "Online university courses are becoming increasingly popular. Do the advantages of remote learning outweigh the disadvantages?",
        bucketA_label: "Advantages of Online",
        bucketB_label: "Disadvantages of Online",
        arguments: [
            { text: "It allows mature students with full-time jobs or children to study flexibly at their own pace.", type: "A" },
            { text: "Digital degrees are substantially cheaper, eliminating the massive cost of campus accommodation.", type: "A" },
            { text: "Staring at a screen entirely removes the spontaneous, collaborative debate of a physical seminar room.", type: "B" },
            { text: "Without a strict physical timetable, many young students lack the discipline to submit assignments.", type: "B" },
            { text: "TRAP: Social media algorithms are deliberately designed to distract teenagers from studying.", type: "Trap" },
            { text: "TRAP: Many university graduates struggle to find a job because they lack practical work experience.", type: "Trap" }
        ]
    },
    // ==========================================
    // BATCH 2: HIGH COMPLEXITY / ACCESSIBLE ENGLISH 
    // ==========================================
    {
        prompt: "More people are working from home instead of travelling to a workplace. Do the advantages outweigh the disadvantages?",
        bucketA_label: "Advantages (Work from Home)",
        bucketB_label: "Disadvantages (Go to Office)",
        arguments: [
            { text: "It saves workers a lot of money because they do not have to pay for train tickets or gas.", type: "A" },
            { text: "People have more free time to spend with their family because they do not waste time driving.", type: "A" },
            { text: "It is very hard for people to separate their work life from their relaxing time at home.", type: "B" },
            { text: "Team projects are much slower because workers cannot easily talk to each other face-to-face.", type: "B" },
            { text: "TRAP: Looking at a computer screen all day can make your eyes tired and cause headaches.", type: "Trap" },
            { text: "TRAP: Cities need to build more public buses so people can travel more easily.", type: "Trap" }
        ]
    },
    {
        prompt: "Some people think sending criminals to prison is the best way to reduce crime. Others believe education and job training are better. Discuss both views.",
        bucketA_label: "Support Prison",
        bucketB_label: "Support Education",
        arguments: [
            { text: "Locking criminals in jail keeps dangerous people away from normal, innocent citizens.", type: "A" },
            { text: "A harsh prison sentence acts as a strong warning to stop other people from breaking the law.", type: "A" },
            { text: "Job training helps criminals find honest work after they are released, so they do not steal to survive.", type: "B" },
            { text: "Many criminals never finished high school, so education fixes the root cause of their bad behavior.", type: "B" },
            { text: "TRAP: Violent video games and movies make young children act aggressively.", type: "Trap" },
            { text: "TRAP: Police officers should wear body cameras so people know they are doing their jobs correctly.", type: "Trap" }
        ]
    },
    {
        prompt: "Many people use too many single-use plastic goods, like bags and bottles. What are the causes of this, and how can we solve the problem?",
        bucketA_label: "Causes of the Problem",
        bucketB_label: "Solutions to the Problem",
        arguments: [
            { text: "Plastic is incredibly cheap for big companies to make compared to glass or paper.", type: "A" },
            { text: "Modern life is very busy, and people want the easiest and fastest way to carry their food.", type: "A" },
            { text: "Governments should add a high tax to plastic bags so people stop buying them.", type: "B" },
            { text: "Supermarkets must be forced by law to offer biodegradable packages made from plants.", type: "B" },
            { text: "TRAP: Global warming is melting the ice in the Arctic and harming polar bears.", type: "Trap" },
            { text: "TRAP: Electric cars are too expensive for normal families to buy right now.", type: "Trap" }
        ]
    },
    {
        prompt: "Schools should teach practical skills like cooking and managing money instead of purely academic subjects. To what extent do you agree or disagree?",
        bucketA_label: "Agree (Teach Practical Skills)",
        bucketB_label: "Disagree (Keep Academic Focus)",
        arguments: [
            { text: "Every student needs to know how to save money and pay taxes to survive as an adult.", type: "A" },
            { text: "It gives confidence to students who are not naturally good at taking math and science tests.", type: "A" },
            { text: "University entrance exams only test academic subjects, so schools must prepare students for them.", type: "B" },
            { text: "Parents should take the responsibility to teach their own children basic life skills at home.", type: "B" },
            { text: "TRAP: Teachers are paid very low salaries for doing a highly stressful job.", type: "Trap" },
            { text: "TRAP: Children eat too much junk food in the school cafeteria, which makes them unhealthy.", type: "Trap" }
        ]
    },
    {
        prompt: "In many countries, the proportion of older people is increasing. Is this a positive or negative development?",
        bucketA_label: "Positive Effects",
        bucketB_label: "Negative Effects",
        arguments: [
            { text: "Healthy older people can take care of their grandchildren while the parents are at work.", type: "A" },
            { text: "They have decades of life experience and wisdom that they can share with younger generations.", type: "A" },
            { text: "It creates a massive cost for the public healthcare system because old people need more medicine.", type: "B" },
            { text: "There are fewer young workers available to pay the taxes needed to run the country.", type: "B" },
            { text: "TRAP: Many young people are moving to other countries to find better jobs and salaries.", type: "Trap" },
            { text: "TRAP: Retirement homes should have larger gardens so people can enjoy the sunshine.", type: "Trap" }
        ]
    },
    {
        prompt: "Social media connects people across the world, but it also makes people feel more lonely. Do you agree or disagree?",
        bucketA_label: "Social Media Connects Us",
        bucketB_label: "Social Media Makes Us Lonely",
        arguments: [
            { text: "People can easily talk to family members and old friends who live in different countries.", type: "A" },
            { text: "It helps people with rare interests or hobbies find groups of people who like the same things.", type: "A" },
            { text: "People only post their best moments online, which makes others feel jealous and depressed.", type: "B" },
            { text: "People spend all their time staring at screens instead of talking to real people face-to-face.", type: "B" },
            { text: "TRAP: The internet is full of fake news, so we must be careful about what we read.", type: "Trap" },
            { text: "TRAP: Modern smartphones have very short battery life compared to older mobile phones.", type: "Trap" }
        ]
    },
    {
        prompt: "International tourism has brought great benefit to many places. At the same time, it has caused problems for local people. Discuss both views.",
        bucketA_label: "Benefits of Tourism",
        bucketB_label: "Problems for Locals",
        arguments: [
            { text: "It creates thousands of jobs for local people working in hotels, restaurants, and tours.", type: "A" },
            { text: "Tourists bring a huge amount of foreign money into the local economy when they travel.", type: "A" },
            { text: "Famous historical places become incredibly crowded, making them difficult for locals to enjoy.", type: "B" },
            { text: "Traditional cultures are often ruined because they are turned into cheap shows for visitors.", type: "B" },
            { text: "TRAP: Airplanes cause a terrible amount of air pollution in the sky.", type: "Trap" },
            { text: "TRAP: Learning a second language like English is very difficult for older adults.", type: "Trap" }
        ]
    },
    {
        prompt: "To improve public health, governments should build more sports facilities. Others say this has little effect and other measures are needed. Discuss both views.",
        bucketA_label: "Build Sports Facilities",
        bucketB_label: "Focus on Other Measures",
        arguments: [
            { text: "Free public gyms make it much easier for poor families to exercise and stay healthy.", type: "A" },
            { text: "Building local basketball courts and parks encourages teenagers to play outside instead of gaming.", type: "A" },
            { text: "Most adults do not exercise because they are too tired after working long hours, not because they lack a gym.", type: "B" },
            { text: "Teaching healthy cooking classes in primary schools is a much more effective way to prevent illness.", type: "B" },
            { text: "TRAP: Professional football and baseball players earn far too much money.", type: "Trap" },
            { text: "TRAP: The Olympic Games cost cities billions of dollars to host and organize.", type: "Trap" }
        ]
    },
    {
        prompt: "In the past, people worked for the same company all their life. Today, people often change jobs many times. What are the reasons for this, and is it positive or negative?",
        bucketA_label: "Reasons for Changing",
        bucketB_label: "Positive or Negative Impacts",
        arguments: [
            { text: "Companies no longer promise lifelong jobs, so workers feel no loyalty to stay.", type: "A" },
            { text: "Moving to a new company is the fastest and easiest way to negotiate a much higher salary.", type: "A" },
            { text: "It is positive because workers can learn many different skills from different managers.", type: "B" },
            { text: "It is negative because businesses lose money constantly training new staff who leave quickly.", type: "B" },
            { text: "TRAP: Working from a laptop in a coffee shop is becoming very popular.", type: "Trap" },
            { text: "TRAP: Many university graduates have a hard time finding a job without experience.", type: "Trap" }
        ]
    },
    {
        prompt: "Some people think everyone should become vegetarian because eating meat causes serious environmental problems. To what extent do you agree or disagree?",
        bucketA_label: "Agree (Go Vegetarian)",
        bucketB_label: "Disagree (Keep Eating Meat)",
        arguments: [
            { text: "Raising cows and pigs requires a massive amount of clean water and empty land.", type: "A" },
            { text: "Millions of farm animals produce a huge amount of dangerous greenhouse gases.", type: "A" },
            { text: "Meat provides important vitamins and proteins that are very difficult to get purely from plants.", type: "B" },
            { text: "Millions of farmers and truck drivers would lose their jobs and money if the meat industry closed.", type: "B" },
            { text: "TRAP: Fast food restaurants sell too many unhealthy burgers to children.", type: "Trap" },
            { text: "TRAP: Eating too much sweet food and sugar is the main cause of heart problems.", type: "Trap" }
        ]
    },
    {
        prompt: "In many cities, the use of bicycles is replacing the use of cars. Is this a positive or negative development?",
        bucketA_label: "Positive Development",
        bucketB_label: "Negative Development",
        arguments: [
            { text: "Riding a bike creates zero pollution, which keeps the city air clean and healthy.", type: "A" },
            { text: "It is a great way for busy office workers to get daily exercise while traveling to work.", type: "A" },
            { text: "Bicycles are very dangerous to ride on busy roads next to heavy trucks and fast cars.", type: "B" },
            { text: "Bikes are completely useless for people who live very far away or have physical disabilities.", type: "B" },
            { text: "TRAP: Buying a brand new sports car is a bad financial choice.", type: "Trap" },
            { text: "TRAP: Public trains are often late or delayed during the cold winter months.", type: "Trap" }
        ]
    },
    {
        prompt: "Online shopping is quickly replacing traditional local stores. Do the advantages of this outweigh the disadvantages?",
        bucketA_label: "Advantages of Online Shopping",
        bucketB_label: "Disadvantages of Online Shopping",
        arguments: [
            { text: "People can comfortably buy anything they need at any time of the day or night.", type: "A" },
            { text: "It is very easy to compare prices on different websites to find the cheapest option.", type: "A" },
            { text: "It causes many friendly local businesses to close down because they cannot compete with cheap prices.", type: "B" },
            { text: "Shipping millions of items creates a huge amount of wasted cardboard and plastic packaging.", type: "B" },
            { text: "TRAP: Young people spend far too much money buying digital items in video games.", type: "Trap" },
            { text: "TRAP: Credit card companies can charge very high interest rates if you do not pay them back.", type: "Trap" }
        ]
    },
    {
        prompt: "Advertising is everywhere today. Some people think that advertising to children is dangerous and should be banned. Do you agree or disagree?",
        bucketA_label: "Agree (Ban it)",
        bucketB_label: "Disagree (Allow it)",
        arguments: [
            { text: "Young children do not understand that colorful commercials are just trying to trick them into wanting things.", type: "A" },
            { text: "It forces parents to buy expensive toys and sugary food that they cannot afford.", type: "A" },
            { text: "Advertising money actually pays for free children's television shows and online games.", type: "B" },
            { text: "Parents should take the responsibility to teach their own children how to ignore marketing.", type: "B" },
            { text: "TRAP: Toys made out of cheap plastic break easily and are bad for the environment.", type: "Trap" },
            { text: "TRAP: Many primary school children do not get enough sleep because they watch too much television.", type: "Trap" }
        ]
    },
    {
        prompt: "Some people think museums should be completely free for everyone. Others think that visitors should pay to enter. Discuss both views.",
        bucketA_label: "Museums Should be Free",
        bucketB_label: "Visitors Should Pay",
        arguments: [
            { text: "Poor families should have the exact same chance to learn about history and art as rich people.", type: "A" },
            { text: "Free entry encourages more foreign tourists to visit the city, which helps local restaurants.", type: "A" },
            { text: "Museums need a lot of money to keep old paintings safe and to pay their expert staff.", type: "B" },
            { text: "If everyone goes for free, the buildings will become too crowded to enjoy the art.", type: "B" },
            { text: "TRAP: Modern art is very confusing and difficult for normal people to understand.", type: "Trap" },
            { text: "TRAP: History is the most important subject taught in high school today.", type: "Trap" }
        ]
    },
    {
        prompt: "People all over the world are watching the same movies, wearing the same clothes, and eating the same food. Is this a positive or negative development?",
        bucketA_label: "Positive (Global Culture)",
        bucketB_label: "Negative (Loss of Tradition)",
        arguments: [
            { text: "It helps people from completely different countries understand each other easily when they meet.", type: "A" },
            { text: "It brings cheap, useful products and new technology to poorer nations much faster.", type: "A" },
            { text: "Small countries are quickly losing their unique cultural traditions and ancient languages.", type: "B" },
            { text: "Small local businesses cannot survive when forced to compete with massive international brands.", type: "B" },
            { text: "TRAP: Fast food is causing child obesity to increase in many developed countries.", type: "Trap" },
            { text: "TRAP: Learning the grammar of the English language is very difficult for adult students.", type: "Trap" }
        ]
    },
    {
        prompt: "In many cities, people are choosing to live in apartments rather than houses. What are the advantages and disadvantages of this?",
        bucketA_label: "Advantages of Apartments",
        bucketB_label: "Disadvantages of Apartments",
        arguments: [
            { text: "They are usually located right next to city centers and major train stations for easy travel.", type: "A" },
            { text: "Small spaces are much cheaper to heat in the winter and cool in the summer than large houses.", type: "A" },
            { text: "You have no private garden or backyard for your young children or pets to play in safely.", type: "B" },
            { text: "You have to deal with loud noise and music from the people living directly next to you.", type: "B" },
            { text: "TRAP: Very old historical buildings should be protected by the local government.", type: "Trap" },
            { text: "TRAP: Moving away to the quiet countryside is much better for your mental health.", type: "Trap" }
        ]
    },
    {
        prompt: "In many countries, the level of crime committed by young people is increasing. What are the causes of this, and how can we solve it?",
        bucketA_label: "Causes of Youth Crime",
        bucketB_label: "Solutions to the Problem",
        arguments: [
            { text: "Many parents work long hours and do not have the time to watch what their children do after school.", type: "A" },
            { text: "Teenagers see a lot of violence and bad behavior on the internet and try to copy it in real life.", type: "A" },
            { text: "Governments must build free sports clubs to keep teenagers busy and off the streets.", type: "B" },
            { text: "Schools should run special programs that teach young students about the real dangers of taking drugs.", type: "B" },
            { text: "TRAP: Prison cells are becoming too crowded with highly dangerous adult criminals.", type: "Trap" },
            { text: "TRAP: Police officers are not paid enough money for the dangerous work they do.", type: "Trap" }
        ]
    },
    {
        prompt: "Some people think that testing medical products on animals is completely wrong. Others argue it is necessary for human progress. Discuss both views.",
        bucketA_label: "Animal Testing is Wrong",
        bucketB_label: "Animal Testing is Necessary",
        arguments: [
            { text: "Animals feel physical pain and deep fear in exactly the same way that human beings do.", type: "A" },
            { text: "Modern computers are powerful enough to simulate chemical tests without hurting living creatures.", type: "A" },
            { text: "It is the only way to be absolutely sure a new medicine will not accidentally kill a human patient.", type: "B" },
            { text: "Many life-saving cures for terrible human diseases were only discovered by testing them on mice first.", type: "B" },
            { text: "TRAP: Keeping wild lions and tigers in small cages at the city zoo is very cruel.", type: "Trap" },
            { text: "TRAP: Doctors need to spend much more time listening carefully to their sick patients.", type: "Trap" }
        ]
    },
    {
        prompt: "Some companies allow their employees to work four days a week instead of five, for the same pay. Is this a positive or negative development?",
        bucketA_label: "Positive Development",
        bucketB_label: "Negative Development",
        arguments: [
            { text: "Having an extra day off makes workers much happier, healthier, and far less stressed.", type: "A" },
            { text: "People actually work faster and focus harder when they know they will get a longer weekend.", type: "A" },
            { text: "Customer service businesses like hotels and hospitals cannot close and must be open every day.", type: "B" },
            { text: "Forcing five days of heavy work into only four days can make employees incredibly tired.", type: "B" },
            { text: "TRAP: Working from a laptop at home allows people to wear comfortable clothes.", type: "Trap" },
            { text: "TRAP: The cost of buying fresh food is becoming too high for average workers.", type: "Trap" }
        ]
    },
    {
        prompt: "The media usually focuses on reporting bad news, like wars and disasters. Some people think they should report more good news. Do you agree or disagree?",
        bucketA_label: "Agree (Report More Good News)",
        bucketB_label: "Disagree (Keep Focus on Bad News)",
        arguments: [
            { text: "Seeing terrible things every single day makes normal people feel depressed and afraid of the world.", type: "A" },
            { text: "Hearing about positive charity work gives people hope and teaches them how to solve local problems.", type: "A" },
            { text: "It is the main job of the news to warn citizens about real dangers and emergencies in their area.", type: "B" },
            { text: "Bad news makes voters angry, which forces the government to take fast action to fix the problems.", type: "B" },
            { text: "TRAP: Traditional newspapers are losing a lot of money because everyone reads on their phones.", type: "Trap" },
            { text: "TRAP: Television reporters often talk much too fast for older people to understand.", type: "Trap" }
        ]
    },
    // ==========================================
    // BATCH 4: EXPANDED IELTS TOPIC CATEGORIES (30 Prompts)
    // ==========================================
    {
        prompt: "Some people think that all university students should study science or technology. Others think they should be allowed to study whatever they like. Discuss both views.",
        bucketA_label: "Force Science/Tech",
        bucketB_label: "Allow Free Choice",
        arguments: [
            { text: "The modern economy desperately needs software engineers and doctors to stay competitive globally.", type: "A" },
            { text: "Degrees in art and philosophy often leave young people without practical skills to find a job.", type: "A" },
            { text: "Society needs musicians, writers, and historians to protect our culture and entertain us.", type: "B" },
            { text: "Students will simply fail or drop out if they are forced to study difficult subjects they hate.", type: "B" },
            { text: "TRAP: High schools should provide free laptop computers to all young students.", type: "Trap" },
            { text: "TRAP: Learning a foreign language like English is very important for international business.", type: "Trap" }
        ]
    },
    {
        prompt: "Environmental problems are too big for individual people to fix. Only governments and large companies can make a real difference. To what extent do you agree or disagree?",
        bucketA_label: "Agree (Only Gov/Companies)",
        bucketB_label: "Disagree (Individuals Matter)",
        arguments: [
            { text: "Massive international factories produce the vast majority of the world's dangerous air pollution.", type: "A" },
            { text: "Only the government has enough money to build giant solar farms and wind power stations.", type: "A" },
            { text: "If millions of normal people choose to recycle at home, the total impact is actually huge.", type: "B" },
            { text: "Customers can force bad companies to change by refusing to buy their plastic products.", type: "B" },
            { text: "TRAP: Polar bears are losing their homes because the ice in the Arctic is melting.", type: "Trap" },
            { text: "TRAP: Space exploration could help us find a new planet to live on in the future.", type: "Trap" }
        ]
    },
    {
        prompt: "The best way to reduce traffic in cities is to increase the price of petrol (gasoline). To what extent do you agree or disagree?",
        bucketA_label: "Agree (Increase Price)",
        bucketB_label: "Disagree (Use Better Ways)",
        arguments: [
            { text: "If driving becomes too expensive, commuters will be forced to take the train or bus instead.", type: "A" },
            { text: "The extra tax money collected from drivers can be used to fix broken roads and bridges.", type: "A" },
            { text: "Rich people will simply pay the higher price and continue to drive, so traffic will not change.", type: "B" },
            { text: "A much better solution is to make public transport completely free and run more often.", type: "B" },
            { text: "TRAP: Electric cars are much quieter and do not release black smoke into the air.", type: "Trap" },
            { text: "TRAP: Walking for thirty minutes a day is an excellent way to prevent heart disease.", type: "Trap" }
        ]
    },
    {
        prompt: "When choosing a job, the salary is the most important factor. To what extent do you agree or disagree?",
        bucketA_label: "Agree (Money is Most Important)",
        bucketB_label: "Disagree (Other Factors Better)",
        arguments: [
            { text: "A high income is absolutely necessary to buy a house, raise children, and pay for medical care.", type: "A" },
            { text: "People naturally feel more respected and successful when they are paid well for their hard work.", type: "A" },
            { text: "Working in a highly paid but deeply stressful job will eventually destroy a person's mental health.", type: "B" },
            { text: "Having a friendly boss and supportive team is much more valuable for daily happiness.", type: "B" },
            { text: "TRAP: Universities charge incredibly high tuition fees for business and medical degrees.", type: "Trap" },
            { text: "TRAP: Many teenagers want to become famous YouTubers because it looks very easy.", type: "Trap" }
        ]
    },
    {
        prompt: "Nowadays, we can get news from many different sources, but we cannot trust all of it. Why is this happening, and how can we solve it?",
        bucketA_label: "Causes of Fake News",
        bucketB_label: "Solutions to the Problem",
        arguments: [
            { text: "Anyone can write a blog or make a video online without proving that their facts are true.", type: "A" },
            { text: "Companies write shocking, fake headlines specifically to get more clicks and make advertising money.", type: "A" },
            { text: "Schools must teach children how to carefully check if a website is a reliable source.", type: "B" },
            { text: "Social media companies should use software to automatically delete dangerous lies.", type: "B" },
            { text: "TRAP: Reading a physical newspaper in the morning is a very relaxing habit for older people.", type: "Trap" },
            { text: "TRAP: Many famous celebrities use Instagram to show fans their expensive clothes and cars.", type: "Trap" }
        ]
    },
    {
        prompt: "In many countries, the gap between the rich and the poor is growing wider. What problems does this cause, and what are the solutions?",
        bucketA_label: "Problems Caused",
        bucketB_label: "Possible Solutions",
        arguments: [
            { text: "When poor people cannot afford basic food, crime rates and violence in the city increase dramatically.", type: "A" },
            { text: "It creates a divided society where wealthy elites and poor workers completely hate each other.", type: "A" },
            { text: "Governments must force massive corporations and billionaires to pay a much higher percentage of tax.", type: "B" },
            { text: "The money collected from taxes must be spent on free university education for the poorest families.", type: "B" },
            { text: "TRAP: Buying a large house with a garden is the dream for many young married couples.", type: "Trap" },
            { text: "TRAP: Designer clothing brands charge thousands of dollars for simple bags and shoes.", type: "Trap" }
        ]
    },
    {
        prompt: "Some people think that the best way to stay healthy is by exercising daily, while others think eating a balanced diet is more important. Discuss both views.",
        bucketA_label: "Exercise is Best",
        bucketB_label: "Diet is Best",
        arguments: [
            { text: "Running and lifting weights makes the human heart and muscles incredibly strong over time.", type: "A" },
            { text: "Sweating during a tough workout is the most effective way to reduce mental stress and anxiety.", type: "A" },
            { text: "You cannot lose weight simply by running if you continue to eat massive amounts of sugar and fat.", type: "B" },
            { text: "Fresh vegetables give the human immune system the exact vitamins it needs to fight off viruses.", type: "B" },
            { text: "TRAP: Hospital nurses work very long shifts and rarely get a chance to sit down.", type: "Trap" },
            { text: "TRAP: Buying organic food at the supermarket is usually much more expensive than normal food.", type: "Trap" }
        ]
    },
    {
        prompt: "Children today spend hours every day looking at smartphones and tablets. What are the causes of this, and is it a positive or negative development?",
        bucketA_label: "Causes of Screen Time",
        bucketB_label: "Positive or Negative Impacts",
        arguments: [
            { text: "Many tired parents give iPads to their children simply to keep them quiet while cooking dinner.", type: "A" },
            { text: "Video game companies hire psychologists to make their applications incredibly addictive for young brains.", type: "A" },
            { text: "It is a negative trend because staring at screens destroys a child's eyesight and posture.", type: "B" },
            { text: "It is deeply harmful because children fail to learn how to talk to real people face-to-face.", type: "B" },
            { text: "TRAP: Mobile phones are very useful for calling the police quickly in an emergency.", type: "Trap" },
            { text: "TRAP: Schools are slowly replacing heavy textbooks with lightweight laptop computers.", type: "Trap" }
        ]
    },
    {
        prompt: "Some people believe that parents should be legally punished if their teenage children commit serious crimes. Do you agree or disagree?",
        bucketA_label: "Agree (Punish Parents)",
        bucketB_label: "Disagree (Do Not Punish)",
        arguments: [
            { text: "It forces lazy parents to finally take responsibility and watch exactly what their kids are doing.", type: "A" },
            { text: "Parents are the ones who teach morals; if a child is violent, it is usually the parents' fault.", type: "A" },
            { text: "Many good, hard-working parents simply cannot control rebellious teenagers who hang out with bad friends.", type: "B" },
            { text: "Putting a mother in prison means her other innocent children will be left completely alone.", type: "B" },
            { text: "TRAP: Prisons in many developed countries are completely full and cost too much money.", type: "Trap" },
            { text: "TRAP: Teenagers who get part-time jobs learn how to respect the value of money.", type: "Trap" }
        ]
    },
    {
        prompt: "Governments should spend more money on teaching science rather than teaching history and art. Do you agree or disagree?",
        bucketA_label: "Agree (Focus on Science)",
        bucketB_label: "Disagree (Protect Art/History)",
        arguments: [
            { text: "Scientific research directly leads to discovering new medicines that save human lives.", type: "A" },
            { text: "Engineering and computer technology are the only things that create true economic growth for a country.", type: "A" },
            { text: "History teaches young people about the terrible mistakes of the past so we do not repeat them.", type: "B" },
            { text: "Art and music are essential for mental happiness; a world of only machines would be deeply boring.", type: "B" },
            { text: "TRAP: Many famous paintings by artists like Picasso are worth millions of dollars today.", type: "Trap" },
            { text: "TRAP: Teachers often spend too much time preparing for exams instead of doing fun activities.", type: "Trap" }
        ]
    },
    {
        prompt: "Eco-tourism (visiting natural environments safely) is becoming very popular around the world. What are the advantages and disadvantages of this trend?",
        bucketA_label: "Advantages",
        bucketB_label: "Disadvantages",
        arguments: [
            { text: "It gives poor local villages a way to make money without cutting down their own forests.", type: "A" },
            { text: "When city people see beautiful wild animals, they are much more likely to donate money to save them.", type: "A" },
            { text: "Building eco-hotels and walking paths still destroys parts of the delicate natural habitat.", type: "B" },
            { text: "Large groups of noisy tourists walking through the jungle can deeply stress the wild animals.", type: "B" },
            { text: "TRAP: Flying to a foreign country on a big airplane is very expensive during the summer.", type: "Trap" },
            { text: "TRAP: Zoos in major cities try their best to keep their animals comfortable and well-fed.", type: "Trap" }
        ]
    },
    {
        prompt: "Some people believe that there should be one global language that everyone speaks. Is this a positive or negative development?",
        bucketA_label: "Positive (One Language)",
        bucketB_label: "Negative (Keep Many)",
        arguments: [
            { text: "It would make international trade and business incredibly fast and completely perfectly clear.", type: "A" },
            { text: "Tourists and scientists could travel anywhere and instantly share their ideas without translation errors.", type: "A" },
            { text: "A language contains a culture's entire history; if it dies, that unique human history is lost forever.", type: "B" },
            { text: "It would give a massive, unfair advantage to the countries who naturally speak that language.", type: "B" },
            { text: "TRAP: French and Spanish are very popular subjects for high school students to learn.", type: "Trap" },
            { text: "TRAP: Using a smartphone application to translate text is becoming much easier today.", type: "Trap" }
        ]
    },
    {
        prompt: "Advertising convinces people to buy things they do not really need. To what extent do you agree or disagree?",
        bucketA_label: "Agree (It Tricks Us)",
        bucketB_label: "Disagree (It Helps Us)",
        arguments: [
            { text: "Companies use emotional music and famous actors to make us feel jealous if we don't buy their product.", type: "A" },
            { text: "People buy expensive new phones every single year just because an advertisement told them their old one is boring.", type: "A" },
            { text: "Commercials actually help customers discover useful new tools that genuinely improve their daily lives.", type: "B" },
            { text: "Advertising provides the money needed to keep websites, radio stations, and sports events completely free.", type: "B" },
            { text: "TRAP: Many cheap plastic products break after only a few weeks of normal use.", type: "Trap" },
            { text: "TRAP: Watching too much television makes people very lazy and stops them from exercising.", type: "Trap" }
        ]
    },
    {
        prompt: "In modern families, both parents usually work full-time. What are the advantages and disadvantages of this?",
        bucketA_label: "Advantages (Double Income)",
        bucketB_label: "Disadvantages (Less Time)",
        arguments: [
            { text: "Having two salaries protects the family from disaster if one parent suddenly loses their job.", type: "A" },
            { text: "It teaches children a great lesson about equality when they see both the mother and father being successful.", type: "A" },
            { text: "Young children often feel lonely or neglected when they are raised entirely by paid babysitters.", type: "B" },
            { text: "Parents are often too exhausted after work to help their children with difficult homework.", type: "B" },
            { text: "TRAP: Universities are incredibly expensive, so students have to take out massive bank loans.", type: "Trap" },
            { text: "TRAP: Fast food is popular because cooking a fresh meal takes over an hour to do.", type: "Trap" }
        ]
    },
    {
        prompt: "Governments should spend money on building new trains and buses rather than building new roads. Do you agree or disagree?",
        bucketA_label: "Agree (Build Trains)",
        bucketB_label: "Disagree (Build Roads)",
        arguments: [
            { text: "A single train can carry a thousand people, which clears hundreds of polluting cars off the highway.", type: "A" },
            { text: "Public transport is much safer than driving, drastically reducing the number of terrible fatal accidents.", type: "A" },
            { text: "People who live in distant rural farm areas rely entirely on strong roads, as trains cannot reach them.", type: "B" },
            { text: "Delivery trucks absolutely need wide, smooth highways to bring fresh food to supermarkets on time.", type: "B" },
            { text: "TRAP: Riding a bicycle without a helmet is against the law in many developed countries.", type: "Trap" },
            { text: "TRAP: Flying in an airplane is actually the safest way to travel long distances.", type: "Trap" }
        ]
    },
    {
        prompt: "Many wild animals are in danger of dying out. Some people say we should protect all of them, while others say we should only protect the most important ones. Discuss both views.",
        bucketA_label: "Protect All Animals",
        bucketB_label: "Protect Only the Most Important",
        arguments: [
            { text: "Every single insect and bird plays a tiny but vital role in keeping the natural food chain balanced.", type: "A" },
            { text: "Humans do not have the moral right to decide which innocent species are allowed to live or die.", type: "A" },
            { text: "Governments have very limited money, so they must spend it on famous animals like tigers and pandas.", type: "B" },
            { text: "We should only save the animals that directly help humans, like bees that grow our food.", type: "B" },
            { text: "TRAP: Keeping a dog or a cat is proven to lower a person's blood pressure and stress.", type: "Trap" },
            { text: "TRAP: Animal documentaries on television are very educational for primary school children.", type: "Trap" }
        ]
    },
    {
        prompt: "The internet gives us instant access to all kinds of information. Has this had a positive or negative effect on human memory and thinking?",
        bucketA_label: "Positive Effect",
        bucketB_label: "Negative Effect",
        arguments: [
            { text: "Instead of wasting time memorizing basic facts, people can now use their brains to solve complex new problems.", type: "A" },
            { text: "It allows doctors and scientists to instantly find life-saving research from the other side of the world.", type: "A" },
            { text: "People are becoming incredibly lazy and completely panic if they have to remember a phone number without a screen.", type: "B" },
            { text: "The constant flashing of social media has destroyed our ability to focus on reading a long, difficult book.", type: "B" },
            { text: "TRAP: Buying clothes from online stores is much faster than walking to the shopping mall.", type: "Trap" },
            { text: "TRAP: Hackers can easily steal your password if you use a public coffee shop internet connection.", type: "Trap" }
        ]
    },
    {
        prompt: "Because cities are becoming too crowded, some people think we should build new houses in the quiet countryside. Do the advantages outweigh the disadvantages?",
        bucketA_label: "Advantages (Build in Country)",
        bucketB_label: "Disadvantages (Protect Country)",
        arguments: [
            { text: "It gives poor families a chance to buy a large, cheap home instead of renting a tiny, expensive city apartment.", type: "A" },
            { text: "Moving people away from the center stops the city from having terrible traffic jams every morning.", type: "A" },
            { text: "Building houses requires cutting down huge ancient forests and destroying the homes of wild animals.", type: "B" },
            { text: "People living far away will just drive their cars back into the city for work, creating even more pollution.", type: "B" },
            { text: "TRAP: Many historic buildings in the city center are too old and dangerous to live in.", type: "Trap" },
            { text: "TRAP: Farming vegetables requires a lot of water during the hot summer months.", type: "Trap" }
        ]
    },
    {
        prompt: "Many people are choosing to use traditional plant medicines instead of visiting modern hospital doctors. Is this a positive or negative development?",
        bucketA_label: "Positive (Use Plants)",
        bucketB_label: "Negative (Use Hospitals)",
        arguments: [
            { text: "Natural herbs often have very few bad side effects compared to strong chemical pills made in factories.", type: "A" },
            { text: "It allows poor people to treat basic colds and headaches for free instead of paying huge hospital bills.", type: "A" },
            { text: "Traditional medicine cannot fix serious emergencies like broken bones, heart attacks, or deep cuts.", type: "B" },
            { text: "Many fake doctors trick desperate, sick people into buying useless water mixed with leaves.", type: "B" },
            { text: "TRAP: Fast food is full of cheap sugar and fat, which causes people to gain weight.", type: "Trap" },
            { text: "TRAP: Yoga and meditation are excellent ways to stretch your muscles and relax.", type: "Trap" }
        ]
    },
    {
        prompt: "Formal written examinations are not a fair way to test a student's true ability. To what extent do you agree or disagree?",
        bucketA_label: "Agree (Exams are Unfair)",
        bucketB_label: "Disagree (Exams are Fair)",
        arguments: [
            { text: "Many brilliant students suffer from terrible anxiety and panic when placed in a silent, timed exam room.", type: "A" },
            { text: "Tests only prove that a student is good at memorizing facts for one day, not that they actually understand the topic.", type: "A" },
            { text: "An anonymous written paper means the teacher cannot give a higher grade to their favorite student.", type: "B" },
            { text: "It is the only way for universities to compare thousands of students equally on the exact same day.", type: "B" },
            { text: "TRAP: Private high schools cost a lot of money but usually have smaller class sizes.", type: "Trap" },
            { text: "TRAP: Teenagers need to sleep for at least eight hours a night to grow properly.", type: "Trap" }
        ]
    },
    {
        prompt: "Many young people today want to start their own companies instead of working for a boss. What are the causes, and is this a positive or negative trend?",
        bucketA_label: "Causes of this Trend",
        bucketB_label: "Positive or Negative Impacts",
        arguments: [
            { text: "The internet makes it incredibly cheap and easy to start an online store from a bedroom laptop.", type: "A" },
            { text: "Young people hate the strict rules and boring routines of working in a grey, corporate office.", type: "A" },
            { text: "It is a highly positive trend because these brave new companies create fresh jobs and invent new technology.", type: "B" },
            { text: "It is negative because most new businesses fail, leaving young people with massive bank debt.", type: "B" },
            { text: "TRAP: Many older workers struggle to learn how to use new computer software.", type: "Trap" },
            { text: "TRAP: Large international companies often move their factories to cheaper countries.", type: "Trap" }
        ]
    },
    {
        prompt: "In many countries, more and more people are choosing to live completely alone. What are the reasons for this, and is it a positive or negative development?",
        bucketA_label: "Reasons for Living Alone",
        bucketB_label: "Positive or Negative Impacts",
        arguments: [
            { text: "Modern people are getting married much later in life because they want to focus entirely on their careers first.", type: "A" },
            { text: "Salaries in developed countries are finally high enough that young people do not need to share rent.", type: "A" },
            { text: "It is a deeply negative trend because humans are social creatures and living alone causes severe depression.", type: "B" },
            { text: "It is bad for the environment because every single person now needs their own heater, fridge, and television.", type: "B" },
            { text: "TRAP: Buying a house in the city center is impossible for most young couples today.", type: "Trap" },
            { text: "TRAP: Having a pet dog is a wonderful way to force yourself to walk outside every day.", type: "Trap" }
        ]
    },
    {
        prompt: "Some people think the government should make strict laws to force everyone to recycle their rubbish. Do you agree or disagree?",
        bucketA_label: "Agree (Force Recycling)",
        bucketB_label: "Disagree (Encourage, Don't Force)",
        arguments: [
            { text: "Humans are naturally lazy; unless there is a painful fine, they will always throw plastic in the normal bin.", type: "A" },
            { text: "We are rapidly running out of space to bury our trash, so immediate legal action is an absolute emergency.", type: "A" },
            { text: "It is completely impossible for the police to watch inside every single house to check their garbage.", type: "B" },
            { text: "The government should simply educate people through television campaigns rather than punishing them with fines.", type: "B" },
            { text: "TRAP: Nuclear power plants create toxic waste that is very difficult to bury safely.", type: "Trap" },
            { text: "TRAP: Fast fashion companies produce millions of cheap t-shirts that get thrown away quickly.", type: "Trap" }
        ]
    },
    {
        prompt: "Because of the internet, people will soon stop reading printed books completely. Do you agree or disagree?",
        bucketA_label: "Agree (Books will Die)",
        bucketB_label: "Disagree (Books will Survive)",
        arguments: [
            { text: "A single tablet can hold ten thousand books and is much lighter to carry in a backpack.", type: "A" },
            { text: "Electronic books are significantly cheaper to buy because they do not require paper or delivery trucks.", type: "A" },
            { text: "Staring at a glowing screen for hours hurts the eyes, so people will always want real paper before sleeping.", type: "B" },
            { text: "Collectors deeply love the physical smell, feeling, and weight of a real book on their shelf.", type: "B" },
            { text: "TRAP: Public libraries are excellent places for university students to study quietly.", type: "Trap" },
            { text: "TRAP: Many famous novels have been turned into terrible Hollywood action movies.", type: "Trap" }
        ]
    },
    {
        prompt: "Some people think that planting trees in city centers is the best way to reduce pollution. Others think there are better ways. Discuss both views.",
        bucketA_label: "Plant More Trees",
        bucketB_label: "Use Better Ways",
        arguments: [
            { text: "Leaves naturally absorb dangerous carbon dioxide from the air and replace it with clean, fresh oxygen.", type: "A" },
            { text: "Trees provide beautiful, cool shade during the summer, which stops people from using expensive air conditioning.", type: "A" },
            { text: "Trees cannot possibly absorb the massive amount of thick black smoke produced by millions of cars.", type: "B" },
            { text: "The only true solution is forcing car companies to only manufacture electric vehicles.", type: "B" },
            { text: "TRAP: Many people move to the city because the countryside has very few good jobs.", type: "Trap" },
            { text: "TRAP: Solar panels are too expensive to put on the roof of a normal family home.", type: "Trap" }
        ]
    },
    {
        prompt: "Many students choose to study at universities in foreign countries instead of their home country. What are the advantages and disadvantages?",
        bucketA_label: "Advantages (Study Abroad)",
        bucketB_label: "Disadvantages (Stay Home)",
        arguments: [
            { text: "Being surrounded by a new language every single day is the fastest possible way to become fluent.", type: "A" },
            { text: "International degrees look incredibly impressive to major companies when the student applies for a job later.", type: "A" },
            { text: "Foreign students often suffer from terrible homesickness and culture shock when they first arrive.", type: "B" },
            { text: "International tuition fees and airplane tickets create a massive, unfair financial burden on the parents.", type: "B" },
            { text: "TRAP: Tourist hotels are usually fully booked during the hot summer holiday season.", type: "Trap" },
            { text: "TRAP: Finding a cheap apartment to rent in the city center is becoming nearly impossible.", type: "Trap" }
        ]
    },
    {
        prompt: "Modern life is incredibly stressful for many people. What are the main causes of this stress, and how can people reduce it?",
        bucketA_label: "Causes of Stress",
        bucketB_label: "Solutions to Reduce It",
        arguments: [
            { text: "Because of smartphones, bosses expect their employees to answer work emails late at night and on weekends.", type: "A" },
            { text: "The cost of basic food and rent is rising much faster than normal salaries, causing daily financial panic.", type: "A" },
            { text: "People must strictly turn off their phones at six o'clock to protect their quiet family time.", type: "B" },
            { text: "Companies should be forced by law to give their workers at least four weeks of paid holiday every year.", type: "B" },
            { text: "TRAP: Drinking too much coffee in the afternoon makes it very difficult to fall asleep.", type: "Trap" },
            { text: "TRAP: Traffic jams on the highway are very frustrating for people trying to drive home.", type: "Trap" }
        ]
    },
    {
        prompt: "Famous athletes and actors are paid millions of dollars and act as role models for young people. Is this a positive or negative development?",
        bucketA_label: "Positive Development",
        bucketB_label: "Negative Development",
        arguments: [
            { text: "Athletes prove to young children that extreme hard work, practice, and healthy eating lead to great success.", type: "A" },
            { text: "Many celebrities use their massive fame and wealth to build hospitals or donate to poor charities.", type: "A" },
            { text: "Actors are often caught doing illegal drugs or fighting, setting a terrible example for teenagers to copy.", type: "B" },
            { text: "It teaches children that being famous and rich is the only goal, making them ignore important jobs like teaching.", type: "B" },
            { text: "TRAP: Watching movies on a small phone screen hurts your eyes after a few hours.", type: "Trap" },
            { text: "TRAP: Going to a real football stadium to watch a match is incredibly expensive.", type: "Trap" }
        ]
    },
    {
        prompt: "Governments should not waste taxpayer money on supporting artists and musicians. The arts should support themselves. Do you agree or disagree?",
        bucketA_label: "Agree (Stop Funding Art)",
        bucketB_label: "Disagree (Keep Funding Art)",
        arguments: [
            { text: "Tax money is collected to fix roads and hospitals; spending it on paintings is deeply irresponsible.", type: "A" },
            { text: "If an artist is truly talented, normal people will buy their work, so they do not need government charity.", type: "A" },
            { text: "Without government money, classical music and ancient theater traditions would completely die out.", type: "B" },
            { text: "Beautiful statues and free public concerts make a city famous and attract millions of paying tourists.", type: "B" },
            { text: "TRAP: Many famous historical scientists were actually very poor during their lifetimes.", type: "Trap" },
            { text: "TRAP: Learning to play the piano takes many years of very boring daily practice.", type: "Trap" }
        ]
    },
    {
        prompt: "Supermarkets today sell a lot of food that is flown in from other countries. Some people think we should only eat locally grown food. Discuss both views.",
        bucketA_label: "Support Imported Food",
        bucketB_label: "Support Local Food",
        arguments: [
            { text: "Importing goods allows people living in cold countries to eat fresh fruit and vegetables during the winter.", type: "A" },
            { text: "Selling coffee and bananas to rich countries is the only way poor farming nations can make money.", type: "A" },
            { text: "Flying food thousands of miles across the ocean releases a massive amount of toxic greenhouse gases.", type: "B" },
            { text: "Buying local apples and meat ensures that the hard-working farmers in our own country do not go bankrupt.", type: "B" },
            { text: "TRAP: Fast food restaurants are very popular because cooking takes a lot of time.", type: "Trap" },
            { text: "TRAP: Plastic packaging keeps food safe but is terrible for the environment when thrown away.", type: "Trap" }
        ]
    },
    // ==========================================
    // BATCH 5: EXPANDED IELTS TOPIC CATEGORIES (30 Prompts)
    // ==========================================
    {
        prompt: "Some people think that putting security cameras in public places is a good way to reduce crime. Others think it destroys our privacy. Discuss both views.",
        bucketA_label: "Cameras Reduce Crime",
        bucketB_label: "Cameras Destroy Privacy",
        arguments: [
            { text: "Criminals are much less likely to steal a car if they know they are being recorded.", type: "A" },
            { text: "Video evidence makes it incredibly easy for the police to catch dangerous people quickly.", type: "A" },
            { text: "Normal citizens feel very uncomfortable knowing the government is always watching them walk down the street.", type: "B" },
            { text: "Hackers can break into the camera systems and use the videos to blackmail innocent people.", type: "B" },
            { text: "TRAP: Buying high-quality digital cameras is a very expensive hobby for many people.", type: "Trap" },
            { text: "TRAP: Many police officers carry small weapons to protect themselves during an emergency.", type: "Trap" }
        ]
    },
    {
        prompt: "University education should be completely free for everyone. To what extent do you agree or disagree?",
        bucketA_label: "Agree (Make it Free)",
        bucketB_label: "Disagree (Charge Students)",
        arguments: [
            { text: "It allows very smart students from poor families to become doctors and engineers.", type: "A" },
            { text: "A country with a highly educated workforce will easily attract wealthy international businesses.", type: "A" },
            { text: "The government would have to raise taxes on normal workers to pay for the professors' salaries.", type: "B" },
            { text: "If it is free, students might become lazy and not take their difficult studies seriously.", type: "B" },
            { text: "TRAP: High school students often feel very stressed before taking their final math exams.", type: "Trap" },
            { text: "TRAP: Many university dormitories do not have enough bedrooms for all the new students.", type: "Trap" }
        ]
    },
    {
        prompt: "Some people think the government should abolish the mandatory retirement age and let people work as long as they want. Do you agree or disagree?",
        bucketA_label: "Agree (Let Them Work)",
        bucketB_label: "Disagree (Force Retirement)",
        arguments: [
            { text: "Older workers possess decades of valuable experience that is completely impossible to teach to beginners.", type: "A" },
            { text: "Continuing to work keeps elderly people mentally sharp and stops them from feeling lonely at home.", type: "A" },
            { text: "Older employees often refuse to learn new computer skills, which slows down the whole company.", type: "B" },
            { text: "If older people never leave their jobs, there will be no open positions for university graduates.", type: "B" },
            { text: "TRAP: The government pays a small amount of money to help old people buy basic food.", type: "Trap" },
            { text: "TRAP: Gardening and playing golf are very popular hobbies for retired couples in the summer.", type: "Trap" }
        ]
    },
    {
        prompt: "Genetically modified (GM) foods are becoming more common. Do the advantages of GM foods outweigh the disadvantages?",
        bucketA_label: "Advantages of GM Foods",
        bucketB_label: "Disadvantages of GM Foods",
        arguments: [
            { text: "Scientists can design crops that survive terrible droughts, which prevents mass starvation in poor countries.", type: "A" },
            { text: "GM plants are naturally resistant to insects, meaning farmers do not have to spray dangerous chemicals.", type: "A" },
            { text: "Changing the DNA of a vegetable could cause unpredictable and dangerous allergic reactions in humans.", type: "B" },
            { text: "Large chemical companies will completely control the global seed market, making small farmers go bankrupt.", type: "B" },
            { text: "TRAP: Eating too much processed food is the leading cause of heart disease in young adults.", type: "Trap" },
            { text: "TRAP: Supermarkets throw away millions of tons of perfectly good food every single year.", type: "Trap" }
        ]
    },
    {
        prompt: "Some people argue that job satisfaction is more important than a high salary. What is your opinion?",
        bucketA_label: "Satisfaction is Better",
        bucketB_label: "Salary is Better",
        arguments: [
            { text: "Waking up every day to do a job you hate will eventually cause severe depression.", type: "A" },
            { text: "People who love their work are much more likely to be creative and get promoted quickly.", type: "A" },
            { text: "A high income provides deep security, allowing you to easily pay for emergencies and nice holidays.", type: "B" },
            { text: "You can use the extra money to enjoy your hobbies on the weekend, making up for a boring job.", type: "B" },
            { text: "TRAP: Many young people want to become famous musicians, but it is very difficult to succeed.", type: "Trap" },
            { text: "TRAP: The cost of buying a house in the city center has doubled in the last ten years.", type: "Trap" }
        ]
    },
    {
        prompt: "Some people think that violent video games are harmless fun, while others believe they cause real-world violence. Discuss both views.",
        bucketA_label: "Harmless Fun",
        bucketB_label: "Causes Real Violence",
        arguments: [
            { text: "Playing games is simply a fun, safe way for stressed teenagers to relax after a hard day at school.", type: "A" },
            { text: "Millions of people play these games every day, but very few of them ever commit real crimes.", type: "A" },
            { text: "Repeatedly seeing blood and fighting on a screen makes young children think that hurting people is normal.", type: "B" },
            { text: "Players actively control the aggressive characters, which teaches them to solve problems using physical force.", type: "B" },
            { text: "TRAP: Modern video game consoles are extremely expensive and require a fast internet connection.", type: "Trap" },
            { text: "TRAP: Staring at a bright screen in a dark room can severely damage your eyesight.", type: "Trap" }
        ]
    },
    {
        prompt: "In many cities, the government is banning private cars from entering the city center. Is this a positive or negative development?",
        bucketA_label: "Positive Development",
        bucketB_label: "Negative Development",
        arguments: [
            { text: "It immediately stops the terrible traffic jams that block the streets every morning.", type: "A" },
            { text: "Pedestrians can safely walk and breathe clean air without breathing toxic exhaust smoke.", type: "A" },
            { text: "It is incredibly inconvenient for elderly or disabled people who cannot easily walk from the bus station.", type: "B" },
            { text: "Small shops in the center will lose money because customers cannot drive there to buy heavy items.", type: "B" },
            { text: "TRAP: Electric cars are very quiet and do not use any expensive gasoline.", type: "Trap" },
            { text: "TRAP: Learning how to drive a manual car takes many weeks of difficult practice.", type: "Trap" }
        ]
    },
    {
        prompt: "When traveling to a foreign country, tourists should follow the local customs. Others think the host country should accept cultural differences. Discuss both views.",
        bucketA_label: "Follow Local Customs",
        bucketB_label: "Host Should Accept Differences",
        arguments: [
            { text: "Covering your shoulders or removing your shoes shows deep respect for the local religion and history.", type: "A" },
            { text: "Acting like the locals helps tourists make friendly connections and prevents angry misunderstandings.", type: "A" },
            { text: "Foreigners bring massive amounts of money, so the host country should be polite and flexible.", type: "B" },
            { text: "It is unreasonable to expect a visitor to perfectly learn complex cultural rules for a short one-week holiday.", type: "B" },
            { text: "TRAP: Taking photographs of famous museums is a great way to remember a nice holiday.", type: "Trap" },
            { text: "TRAP: Learning how to speak Spanish is very useful if you want to travel to South America.", type: "Trap" }
        ]
    },
    {
        prompt: "Using animals for human entertainment, such as in circuses and racing, should be completely banned. Do you agree or disagree?",
        bucketA_label: "Agree (Ban it)",
        bucketB_label: "Disagree (Allow it)",
        arguments: [
            { text: "Whipping elephants and bears to make them perform stupid tricks is incredibly cruel and outdated.", type: "A" },
            { text: "Wild animals suffer from terrible stress when they are forced to travel in small, dark trucks.", type: "A" },
            { text: "Horse racing is an ancient tradition that provides thousands of jobs for farmers and trainers.", type: "B" },
            { text: "Strict government rules already ensure that entertainment animals are fed well and treated properly.", type: "B" },
            { text: "TRAP: Many wild tigers are dying because hunters kill them to sell their beautiful fur.", type: "Trap" },
            { text: "TRAP: Eating a vegan diet is an excellent way to protect the global environment.", type: "Trap" }
        ]
    },
    {
        prompt: "Healthcare should be free for everyone, paid for by taxes. To what extent do you agree or disagree?",
        bucketA_label: "Agree (Make it Free)",
        bucketB_label: "Disagree (Charge Money)",
        arguments: [
            { text: "Medical care is a basic human right; no one should die simply because they are too poor to see a doctor.", type: "A" },
            { text: "A healthy population can work much harder, which ultimately makes the whole country richer.", type: "A" },
            { text: "Free systems are often extremely slow, making patients wait many months for important surgeries.", type: "B" },
            { text: "If people do not pay for the doctor, they will visit the hospital every day for tiny, fake problems.", type: "B" },
            { text: "TRAP: Becoming a doctor requires at least seven years of very difficult study at a university.", type: "Trap" },
            { text: "TRAP: Many traditional medicines are made from special plants found in the rainforest.", type: "Trap" }
        ]
    },
    {
        prompt: "Some people think that men and women should have an equal number of seats in government and business leadership. Do you agree or disagree?",
        bucketA_label: "Agree (Force Equal Numbers)",
        bucketB_label: "Disagree (Merit Only)",
        arguments: [
            { text: "Women make up half the population, so their unique voices must be heard when making new laws.", type: "A" },
            { text: "Forcing companies to hire female leaders breaks old traditions of men only helping other men.", type: "A" },
            { text: "Jobs should only be given to the smartest, most skilled person, completely ignoring their gender.", type: "B" },
            { text: "If a woman gets a job just to fill a number quota, her coworkers will not respect her true skills.", type: "B" },
            { text: "TRAP: Taking care of a newborn baby is incredibly exhausting for both the mother and the father.", type: "Trap" },
            { text: "TRAP: Working from a laptop at home allows people to have a better work-life balance.", type: "Trap" }
        ]
    },
    {
        prompt: "Because of translation software and apps, learning a foreign language is no longer necessary. To what extent do you agree or disagree?",
        bucketA_label: "Agree (Apps are Enough)",
        bucketB_label: "Disagree (Learning is Needed)",
        arguments: [
            { text: "Modern artificial intelligence can instantly and perfectly translate a menu or a train ticket for a tourist.", type: "A" },
            { text: "It saves adult business workers hundreds of hours of boring vocabulary study.", type: "A" },
            { text: "Apps cannot translate human emotion, humor, or sarcasm during a deep, friendly conversation.", type: "B" },
            { text: "If your phone battery dies in a foreign country, you will be completely lost and helpless.", type: "B" },
            { text: "TRAP: English is the most common language used in international airplane communication.", type: "Trap" },
            { text: "TRAP: Reading classic novels is a wonderful way to relax your mind before going to sleep.", type: "Trap" }
        ]
    },
    {
        prompt: "In the future, computers and robots will completely replace human teachers in the classroom. Do you think this is a positive or negative development?",
        bucketA_label: "Positive Development",
        bucketB_label: "Negative Development",
        arguments: [
            { text: "An AI teacher can instantly change the lesson speed to match exactly how fast the student learns.", type: "A" },
            { text: "Robots do not get tired, angry, or sick, meaning education can happen 24 hours a day.", type: "A" },
            { text: "A computer cannot show real empathy when a student is feeling sad or bullied at school.", type: "B" },
            { text: "Good teachers inspire students with their personal stories and passion, which a machine cannot fake.", type: "B" },
            { text: "TRAP: Many schools are forcing students to wear identical uniforms to stop peer pressure.", type: "Trap" },
            { text: "TRAP: Typing on a keyboard is much faster than writing with a traditional pen and paper.", type: "Trap" }
        ]
    },
    {
        prompt: "The government should be responsible for providing affordable housing to all citizens. Others think private companies should handle housing. Discuss both views.",
        bucketA_label: "Government Should Provide",
        bucketB_label: "Private Companies Should Handle",
        arguments: [
            { text: "Housing is a basic human need, and poor families should not be forced to live on the street.", type: "A" },
            { text: "Private builders only care about making huge profits, so they only build expensive luxury apartments.", type: "A" },
            { text: "Private businesses build houses much faster and use better materials because they are competing with each other.", type: "B" },
            { text: "If the government builds all the houses, they will be ugly, cheap, and all look exactly the same.", type: "B" },
            { text: "TRAP: Living in a small village is much quieter and safer than living in a massive city.", type: "Trap" },
            { text: "TRAP: Installing solar panels on the roof of a house will dramatically lower the electricity bill.", type: "Trap" }
        ]
    },
    {
        prompt: "Nuclear energy is a better alternative to fossil fuels (coal, oil) than renewable energy (solar, wind). To what extent do you agree or disagree?",
        bucketA_label: "Nuclear is Best",
        bucketB_label: "Renewables are Better",
        arguments: [
            { text: "Nuclear plants produce massive, reliable power 24 hours a day, even when the wind is not blowing.", type: "A" },
            { text: "Unlike burning dirty coal, nuclear power does not release any dangerous carbon dioxide into the air.", type: "A" },
            { text: "A nuclear accident, like an earthquake breaking the reactor, can poison the land for a thousand years.", type: "B" },
            { text: "Solar and wind power are completely safe and their technology is becoming much cheaper every year.", type: "B" },
            { text: "TRAP: The price of gasoline goes up very quickly when countries fight wars in the Middle East.", type: "Trap" },
            { text: "TRAP: Electric cars still cause pollution if the electricity they use comes from a coal factory.", type: "Trap" }
        ]
    },
    {
        prompt: "Some people think that smoking should be completely banned in all public places. Others think it restricts individual freedom. Discuss both views.",
        bucketA_label: "Ban Smoking",
        bucketB_label: "Protect Freedom",
        arguments: [
            { text: "Breathing in second-hand smoke can cause terrible lung cancer in innocent people standing nearby.", type: "A" },
            { text: "Banning it in restaurants prevents disgusting smells from ruining the meals of other paying customers.", type: "A" },
            { text: "Adults have the absolute right to make their own personal choices about their own bodies.", type: "B" },
            { text: "Small bars and cafes will lose a massive amount of money if their smoking customers stop visiting.", type: "B" },
            { text: "TRAP: Drinking too much alcohol causes severe liver damage and destroys families.", type: "Trap" },
            { text: "TRAP: Teenagers often try smoking because they want to look cool and impress their friends.", type: "Trap" }
        ]
    },
    {
        prompt: "Some people prefer to take several short holidays throughout the year, while others prefer to take one long holiday. Which do you think is better?",
        bucketA_label: "Short, Frequent Holidays",
        bucketB_label: "One Long Holiday",
        arguments: [
            { text: "Taking a break every few months stops you from feeling totally exhausted and burned out at work.", type: "A" },
            { text: "It is much easier to ask your boss for a three-day weekend than to ask for an entire month off.", type: "A" },
            { text: "A long trip allows you to completely forget about your job and genuinely relax your mind.", type: "B" },
            { text: "You can travel to the other side of the world without worrying about wasting time on airplanes.", type: "B" },
            { text: "TRAP: Staying in a luxury hotel is much more comfortable than sleeping in a cheap tent.", type: "Trap" },
            { text: "TRAP: Taking photos with a smartphone is the easiest way to remember a beautiful beach.", type: "Trap" }
        ]
    },
    {
        prompt: "Parents should choose what career their children will pursue. Others believe children should choose for themselves. Discuss both views.",
        bucketA_label: "Parents Should Choose",
        bucketB_label: "Children Should Choose",
        arguments: [
            { text: "Adults know how the real world works and will pick a job that pays a safe, reliable salary.", type: "A" },
            { text: "Teenagers are very foolish and might ruin their lives trying to become famous singers or gamers.", type: "A" },
            { text: "Forcing a child to become a doctor when they hate blood will make them deeply miserable.", type: "B" },
            { text: "People naturally work much harder and succeed faster when they follow their true personal passion.", type: "B" },
            { text: "TRAP: University tuition in America is so high that most students have massive debt.", type: "Trap" },
            { text: "TRAP: Many old people want to retire early so they can spend time with their grandchildren.", type: "Trap" }
        ]
    },
    {
        prompt: "Increasing the number of police officers on the streets is the only effective way to reduce crime. Do you agree or disagree?",
        bucketA_label: "Agree (More Police)",
        bucketB_label: "Disagree (Other Ways Better)",
        arguments: [
            { text: "If criminals see an officer standing on the corner, they will immediately stop trying to break into cars.", type: "A" },
            { text: "Having more staff allows the police to respond to emergency 911 calls much faster.", type: "A" },
            { text: "Poverty is the real cause of crime; spending money on creating good jobs is a much better solution.", type: "B" },
            { text: "Installing smart security cameras is a much cheaper and more efficient way to watch the streets safely.", type: "B" },
            { text: "TRAP: Television shows about solving murders are incredibly popular on streaming services.", type: "Trap" },
            { text: "TRAP: Many lawyers charge high fees to defend people who have been arrested.", type: "Trap" }
        ]
    },
    {
        prompt: "Hosting major international sporting events, like the Olympic Games, is a waste of money. To what extent do you agree or disagree?",
        bucketA_label: "Agree (Waste of Money)",
        bucketB_label: "Disagree (Good Investment)",
        arguments: [
            { text: "Building massive, shiny stadiums costs billions of dollars that should be spent on fixing local hospitals.", type: "A" },
            { text: "Once the games are over, the giant swimming pools and running tracks are abandoned and slowly rot.", type: "A" },
            { text: "The event brings millions of tourists to the city, creating huge profits for hotels and restaurants.", type: "B" },
            { text: "The city is forced to finally build new trains and airports, which benefits the citizens forever.", type: "B" },
            { text: "TRAP: Professional athletes have to eat very strict diets and train for ten hours a day.", type: "Trap" },
            { text: "TRAP: Football is the most popular sport in the world because you only need a ball to play.", type: "Trap" }
        ]
    },
    {
        prompt: "Artificial Intelligence (AI) is now being used to create music, write stories, and paint pictures. Is this a positive or negative development?",
        bucketA_label: "Positive Development",
        bucketB_label: "Negative Development",
        arguments: [
            { text: "It allows normal people who cannot draw to easily bring their amazing ideas to life on a screen.", type: "A" },
            { text: "Computers can compose custom background music for small video makers instantly and for free.", type: "A" },
            { text: "Machine art has no real emotion or soul, making movies and books feel completely fake and boring.", type: "B" },
            { text: "Talented human writers and designers will lose their jobs because companies will just use free robots.", type: "B" },
            { text: "TRAP: Self-driving cars use very smart computers to avoid crashing into other vehicles.", type: "Trap" },
            { text: "TRAP: Going to a physical museum is the best way to fully appreciate an old painting.", type: "Trap" }
        ]
    },
    {
        prompt: "Cheap air travel has allowed ordinary people to fly around the world, but it is damaging the environment. Do the advantages outweigh the disadvantages?",
        bucketA_label: "Advantages (Cheap Travel)",
        bucketB_label: "Disadvantages (Environmental Harm)",
        arguments: [
            { text: "Normal families can finally afford to experience foreign cultures instead of just reading about them.", type: "A" },
            { text: "It allows workers to easily visit their parents and friends who live on the other side of the planet.", type: "A" },
            { text: "Jet engines pump thousands of tons of toxic carbon gas directly into the upper atmosphere.", type: "B" },
            { text: "Beautiful beaches and quiet islands are being completely destroyed by massive crowds of cheap tourists.", type: "B" },
            { text: "TRAP: The security lines at international airports take a very long time to get through.", type: "Trap" },
            { text: "TRAP: Traveling by high-speed bullet train in Japan is a very comfortable experience.", type: "Trap" }
        ]
    },
    {
        prompt: "Some people think that studying in a group is better for students. Others think that studying alone is more effective. Discuss both views.",
        bucketA_label: "Group Study is Better",
        bucketB_label: "Studying Alone is Better",
        arguments: [
            { text: "If you do not understand a difficult math problem, a classmate can easily explain it to you.", type: "A" },
            { text: "Working with friends keeps you awake and motivated when you feel like giving up.", type: "A" },
            { text: "Groups usually stop studying and just start talking about movies or gossip, which wastes time.", type: "B" },
            { text: "Reading a textbook in total silence allows your brain to focus completely on the difficult facts.", type: "B" },
            { text: "TRAP: The food in the university cafeteria is usually very unhealthy and expensive.", type: "Trap" },
            { text: "TRAP: Many students listen to quiet classical music to relax before a big test.", type: "Trap" }
        ]
    },
    {
        prompt: "Fast food advertising should be banned in the same way as cigarette advertising. Do you agree or disagree?",
        bucketA_label: "Agree (Ban the Ads)",
        bucketB_label: "Disagree (Allow the Ads)",
        arguments: [
            { text: "Junk food kills millions of people every year through heart disease, so it should be treated like poison.", type: "A" },
            { text: "Banning commercials stops big companies from tricking hungry teenagers into buying greasy burgers.", type: "A" },
            { text: "Eating a pizza once a month is completely safe; it is not instantly addictive like tobacco.", type: "B" },
            { text: "Fast food companies pay millions in taxes, and banning their ads would hurt the national economy.", type: "B" },
            { text: "TRAP: Cooking a fresh meal at home takes a lot of time after a long day at the office.", type: "Trap" },
            { text: "TRAP: Cigarettes cause your teeth to turn yellow and make your clothes smell terrible.", type: "Trap" }
        ]
    },
    {
        prompt: "Living in a large city is much better than living in the countryside. To what extent do you agree or disagree?",
        bucketA_label: "City is Better",
        bucketB_label: "Countryside is Better",
        arguments: [
            { text: "Metropolitan centers have the absolute best hospitals, universities, and international job markets.", type: "A" },
            { text: "You can easily walk to amazing restaurants, cinemas, and concerts at any time of the night.", type: "A" },
            { text: "The air in rural villages is completely clean and fresh, which is wonderful for your lungs.", type: "B" },
            { text: "Farm towns are extremely quiet and peaceful, allowing people to escape the terrible stress of crowds.", type: "B" },
            { text: "TRAP: Farming vegetables requires a lot of hard physical labor early in the morning.", type: "Trap" },
            { text: "TRAP: Taking the subway is much faster than trying to drive a car through traffic.", type: "Trap" }
        ]
    },
    {
        prompt: "In some families, grandparents raise the children because the parents are busy working. What are the advantages and disadvantages of this?",
        bucketA_label: "Advantages (Grandparents Help)",
        bucketB_label: "Disadvantages (Problems Caused)",
        arguments: [
            { text: "It saves the parents thousands of dollars because they do not have to pay for a professional babysitter.", type: "A" },
            { text: "Grandparents love the children deeply and will keep them much safer than a stranger would.", type: "A" },
            { text: "Chasing after energetic, screaming toddlers all day is physically exhausting for an old person's body.", type: "B" },
            { text: "Grandparents often spoil children by giving them too much candy and letting them break the rules.", type: "B" },
            { text: "TRAP: Many schools do not teach children how to cook basic meals or do laundry.", type: "Trap" },
            { text: "TRAP: Teenagers spend far too much time playing games on their smartphones.", type: "Trap" }
        ]
    },
    {
        prompt: "Young people should be given leadership roles in companies instead of older, experienced workers. Do you agree or disagree?",
        bucketA_label: "Agree (Young Leaders)",
        bucketB_label: "Disagree (Old Leaders)",
        arguments: [
            { text: "Young managers have fresh, modern ideas and are not afraid to use brand new digital technology.", type: "A" },
            { text: "They possess incredible energy and are willing to work very late hours to make the business succeed.", type: "A" },
            { text: "Older staff have survived decades of terrible economic crashes and know exactly how to handle a crisis.", type: "B" },
            { text: "It feels incredibly disrespectful when a 25-year-old gives angry orders to a 60-year-old professional.", type: "B" },
            { text: "TRAP: Retiring at the age of sixty allows people to finally relax and travel the world.", type: "Trap" },
            { text: "TRAP: Many university students study business because they want to become rich quickly.", type: "Trap" }
        ]
    },
    {
        prompt: "Keeping a pet (like a dog or cat) is very good for a child's development. To what extent do you agree or disagree?",
        bucketA_label: "Agree (Pets are Good)",
        bucketB_label: "Disagree (Pets are Bad)",
        arguments: [
            { text: "It teaches young children serious responsibility because they must remember to feed and wash the animal.", type: "A" },
            { text: "A dog provides absolute, unconditional love and acts as a comforting friend when a child is sad.", type: "A" },
            { text: "Animals can carry dangerous germs or suddenly bite a child's face if they are frightened.", type: "B" },
            { text: "When a pet eventually dies, the grief and sadness can be totally devastating for a young mind.", type: "B" },
            { text: "TRAP: Wild tigers are losing their homes in the jungle because humans are cutting down trees.", type: "Trap" },
            { text: "TRAP: Many people are allergic to flowers and sneeze very heavily during the spring.", type: "Trap" }
        ]
    },
    {
        prompt: "Watching foreign films and television shows is better than watching local ones. Discuss both views.",
        bucketA_label: "Foreign is Better",
        bucketB_label: "Local is Better",
        arguments: [
            { text: "It allows viewers to naturally learn a new language and see how people live on the other side of the world.", type: "A" },
            { text: "Hollywood studios have billions of dollars, so their special effects and explosions look incredibly realistic.", type: "A" },
            { text: "Local movies tell stories about the viewer's own history and culture, making them feel deeply proud.", type: "B" },
            { text: "Watching domestic television supports local actors and directors, stopping them from losing their jobs.", type: "B" },
            { text: "TRAP: Eating popcorn and drinking soda in a dark theater is very bad for your teeth.", type: "Trap" },
            { text: "TRAP: Books are always better than the movies because they include much more detail.", type: "Trap" }
        ]
    },
    {
        prompt: "Wearable technology, like smartwatches that track your heart rate, improves public health. Do you agree or disagree?",
        bucketA_label: "Agree (Improves Health)",
        bucketB_label: "Disagree (Causes Problems)",
        arguments: [
            { text: "Seeing a low step count on your wrist deeply motivates you to stand up and walk outside.", type: "A" },
            { text: "The watch can instantly call an ambulance if it feels an old person's heart suddenly stop beating.", type: "A" },
            { text: "It causes terrible anxiety because people constantly panic if their heart rate goes up slightly.", type: "B" },
            { text: "It is a total waste of money; humans know they are healthy without a computer telling them.", type: "B" },
            { text: "TRAP: Staring at bright phone screens before bed makes it impossible to fall asleep quickly.", type: "Trap" },
            { text: "TRAP: Hospital nurses have to study for many years to learn how to fix broken bones.", type: "Trap" }
        ]
    },
    // ==========================================
    // BATCH 6: EXPANDED IELTS TOPIC CATEGORIES (30 Prompts)
    // ==========================================
    {
        prompt: "Some people think that teachers should give students homework every single day. Others think homework is a waste of time. Discuss both views.",
        bucketA_label: "Give Daily Homework",
        bucketB_label: "Stop Giving Homework",
        arguments: [
            { text: "Practicing math or writing at home helps permanently lock the new information into a child's memory.", type: "A" },
            { text: "It teaches young people how to manage their time and work independently without a boss watching them.", type: "A" },
            { text: "Children are already exhausted after studying for eight hours and desperately need time to relax their brains.", type: "B" },
            { text: "It prevents families from spending quality time together or eating dinner peacefully in the evening.", type: "B" },
            { text: "TRAP: School cafeterias should serve more fresh fruit and fewer sugary desserts.", type: "Trap" },
            { text: "TRAP: High school teachers must study for many years at university to get their qualifications.", type: "Trap" }
        ]
    },
    {
        prompt: "Historic buildings should be preserved even if they are in the middle of a modern city. Do you agree or disagree?",
        bucketA_label: "Agree (Preserve Them)",
        bucketB_label: "Disagree (Remove Them)",
        arguments: [
            { text: "Ancient architecture connects modern citizens to their ancestors and gives the city a unique, proud identity.", type: "A" },
            { text: "Beautiful old castles and temples attract millions of paying tourists, which helps the local economy.", type: "A" },
            { text: "Old stone buildings take up incredibly valuable land where high-rise apartments could be built for the homeless.", type: "B" },
            { text: "Repairing ancient roofs and walls costs the government millions of tax dollars every single year.", type: "B" },
            { text: "TRAP: Modern art museums often feature very strange paintings that normal people do not understand.", type: "Trap" },
            { text: "TRAP: Buying a large, expensive house in the countryside is a dream for many young families.", type: "Trap" }
        ]
    },
    {
        prompt: "Companies should be legally responsible for the physical health and mental well-being of their employees. Do you agree or disagree?",
        bucketA_label: "Agree (Companies Responsible)",
        bucketB_label: "Disagree (Individuals Responsible)",
        arguments: [
            { text: "Workers who are healthy and not stressed will produce much better work and take fewer sick days.", type: "A" },
            { text: "Businesses force people to sit in uncomfortable chairs for nine hours, so they must pay to fix their backs.", type: "A" },
            { text: "Adults must take personal responsibility for their own lives by choosing to exercise and eat well at home.", type: "B" },
            { text: "Forcing small businesses to pay for expensive gym memberships could easily make them go bankrupt.", type: "B" },
            { text: "TRAP: Hospital nurses have to work terrible hours and are often completely exhausted.", type: "Trap" },
            { text: "TRAP: Humans need to sleep for at least eight hours every night to function properly.", type: "Trap" }
        ]
    },
    {
        prompt: "People should not be allowed to keep exotic wild animals (like snakes, monkeys, or lizards) as pets. To what extent do you agree or disagree?",
        bucketA_label: "Agree (Ban Exotic Pets)",
        bucketB_label: "Disagree (Allow Exotic Pets)",
        arguments: [
            { text: "Wild creatures belong in the jungle, and locking them inside a small glass box is extremely cruel.", type: "A" },
            { text: "Dangerous animals can easily escape from a house and attack innocent children living in the neighborhood.", type: "A" },
            { text: "Private owners who truly love rare animals can help breed them and save the species from total extinction.", type: "B" },
            { text: "As long as the owner passes a strict safety test, the government should not limit their personal freedom.", type: "B" },
            { text: "TRAP: Dogs need to be taken outside for a long walk every single day to stay happy.", type: "Trap" },
            { text: "TRAP: Going to the zoo is a very popular weekend activity for families in the summer.", type: "Trap" }
        ]
    },
    {
        prompt: "Famous people, such as actors and athletes, deserve to have a completely private life. Journalists should not follow them. Do you agree or disagree?",
        bucketA_label: "Agree (Protect Privacy)",
        bucketB_label: "Disagree (Journalists Can Follow)",
        arguments: [
            { text: "Celebrities are normal human beings who suffer from terrible anxiety when strangers take photos of their children.", type: "A" },
            { text: "Aggressive photographers frequently cause dangerous car crashes while trying to chase famous people down the street.", type: "A" },
            { text: "Celebrities actively choose to be famous, and being in the newspaper is how they make millions of dollars.", type: "B" },
            { text: "The public pays for their movies and sports tickets, so the fans have a right to know about their lives.", type: "B" },
            { text: "TRAP: Hollywood action movies use expensive computers to create massive fake explosions.", type: "Trap" },
            { text: "TRAP: Professional football players must train for ten hours a day to win the world cup.", type: "Trap" }
        ]
    },
    {
        prompt: "Air travel should be heavily taxed to discourage people from flying and to reduce global warming. Do you agree or disagree?",
        bucketA_label: "Agree (Tax Airlines)",
        bucketB_label: "Disagree (Do Not Tax)",
        arguments: [
            { text: "Making tickets very expensive will force people to take eco-friendly trains instead of polluting airplanes.", type: "A" },
            { text: "The billions of dollars collected from the tax can be directly used to plant millions of new trees.", type: "A" },
            { text: "It is incredibly unfair because only rich people will be able to afford to travel or see foreign countries.", type: "B" },
            { text: "The international tourism industry would instantly collapse, causing millions of hotel workers to lose their jobs.", type: "B" },
            { text: "TRAP: Train stations in major capital cities are often extremely dirty and overcrowded.", type: "Trap" },
            { text: "TRAP: Staying in a luxury resort on an island is a great way to relax during the summer.", type: "Trap" }
        ]
    },
    {
        prompt: "Some experts believe that it is better for children to begin learning a foreign language at primary school rather than secondary school. Do the advantages outweigh the disadvantages?",
        bucketA_label: "Advantages (Start Early)",
        bucketB_label: "Disadvantages (Start Later)",
        arguments: [
            { text: "Young brains are incredibly flexible and can naturally absorb new grammar rules without trying hard.", type: "A" },
            { text: "It completely removes the fear of speaking, so children grow up with perfect, native-sounding pronunciation.", type: "A" },
            { text: "It can deeply confuse young children who are still struggling to read and write their own native language.", type: "B" },
            { text: "It takes valuable hours away from teaching essential primary skills like basic math and local history.", type: "B" },
            { text: "TRAP: Using a smartphone application to translate French is completely free and very fast.", type: "Trap" },
            { text: "TRAP: Traveling to another country requires a passport and an expensive airplane ticket.", type: "Trap" }
        ]
    },
    {
        prompt: "A country's success is usually measured by its economic wealth. However, some people believe that other factors are more important. Discuss both views.",
        bucketA_label: "Money is the Best Measure",
        bucketB_label: "Other Factors are Better",
        arguments: [
            { text: "A rich government can easily afford to build the world's best hospitals, highways, and public schools.", type: "A" },
            { text: "Without strong economic growth, citizens will starve and millions of people will be trapped in terrible poverty.", type: "A" },
            { text: "A nation is only truly successful if its citizens report feeling mentally happy and safe walking the streets.", type: "B" },
            { text: "Focusing purely on money often causes terrible environmental destruction as factories ruin the rivers and air.", type: "B" },
            { text: "TRAP: Many rich business owners like to buy expensive sports cars to show off their wealth.", type: "Trap" },
            { text: "TRAP: Gold has been used as a precious, valuable metal by humans for thousands of years.", type: "Trap" }
        ]
    },
    {
        prompt: "Fathers and mothers should share parental leave equally when they have a new baby. To what extent do you agree or disagree?",
        bucketA_label: "Agree (Share Equally)",
        bucketB_label: "Disagree (Do Not Force)",
        arguments: [
            { text: "It allows women to return to their careers quickly, stopping them from losing promotions or taking pay cuts.", type: "A" },
            { text: "It allows fathers to build a deep, emotional bond with their newborn baby during the most important first months.", type: "A" },
            { text: "In many families, the father earns a much higher salary, so the family would lose too much money if he stopped working.", type: "B" },
            { text: "The government should not force families to behave a certain way; traditional roles work perfectly for some people.", type: "B" },
            { text: "TRAP: Finding a good, safe daycare center for a toddler is very stressful for young parents.", type: "Trap" },
            { text: "TRAP: Children love playing with colorful plastic toys because it helps their imagination grow.", type: "Trap" }
        ]
    },
    {
        prompt: "Because online shopping is so easy, people are buying too many things they do not need. Is this a positive or negative development?",
        bucketA_label: "Negative (Too Much Buying)",
        bucketB_label: "Positive (It is Good)",
        arguments: [
            { text: "One-click buying is incredibly addictive and causes young people to fall into terrible credit card debt.", type: "A" },
            { text: "Buying and returning useless items creates millions of tons of wasted cardboard boxes and plastic wrapping.", type: "A" },
            { text: "It allows poor families to easily compare prices on hundreds of websites to find the absolute cheapest option.", type: "B" },
            { text: "It is incredibly convenient for disabled or sick people who cannot physically walk around a large supermarket.", type: "B" },
            { text: "TRAP: Plastic bags are blowing into the ocean and destroying the coral reefs.", type: "Trap" },
            { text: "TRAP: Walking around a shopping mall for a few hours is actually very good physical exercise.", type: "Trap" }
        ]
    },
    {
        prompt: "To reduce traffic and pollution, the government should limit the number of cars a family is allowed to own. Do you agree or disagree?",
        bucketA_label: "Agree (Limit Cars)",
        bucketB_label: "Disagree (Do Not Limit)",
        arguments: [
            { text: "Forcing families to share one vehicle will instantly clear massive traffic jams from the morning highway.", type: "A" },
            { text: "It will force citizens to finally start using public buses and trains, drastically reducing carbon emissions.", type: "A" },
            { text: "It is a terrible violation of personal freedom; if a person earns the money, they should buy what they want.", type: "B" },
            { text: "Families living in deep rural areas desperately need multiple cars because buses do not travel to their farms.", type: "B" },
            { text: "TRAP: Passing a driving test in the city center is much harder than passing in a small town.", type: "Trap" },
            { text: "TRAP: Gasoline has a very strong, bad smell that makes many people feel sick.", type: "Trap" }
        ]
    },
    {
        prompt: "Primary schools should teach children how to grow vegetables and farm, rather than just teaching them to read and write. Do you agree or disagree?",
        bucketA_label: "Agree (Teach Farming)",
        bucketB_label: "Disagree (Focus on Academics)",
        arguments: [
            { text: "Working in the dirt teaches children exactly where food comes from, making them respect nature deeply.", type: "A" },
            { text: "Children are much more likely to happily eat healthy green vegetables if they proudly grew them themselves.", type: "A" },
            { text: "Taking time away from math and reading will make the students fail their important national high school exams.", type: "B" },
            { text: "Schools in the middle of giant cities simply do not have any grass or land to build a garden on.", type: "B" },
            { text: "TRAP: Apples sold in the modern supermarket are incredibly expensive during the winter.", type: "Trap" },
            { text: "TRAP: Driving a heavy farm tractor requires a lot of special training and a license.", type: "Trap" }
        ]
    },
    {
        prompt: "Private companies should be allowed to fly to space and mine resources from the moon and other planets. Do the advantages outweigh the disadvantages?",
        bucketA_label: "Advantages (Allow Mining)",
        bucketB_label: "Disadvantages (Stop Mining)",
        arguments: [
            { text: "Earth is rapidly running out of precious metals, so we must find new resources to build computers and batteries.", type: "A" },
            { text: "Allowing rich businesses to explore space will create massive new industries and thousands of high-paying jobs.", type: "A" },
            { text: "Greedy companies will completely destroy the beautiful surface of the moon just like they ruined Earth.", type: "B" },
            { text: "It could start terrible new wars if different countries start fighting over who owns the land on Mars.", type: "B" },
            { text: "TRAP: Astronaut spacesuits are incredibly heavy and difficult to wear for a long time.", type: "Trap" },
            { text: "TRAP: Looking up at the bright stars at night is a very romantic thing to do.", type: "Trap" }
        ]
    },
    {
        prompt: "Some experts say that young children learn better by playing games, while others say they learn better by reading books. Discuss both views.",
        bucketA_label: "Playing Games is Better",
        bucketB_label: "Reading Books is Better",
        arguments: [
            { text: "Physical group games teach children essential social skills, like how to share, negotiate, and work as a team.", type: "A" },
            { text: "Games are incredibly fun, which naturally keeps young children focused and interested in the lesson for much longer.", type: "A" },
            { text: "Reading forces a child to sit quietly and develop deep, intense focus, which is required for university later.", type: "B" },
            { text: "Books expose children to thousands of complex new words, expanding their vocabulary much faster than simple toys.", type: "B" },
            { text: "TRAP: Staring closely at violent video games for five hours a day will damage a child's eyes.", type: "Trap" },
            { text: "TRAP: Public libraries are very strict and force everyone to be absolutely quiet.", type: "Trap" }
        ]
    },
    {
        prompt: "Immigrants should be forced to learn the local language immediately when they move to a new country. Do you agree or disagree?",
        bucketA_label: "Agree (Force Language)",
        bucketB_label: "Disagree (Do Not Force)",
        arguments: [
            { text: "Speaking the local language allows immigrants to quickly find safe, well-paying jobs to support their families.", type: "A" },
            { text: "It breaks down walls between different cultures, creating a united, friendly community where everyone can talk.", type: "A" },
            { text: "Older adults find it biologically incredibly difficult to learn new grammar, so a strict rule is highly unfair.", type: "B" },
            { text: "People have a human right to keep their native culture and speak their mother tongue in their own homes.", type: "B" },
            { text: "TRAP: Sitting on a crowded airplane for twelve hours is extremely tiring for older people.", type: "Trap" },
            { text: "TRAP: Trying exciting foreign food in a new restaurant is a great weekend activity.", type: "Trap" }
        ]
    },
    {
        prompt: "The 'fast fashion' industry produces very cheap clothes that are thrown away quickly. Is this a positive or negative development?",
        bucketA_label: "Negative Development",
        bucketB_label: "Positive Development",
        arguments: [
            { text: "Clothing factories dump millions of gallons of highly toxic chemical dyes directly into the local drinking rivers.", type: "A" },
            { text: "Millions of perfectly good shirts are thrown into garbage dumps every week simply because the trend changed.", type: "A" },
            { text: "It finally allows very poor families to afford nice, warm clothing for their children without borrowing money.", type: "B" },
            { text: "The massive demand for cheap shirts creates millions of factory jobs for workers in developing countries.", type: "B" },
            { text: "TRAP: Wearing a dark, expensive suit to a job interview makes you look very professional.", type: "Trap" },
            { text: "TRAP: Modern washing machines use a massive amount of water and electricity.", type: "Trap" }
        ]
    },
    {
        prompt: "Rich countries should be forced to share all their medical research and new drugs with poor countries for free. To what extent do you agree or disagree?",
        bucketA_label: "Agree (Share for Free)",
        bucketB_label: "Disagree (Do Not Share)",
        arguments: [
            { text: "Saving innocent human lives from terrible diseases is morally much more important than making a corporate profit.", type: "A" },
            { text: "Sharing vaccines globally is the absolute only way to stop a deadly pandemic from spreading around the world.", type: "A" },
            { text: "If companies cannot make money from selling pills, they will simply stop inventing new life-saving medicines.", type: "B" },
            { text: "Inventing a new drug costs billions of dollars in laboratory research, which the poor countries did not pay for.", type: "B" },
            { text: "TRAP: Sleeping on a hard hospital bed for two weeks is very uncomfortable for patients.", type: "Trap" },
            { text: "TRAP: Doctors and nurses usually wear perfectly clean white uniforms to stop germs.", type: "Trap" }
        ]
    },
    {
        prompt: "Internet access should be considered a basic human right and provided for free by the government. Do you agree or disagree?",
        bucketA_label: "Agree (Make it Free)",
        bucketB_label: "Disagree (Keep it Private)",
        arguments: [
            { text: "It is now completely impossible to apply for a job or a bank account without using an online website.", type: "A" },
            { text: "Free Wi-Fi allows poor children to do their school homework and research exactly like rich children do.", type: "A" },
            { text: "Building thousands of computer towers across the entire country would cost the government too much tax money.", type: "B" },
            { text: "The internet is a luxury used mostly for watching movies and playing games, not a necessity like food or water.", type: "B" },
            { text: "TRAP: Criminal hackers often try to steal secret credit card numbers from completely innocent people.", type: "Trap" },
            { text: "TRAP: Staring at a bright computer screen all day is the main cause of terrible headaches.", type: "Trap" }
        ]
    },
    {
        prompt: "Schools should group students into different classes based on their academic ability, rather than mixing smart and slow students together. Discuss both views.",
        bucketA_label: "Group by Ability",
        bucketB_label: "Mix All Students",
        arguments: [
            { text: "Gifted students do not get incredibly bored, and the teacher can move the lesson at a very fast, exciting speed.", type: "A" },
            { text: "Slow learners can get special, careful attention without feeling stupid for asking simple questions.", type: "A" },
            { text: "Putting children in the 'bottom' class completely destroys their confidence and makes them want to quit school.", type: "B" },
            { text: "Mixed classrooms naturally teach the smarter children how to be patient and kindly help their struggling friends.", type: "B" },
            { text: "TRAP: Forcing students to wear identical green uniforms stops them from bullying each other.", type: "Trap" },
            { text: "TRAP: Solving complex math problems is considered much harder than painting a beautiful picture.", type: "Trap" }
        ]
    },
    {
        prompt: "Teenagers who commit terrible crimes, such as murder, should receive the exact same punishment as adults. Do you agree or disagree?",
        bucketA_label: "Agree (Punish as Adults)",
        bucketB_label: "Disagree (Punish Differently)",
        arguments: [
            { text: "A violent murder destroys a family forever, regardless of the killer's age, so the victim deserves equal justice.", type: "A" },
            { text: "If teenagers know they will go to a real adult prison, they will be terrified and stop joining dangerous street gangs.", type: "A" },
            { text: "A teenager's brain is not fully developed, meaning they cannot truly understand the consequences of their actions.", type: "B" },
            { text: "Young people can still be fixed and rehabilitated using therapy, but adult prison will just make them worse.", type: "B" },
            { text: "TRAP: Police cars use incredibly loud sirens to warn drivers to move out of the way.", type: "Trap" },
            { text: "TRAP: Lawyers are required to wear very expensive, professional suits when they go to court.", type: "Trap" }
        ]
    },
    {
        prompt: "In the future, robots will be used to care for elderly people in their homes. Do the advantages outweigh the disadvantages?",
        bucketA_label: "Advantages (Robots are Good)",
        bucketB_label: "Disadvantages (Robots are Bad)",
        arguments: [
            { text: "Machines never get tired or hurt their backs when lifting heavy patients out of their beds.", type: "A" },
            { text: "It completely solves the massive global shortage of young nurses and expensive hospital staff.", type: "A" },
            { text: "Old people will feel deeply, terribly lonely if they never have a real conversation with another human being.", type: "B" },
            { text: "A robot cannot show true love, empathy, or sadness when holding the hand of a dying patient.", type: "B" },
            { text: "TRAP: Modern mobile phones with small buttons are very confusing for old people to use.", type: "Trap" },
            { text: "TRAP: Hospitals must keep their bright lights on all night to keep the building completely safe.", type: "Trap" }
        ]
    },
    {
        prompt: "Written exams should be completely replaced with ongoing coursework and projects. To what extent do you agree or disagree?",
        bucketA_label: "Agree (Use Projects)",
        bucketB_label: "Disagree (Keep Exams)",
        arguments: [
            { text: "Projects teach students real-world office skills, like how to do deep research and work in a team.", type: "A" },
            { text: "It stops students from having terrible panic attacks on the morning of a massive, terrifying test.", type: "A" },
            { text: "Students can easily cheat by paying someone else to write their project or by copying the internet.", type: "B" },
            { text: "Sitting in a silent room for two hours guarantees that the test is perfectly fair and equal for everyone.", type: "B" },
            { text: "TRAP: Cheap wooden pencils break very easily when students press down too hard on the paper.", type: "Trap" },
            { text: "TRAP: Waking up at six o'clock in the morning to catch the school bus is very difficult.", type: "Trap" }
        ]
    },
    {
        prompt: "The government should heavily tax rich people who own empty houses, to solve the homelessness crisis. Do you agree or disagree?",
        bucketA_label: "Agree (Tax Empty Houses)",
        bucketB_label: "Disagree (Do Not Tax Them)",
        arguments: [
            { text: "A massive fine will force greedy investors to finally rent out their empty apartments to normal families.", type: "A" },
            { text: "The tax money collected could be used directly to build safe, warm shelters for people sleeping on the streets.", type: "A" },
            { text: "People have an absolute human right to do whatever they want with the private property they paid for.", type: "B" },
            { text: "Many empty houses are simply holiday homes that the owners visit safely during the summer.", type: "B" },
            { text: "TRAP: Painting the outside walls of a large house takes many weeks of hard work.", type: "Trap" },
            { text: "TRAP: Living in the center of the capital city is far too noisy during the night.", type: "Trap" }
        ]
    },
    {
        prompt: "Dangerous extreme sports like skydiving and mountain climbing should be banned by the government. Do you agree or disagree?",
        bucketA_label: "Agree (Ban Extreme Sports)",
        bucketB_label: "Disagree (Allow Them)",
        arguments: [
            { text: "When people crash on a mountain, it costs the public health system millions of dollars in helicopter rescue bills.", type: "A" },
            { text: "Uploading videos of deadly jumps encourages foolish young teenagers to copy the stunts and get killed.", type: "A" },
            { text: "Adults must have the absolute freedom to take personal risks with their own bodies if they want to.", type: "B" },
            { text: "These incredible sports push the absolute limits of human bravery and physical achievement.", type: "B" },
            { text: "TRAP: Swimming slowly in a warm indoor pool is a fantastic way to relax tired muscles.", type: "Trap" },
            { text: "TRAP: Professional football players earn far too much money just for kicking a ball.", type: "Trap" }
        ]
    },
    {
        prompt: "Schools should stop teaching children how to write by hand, and only teach them how to type on a keyboard. Do you agree or disagree?",
        bucketA_label: "Agree (Only Teach Typing)",
        bucketB_label: "Disagree (Keep Handwriting)",
        arguments: [
            { text: "Typing is incredibly fast and is the absolute only skill required to work in a modern digital office.", type: "A" },
            { text: "No one writes formal letters on paper anymore; everything is sent instantly via email or text message.", type: "A" },
            { text: "Forming letters slowly with a pen naturally helps a young child's brain remember spelling and facts better.", type: "B" },
            { text: "Handwriting is a beautiful, deeply human tradition that connects us to thousands of years of history.", type: "B" },
            { text: "TRAP: Reading short emails on a bright mobile phone screen is very easy to do.", type: "Trap" },
            { text: "TRAP: Cheap plastic pens run out of black ink very quickly if you use them every day.", type: "Trap" }
        ]
    },
    {
        prompt: "Large museums should be forced to return historical objects to the countries they were originally found in. Discuss both views.",
        bucketA_label: "Return the Objects",
        bucketB_label: "Keep the Objects",
        arguments: [
            { text: "Many ancient statues were violently stolen during terrible wars, so returning them is a matter of basic justice.", type: "A" },
            { text: "Giving back religious items restores a sense of deep pride and cultural identity to the original country.", type: "A" },
            { text: "Massive international museums have the expensive technology required to keep the fragile objects perfectly safe.", type: "B" },
            { text: "Keeping them in London or Paris allows millions of global tourists to easily learn about the world in one building.", type: "B" },
            { text: "TRAP: Private art galleries often sell modern paintings for millions of dollars to rich collectors.", type: "Trap" },
            { text: "TRAP: High school teenagers usually find reading about ancient history to be incredibly boring.", type: "Trap" }
        ]
    },
    {
        prompt: "Is it better for a child to grow up in a large family with many siblings, or a small family with no siblings?",
        bucketA_label: "Large Family is Better",
        bucketB_label: "Small Family is Better",
        arguments: [
            { text: "Having many brothers and sisters naturally teaches a child how to share, wait their turn, and negotiate.", type: "A" },
            { text: "You will never feel completely alone in life because you have a built-in group of supportive friends.", type: "A" },
            { text: "Parents in a small family have much more money to spend on giving the child an expensive university education.", type: "B" },
            { text: "The parents are not exhausted and can give the single child all of their calm, careful attention.", type: "B" },
            { text: "TRAP: Living completely alone in a dark city apartment can make people feel very depressed.", type: "Trap" },
            { text: "TRAP: Grandparents really enjoy giving expensive birthday presents to their favorite grandchildren.", type: "Trap" }
        ]
    },
    {
        prompt: "High school students should be forced to do unpaid charity work in their local community. To what extent do you agree or disagree?",
        bucketA_label: "Agree (Force Charity Work)",
        bucketB_label: "Disagree (Do Not Force It)",
        arguments: [
            { text: "Helping the homeless naturally teaches rich, spoiled teenagers to have deep empathy for poor people.", type: "A" },
            { text: "Working in a charity shop builds amazing practical communication skills that look great on a future resume.", type: "A" },
            { text: "Teenagers are already completely exhausted from studying for exams, and this will just cause severe burnout.", type: "B" },
            { text: "If you force someone to volunteer, they will hate doing it and completely miss the moral lesson.", type: "B" },
            { text: "TRAP: Donating a massive amount of money to charity allows rich people to pay fewer taxes.", type: "Trap" },
            { text: "TRAP: Wealthy business owners often buy giant luxury boats to sail on the ocean.", type: "Trap" }
        ]
    },
    {
        prompt: "Some people believe that great business leaders are naturally born, while others think leadership can be learned. Discuss both views.",
        bucketA_label: "Leaders are Born",
        bucketB_label: "Leadership is Learned",
        arguments: [
            { text: "Some individuals naturally possess loud, highly confident personalities that make other people instantly trust them.", type: "A" },
            { text: "Natural charisma and a brave attitude toward extreme risk cannot be taught in a boring classroom.", type: "A" },
            { text: "Anyone can become a manager if they simply read books about psychology and practice talking to groups.", type: "B" },
            { text: "Great leadership is actually just learning how to organize spreadsheets and properly schedule team meetings.", type: "B" },
            { text: "TRAP: Government politicians often give extremely long, boring speeches on the television news.", type: "Trap" },
            { text: "TRAP: Sitting in a cheap office chair for nine hours a day is terrible for your lower back.", type: "Trap" }
        ]
    },
    {
        prompt: "Violent sports, such as boxing and mixed martial arts, should be completely banned by the government. Do you agree or disagree?",
        bucketA_label: "Agree (Ban Violent Sports)",
        bucketB_label: "Disagree (Allow Them)",
        arguments: [
            { text: "Repeatedly punching another human in the head causes terrible, permanent brain damage and memory loss.", type: "A" },
            { text: "Paying to watch two men bleed promotes pure savagery and teaches society that violence is fun entertainment.", type: "A" },
            { text: "It is a highly regulated sport with doctors watching, so it is actually much safer than fighting on the street.", type: "B" },
            { text: "Boxing gives very angry, poor young men a disciplined way to escape poverty and become rich heroes.", type: "B" },
            { text: "TRAP: Running a marathon in the hot summer sun makes the human body completely exhausted.", type: "Trap" },
            { text: "TRAP: Playing basketball is incredibly popular in American high schools during the winter.", type: "Trap" }
        ]
    },
    // ==========================================
    // BATCH 7: THE FINAL IELTS TOPICS (30 Prompts)
    // ==========================================
    {
        prompt: "When new buildings are built in a city, they should be required to match the traditional style of the old buildings. Do you agree or disagree?",
        bucketA_label: "Agree (Match Old Styles)",
        bucketB_label: "Disagree (Allow Modern Styles)",
        arguments: [
            { text: "Keeping a single, historical design makes the city look beautiful and protects its unique cultural identity.", type: "A" },
            { text: "Tourists travel thousands of miles specifically to see ancient architecture, which helps the local economy.", type: "A" },
            { text: "Modern glass and steel buildings are much cheaper to build and are far more energy-efficient.", type: "B" },
            { text: "Forcing architects to copy the past completely destroys modern artistic creativity and urban progress.", type: "B" },
            { text: "TRAP: Buying a large, expensive house in the countryside is a dream for many young families.", type: "Trap" },
            { text: "TRAP: Many historical museums do not allow visitors to use the flash on their cameras.", type: "Trap" }
        ]
    },
    {
        prompt: "Because we have the internet, public libraries are no longer necessary and should be closed. To what extent do you agree or disagree?",
        bucketA_label: "Agree (Close Libraries)",
        bucketB_label: "Disagree (Keep Libraries)",
        arguments: [
            { text: "Maintaining large brick buildings and paying librarians costs the government millions in wasted tax dollars.", type: "A" },
            { text: "A cheap smartphone can instantly access ten times more information than the biggest library in the world.", type: "A" },
            { text: "Libraries provide a completely silent, safe space for poor students to study and do their homework.", type: "B" },
            { text: "They act as important community centers where elderly people can take free computer and reading classes.", type: "B" },
            { text: "TRAP: Many famous fantasy novels have been turned into incredibly successful Hollywood movies.", type: "Trap" },
            { text: "TRAP: Social media applications are deliberately designed to keep teenagers addicted to their screens.", type: "Trap" }
        ]
    },
    {
        prompt: "In many countries, traditional local food is being replaced by international fast food. Is this a positive or negative development?",
        bucketA_label: "Positive Development",
        bucketB_label: "Negative Development",
        arguments: [
            { text: "International restaurants guarantee a very cheap, fast, and safe meal for busy workers on their lunch break.", type: "A" },
            { text: "It allows local citizens to easily experience foreign cultures and exciting new flavors from around the world.", type: "A" },
            { text: "The ancient recipes and unique cooking skills of the local culture will be completely forgotten and lost.", type: "B" },
            { text: "Fast food is highly processed and filled with dangerous amounts of sugar, causing severe national health problems.", type: "B" },
            { text: "TRAP: Learning how to cook a complex meal requires buying many expensive pots and pans.", type: "Trap" },
            { text: "TRAP: Supermarkets often throw away hundreds of apples just because they have a strange shape.", type: "Trap" }
        ]
    },
    {
        prompt: "Some people believe there should be a strict legal limit on how much money a company boss (CEO) is allowed to earn. Do you agree or disagree?",
        bucketA_label: "Agree (Limit Wages)",
        bucketB_label: "Disagree (Do Not Limit)",
        arguments: [
            { text: "It is morally disgusting for one boss to earn millions while their factory workers struggle to buy food.", type: "A" },
            { text: "The extra profits could be used to lower the price of the products or hire thousands of new staff.", type: "A" },
            { text: "If you cap salaries, the smartest and most talented leaders will simply move to a different country.", type: "B" },
            { text: "Taking extreme financial risks to build a global company deserves a massive financial reward.", type: "B" },
            { text: "TRAP: Buying stocks and shares on the internet is a very risky way to invest your savings.", type: "Trap" },
            { text: "TRAP: People who work in dangerous jobs like mining should wear strong safety equipment.", type: "Trap" }
        ]
    },
    {
        prompt: "People who commit minor crimes (like stealing food or breaking windows) should do unpaid community service instead of going to prison. Do you agree or disagree?",
        bucketA_label: "Agree (Community Service)",
        bucketB_label: "Disagree (Send to Prison)",
        arguments: [
            { text: "Cleaning the streets forces criminals to give back to the specific community that they damaged.", type: "A" },
            { text: "Putting young people in prison just surrounds them with dangerous adult criminals who teach them worse behavior.", type: "A" },
            { text: "Picking up trash is not a scary punishment, so they will probably just steal again the next day.", type: "B" },
            { text: "Victims of crime feel deeply betrayed if the person who robbed their house does not go to jail.", type: "B" },
            { text: "TRAP: Police officers must pass a very difficult physical fitness test before they can join the team.", type: "Trap" },
            { text: "TRAP: Many rich people donate millions of dollars to charities that build new hospitals.", type: "Trap" }
        ]
    },
    {
        prompt: "Physical Education (PE) and sports should be mandatory for all students every single day at school. Do you agree or disagree?",
        bucketA_label: "Agree (Mandatory Sports)",
        bucketB_label: "Disagree (Not Mandatory)",
        arguments: [
            { text: "Daily exercise perfectly solves the massive child obesity crisis happening in modern developed countries.", type: "A" },
            { text: "Running and playing releases stress, making children focus much better when they return to the math classroom.", type: "A" },
            { text: "Taking an hour away from studying every day will cause students to fail their important university entrance exams.", type: "B" },
            { text: "Students who are not naturally athletic often suffer from terrible bullying and embarrassment during gym class.", type: "B" },
            { text: "TRAP: Professional football players must eat a very strict diet of protein and vegetables.", type: "Trap" },
            { text: "TRAP: History textbooks are often very heavy and cause back pain for students who carry them.", type: "Trap" }
        ]
    },
    {
        prompt: "To solve environmental problems, people should focus on producing less trash rather than focusing on recycling. Do you agree or disagree?",
        bucketA_label: "Agree (Produce Less Trash)",
        bucketB_label: "Disagree (Focus on Recycling)",
        arguments: [
            { text: "The recycling process itself uses massive amounts of dirty electricity and fuel to melt down old plastic.", type: "A" },
            { text: "If we stop buying useless plastic packaging, factories will simply stop manufacturing it in the first place.", type: "A" },
            { text: "It is impossible to force modern humans to completely stop buying packaged food and medical supplies.", type: "B" },
            { text: "Modern recycling technology is highly efficient and turns old trash into valuable materials for new products.", type: "B" },
            { text: "TRAP: Wind turbines and solar panels are becoming much cheaper to build every single year.", type: "Trap" },
            { text: "TRAP: Heavy rain and rising oceans are destroying the houses of people who live near the beach.", type: "Trap" }
        ]
    },
    {
        prompt: "Universities should accept equal numbers of male and female students into every subject, including science and engineering. Do you agree or disagree?",
        bucketA_label: "Agree (Force Equal Numbers)",
        bucketB_label: "Disagree (Base on Skill/Choice)",
        arguments: [
            { text: "It breaks the unfair traditional stereotype that women cannot succeed in difficult mathematical careers.", type: "A" },
            { text: "Having diverse opinions in a science laboratory leads to much better and more creative medical research.", type: "A" },
            { text: "University places should be given strictly to the smartest students, regardless of their gender.", type: "B" },
            { text: "You cannot force women to study engineering if they genuinely prefer to study nursing or literature.", type: "B" },
            { text: "TRAP: University tuition fees have become so expensive that students have massive bank loans.", type: "Trap" },
            { text: "TRAP: Primary school children usually learn to read much faster if their parents help them at home.", type: "Trap" }
        ]
    },
    {
        prompt: "The legal voting age should be lowered to 16, allowing high school students to vote in national elections. Do you agree or disagree?",
        bucketA_label: "Agree (Lower to 16)",
        bucketB_label: "Disagree (Keep at 18/21)",
        arguments: [
            { text: "Teenagers will have to live with the consequences of environmental and economic laws the longest.", type: "A" },
            { text: "It encourages young people to pay close attention to the news and care about their local community.", type: "A" },
            { text: "Most sixteen-year-olds lack real-world financial experience and will just vote for whoever their parents support.", type: "B" },
            { text: "Teenagers are highly emotional and easily tricked by politicians making unrealistic promises on social media.", type: "B" },
            { text: "TRAP: The government collects taxes from citizens to pay for public hospitals and smooth roads.", type: "Trap" },
            { text: "TRAP: Many schools use computers to test students instead of using traditional paper exams.", type: "Trap" }
        ]
    },
    {
        prompt: "Foreign tourists should be charged a higher price than local citizens to visit cultural and historical sites. To what extent do you agree or disagree?",
        bucketA_label: "Agree (Charge Tourists More)",
        bucketB_label: "Disagree (Charge Everyone Equally)",
        arguments: [
            { text: "Local citizens already pay high daily taxes to maintain these museums, so they deserve a cheaper entry ticket.", type: "A" },
            { text: "The extra money collected from wealthy foreigners can be used to properly repair the fragile ancient buildings.", type: "A" },
            { text: "It feels incredibly unwelcoming and makes tourists feel like they are just being used for their money.", type: "B" },
            { text: "If prices become too high, international travelers will simply choose to spend their holiday in a different country.", type: "B" },
            { text: "TRAP: Traveling on an airplane requires passengers to arrive at the airport two hours early.", type: "Trap" },
            { text: "TRAP: Many old statues have been slowly destroyed by acid rain and terrible city pollution.", type: "Trap" }
        ]
    },
    {
        prompt: "Some parents choose to educate their children at home (homeschooling) instead of sending them to a traditional school. Do the advantages outweigh the disadvantages?",
        bucketA_label: "Advantages of Homeschooling",
        bucketB_label: "Disadvantages of Homeschooling",
        arguments: [
            { text: "Parents can completely customize the daily lessons to perfectly match the child's natural learning speed.", type: "A" },
            { text: "It completely protects fragile children from experiencing terrible bullying and dangerous peer pressure.", type: "A" },
            { text: "Children will struggle to develop essential social skills because they never talk to large groups of strangers.", type: "B" },
            { text: "Most parents do not have the high-level scientific knowledge required to properly teach high school chemistry.", type: "B" },
            { text: "TRAP: Teachers spend many hours grading homework papers after the students have gone home.", type: "Trap" },
            { text: "TRAP: Living in a large family teaches brothers and sisters how to share their toys fairly.", type: "Trap" }
        ]
    },
    {
        prompt: "Clean water is becoming a very rare resource. The government should strictly control how much water each household is allowed to use. Do you agree or disagree?",
        bucketA_label: "Agree (Control Water Use)",
        bucketB_label: "Disagree (Do Not Control It)",
        arguments: [
            { text: "Without strict legal limits, selfish people will waste thousands of gallons washing their cars during a drought.", type: "A" },
            { text: "It is the only way to guarantee that poor communities will have enough water to drink in the future.", type: "A" },
            { text: "It is a massive violation of human freedom; the government should not watch people taking showers.", type: "B" },
            { text: "A better solution is for the government to simply fix broken, leaking pipes that run under the city streets.", type: "B" },
            { text: "TRAP: Plastic bottles floating in the ocean are incredibly dangerous for wild sea turtles to eat.", type: "Trap" },
            { text: "TRAP: Taking a hot bath in the evening is an excellent way to relax tired muscles after work.", type: "Trap" }
        ]
    },
    {
        prompt: "Many university students work part-time jobs while they are studying. Does this have a positive or negative effect on their education?",
        bucketA_label: "Positive Effect",
        bucketB_label: "Negative Effect",
        arguments: [
            { text: "It teaches young adults vital time-management skills and shows them the real value of earning hard money.", type: "A" },
            { text: "Having customer service experience on a resume makes it much easier to find a professional job after graduation.", type: "A" },
            { text: "Working late at night leaves students totally exhausted, causing them to sleep through their morning lectures.", type: "B" },
            { text: "It takes away valuable hours that should be spent doing deep research in the library for their final exams.", type: "B" },
            { text: "TRAP: Universities often charge massive fees for students who want to live in the campus dormitories.", type: "Trap" },
            { text: "TRAP: Buying cheap fast food is often the only way busy people have time to eat lunch.", type: "Trap" }
        ]
    },
    {
        prompt: "People today often move to different cities or countries to find work. What are the advantages and disadvantages of moving away for a job?",
        bucketA_label: "Advantages (Moving for Work)",
        bucketB_label: "Disadvantages (Problems Caused)",
        arguments: [
            { text: "Relocating to a major international city usually provides a much higher salary and incredible promotion opportunities.", type: "A" },
            { text: "It builds immense personal confidence as the worker learns how to survive entirely on their own.", type: "A" },
            { text: "Moving away means losing your entire support network, leading to terrible loneliness and homesickness.", type: "B" },
            { text: "If married couples have to move to different cities for their jobs, the relationship usually breaks down.", type: "B" },
            { text: "TRAP: Learning how to speak a new foreign language is extremely difficult for older adults.", type: "Trap" },
            { text: "TRAP: Working from a laptop at home allows people to wear casual clothes instead of a suit.", type: "Trap" }
        ]
    },
    {
        prompt: "It is morally wrong for humans to use animals for food and clothing. To what extent do you agree or disagree?",
        bucketA_label: "Agree (It is Wrong)",
        bucketB_label: "Disagree (It is Acceptable)",
        arguments: [
            { text: "Modern factory farms lock animals in dark, tiny cages for their entire lives, causing unimaginable suffering.", type: "A" },
            { text: "We now have cheap, warm synthetic materials and healthy plant proteins, making animal products completely unnecessary.", type: "A" },
            { text: "Eating meat is a completely natural biological process that humans have relied on for thousands of years.", type: "B" },
            { text: "Millions of traditional farmers in poor countries would starve if they could not sell their sheep and cows.", type: "B" },
            { text: "TRAP: Keeping wild snakes or monkeys as pets inside a city apartment is very dangerous.", type: "Trap" },
            { text: "TRAP: Designing fashionable clothes requires a lot of artistic creativity and drawing skills.", type: "Trap" }
        ]
    },
    {
        prompt: "Large corporations should sponsor national sports teams and major sporting events. Do the advantages of corporate sponsorship outweigh the disadvantages?",
        bucketA_label: "Advantages of Sponsorship",
        bucketB_label: "Disadvantages of Sponsorship",
        arguments: [
            { text: "Corporate money allows stadiums to be built and keeps the ticket prices incredibly cheap for normal fans.", type: "A" },
            { text: "It provides the vital funding needed for poor athletes to travel and train for the Olympic Games.", type: "A" },
            { text: "Fast food and alcohol companies use sports to trick young children into buying their deeply unhealthy products.", type: "B" },
            { text: "Rich companies gain too much control and will force the sports games to be played at strange television hours.", type: "B" },
            { text: "TRAP: Running and swimming every single day is an excellent way to maintain a healthy human heart.", type: "Trap" },
            { text: "TRAP: Famous actors often make millions of dollars by starring in loud Hollywood action movies.", type: "Trap" }
        ]
    },
    {
        prompt: "Governments use traffic cameras to catch drivers who drive too fast. Some people think this makes the roads safer, while others think it is just a way for the government to make money. Discuss both views.",
        bucketA_label: "Cameras Make Roads Safer",
        bucketB_label: "Cameras Just Make Money",
        arguments: [
            { text: "Knowing a camera is watching forces drivers to slow down, drastically reducing the number of fatal car crashes.", type: "A" },
            { text: "Machines are perfectly fair and will automatically catch every dangerous driver without any human bias.", type: "A" },
            { text: "Cameras are often hidden in confusing areas specifically to trick innocent drivers into paying huge fines.", type: "B" },
            { text: "If safety was the real goal, the government would spend money fixing broken roads instead of buying cameras.", type: "B" },
            { text: "TRAP: Taking the public train is much better for the environment than driving a private car.", type: "Trap" },
            { text: "TRAP: Buying a brand new sports car is a terrible financial decision because they lose value quickly.", type: "Trap" }
        ]
    },
    {
        prompt: "Companies should allow their employees to wear casual, comfortable clothes to work instead of formal business suits. Do you agree or disagree?",
        bucketA_label: "Agree (Allow Casual Clothes)",
        bucketB_label: "Disagree (Keep Formal Suits)",
        arguments: [
            { text: "Workers are much more creative and productive when they are physically comfortable at their desks.", type: "A" },
            { text: "It saves young employees thousands of dollars because they do not have to buy expensive professional jackets.", type: "A" },
            { text: "Wearing a sharp suit automatically gives clients a feeling of deep trust and respect for the business.", type: "B" },
            { text: "A formal dress code creates a strict psychological boundary between relaxing at home and working hard.", type: "B" },
            { text: "TRAP: Working from a computer in a coffee shop is becoming incredibly popular for young people.", type: "Trap" },
            { text: "TRAP: The fashion industry creates a massive amount of pollution when making cheap t-shirts.", type: "Trap" }
        ]
    },
    {
        prompt: "Computer programming (coding) should be a mandatory subject for all primary school children. To what extent do you agree or disagree?",
        bucketA_label: "Agree (Mandatory Coding)",
        bucketB_label: "Disagree (Not Mandatory)",
        arguments: [
            { text: "Understanding software is exactly as important as reading and writing in the modern digital economy.", type: "A" },
            { text: "Learning to write code naturally teaches young children incredible logic and complex problem-solving skills.", type: "A" },
            { text: "Adding coding to the timetable means children will spend less time exercising outside or learning art.", type: "B" },
            { text: "Technology changes so incredibly fast that the coding languages taught today will be totally useless in ten years.", type: "B" },
            { text: "TRAP: Playing violent video games makes young boys act very aggressively toward their friends.", type: "Trap" },
            { text: "TRAP: Mobile phones have very small screens that can cause terrible headaches if used too long.", type: "Trap" }
        ]
    },
    {
        prompt: "Traditional festivals and national holidays are losing their original meaning and are now just an excuse to buy things. To what extent do you agree or disagree?",
        bucketA_label: "Agree (They are Ruined)",
        bucketB_label: "Disagree (They still have Meaning)",
        arguments: [
            { text: "Supermarkets completely ignore the religious history and simply use the holiday to sell expensive plastic decorations.", type: "A" },
            { text: "People feel terrible financial pressure to buy massive gifts instead of quietly reflecting on the culture.", type: "A" },
            { text: "These events are still the only time during the year when busy modern families finally gather to eat together.", type: "B" },
            { text: "Local communities still take great pride in wearing traditional clothing and cooking ancient recipes.", type: "B" },
            { text: "TRAP: International tourism brings millions of dollars into small villages during the summer.", type: "Trap" },
            { text: "TRAP: Shopping on the internet is much faster than walking to the center of the city.", type: "Trap" }
        ]
    },
    {
        prompt: "To improve public health, governments should restrict the amount of sugar allowed in manufactured food. Do you agree or disagree?",
        bucketA_label: "Agree (Restrict Sugar)",
        bucketB_label: "Disagree (Do Not Restrict)",
        arguments: [
            { text: "It forces lazy food companies to finally invent healthier recipes instead of pumping cheap syrup into bread.", type: "A" },
            { text: "It will drastically lower the number of heart attacks, saving the public hospital system millions of dollars.", type: "A" },
            { text: "Adults must have the absolute human freedom to choose exactly what they want to eat and drink.", type: "B" },
            { text: "It would destroy the chocolate and soda industries, causing thousands of factory workers to lose their jobs.", type: "B" },
            { text: "TRAP: Growing fresh vegetables in a home garden is a wonderful hobby for elderly people.", type: "Trap" },
            { text: "TRAP: Running on a treadmill for thirty minutes a day makes the human body very strong.", type: "Trap" }
        ]
    },
    {
        prompt: "Seeing violence on television news and in movies is the primary cause of violent crime in society. To what extent do you agree or disagree?",
        bucketA_label: "Agree (TV Causes Crime)",
        bucketB_label: "Disagree (Other Causes Better)",
        arguments: [
            { text: "Constantly seeing murders on screen makes human brains numb, making real blood seem completely normal.", type: "A" },
            { text: "Young teenagers often blindly copy the cool, aggressive behavior of their favorite action movie heroes.", type: "A" },
            { text: "The true root cause of robbery and gang violence is extreme poverty and a lack of decent local jobs.", type: "B" },
            { text: "Millions of peaceful people watch horror movies every weekend and never commit a single real crime.", type: "B" },
            { text: "TRAP: Going to the cinema is very expensive because popcorn and tickets cost a lot of money.", type: "Trap" },
            { text: "TRAP: Security cameras on the street are very helpful for police trying to catch a thief.", type: "Trap" }
        ]
    },
    {
        prompt: "Prisons should be highly uncomfortable places to punish criminals, rather than comfortable places focused on education. Do you agree or disagree?",
        bucketA_label: "Agree (Make Prisons Harsh)",
        bucketB_label: "Disagree (Focus on Education)",
        arguments: [
            { text: "A brutal, miserable experience guarantees that the criminal will be utterly terrified of ever breaking the law again.", type: "A" },
            { text: "It provides true mental peace and justice to the innocent victims who suffered from the crime.", type: "A" },
            { text: "If you treat prisoners like angry animals, they will act like violent animals when they are finally released.", type: "B" },
            { text: "Providing computers and degrees ensures they can find a legal job instead of returning to a street gang.", type: "B" },
            { text: "TRAP: Many innocent people suffer from terrible anxiety when walking alone at night.", type: "Trap" },
            { text: "TRAP: Teachers working in high schools deserve to be paid a much higher national salary.", type: "Trap" }
        ]
    },
    {
        prompt: "It is better to be self-employed and run your own business than to work for a large company. Discuss both views.",
        bucketA_label: "Self-Employed is Better",
        bucketB_label: "Company Work is Better",
        arguments: [
            { text: "You have the absolute freedom to choose your own hours and take a holiday whenever you want.", type: "A" },
            { text: "If your creative ideas are successful, you get to keep all the profits instead of giving them to a boss.", type: "A" },
            { text: "Working for a huge corporation guarantees a perfectly safe, stable salary at the end of every month.", type: "B" },
            { text: "The company pays for expensive health insurance and provides a safe pension for when you get old.", type: "B" },
            { text: "TRAP: Buying products from local farmers is much better for the environmental ecosystem.", type: "Trap" },
            { text: "TRAP: Using a computer to design a website is a very popular hobby for young students.", type: "Trap" }
        ]
    },
    {
        prompt: "The government should force large factories and businesses to move out of the city center and into the countryside. Do the advantages outweigh the disadvantages?",
        bucketA_label: "Advantages (Move Factories)",
        bucketB_label: "Disadvantages (Keep Factories)",
        arguments: [
            { text: "It immediately removes thick, toxic smoke and heavy truck noise from the crowded city streets.", type: "A" },
            { text: "It brings thousands of excellent new jobs to poor rural villages that desperately need money.", type: "A" },
            { text: "Building giant industrial warehouses will completely destroy beautiful green fields and natural animal habitats.", type: "B" },
            { text: "City workers will be forced to drive two hours into the country every day, creating massive new traffic jams.", type: "B" },
            { text: "TRAP: Historic castles in the center of town attract millions of rich tourists every summer.", type: "Trap" },
            { text: "TRAP: Buying organic vegetables from a farm is much healthier than eating fast food.", type: "Trap" }
        ]
    },
    {
        prompt: "In some cultures, old age is valued and respected, while in others, youth is considered more important. Discuss both views.",
        bucketA_label: "Valuing Old Age",
        bucketB_label: "Valuing Youth",
        arguments: [
            { text: "Elderly people have survived decades of hardship, giving them deep wisdom that books cannot teach.", type: "A" },
            { text: "Respecting grandparents creates a highly stable, traditional society where families stay tightly connected.", type: "A" },
            { text: "Young people possess incredible physical energy and the brave confidence needed to invent new technology.", type: "B" },
            { text: "Focusing on youth ensures the country is always looking forward to modern progress rather than the past.", type: "B" },
            { text: "TRAP: The government must build more hospitals to take care of sick people in the winter.", type: "Trap" },
            { text: "TRAP: Primary school children need to sleep for at least nine hours every single night.", type: "Trap" }
        ]
    },
    {
        prompt: "Museums should focus on entertaining people rather than just educating them. To what extent do you agree or disagree?",
        bucketA_label: "Agree (Focus on Entertainment)",
        bucketB_label: "Disagree (Focus on Education)",
        arguments: [
            { text: "Using fun virtual reality screens is the only way to keep young children from getting incredibly bored.", type: "A" },
            { text: "If the museum feels like a fun theme park, thousands more tourists will buy expensive entry tickets.", type: "A" },
            { text: "Turning a museum into a playground completely ruins the serious, quiet respect required for ancient history.", type: "B" },
            { text: "The sole fundamental purpose of a museum is to preserve pure academic facts, not to act like a cinema.", type: "B" },
            { text: "TRAP: Famous paintings by old artists are often stolen by very clever international thieves.", type: "Trap" },
            { text: "TRAP: Reading a long textbook is a very difficult task for students before an exam.", type: "Trap" }
        ]
    },
    {
        prompt: "It is better to learn a foreign language (like English) in a country where it is spoken, rather than in a classroom in your home country. Do you agree or disagree?",
        bucketA_label: "Learn Abroad",
        bucketB_label: "Learn at Home",
        arguments: [
            { text: "Living in London forces the student to use English to survive, making them fluent incredibly quickly.", type: "A" },
            { text: "Students learn the real, natural slang used by locals instead of boring, robotic textbook sentences.", type: "A" },
            { text: "Traveling abroad costs thousands of dollars in airplane tickets, making it impossible for poor students.", type: "B" },
            { text: "A local classroom provides a safe, quiet environment where a teacher can slowly explain complex grammar rules.", type: "B" },
            { text: "TRAP: Translation software on a mobile phone makes it very easy to read a foreign menu.", type: "Trap" },
            { text: "TRAP: Tourism is a massive global industry that provides jobs for millions of hotel workers.", type: "Trap" }
        ]
    },
    {
        prompt: "In many cities, shops and supermarkets are now open 24 hours a day. Is this a positive or negative development?",
        bucketA_label: "Positive Development",
        bucketB_label: "Negative Development",
        arguments: [
            { text: "It is incredibly convenient for hospital nurses and police officers who finish their work shifts at midnight.", type: "A" },
            { text: "Keeping the store open all night forces the company to hire more staff, which creates excellent local jobs.", type: "A" },
            { text: "Working in a bright shop at three in the morning completely destroys the human body's natural sleep cycle.", type: "B" },
            { text: "Leaving massive electric lights and heaters running all night is a terrible waste of environmental energy.", type: "B" },
            { text: "TRAP: Buying items online is often much cheaper because the website has no physical building.", type: "Trap" },
            { text: "TRAP: Eating fast food late at night is the leading cause of massive weight gain.", type: "Trap" }
        ]
    },
    {
        prompt: "Many young people are forced to do unpaid internships (working for free) to get experience before they can find a real job. Is this a positive or negative development?",
        bucketA_label: "Positive (Good Experience)",
        bucketB_label: "Negative (Unfair Exploitation)",
        arguments: [
            { text: "It gives university graduates the chance to learn vital, practical office skills that textbooks do not teach.", type: "A" },
            { text: "If the young person works incredibly hard for free, the boss will usually offer them a permanent contract.", type: "A" },
            { text: "It is deeply unfair because only rich kids can afford to live in a city without earning a daily salary.", type: "B" },
            { text: "Greedy companies use desperate students as free slaves to do boring work, taking jobs away from paid adults.", type: "B" },
            { text: "TRAP: Studying at a prestigious university in America costs hundreds of thousands of dollars.", type: "Trap" },
            { text: "TRAP: Working from a laptop in a coffee shop allows people to wear casual, comfortable clothes.", type: "Trap" }
        ]
    },
    // ==========================================
    // BATCH 8: FRESH IELTS TASK 2 TOPICS (35 Prompts)
    // ==========================================
    {
        prompt: "Young adults should be required to complete one year of compulsory national or community service after high school. To what extent do you agree or disagree?",
        bucketA_label: "Agree (Make it Compulsory)",
        bucketB_label: "Disagree (Keep it Voluntary)",
        arguments: [
            { text: "Working alongside peers from diverse backgrounds builds national unity and breaks down social divisions.", type: "A" },
            { text: "It teaches school leavers practical teamwork and civic responsibility before they enter adulthood.", type: "A" },
            { text: "Forcing young people to delay university or employment puts them at an unfair economic disadvantage.", type: "B" },
            { text: "Unmotivated conscripts often perform poorly and require costly supervision from full-time staff.", type: "B" },
            { text: "TRAP: Many high school students struggle to decide which university degree to apply for.", type: "Trap" },
            { text: "TRAP: Military spending takes up a large share of the national budget in several developed countries.", type: "Trap" }
        ]
    },
    {
        prompt: "Governments should provide a Universal Basic Income—a regular, unconditional cash payment—to every adult citizen. Do the advantages outweigh the disadvantages?",
        bucketA_label: "Advantages (Support UBI)",
        bucketB_label: "Disadvantages (Oppose UBI)",
        arguments: [
            { text: "A guaranteed income acts as a reliable safety net for workers displaced by automation and economic recessions.", type: "A" },
            { text: "It eliminates the massive administrative costs of verifying who qualifies for separate welfare benefits.", type: "A" },
            { text: "Paying every citizen regardless of wealth would require drastic tax hikes that could stall economic growth.", type: "B" },
            { text: "Receiving unconditional cash could reduce the incentive for people to take essential but demanding jobs.", type: "B" },
            { text: "TRAP: Inflation has caused the price of everyday groceries to rise sharply over the last few years.", type: "Trap" },
            { text: "TRAP: Many commercial banks are closing their local branches as customers move to mobile apps.", type: "Trap" }
        ]
    },
    {
        prompt: "Some educators believe boys and girls perform better in single-sex schools, while others argue mixed schools are better. Discuss both views.",
        bucketA_label: "Single-Sex Schools",
        bucketB_label: "Mixed Schools",
        arguments: [
            { text: "Removing opposite-sex social distractions allows teenagers to concentrate more deeply on their academic studies.", type: "A" },
            { text: "Girls in all-female classrooms often feel more confident participating in traditionally male-dominated STEM subjects.", type: "A" },
            { text: "Co-educational schools mirror real-world workplaces, teaching students to collaborate respectfully across genders.", type: "B" },
            { text: "Separating students by gender can reinforce outdated stereotypes and create social awkwardness later in life.", type: "B" },
            { text: "TRAP: Smaller class sizes allow teachers to give individual feedback to struggling students.", type: "Trap" },
            { text: "TRAP: Boarding schools are often very expensive and require children to live far from their families.", type: "Trap" }
        ]
    },
    {
        prompt: "Smartphones should be completely banned inside schools for the entire school day. To what extent do you agree or disagree?",
        bucketA_label: "Agree (Ban Phones)",
        bucketB_label: "Disagree (Allow Phones)",
        arguments: [
            { text: "Eliminating constant notifications significantly improves classroom attention spans and academic test scores.", type: "A" },
            { text: "A total ban reduces cyberbullying during lunch breaks and encourages face-to-face conversation among peers.", type: "A" },
            { text: "Phones are essential for parents to coordinate safe after-school pickups or contact children during emergencies.", type: "B" },
            { text: "Schools should teach students responsible digital habits rather than relying on strict bans that fail outside class.", type: "B" },
            { text: "TRAP: Smartphone manufacturers release expensive new models with upgraded cameras every single year.", type: "Trap" },
            { text: "TRAP: Blue light from digital screens can interfere with melatonin production late at night.", type: "Trap" }
        ]
    },
    {
        prompt: "Wealthy nations should provide poor countries with practical training and technology rather than direct financial aid. To what extent do you agree or disagree?",
        bucketA_label: "Agree (Give Training/Tech)",
        bucketB_label: "Disagree (Cash Aid Still Needed)",
        arguments: [
            { text: "Sharing agricultural and medical expertise builds long-term self-sufficiency instead of permanent dependency.", type: "A" },
            { text: "Equipment and educational programs are much harder for corrupt officials to divert than raw cash transfers.", type: "A" },
            { text: "During sudden famines or earthquakes, direct funding is needed immediately to buy emergency food and shelter.", type: "B" },
            { text: "Local governments understand their own urgent priorities better than foreign advisors and need flexible budgets.", type: "B" },
            { text: "TRAP: International charities rely heavily on volunteer doctors to staff clinics in remote regions.", type: "Trap" },
            { text: "TRAP: Global shipping delays have increased the cost of transporting raw materials across oceans.", type: "Trap" }
        ]
    },
    {
        prompt: "Children should be encouraged to play competitive sports rather than cooperative activities. To what extent do you agree or disagree?",
        bucketA_label: "Agree (Competitive Sports)",
        bucketB_label: "Disagree (Cooperative Activities)",
        arguments: [
            { text: "Competing to win builds resilience, teaching young people how to handle defeat gracefully and push their limits.", type: "A" },
            { text: "It prepares children for the competitive reality of university admissions and modern career markets.", type: "A" },
            { text: "Cooperative games teach inclusive teamwork and communication without making less athletic children feel humiliated.", type: "B" },
            { text: "Excessive focus on winning often creates unhealthy anxiety and encourages aggressive behavior on the field.", type: "B" },
            { text: "TRAP: Professional sports stadiums require massive amounts of electricity to power their floodlights.", type: "Trap" },
            { text: "TRAP: Drinking enough water during exercise is essential to prevent dehydration in hot weather.", type: "Trap" }
        ]
    },
    {
        prompt: "Self-driving (autonomous) vehicles will soon replace human drivers on public roads. Is this a positive or negative development?",
        bucketA_label: "Positive Development",
        bucketB_label: "Negative Development",
        arguments: [
            { text: "Removing human fatigue, speeding, and drunk driving could prevent the vast majority of fatal road accidents.", type: "A" },
            { text: "Autonomous cars grant independent mobility to elderly and visually impaired citizens who cannot legally drive.", type: "A" },
            { text: "Millions of taxi, bus, and delivery truck drivers risk losing their livelihoods once fleets become fully automated.", type: "B" },
            { text: "Software glitches or cyberattacks on connected vehicle networks could trigger catastrophic, multi-car pileups.", type: "B" },
            { text: "TRAP: Electric vehicle batteries require rare metals that are difficult and costly to mine.", type: "Trap" },
            { text: "TRAP: Passing a practical driving test requires months of supervised lessons in many countries.", type: "Trap" }
        ]
    },
    {
        prompt: "Governments should spend public money to save minority languages that are spoken by very few people. Do you agree or disagree?",
        bucketA_label: "Agree (Fund Preservation)",
        bucketB_label: "Disagree (Do Not Fund)",
        arguments: [
            { text: "Every endangered language preserves irreplaceable oral history, local ecological knowledge, and cultural identity.", type: "A" },
            { text: "State-funded bilingual schools help indigenous communities maintain pride and pass their heritage to younger generations.", type: "A" },
            { text: "Taxpayer funds are limited and should prioritize urgent public needs like hospitals and clean water infrastructure.", type: "B" },
            { text: "Languages naturally evolve or fade over time, and artificial subsidies rarely succeed if young people prefer global tongues.", type: "B" },
            { text: "TRAP: English borrows thousands of vocabulary words from ancient Latin, French, and Greek.", type: "Trap" },
            { text: "TRAP: Learning a musical instrument at a young age has been linked to stronger memory skills.", type: "Trap" }
        ]
    },
    {
        prompt: "In many countries, people are choosing to have children much later in life. What are the causes of this trend, and what effects does it have on society?",
        bucketA_label: "Causes of Delaying",
        bucketB_label: "Effects on Society",
        arguments: [
            { text: "Skyrocketing housing prices and unstable early-career wages force couples to wait until they achieve financial security.", type: "A" },
            { text: "Expanded access to higher education encourages both men and women to establish their careers before starting families.", type: "A" },
            { text: "Older parents often bring greater emotional maturity and financial stability to raising their children.", type: "B" },
            { text: "Lower overall birth rates accelerate population aging, shrinking the future workforce needed to fund pensions.", type: "B" },
            { text: "TRAP: Maternity wards in rural hospitals often face a shortage of specialized medical equipment.", type: "Trap" },
            { text: "TRAP: Childcare centers must follow strict safety regulations regarding staff-to-child ratios.", type: "Trap" }
        ]
    },
    {
        prompt: "Many modern electronic products are deliberately designed to break or become outdated quickly so consumers must buy replacements. What problems does this cause, and how can it be solved?",
        bucketA_label: "Problems Caused",
        bucketB_label: "Solutions to the Problem",
        arguments: [
            { text: "Short product lifespans generate mountains of toxic electronic waste that contaminate soil and groundwater.", type: "A" },
            { text: "Constant forced upgrades drain household budgets, disproportionately hurting low-income families.", type: "A" },
            { text: "Governments should pass 'right-to-repair' laws requiring manufacturers to sell affordable spare parts and batteries.", type: "B" },
            { text: "Mandatory durability labels and longer minimum warranties would reward companies that build lasting devices.", type: "B" },
            { text: "TRAP: Cloud storage services allow users to back up thousands of personal photographs online.", type: "Trap" },
            { text: "TRAP: Shopping malls are increasingly adding restaurants and cinemas to attract weekend visitors.", type: "Trap" }
        ]
    },
    {
        prompt: "Voting in national elections should be compulsory for all adult citizens. To what extent do you agree or disagree?",
        bucketA_label: "Agree (Compulsory Voting)",
        bucketB_label: "Disagree (Voluntary Voting)",
        arguments: [
            { text: "Near-universal turnout ensures that elected governments truly represent the entire population, not just vocal minorities.", type: "A" },
            { text: "When every citizen votes, political parties must appeal to the moderate center rather than extreme fringes.", type: "A" },
            { text: "In a free democracy, citizens should hold the right to abstain if they distrust every candidate on the ballot.", type: "B" },
            { text: "Forcing disengaged people to the polls leads to random, uninformed votes that distort election outcomes.", type: "B" },
            { text: "TRAP: Political campaigns spend millions of dollars on television commercials before an election.", type: "Trap" },
            { text: "TRAP: Parliament buildings in many capital cities are popular tourist attractions for history lovers.", type: "Trap" }
        ]
    },
    {
        prompt: "Lab-grown (cultured) meat produced in facilities could soon replace traditional livestock farming. Is this a positive or negative development?",
        bucketA_label: "Positive Development",
        bucketB_label: "Negative Development",
        arguments: [
            { text: "Growing meat from animal cells drastically slashes methane emissions, land clearing, and freshwater consumption.", type: "A" },
            { text: "It eliminates the ethical suffering of factory farming while allowing consumers to keep enjoying real meat.", type: "A" },
            { text: "Widespread adoption could devastate rural economies and eliminate millions of traditional ranching livelihoods.", type: "B" },
            { text: "High energy demands for industrial bioreactors and consumer skepticism over artificial food remain major hurdles.", type: "B" },
            { text: "TRAP: Cooking meat at extremely high temperatures can alter its flavor and texture.", type: "Trap" },
            { text: "TRAP: Organic farmers avoid using synthetic chemical fertilizers on their vegetable crops.", type: "Trap" }
        ]
    },
    {
        prompt: "Vocational training and apprenticeships are more valuable to modern economies than traditional academic university degrees. To what extent do you agree or disagree?",
        bucketA_label: "Agree (Vocational is Better)",
        bucketB_label: "Disagree (Academic is Essential)",
        arguments: [
            { text: "Skilled trades such as electricians, plumbers, and technicians face severe labor shortages and offer immediate employment.", type: "A" },
            { text: "Apprenticeships allow young people to earn wages while learning practical skills without accumulating massive student debt.", type: "A" },
            { text: "Traditional degrees are irreplaceable for training doctors, scientists, and researchers who drive long-term innovation.", type: "B" },
            { text: "Academic education develops broad critical thinking and adaptability that help workers pivot as industries evolve.", type: "B" },
            { text: "TRAP: University campuses often feature large sports facilities and student union clubs.", type: "Trap" },
            { text: "TRAP: Many employers prefer job candidates who can speak more than one foreign language.", type: "Trap" }
        ]
    },
    {
        prompt: "Noise pollution in modern cities has reached harmful levels. What are the main causes of this problem, and what measures can be taken to reduce it?",
        bucketA_label: "Causes of Urban Noise",
        bucketB_label: "Solutions to Reduce It",
        arguments: [
            { text: "Constant highway traffic, sirens, and low-flying commercial aircraft create relentless background roar day and night.", type: "A" },
            { text: "High-density urban redevelopment brings heavy construction machinery directly next to residential apartments.", type: "A" },
            { text: "Transitioning to electric buses and installing sound-absorbing asphalt can dramatically quiet major roads.", type: "B" },
            { text: "Councils should enforce strict nighttime construction curfews and plant dense tree barriers along urban highways.", type: "B" },
            { text: "TRAP: Listening to loud music through headphones can gradually damage a person's hearing.", type: "Trap" },
            { text: "TRAP: Streetlights in major cities are increasingly being upgraded to energy-saving LED bulbs.", type: "Trap" }
        ]
    },
    {
        prompt: "Internet users should be required to use their real identities rather than anonymous usernames on social media platforms. To what extent do you agree or disagree?",
        bucketA_label: "Agree (Require Real Names)",
        bucketB_label: "Disagree (Protect Anonymity)",
        arguments: [
            { text: "Linking accounts to real identities holds users accountable, sharply reducing online harassment, scams, and hate speech.", type: "A" },
            { text: "Verification eliminates automated bot accounts designed to spread political misinformation during elections.", type: "A" },
            { text: "Anonymity protects whistleblowers, activists, and vulnerable individuals living under repressive regimes from retaliation.", type: "B" },
            { text: "Storing government IDs on private tech servers creates massive cybersecurity risks if databases are hacked.", type: "B" },
            { text: "TRAP: Short-form video platforms have dramatically shortened the average length of online entertainment.", type: "Trap" },
            { text: "TRAP: High-speed fiber internet is still unavailable in many remote mountainous villages.", type: "Trap" }
        ]
    },
    {
        prompt: "Private fee-paying schools create unfair social inequality and should be abolished. To what extent do you agree or disagree?",
        bucketA_label: "Agree (Abolish Private Schools)",
        bucketB_label: "Disagree (Keep Private Schools)",
        arguments: [
            { text: "Eliminating private schools would force wealthy families to invest their political support in improving public education for everyone.", type: "A" },
            { text: "It removes an unfair advantage where elite alumni networks lock working-class students out of top universities and careers.", type: "A" },
            { text: "Private schools save taxpayers billions by educating millions of students without relying on public budgets.", type: "B" },
            { text: "Parents should have the personal freedom to spend their after-tax income on specialized schooling for their children.", type: "B" },
            { text: "TRAP: School buses are statistically one of the safest forms of road transport for children.", type: "Trap" },
            { text: "TRAP: Standardized reading tests are used globally to compare literacy rates between countries.", type: "Trap" }
        ]
    },
    {
        prompt: "Scientists are developing genetic technology to bring back extinct animals such as the woolly mammoth. Should this research be pursued, or should efforts focus solely on living endangered species?",
        bucketA_label: "Support De-Extinction",
        bucketB_label: "Focus on Living Species",
        arguments: [
            { text: "Reintroducing lost megafauna could help restore degraded Arctic grasslands and slow permafrost thawing.", type: "A" },
            { text: "The genetic tools developed for de-extinction can also boost genetic diversity in critically endangered living animals.", type: "A" },
            { text: "Funding resurrection projects diverts scarce conservation budgets away from protecting habitats that still exist today.", type: "B" },
            { text: "Revived species may struggle to survive in modern climates or unpredictably disrupt current ecosystems.", type: "B" },
            { text: "TRAP: Dinosaur fossils are frequently displayed in natural history museums around the world.", type: "Trap" },
            { text: "TRAP: Illegal ivory poaching remains a serious threat to African elephant populations.", type: "Trap" }
        ]
    },
    {
        prompt: "People today are sleeping far less than previous generations. What are the causes of chronic sleep deprivation, and what effects does it have?",
        bucketA_label: "Causes of Sleep Loss",
        bucketB_label: "Effects of Sleep Loss",
        arguments: [
            { text: "Late-night smartphone scrolling and bright artificial lighting delay the brain's natural release of sleep hormones.", type: "A" },
            { text: "Long urban commutes and cultures of constant overtime leave working adults with too few hours for rest.", type: "A" },
            { text: "Chronic exhaustion impairs concentration and reaction times, increasing the risk of workplace and highway accidents.", type: "B" },
            { text: "Long-term sleep deficits weaken immune function and significantly raise rates of heart disease and depression.", type: "B" },
            { text: "TRAP: Memory foam mattresses have become a multi-billion-dollar industry over the past decade.", type: "Trap" },
            { text: "TRAP: Coffee beans are primarily grown in tropical highland regions near the equator.", type: "Trap" }
        ]
    },
    {
        prompt: "More consumers are buying second-hand clothing and furniture instead of brand-new goods. Is this a positive or negative development?",
        bucketA_label: "Positive Development",
        bucketB_label: "Negative Development",
        arguments: [
            { text: "Reusing durable goods dramatically reduces landfill waste and cuts the carbon emissions of manufacturing new products.", type: "A" },
            { text: "Thrift markets allow budget-conscious households to afford higher-quality items at a fraction of retail prices.", type: "A" },
            { text: "A sharp drop in demand for new goods could slow retail sales and reduce jobs in design and manufacturing.", type: "B" },
            { text: "Rising popularity among affluent shoppers has driven up second-hand prices, pricing out low-income buyers.", type: "B" },
            { text: "TRAP: Vintage collectible items often sell for high prices at international auction houses.", type: "Trap" },
            { text: "TRAP: Cotton farming requires large amounts of freshwater in arid agricultural regions.", type: "Trap" }
        ]
    },
    {
        prompt: "Companies are increasingly using artificial intelligence algorithms to screen resumes and select job candidates. Do the advantages outweigh the disadvantages?",
        bucketA_label: "Advantages (Use AI Hiring)",
        bucketB_label: "Disadvantages (Keep Human Review)",
        arguments: [
            { text: "Automated screening can process thousands of applications in minutes, drastically lowering recruitment costs and delays.", type: "A" },
            { text: "Well-designed algorithms can evaluate objective qualifications consistently without suffering from human fatigue.", type: "A" },
            { text: "AI trained on historical company data can unintentionally reproduce past gender or racial hiring biases.", type: "B" },
            { text: "Rigid keyword filters often reject talented candidates with unconventional career paths or creative resumes.", type: "B" },
            { text: "TRAP: Video conferencing software allows companies to interview overseas applicants remotely.", type: "Trap" },
            { text: "TRAP: Writing a clear cover letter helps applicants explain their motivation for applying.", type: "Trap" }
        ]
    },
    {
        prompt: "Social media influencers are now more effective at advertising products than traditional television and print media. To what extent do you agree or disagree?",
        bucketA_label: "Agree (Influencers are Better)",
        bucketB_label: "Disagree (Traditional Media Better)",
        arguments: [
            { text: "Followers view influencers as relatable peers, making their personal recommendations feel far more trustworthy than commercials.", type: "A" },
            { text: "Brands can target hyper-specific niche audiences—such as runners or bakers—without wasting money on uninterested viewers.", type: "A" },
            { text: "Traditional television still reaches massive, multi-generational audiences simultaneously during major live broadcasts.", type: "B" },
            { text: "Public scandals involving individual influencers can instantly damage a sponsoring brand's reputation.", type: "B" },
            { text: "TRAP: Many teenagers spend several hours a day editing short videos on their smartphones.", type: "Trap" },
            { text: "TRAP: Local newspapers have struggled to maintain print subscribers since the early 2000s.", type: "Trap" }
        ]
    },
    {
        prompt: "Cities should charge drivers a daily congestion fee to enter busy downtown areas. Do the advantages outweigh the disadvantages?",
        bucketA_label: "Advantages (Charge Fee)",
        bucketB_label: "Disadvantages (Oppose Fee)",
        arguments: [
            { text: "Charging peak-hour tolls immediately cuts gridlock, speeding up buses and emergency ambulances across the center.", type: "A" },
            { text: "Fee revenue provides a dedicated funding stream to expand subways, bike lanes, and electric bus fleets.", type: "A" },
            { text: "Flat daily charges act as a regressive tax that unfairly burdens suburban workers who have no transit options.", type: "B" },
            { text: "Drivers may simply divert onto quiet residential side streets outside the toll zone, shifting traffic elsewhere.", type: "B" },
            { text: "TRAP: Underground parking garages are very expensive to construct in historic city districts.", type: "Trap" },
            { text: "TRAP: Car insurance premiums are typically much higher for newly licensed teenage drivers.", type: "Trap" }
        ]
    },
    {
        prompt: "Genetic editing of human embryos should be permitted to prevent serious inherited diseases. To what extent do you agree or disagree?",
        bucketA_label: "Agree (Permit Medical Editing)",
        bucketB_label: "Disagree (Ban Embryo Editing)",
        arguments: [
            { text: "Correcting faulty genes before birth could permanently eradicate devastating hereditary conditions like cystic fibrosis.", type: "A" },
            { text: "Preventing lifelong chronic illnesses would spare families immense suffering and reduce long-term hospital costs.", type: "A" },
            { text: "Altering human DNA risks creating unintended genetic mutations that would be passed down to future generations.", type: "B" },
            { text: "Legalizing medical editing could open a slippery slope toward wealthy parents paying for 'designer' intelligence or appearance.", type: "B" },
            { text: "TRAP: DNA testing kits have become popular gifts for people curious about their family ancestry.", type: "Trap" },
            { text: "TRAP: Modern vaccines have successfully eliminated smallpox across the entire globe.", type: "Trap" }
        ]
    },
    {
        prompt: "Some countries offer 'digital nomad' visas to attract foreign remote workers. What are the advantages and disadvantages of this policy for host cities?",
        bucketA_label: "Advantages for Host Cities",
        bucketB_label: "Disadvantages for Host Cities",
        arguments: [
            { text: "High-earning remote workers spend foreign income in local cafes, coworking spaces, and apartments year-round.", type: "A" },
            { text: "An influx of international tech professionals can stimulate local startups and cross-cultural knowledge exchange.", type: "A" },
            { text: "Foreigners earning overseas salaries drive up neighborhood rents, pricing long-term local residents out of their homes.", type: "B" },
            { text: "Many remote workers use public roads and parks without paying the same local income taxes as permanent citizens.", type: "B" },
            { text: "TRAP: Working across different international time zones requires careful calendar scheduling.", type: "Trap" },
            { text: "TRAP: Budget airlines often charge extra fees for passengers carrying large checked suitcases.", type: "Trap" }
        ]
    },
    {
        prompt: "Printed paper textbooks in schools should be completely replaced by digital tablets and e-books. Do the advantages outweigh the disadvantages?",
        bucketA_label: "Advantages (Go Digital)",
        bucketB_label: "Disadvantages (Keep Paper)",
        arguments: [
            { text: "Digital books can be updated instantly with new scientific discoveries without reprinting millions of paper pages.", type: "A" },
            { text: "Interactive diagrams, audio clips, and lighter backpacks make learning more engaging and physically comfortable.", type: "A" },
            { text: "Tablets are expensive to replace when dropped and create digital inequality if poor students lack home Wi-Fi.", type: "B" },
            { text: "Studies consistently show students retain deeper reading comprehension on paper without pop-up notifications.", type: "B" },
            { text: "TRAP: Paper mills use large amounts of water during the wood-pulping process.", type: "Trap" },
            { text: "TRAP: School lockers help students store their sports uniforms safely during the day.", type: "Trap" }
        ]
    },
    {
        prompt: "Governments should introduce a heavy environmental tax on meat and dairy products to combat climate change. Do you agree or disagree?",
        bucketA_label: "Agree (Tax Meat/Dairy)",
        bucketB_label: "Disagree (Do Not Tax)",
        arguments: [
            { text: "Higher retail prices would nudge consumers toward lower-emission plant proteins, cutting agricultural greenhouse gases.", type: "A" },
            { text: "Tax revenue could directly fund reforestation projects or subsidize affordable plant-based staples.", type: "A" },
            { text: "Taxing everyday dietary staples would raise grocery bills sharply for low-income families already facing inflation.", type: "B" },
            { text: "A domestic tax could bankrupt local livestock farmers while consumers simply switch to cheaper imported meat.", type: "B" },
            { text: "TRAP: Dairy products like yogurt and cheese are major sources of dietary calcium.", type: "Trap" },
            { text: "TRAP: Industrial fishing fleets have depleted tuna stocks in several major ocean basins.", type: "Trap" }
        ]
    },
    {
        prompt: "Some people believe that long summer school holidays harm student learning and should be shortened into smaller breaks throughout the year. Do you agree or disagree?",
        bucketA_label: "Agree (Shorter, Frequent Breaks)",
        bucketB_label: "Disagree (Keep Long Summer)",
        arguments: [
            { text: "Shorter breaks prevent 'summer learning loss,' reducing the weeks teachers waste re-teaching forgotten material each autumn.", type: "A" },
            { text: "Spreading holidays evenly across the year prevents student and teacher burnout during long winter terms.", type: "A" },
            { text: "An extended summer break gives families time for travel and lets older teenagers earn money at seasonal jobs.", type: "B" },
            { text: "Keeping school buildings open during peak summer heatwaves would drastically increase air-conditioning costs.", type: "B" },
            { text: "TRAP: Summer camps often teach children outdoor skills like canoeing and archery.", type: "Trap" },
            { text: "TRAP: School terms in the Southern Hemisphere begin in late January rather than September.", type: "Trap" }
        ]
    },
    {
        prompt: "Large portions of rural farmland should be returned to wild nature ('rewilded') to restore biodiversity, even if it reduces domestic food production. To what extent do you agree or disagree?",
        bucketA_label: "Agree (Rewild Land)",
        bucketB_label: "Disagree (Keep Farmland)",
        arguments: [
            { text: "Restoring native forests and wetlands captures carbon naturally and provides vital corridors for threatened wildlife.", type: "A" },
            { text: "Rewilded river basins act as natural sponges that dramatically reduce severe downstream flooding in nearby towns.", type: "A" },
            { text: "Shrinking domestic food output forces nations to import more groceries, undermining national food security.", type: "B" },
            { text: "Converting working farms into wilderness threatens rural livelihoods and centuries-old agricultural communities.", type: "B" },
            { text: "TRAP: Modern tractors increasingly use GPS satellites to plant seeds in perfectly straight rows.", type: "Trap" },
            { text: "TRAP: National parks charge small entry fees to help maintain hiking trails and campsites.", type: "Trap" }
        ]
    },
    {
        prompt: "Vertical indoor farms in cities can solve future global food shortages better than traditional outdoor agriculture. To what extent do you agree or disagree?",
        bucketA_label: "Agree (Vertical Farming)",
        bucketB_label: "Disagree (Traditional Farming)",
        arguments: [
            { text: "Stacked indoor farms use up to ninety percent less water and grow crops year-round regardless of droughts or storms.", type: "A" },
            { text: "Producing greens right inside cities slashes transport emissions and keeps produce fresher on store shelves.", type: "A" },
            { text: "Artificial LED lighting and climate control consume enormous electricity, making indoor produce far too costly.", type: "B" },
            { text: "Vertical farms work well for lettuce and herbs, but cannot economically grow calorie-dense staples like wheat or rice.", type: "B" },
            { text: "TRAP: Rooftop gardens help insulate city apartment buildings during hot summer afternoons.", type: "Trap" },
            { text: "TRAP: Honeybees are essential pollinators for many orchard fruits such as apples and almonds.", type: "Trap" }
        ]
    },
    {
        prompt: "Severe crimes should be punished with the death penalty (capital punishment) rather than life imprisonment. Discuss both views.",
        bucketA_label: "Support Death Penalty",
        bucketB_label: "Support Life Imprisonment",
        arguments: [
            { text: "Supporters argue that the most heinous crimes deserve an equally ultimate punishment to deliver closure to victims' families.", type: "A" },
            { text: "Executing repeat violent offenders permanently guarantees they can never escape or harm another person.", type: "A" },
            { text: "Justice systems inevitably make mistakes, and an execution can never be reversed if new DNA evidence proves innocence.", type: "B" },
            { text: "Long-term studies show no reliable evidence that capital punishment deters violent crime more than life sentences.", type: "B" },
            { text: "TRAP: Forensic scientists use fingerprint analysis to link suspects to physical crime scenes.", type: "Trap" },
            { text: "TRAP: Jury members are randomly selected from local voter registries to hear criminal trials.", type: "Trap" }
        ]
    },
    {
        prompt: "Mental health education and counseling should be given the same funding and priority in schools as physical health and academic subjects. Do you agree or disagree?",
        bucketA_label: "Agree (Equal Priority)",
        bucketB_label: "Disagree (Keep Separate)",
        arguments: [
            { text: "Teaching coping strategies early reduces rising rates of adolescent anxiety and helps students focus better in class.", type: "A" },
            { text: "On-site counselors identify struggling teenagers before minor emotional stress escalates into lifelong disorders.", type: "A" },
            { text: "Teachers are trained educators rather than clinical psychologists and should not be burdened with medical duties.", type: "B" },
            { text: "Redirecting tight school budgets toward counseling could reduce funding for essential science labs and textbooks.", type: "B" },
            { text: "TRAP: Regular aerobic exercise releases endorphins that improve a person's mood.", type: "Trap" },
            { text: "TRAP: University psychology degrees are among the most popular undergraduate programs worldwide.", type: "Trap" }
        ]
    },
    {
        prompt: "Crowdfunding websites allow ordinary people to fund new businesses, art projects, and medical bills directly. Is this a positive or negative development?",
        bucketA_label: "Positive Development",
        bucketB_label: "Negative Development",
        arguments: [
            { text: "It democratizes innovation by letting creative entrepreneurs bypass conservative banks that reject risky new ideas.", type: "A" },
            { text: "Online campaigns allow communities worldwide to rally quickly and fund urgent charitable or disaster-relief causes.", type: "A" },
            { text: "Weak oversight leaves everyday backers vulnerable to fraudulent campaigns or projects that fail to deliver promised goods.", type: "B" },
            { text: "Relying on viral popularity to pay medical bills unfairly favors photogenic stories over equally needy patients.", type: "B" },
            { text: "TRAP: Credit unions often offer lower personal loan interest rates than large commercial banks.", type: "Trap" },
            { text: "TRAP: Small business owners must file detailed annual tax returns with the government.", type: "Trap" }
        ]
    },
    {
        prompt: "Police forces are increasingly using aerial drones to monitor public events and assist in investigations. Do the advantages outweigh the disadvantages?",
        bucketA_label: "Advantages (Use Drones)",
        bucketB_label: "Disadvantages (Restrict Drones)",
        arguments: [
            { text: "Thermal-imaging drones can locate missing hikers or fleeing suspects far faster and more cheaply than helicopters.", type: "A" },
            { text: "Aerial cameras let officers assess hazardous emergencies—such as fires or armed standoffs—without risking lives.", type: "A" },
            { text: "Widespread overhead surveillance chills peaceful public protest and invades the privacy of residential backyards.", type: "B" },
            { text: "Malfunctioning drones flying over dense crowds pose physical safety hazards and risks of mid-air collisions.", type: "B" },
            { text: "TRAP: Commercial delivery companies are testing small drones to drop packages at suburban homes.", type: "Trap" },
            { text: "TRAP: Amateur photographers use camera drones to film dramatic coastal landscapes.", type: "Trap" }
        ]
    },
    {
        prompt: "Young people today are more interested in global social causes than in their own local communities. Is this a positive or negative development?",
        bucketA_label: "Positive Development",
        bucketB_label: "Negative Development",
        arguments: [
            { text: "Borderless activism builds international solidarity needed to tackle global threats like climate change and human trafficking.", type: "A" },
            { text: "Connecting with peers worldwide broadens young citizens' empathy beyond narrow national self-interest.", type: "A" },
            { text: "Focusing exclusively on distant online campaigns can leave local food banks, parks, and town councils short of volunteers.", type: "B" },
            { text: "Online global activism often stops at sharing hashtags rather than producing tangible, hands-on improvements.", type: "B" },
            { text: "TRAP: International non-profit organizations employ thousands of full-time logistics coordinators.", type: "Trap" },
            { text: "TRAP: Local town halls often host weekend farmers' markets for nearby residents.", type: "Trap" }
        ]
    },
    {
        prompt: "Governments should prioritize building high-speed intercity rail networks rather than expanding regional airports. To what extent do you agree or disagree?",
        bucketA_label: "Agree (Build High-Speed Rail)",
        bucketB_label: "Disagree (Expand Airports)",
        arguments: [
            { text: "Electric bullet trains produce a fraction of the carbon emissions per passenger compared to short-haul jet flights.", type: "A" },
            { text: "City-center train stations eliminate long airport commutes and security queues, making mid-distance trips faster overall.", type: "A" },
            { text: "Laying high-speed track across mountains and dense suburbs costs far more per kilometer than upgrading a runway.", type: "B" },
            { text: "Regional airports are irreplaceable for connecting remote islands or spanning vast continents where rail is impractical.", type: "B" },
            { text: "TRAP: Duty-free shops inside international terminals generate substantial revenue for airport operators.", type: "Trap" },
            { text: "TRAP: Freight trains carry heavy bulk goods like coal, grain, and steel across long distances.", type: "Trap" }
        ]
    },
    // ==========================================
    // BATCH 9: MODERN & GLOBAL IELTS TOPICS (35 Prompts)
    // ==========================================
    {
        prompt: "Social media platforms should be legally banned for anyone under the age of 16. To what extent do you agree or disagree?",
        bucketA_label: "Agree (Ban Under 16)",
        bucketB_label: "Disagree (Allow With Limits)",
        arguments: [
            { text: "Shielding developing brains from addictive algorithms significantly lowers rates of teenage anxiety and sleep loss.", type: "A" },
            { text: "A strict age limit protects vulnerable minors from online predators, cyberbullying, and harmful beauty standards.", type: "A" },
            { text: "Tech-savvy teenagers will easily bypass age checks using fake birthdates or virtual private networks.", type: "B" },
            { text: "A blanket ban cuts off marginalized youths from supportive online communities and educational peer groups.", type: "B" },
            { text: "TRAP: Many major technology companies earn billions of dollars by selling targeted digital advertisements.", type: "Trap" },
            { text: "TRAP: High school students often use online encyclopedias to research their history essays.", type: "Trap" }
        ]
    },
    {
        prompt: "Short-term holiday rentals (such as Airbnb) have become popular in major cities. Do the advantages outweigh the disadvantages?",
        bucketA_label: "Advantages (Support Rentals)",
        bucketB_label: "Disadvantages (Restrict Rentals)",
        arguments: [
            { text: "Homeowners can earn vital supplementary income by renting out spare rooms to visiting travelers.", type: "A" },
            { text: "Tourists staying in residential neighborhoods spend money in local bakeries and cafes outside central hotel zones.", type: "A" },
            { text: "Investors converting long-term apartments into holiday flats shrink housing supply and drive up local rents.", type: "B" },
            { text: "Constant turnover of noisy vacationers disrupts quiet apartment buildings and erodes neighborhood trust.", type: "B" },
            { text: "TRAP: Five-star luxury hotels often include indoor swimming pools and twenty-four-hour room service.", type: "Trap" },
            { text: "TRAP: Many international travelers book their airline tickets months in advance to secure lower fares.", type: "Trap" }
        ]
    },
    {
        prompt: "Commercial space tourism for wealthy passengers is expanding rapidly. Is this a positive or negative development?",
        bucketA_label: "Positive Development",
        bucketB_label: "Negative Development",
        arguments: [
            { text: "Private ticket revenue funds reusable rocket engineering, eventually lowering launch costs for scientific satellites.", type: "A" },
            { text: "Commercial competition accelerates aerospace innovation far faster than slow, bureaucratic government agencies.", type: "A" },
            { text: "Frequent recreational rocket launches inject black carbon directly into the upper atmosphere, worsening climate change.", type: "B" },
            { text: "Spending fortunes on brief zero-gravity joyrides highlights extreme global wealth inequality.", type: "B" },
            { text: "TRAP: The Moon's gravitational pull is the primary cause of daily ocean tides on Earth.", type: "Trap" },
            { text: "TRAP: Commercial cruise ships carry thousands of holidaymakers across the Mediterranean every summer.", type: "Trap" }
        ]
    },
    {
        prompt: "More workers are earning a living through the 'gig economy' (such as delivery apps and freelance platforms) instead of permanent jobs. Do the advantages outweigh the disadvantages?",
        bucketA_label: "Advantages (Gig Work)",
        bucketB_label: "Disadvantages (Permanent Jobs)",
        arguments: [
            { text: "Independent contractors enjoy complete flexibility to choose their own hours around studies or family care.", type: "A" },
            { text: "Digital platforms lower barriers to entry, allowing unemployed workers to start earning cash immediately.", type: "A" },
            { text: "Gig workers typically lack paid sick leave, employer pensions, and legal protection against sudden deactivation.", type: "B" },
            { text: "Unpredictable daily earnings make it nearly impossible for freelancers to qualify for home mortgages.", type: "B" },
            { text: "TRAP: Smartphone GPS navigation apps help drivers avoid congested streets during rush hour.", type: "Trap" },
            { text: "TRAP: Many traditional factories use robotic arms to weld heavy car frames together.", type: "Trap" }
        ]
    },
    {
        prompt: "Artificial intelligence is increasingly being used by hospitals to diagnose diseases from medical scans. Is this a positive or negative development?",
        bucketA_label: "Positive Development",
        bucketB_label: "Negative Development",
        arguments: [
            { text: "Machine learning algorithms can detect microscopic tumors in X-rays faster and more accurately than tired radiologists.", type: "A" },
            { text: "Automated screening helps understaffed rural clinics deliver rapid diagnostics without waiting weeks for specialists.", type: "A" },
            { text: "Over-reliance on software could erode junior doctors' diagnostic skills and create confusion when errors occur.", type: "B" },
            { text: "Training medical AI requires massive patient datasets, raising serious concerns over health data privacy.", type: "B" },
            { text: "TRAP: Medical school tuition has risen steadily in many Western universities over the past decade.", type: "Trap" },
            { text: "TRAP: Washing hands thoroughly with soap prevents the spread of common seasonal colds.", type: "Trap" }
        ]
    },
    {
        prompt: "Governments should adopt an 'opt-out' organ donation system, where every adult is automatically registered as a donor unless they formally refuse. Do you agree or disagree?",
        bucketA_label: "Agree (Opt-Out System)",
        bucketB_label: "Disagree (Keep Opt-In)",
        arguments: [
            { text: "Presumed consent dramatically expands the supply of life-saving organs, slashing hospital transplant waiting lists.", type: "A" },
            { text: "Most citizens support donation in principle but simply forget to fill out voluntary registration forms.", type: "A" },
            { text: "The state should never assume ownership over a citizen's body without their explicit, informed permission.", type: "B" },
            { text: "An automatic system may violate the deeply held religious or cultural beliefs of families who missed the opt-out process.", type: "B" },
            { text: "TRAP: Modern surgical theaters require sterile air filtration systems to prevent post-operative infections.", type: "Trap" },
            { text: "TRAP: Donating blood takes less than an hour and is regularly organized by local community centers.", type: "Trap" }
        ]
    },
    {
        prompt: "Schools should offer financial rewards or cash prizes to students who achieve high exam grades. To what extent do you agree or disagree?",
        bucketA_label: "Agree (Reward Grades)",
        bucketB_label: "Disagree (Do Not Pay)",
        arguments: [
            { text: "Tangible incentives can motivate disengaged teenagers from low-income backgrounds to take their studies seriously.", type: "A" },
            { text: "Linking effort to financial reward mirrors the real-world workplace, teaching students how performance pays off.", type: "A" },
            { text: "Paying for grades destroys genuine curiosity, teaching children to learn only when money is offered.", type: "B" },
            { text: "Cash prizes unfairly favor students with private tutors while encouraging widespread cheating on exams.", type: "B" },
            { text: "TRAP: Many university libraries stay open twenty-four hours a day during final exam week.", type: "Trap" },
            { text: "TRAP: Saving a small percentage of monthly pocket money teaches children basic budgeting.", type: "Trap" }
        ]
    },
    {
        prompt: "Deep-sea mining on the ocean floor should be permitted to extract rare minerals needed for electric car batteries. Do you agree or disagree?",
        bucketA_label: "Agree (Allow Mining)",
        bucketB_label: "Disagree (Ban Mining)",
        arguments: [
            { text: "Harvesting seabed nodules provides the cobalt and nickel required to transition away from fossil fuels.", type: "A" },
            { text: "Ocean-floor extraction could reduce destructive deforestation and human-rights abuses linked to land-based mines.", type: "A" },
            { text: "Heavy dredging machinery would permanently obliterate fragile deep-sea ecosystems before scientists even catalog them.", type: "B" },
            { text: "Underwater sediment plumes could drift for hundreds of kilometers, suffocating commercial fisheries and marine life.", type: "B" },
            { text: "TRAP: Electric cars have fewer moving engine parts than traditional petrol-powered vehicles.", type: "Trap" },
            { text: "TRAP: Coral reefs in shallow tropical waters are threatened by rising ocean temperatures.", type: "Trap" }
        ]
    },
    {
        prompt: "Competitive video gaming (e-sports) should be officially included in the Olympic Games. To what extent do you agree or disagree?",
        bucketA_label: "Agree (Include E-Sports)",
        bucketB_label: "Disagree (Exclude E-Sports)",
        arguments: [
            { text: "Top e-sports players demonstrate elite hand-eye coordination, strategic teamwork, and years of disciplined training.", type: "A" },
            { text: "Adding digital competitions would attract millions of younger viewers, keeping the Olympics financially relevant.", type: "A" },
            { text: "The Olympics celebrate peak physical athleticism, whereas gaming is a sedentary activity performed in a chair.", type: "B" },
            { text: "Unlike basketball or swimming, video games are privately owned commercial products that change rules frequently.", type: "B" },
            { text: "TRAP: Hosting the Olympic Games requires building massive housing villages for visiting athletes.", type: "Trap" },
            { text: "TRAP: High-resolution gaming monitors are often expensive and consume significant household electricity.", type: "Trap" }
        ]
    },
    {
        prompt: "Urban planners are promoting '15-minute cities,' where all daily needs—work, groceries, schools, and parks—are within a 15-minute walk or bike ride. What are the advantages and disadvantages of this model?",
        bucketA_label: "Advantages (15-Minute Cities)",
        bucketB_label: "Disadvantages (Challenges)",
        arguments: [
            { text: "Replacing daily car commutes with walking and cycling dramatically cuts urban emissions and improves public fitness.", type: "A" },
            { text: "Keeping shopping and leisure local revitalizes neighborhood high streets and strengthens community bonds.", type: "A" },
            { text: "Retrofitting sprawling, car-dependent suburbs into dense mixed-use neighborhoods is prohibitively expensive.", type: "B" },
            { text: "Specialized jobs, hospitals, and universities cannot realistically be duplicated inside every small district.", type: "B" },
            { text: "TRAP: Historic European cathedrals were often built in the exact geographic center of medieval towns.", type: "Trap" },
            { text: "TRAP: Wearing reflective clothing makes cyclists much easier for drivers to spot at night.", type: "Trap" }
        ]
    },
    {
        prompt: "Companies should be legally banned from advertising fossil fuel products such as petrol, oil, and airline flights. To what extent do you agree or disagree?",
        bucketA_label: "Agree (Ban Fossil Fuel Ads)",
        bucketB_label: "Disagree (Allow Ads)",
        arguments: [
            { text: "Just as tobacco ad bans reduced smoking, restricting oil commercials curbs demand for high-carbon lifestyles.", type: "A" },
            { text: "A ban stops energy giants from using misleading 'greenwashing' campaigns to delay climate regulation.", type: "A" },
            { text: "Banning advertisements for legal, everyday necessities like fuel infringes on commercial free speech.", type: "B" },
            { text: "Advertising bans do little to cut emissions unless affordable electric alternatives and public transit exist first.", type: "B" },
            { text: "TRAP: Crude oil prices fluctuate rapidly whenever geopolitical tensions rise in producing regions.", type: "Trap" },
            { text: "TRAP: Billboards along busy highways can sometimes distract drivers from watching traffic signals.", type: "Trap" }
        ]
    },
    {
        prompt: "Online doctor consultations (telemedicine) are increasingly replacing in-person clinic visits. Do the advantages outweigh the disadvantages?",
        bucketA_label: "Advantages (Telemedicine)",
        bucketB_label: "Disadvantages (In-Person Needed)",
        arguments: [
            { text: "Video appointments allow rural patients and immobile seniors to consult specialists without hours of travel.", type: "A" },
            { text: "Keeping contagious patients at home prevents the spread of flu and viruses inside crowded waiting rooms.", type: "A" },
            { text: "Doctors cannot perform hands-on physical examinations or listen to a patient's lungs through a webcam.", type: "B" },
            { text: "Poor internet connections and lack of digital literacy can exclude elderly patients from remote care.", type: "B" },
            { text: "TRAP: Pharmacies are required to store certain liquid vaccines inside temperature-controlled refrigerators.", type: "Trap" },
            { text: "TRAP: Many medical students accumulate large loans before completing their hospital residency.", type: "Trap" }
        ]
    },
    {
        prompt: "Popular tourist destinations should impose strict daily caps on visitor numbers to prevent over-tourism. Do you agree or disagree?",
        bucketA_label: "Agree (Cap Visitor Numbers)",
        bucketB_label: "Disagree (Do Not Cap)",
        arguments: [
            { text: "Limiting daily arrivals protects fragile historic monuments and coastal ecosystems from physical erosion.", type: "A" },
            { text: "Controlling crowds preserves a livable quality of life and affordable services for permanent local residents.", type: "A" },
            { text: "Restricting visitors slashes revenue for family-run guesthouses, tour guides, and seasonal restaurant staff.", type: "B" },
            { text: "Strict reservation caps can turn cultural landmarks into exclusive attractions accessible only to wealthy travelers.", type: "B" },
            { text: "TRAP: Learning basic polite phrases in the local language is appreciated by residents abroad.", type: "Trap" },
            { text: "TRAP: Passports usually need at least six months of remaining validity for international flights.", type: "Trap" }
        ]
    },
    {
        prompt: "Governments should provide free, universal childcare for all families with young children. To what extent do you agree or disagree?",
        bucketA_label: "Agree (Free Childcare)",
        bucketB_label: "Disagree (Parents Should Pay)",
        arguments: [
            { text: "Affordable daycare enables parents—especially mothers—to remain in the workforce, boosting national tax revenue.", type: "A" },
            { text: "High-quality early education narrows the developmental gap between children from rich and poor households.", type: "A" },
            { text: "Funding universal nurseries requires enormous public spending that unfairly taxes childless citizens.", type: "B" },
            { text: "Government-run facilities often suffer from long waiting lists and lower staff-to-child ratios than private centers.", type: "B" },
            { text: "TRAP: Toddlers learn to walk and speak their first words at slightly different ages.", type: "Trap" },
            { text: "TRAP: Primary schools typically require children to bring a packed lunch or buy a meal in the canteen.", type: "Trap" }
        ]
    },
    {
        prompt: "Artificial intelligence chatbots are increasingly used as emotional companions by lonely people. Is this a positive or negative development?",
        bucketA_label: "Positive Development",
        bucketB_label: "Negative Development",
        arguments: [
            { text: "Always-available conversational bots can ease acute feelings of isolation for housebound seniors and shy individuals.", type: "A" },
            { text: "Non-judgmental AI listeners offer a safe space for people to practice social skills or vent daily stress.", type: "A" },
            { text: "Relying on flattering software that never disagrees discourages users from building messy, real human friendships.", type: "B" },
            { text: "For-profit tech firms could emotionally manipulate vulnerable users into paying subscription fees or sharing secrets.", type: "B" },
            { text: "TRAP: Voice recognition software is widely used in smart speakers to set kitchen timers and play music.", type: "Trap" },
            { text: "TRAP: Adopting a rescue dog requires walking the animal outside regardless of the weather.", type: "Trap" }
        ]
    },
    {
        prompt: "News organizations should be funded by the government rather than private corporations or advertisers. Discuss both views.",
        bucketA_label: "Government-Funded News",
        bucketB_label: "Privately Funded News",
        arguments: [
            { text: "Public funding frees journalists from chasing sensational clickbait headlines just to please commercial advertisers.", type: "A" },
            { text: "State-supported broadcasters can invest in expensive investigative reporting and regional coverage that is unprofitable.", type: "A" },
            { text: "Media outlets dependent on government budgets may hesitate to criticize ruling politicians for fear of funding cuts.", type: "B" },
            { text: "Private competition encourages diverse viewpoints and prevents taxpayers from subsidizing news they never watch.", type: "B" },
            { text: "TRAP: Television news anchors read their scripts from glass teleprompters mounted over cameras.", type: "Trap" },
            { text: "TRAP: Many people listen to audio podcasts while commuting on morning trains.", type: "Trap" }
        ]
    },
    {
        prompt: "Large wind turbines and solar farms should be built in scenic rural areas even if local residents object. To what extent do you agree or disagree?",
        bucketA_label: "Agree (Build Renewables)",
        bucketB_label: "Disagree (Respect Local Objections)",
        arguments: [
            { text: "Preventing catastrophic global climate change must take priority over preserving unobstructed countryside views.", type: "A" },
            { text: "Windy hills and open plains generate clean electricity far more efficiently than crowded urban rooftops.", type: "A" },
            { text: "Industrializing scenic landscapes can devastate rural tourism and lower property values for local homeowners.", type: "B" },
            { text: "Forcing projects onto communities without consent breeds lasting political resentment against green policies.", type: "B" },
            { text: "TRAP: Underground copper cables are used to transmit electricity from power stations to substations.", type: "Trap" },
            { text: "TRAP: Hiking in national parks is a popular weekend pastime for urban office workers.", type: "Trap" }
        ]
    },
    {
        prompt: "Facial recognition cameras are increasingly used by retail stores to prevent shoplifting. Do the advantages outweigh the disadvantages?",
        bucketA_label: "Advantages (Use Facial Recognition)",
        bucketB_label: "Disadvantages (Ban Its Use)",
        arguments: [
            { text: "Instantly alerting security staff to known repeat offenders protects retail workers from theft and violent confrontations.", type: "A" },
            { text: "Reducing organized shoplifting lowers store losses, helping keep everyday grocery prices from rising.", type: "A" },
            { text: "Scanning every innocent shopper's biometric face data without consent is a severe invasion of personal privacy.", type: "B" },
            { text: "Faulty algorithms have repeatedly misidentified innocent customers, leading to humiliating false accusations.", type: "B" },
            { text: "TRAP: Self-checkout machines allow supermarket customers to scan their own items without a cashier.", type: "Trap" },
            { text: "TRAP: Biometric fingerprint sensors are commonly used to unlock modern smartphones securely.", type: "Trap" }
        ]
    },
    {
        prompt: "Governments should subsidize free mid-career retraining programs for adults whose jobs are threatened by automation. Do you agree or disagree?",
        bucketA_label: "Agree (Fund Retraining)",
        bucketB_label: "Disagree (Do Not Subsidize)",
        arguments: [
            { text: "Helping displaced workers transition into healthcare or green energy prevents long-term unemployment and social unrest.", type: "A" },
            { text: "A continuously upskilled workforce keeps the national economy competitive as industries evolve rapidly.", type: "A" },
            { text: "Corporations that profit from automating jobs—not ordinary taxpayers—should bear the cost of retraining staff.", type: "B" },
            { text: "Government training schemes often lag behind fast-changing market needs and fail to guarantee new employment.", type: "B" },
            { text: "TRAP: Many universities offer evening master's degrees for full-time professionals.", type: "Trap" },
            { text: "TRAP: Writing a concise resume helps job seekers highlight their most relevant past roles.", type: "Trap" }
        ]
    },
    {
        prompt: "Ultra-processed foods should carry graphic health warning labels on the front of their packaging, similar to cigarette packets. Do you agree or disagree?",
        bucketA_label: "Agree (Add Warning Labels)",
        bucketB_label: "Disagree (Oppose Labels)",
        arguments: [
            { text: "Clear front-of-pack warnings cut through misleading marketing and help busy shoppers spot hidden sugar and salt.", type: "A" },
            { text: "Fear of receiving negative labels pressures food manufacturers to reformulate products with healthier ingredients.", type: "A" },
            { text: "Treating everyday snacks like lethal tobacco products can trigger unhealthy food guilt and eating disorders.", type: "B" },
            { text: "Labels alone cannot improve diets if fresh, whole foods remain unaffordable in low-income neighborhoods.", type: "B" },
            { text: "TRAP: Aluminum food cans can be melted down and recycled infinitely without losing quality.", type: "Trap" },
            { text: "TRAP: Expiration dates on milk cartons help consumers avoid drinking spoiled dairy products.", type: "Trap" }
        ]
    },
    {
        prompt: "Some people believe that carbon offset schemes—where polluters pay to plant trees elsewhere—are an effective way to fight climate change. Others think they do more harm than good. Discuss both views.",
        bucketA_label: "Offsets Are Effective",
        bucketB_label: "Offsets Do More Harm",
        arguments: [
            { text: "Carbon credits channel billions of private dollars into protecting endangered tropical rainforests in developing nations.", type: "A" },
            { text: "They give hard-to-decarbonize sectors like aviation an immediate way to compensate for unavoidable emissions.", type: "A" },
            { text: "Offsets give wealthy corporations a convenient excuse to keep burning fossil fuels instead of cutting emissions.", type: "B" },
            { text: "Many offset forests later burn down in wildfires or would have remained standing anyway, making savings illusory.", type: "B" },
            { text: "TRAP: Trees absorb sunlight through their leaves to produce oxygen via photosynthesis.", type: "Trap" },
            { text: "TRAP: Commercial airlines use jet fuel refined from crude petroleum to power long-haul flights.", type: "Trap" }
        ]
    },
    {
        prompt: "Famous celebrities and athletes should stay out of politics and avoid endorsing political candidates. To what extent do you agree or disagree?",
        bucketA_label: "Agree (Stay Out of Politics)",
        bucketB_label: "Disagree (Free to Speak Out)",
        arguments: [
            { text: "Most entertainers lack formal expertise in economics or foreign policy, yet their fame sways uninformed voters.", type: "A" },
            { text: "Turning elections into celebrity popularity contests distracts citizens from scrutinizing actual policy proposals.", type: "A" },
            { text: "Celebrities are tax-paying citizens with the same democratic right to express political opinions as anyone else.", type: "B" },
            { text: "High-profile endorsements dramatically boost voter registration among young people who otherwise ignore politics.", type: "B" },
            { text: "TRAP: Film festivals in Europe award prestigious prizes to independent directors every spring.", type: "Trap" },
            { text: "TRAP: Politicians often travel across the country by bus to hold town hall meetings.", type: "Trap" }
        ]
    },
    {
        prompt: "Cryptocurrencies (such as Bitcoin) should be adopted as official national currencies alongside or instead of traditional money. Do you agree or disagree?",
        bucketA_label: "Agree (Adopt Crypto)",
        bucketB_label: "Disagree (Keep Traditional Currency)",
        arguments: [
            { text: "Decentralized digital currencies allow low-cost international transfers without relying on slow commercial banks.", type: "A" },
            { text: "In nations suffering from hyperinflation, a fixed-supply currency can protect citizens' savings from losing value.", type: "A" },
            { text: "Extreme daily price volatility makes cryptocurrencies completely impractical for paying regular salaries or groceries.", type: "B" },
            { text: "Abandoning a national currency strips central banks of their power to stabilize the economy during recessions.", type: "B" },
            { text: "TRAP: Paper banknotes are printed with special watermarks to stop criminals from making fake copies.", type: "Trap" },
            { text: "TRAP: Stock market traders monitor live company earnings reports on multiple computer screens.", type: "Trap" }
        ]
    },
    {
        prompt: "Commercial companies are testing autonomous drones to deliver parcels directly to suburban homes. Do the advantages outweigh the disadvantages?",
        bucketA_label: "Advantages (Drone Delivery)",
        bucketB_label: "Disadvantages (Keep Ground Delivery)",
        arguments: [
            { text: "Electric drones can deliver urgent medicines and light parcels in minutes while bypassing congested roads.", type: "A" },
            { text: "Replacing heavy diesel delivery vans for small packages significantly lowers last-mile urban carbon emissions.", type: "A" },
            { text: "Swarms of buzzing drones overhead create constant noise pollution and pose collision hazards to birds and power lines.", type: "B" },
            { text: "Onboard navigation cameras flying over private yards raise widespread concerns about residential surveillance.", type: "B" },
            { text: "TRAP: Cardboard shipping boxes should be flattened before being placed in household recycling bins.", type: "Trap" },
            { text: "TRAP: Postal workers walk several kilometers every day delivering letters in residential neighborhoods.", type: "Trap" }
        ]
    },
    {
        prompt: "Artificial intelligence should never be allowed to operate autonomous military weapons without a human making the final decision. Do you agree or disagree?",
        bucketA_label: "Agree (Keep Human Control)",
        bucketB_label: "Disagree (Allow Autonomy)",
        arguments: [
            { text: "Machines lack moral judgment and cannot reliably distinguish wounded civilians from armed combatants in chaotic zones.", type: "A" },
            { text: "Removing human oversight lowers the political barrier to war and obscures legal accountability for war crimes.", type: "A" },
            { text: "Autonomous defense systems can intercept incoming hypersonic missiles far faster than human reflexes allow.", type: "B" },
            { text: "Unmanned systems protect a nation's own soldiers from being killed in high-risk reconnaissance and mine-clearing missions.", type: "B" },
            { text: "TRAP: International peace treaties are typically signed by diplomats after months of negotiation.", type: "Trap" },
            { text: "TRAP: Radar technology was originally developed during the twentieth century to detect distant aircraft.", type: "Trap" }
        ]
    },
    {
        prompt: "Countries should require all new commercial buildings to include green roofs or living plant walls to combat urban heat. Do you agree or disagree?",
        bucketA_label: "Agree (Mandate Green Roofs)",
        bucketB_label: "Disagree (Keep Optional)",
        arguments: [
            { text: "Living vegetation cools overheated concrete cities, slashing summer air-conditioning demand and absorbing stormwater.", type: "A" },
            { text: "Elevated plant habitats provide vital stepping stones for urban bees, butterflies, and migrating songbirds.", type: "A" },
            { text: "Reinforcing roofs to hold heavy wet soil and irrigation systems sharply raises construction and maintenance costs.", type: "B" },
            { text: "In arid climates, watering rooftop gardens wastes scarce freshwater that would be better spent on solar panels.", type: "B" },
            { text: "TRAP: Glass skyscrapers require specialized window cleaners suspended from rooftop cables.", type: "Trap" },
            { text: "TRAP: Botanical gardens collect rare plant species from around the world for scientific study.", type: "Trap" }
        ]
    },
    {
        prompt: "Many consumers today are obsessed with owning luxury designer brands. What are the causes of this trend, and is it a positive or negative development?",
        bucketA_label: "Causes of Luxury Obsession",
        bucketB_label: "Positive or Negative Impacts",
        arguments: [
            { text: "Social media constantly showcases wealthy influencers, pressuring ordinary viewers to buy status symbols to fit in.", type: "A" },
            { text: "Luxury houses artificially restrict supply to create an illusion of exclusivity and prestige around their logos.", type: "A" },
            { text: "It is negative because chasing overpriced labels drives young adults into severe credit card debt for fleeting validation.", type: "B" },
            { text: "It is positive because high-end fashion houses preserve centuries-old artisan craftsmanship and employ skilled tailors.", type: "B" },
            { text: "TRAP: Department stores often hold major seasonal clearance sales right after the New Year.", type: "Trap" },
            { text: "TRAP: Genuine leather shoes need to be polished regularly to prevent the material from cracking.", type: "Trap" }
        ]
    },
    {
        prompt: "Wealthy nations should cancel the historical debts owed to them by developing countries. To what extent do you agree or disagree?",
        bucketA_label: "Agree (Cancel Debts)",
        bucketB_label: "Disagree (Require Repayment)",
        arguments: [
            { text: "Debt relief frees struggling governments to invest in schools, clinics, and clean water instead of endless interest payments.", type: "A" },
            { text: "Many burdensome loans were taken out decades ago by corrupt past regimes, making it unfair to punish today's citizens.", type: "A" },
            { text: "Forgiving loans unconditionally can encourage reckless future borrowing and reduce lenders' willingness to invest.", type: "B" },
            { text: "Without strict oversight, money saved from canceled debts may still be wasted by inefficient local bureaucracies.", type: "B" },
            { text: "TRAP: Central banks adjust national interest rates several times a year to control inflation.", type: "Trap" },
            { text: "TRAP: Foreign exchange rates determine how much local currency tourists receive at airport kiosks.", type: "Trap" }
        ]
    },
    {
        prompt: "Some people believe that all children should be taught to speak two languages fluently from early childhood. Others think focusing on one language is better. Discuss both views.",
        bucketA_label: "Bilingual From Childhood",
        bucketB_label: "Focus on One Language",
        arguments: [
            { text: "Growing up bilingual strengthens executive brain functions such as multitasking, memory, and creative problem-solving.", type: "A" },
            { text: "Fluent command of two languages opens vastly broader international career and cultural opportunities in adulthood.", type: "A" },
            { text: "Dividing instruction time between two tongues can slow early vocabulary growth in the primary school language.", type: "B" },
            { text: "Many rural schools lack qualified bilingual teachers, making universal dual-language programs impossible to deliver fairly.", type: "B" },
            { text: "TRAP: Children's picture books use bright illustrations to help young readers follow the story.", type: "Trap" },
            { text: "TRAP: Dictionaries list words in alphabetical order along with their phonetic pronunciation.", type: "Trap" }
        ]
    },
    {
        prompt: "Microplastics from synthetic clothing are polluting oceans and food chains. Should governments ban synthetic fabrics like polyester in favor of natural fibers?",
        bucketA_label: "Agree (Ban Synthetics)",
        bucketB_label: "Disagree (Keep Synthetics)",
        arguments: [
            { text: "Every wash of polyester clothing sheds thousands of invisible plastic fibers that accumulate inside marine life and humans.", type: "A" },
            { text: "Shifting back to biodegradable wool, linen, and cotton eliminates petroleum-based textile waste in landfills.", type: "A" },
            { text: "Natural cotton requires massive amounts of irrigation water and pesticides that cause severe environmental damage of their own.", type: "B" },
            { text: "Synthetic fabrics are far cheaper, more durable, and essential for waterproof raincoats and technical sportswear.", type: "B" },
            { text: "TRAP: Washing clothes in cold water uses significantly less household electricity than hot cycles.", type: "Trap" },
            { text: "TRAP: Sewing machines allow hobbyists to repair torn hems and customize their own garments.", type: "Trap" }
        ]
    },
    {
        prompt: "Private companies should be allowed to fund and lead space exploration missions rather than leaving it solely to national governments. Discuss both views.",
        bucketA_label: "Private Space Exploration",
        bucketB_label: "Government-Led Only",
        arguments: [
            { text: "Commercial firms innovate rapidly and cut launch costs dramatically, freeing taxpayers from footing massive rocket bills.", type: "A" },
            { text: "Private investment accelerates satellite broadband and orbital manufacturing that benefit everyday consumers.", type: "A" },
            { text: "For-profit corporations prioritize lucrative near-term contracts over pure, unprofitable scientific research like deep-space telescopes.", type: "B" },
            { text: "Allowing billionaires to dominate space infrastructure risks creating unregulated private monopolies beyond Earth.", type: "B" },
            { text: "TRAP: Astronauts on the International Space Station exercise for two hours daily to prevent muscle loss.", type: "Trap" },
            { text: "TRAP: Solar eclipses occur when the Moon passes directly between the Earth and the Sun.", type: "Trap" }
        ]
    },
    {
        prompt: "Some people argue that historic city centers should be strictly protected from all modern changes, even if they face rising flood or heat risks. Do you agree or disagree?",
        bucketA_label: "Agree (Strict Preservation)",
        bucketB_label: "Disagree (Allow Climate Adaptation)",
        arguments: [
            { text: "Irreplaceable architectural heritage, once altered with modern concrete or solar panels, loses its authenticity forever.", type: "A" },
            { text: "Strict preservation rules maintain the timeless visual harmony that draws millions of cultural tourists each year.", type: "A" },
            { text: "Refusing to install flood barriers, double-glazed windows, or shade canopies leaves historic districts uninhabitable in extreme weather.", type: "B" },
            { text: "Living cities must adapt to serve modern residents safely rather than turning into fragile open-air museums.", type: "B" },
            { text: "TRAP: Archaeologists carefully brush away soil to uncover ancient pottery beneath construction sites.", type: "Trap" },
            { text: "TRAP: Cobblestone streets were originally laid by hand to support heavy horse-drawn carts.", type: "Trap" }
        ]
    },
    {
        prompt: "Surgical robots controlled by doctors are increasingly performing complex hospital operations. Do the advantages outweigh the disadvantages?",
        bucketA_label: "Advantages (Robotic Surgery)",
        bucketB_label: "Disadvantages (Traditional Surgery)",
        arguments: [
            { text: "Microscopic robotic arms eliminate natural human hand tremors, allowing smaller incisions and faster patient recovery.", type: "A" },
            { text: "High-definition 3D cameras give surgeons a magnified view inside the body, reducing accidental blood loss.", type: "A" },
            { text: "Multi-million-dollar surgical machines inflate hospital costs and widen the healthcare gap between rich and poor regions.", type: "B" },
            { text: "Mechanical malfunctions mid-operation or inadequate surgeon training on complex consoles can endanger patients.", type: "B" },
            { text: "TRAP: Anesthesiologists carefully monitor a patient's heart rate and oxygen levels during operations.", type: "Trap" },
            { text: "TRAP: Emergency room ambulances use sirens and flashing lights to navigate through heavy traffic.", type: "Trap" }
        ]
    },
    {
        prompt: "Controlled, high-fee trophy hunting of wild animals is sometimes defended as a way to fund wildlife conservation. Should it be completely banned?",
        bucketA_label: "Agree (Ban Trophy Hunting)",
        bucketB_label: "Disagree (Regulated Hunting Helps)",
        arguments: [
            { text: "Killing majestic, endangered animals for sport is morally indefensible and removes the healthiest breeding males from herds.", type: "A" },
            { text: "Non-lethal photographic safaris generate far more sustainable long-term revenue without destroying wildlife.", type: "A" },
            { text: "High permit fees paid by regulated hunters fund anti-poaching rangers and protect vast reserves from being turned into farmland.", type: "B" },
            { text: "When local villages receive meat and income from managed hunting, they have a strong incentive to tolerate nearby predators.", type: "B" },
            { text: "TRAP: Wildlife photographers often wait silently for hours to capture a single clear shot.", type: "Trap" },
            { text: "TRAP: National parks employ park rangers to maintain hiking trails and educate campers.", type: "Trap" }
        ]
    },
    {
        prompt: "Countries rich in natural resources like oil or minerals should save their profits in a national fund for future generations rather than spending them immediately. Do you agree or disagree?",
        bucketA_label: "Agree (Save for Future)",
        bucketB_label: "Disagree (Spend Now)",
        arguments: [
            { text: "Fossil fuels and minerals are finite; investing revenues in a sovereign fund ensures prosperity long after reserves run dry.", type: "A" },
            { text: "Saving windfall profits shields the national budget from sudden crashes in global commodity prices.", type: "A" },
            { text: "Developing nations with urgent shortages of schools, clean water, and hospitals cannot afford to lock money away.", type: "B" },
            { text: "Investing resource wealth immediately into domestic railways and education can generate higher long-term growth than foreign stocks.", type: "B" },
            { text: "TRAP: Offshore oil rigs are built on massive steel platforms anchored deep in the seabed.", type: "Trap" },
            { text: "TRAP: Personal retirement accounts allow workers to set aside a portion of their monthly wages.", type: "Trap" }
        ]
    },
    // ==========================================
    // BATCH 10: FINAL EXPANSION — POLICY, TECH & SOCIETY (30 Prompts)
    // ==========================================
    {
        prompt: "Countries should pass 'right-to-disconnect' laws that legally ban employers from contacting workers outside office hours. To what extent do you agree or disagree?",
        bucketA_label: "Agree (Ban After-Hours Contact)",
        bucketB_label: "Disagree (Keep Flexible)",
        arguments: [
            { text: "Protecting evenings and weekends from work emails prevents chronic burnout and restores healthy family life.", type: "A" },
            { text: "Clear legal boundaries stop employees from feeling pressured to perform unpaid overtime just to appear loyal.", type: "A" },
            { text: "Strict communication blackouts disrupt global teams collaborating across international time zones.", type: "B" },
            { text: "Many parents prefer answering an email late at night in exchange for flexible daytime hours.", type: "B" },
            { text: "TRAP: Smartphones allow users to mute notifications from specific applications during meetings.", type: "Trap" },
            { text: "TRAP: Commuting by train during peak morning hours is often stressful and overcrowded.", type: "Trap" }
        ]
    },
    {
        prompt: "Rental electric scooters have become a common sight on city streets. Do the advantages of urban e-scooters outweigh the disadvantages?",
        bucketA_label: "Advantages (Support E-Scooters)",
        bucketB_label: "Disadvantages (Restrict E-Scooters)",
        arguments: [
            { text: "They provide a fast, zero-emission solution for short 'last-mile' trips between train stations and offices.", type: "A" },
            { text: "Affordable per-minute rentals reduce reliance on private cars and taxis for brief downtown errands.", type: "A" },
            { text: "Reckless riders weaving through sidewalks cause frequent collisions and serious head injuries.", type: "B" },
            { text: "Abandoned scooters strewn across footpaths create dangerous tripping hazards for visually impaired pedestrians.", type: "B" },
            { text: "TRAP: Lithium-ion batteries are also used to power modern laptop computers and cordless drills.", type: "Trap" },
            { text: "TRAP: Many European cities have expanded dedicated bicycle lanes over the past decade.", type: "Trap" }
        ]
    },
    {
        prompt: "Restaurants and cafes should be legally required to print exact calorie counts next to every item on their menus. Do you agree or disagree?",
        bucketA_label: "Agree (Mandate Calorie Counts)",
        bucketB_label: "Disagree (Oppose Mandate)",
        arguments: [
            { text: "Transparent nutrition data empowers diners to spot unexpectedly high-calorie sauces and oversized portions.", type: "A" },
            { text: "Public calorie disclosure encourages major restaurant chains to lower hidden fat and sugar in their recipes.", type: "A" },
            { text: "Displaying numbers next to every meal can trigger severe anxiety for individuals recovering from eating disorders.", type: "B" },
            { text: "Calculating exact laboratory values for daily specials imposes heavy compliance costs on small independent cafes.", type: "B" },
            { text: "TRAP: Professional chefs often spend years training in culinary schools before opening a restaurant.", type: "Trap" },
            { text: "TRAP: Drinking plenty of plain water throughout the day helps maintain healthy digestion.", type: "Trap" }
        ]
    },
    {
        prompt: "High schools should start classes later in the morning to match the natural sleep cycles of teenagers. To what extent do you agree or disagree?",
        bucketA_label: "Agree (Later Start Times)",
        bucketB_label: "Disagree (Keep Early Starts)",
        arguments: [
            { text: "Biological shifts during puberty make teenagers fall asleep later, so delayed mornings improve alertness and exam scores.", type: "A" },
            { text: "Well-rested adolescents experience lower rates of depression, absenteeism, and drowsy driving accidents.", type: "A" },
            { text: "Shifting school schedules conflicts with parents' early work commutes and disrupts municipal bus routes.", type: "B" },
            { text: "Later dismissal times cut into afternoon sports practices, part-time jobs, and daylight hours in winter.", type: "B" },
            { text: "TRAP: Alarm clocks with gradually brightening lights are designed to wake sleepers gently.", type: "Trap" },
            { text: "TRAP: Many high schools require students to wear athletic shoes during physical education classes.", type: "Trap" }
        ]
    },
    {
        prompt: "All companies should be legally required to publish the exact salaries of every employee publicly to eliminate pay discrimination. Do you agree or disagree?",
        bucketA_label: "Agree (Publish Salaries)",
        bucketB_label: "Disagree (Keep Pay Private)",
        arguments: [
            { text: "Full pay transparency immediately exposes unfair gender and racial wage gaps for identical roles.", type: "A" },
            { text: "Open salary bands give job applicants equal bargaining power when negotiating fair starting offers.", type: "A" },
            { text: "Exposing individual earnings breeds bitter jealousy and resentment among colleagues working in the same team.", type: "B" },
            { text: "Public pay data allows rival firms to easily poach top-performing specialists with slightly higher bids.", type: "B" },
            { text: "TRAP: Annual performance reviews help managers set clear professional goals for their staff.", type: "Trap" },
            { text: "TRAP: Many workers automatically deposit a portion of their monthly paycheck into savings accounts.", type: "Trap" }
        ]
    },
    {
        prompt: "Governments should maintain a mandatory national DNA database of every citizen to help police solve crimes faster. To what extent do you agree or disagree?",
        bucketA_label: "Agree (Universal DNA Database)",
        bucketB_label: "Disagree (Protect Genetic Privacy)",
        arguments: [
            { text: "Matching crime-scene samples instantly would solve cold cases rapidly and prevent repeat offenders from striking again.", type: "A" },
            { text: "Conclusive genetic evidence dramatically reduces the risk of wrongfully convicting innocent suspects.", type: "A" },
            { text: "Treating every law-abiding citizen like a potential criminal undermines the legal presumption of innocence.", type: "B" },
            { text: "If hacked or misused by insurers, leaked genetic profiles could expose citizens' private medical vulnerabilities.", type: "B" },
            { text: "TRAP: Biologists use DNA sequencing to trace the evolutionary history of endangered mammals.", type: "Trap" },
            { text: "TRAP: Police detectives spend years studying criminal law and investigative procedures.", type: "Trap" }
        ]
    },
    {
        prompt: "Elderly drivers over a certain age should be required to pass regular driving and medical re-tests to keep their licenses. Do you agree or disagree?",
        bucketA_label: "Agree (Mandatory Re-Testing)",
        bucketB_label: "Disagree (Oppose Age-Based Tests)",
        arguments: [
            { text: "Age-related declines in vision, hearing, and reaction speed increase the risk of fatal intersections crashes.", type: "A" },
            { text: "Objective medical screening protects both senior motorists and pedestrians without banning capable older drivers.", type: "A" },
            { text: "Targeting only seniors is discriminatory when statistics show inexperienced young drivers cause more severe accidents.", type: "B" },
            { text: "Revoking licenses in rural areas without public transit traps elderly residents in severe social isolation.", type: "B" },
            { text: "TRAP: Modern vehicles include backup cameras and automatic emergency braking sensors.", type: "Trap" },
            { text: "TRAP: Highway tolls are increasingly collected electronically without requiring cars to stop.", type: "Trap" }
        ]
    },
    {
        prompt: "School teachers' salaries should be directly tied to their students' exam results rather than years of experience. To what extent do you agree or disagree?",
        bucketA_label: "Agree (Performance-Based Pay)",
        bucketB_label: "Disagree (Keep Standard Pay)",
        arguments: [
            { text: "Rewarding measurable student progress motivates educators to adopt more effective teaching methods.", type: "A" },
            { text: "Higher pay for top performers helps public schools retain talented math and science teachers.", type: "A" },
            { text: "Linking pay to test scores encourages teachers to 'teach to the test' while neglecting creativity and ethics.", type: "B" },
            { text: "It unfairly penalizes dedicated teachers working in underfunded schools with disadvantaged students.", type: "B" },
            { text: "TRAP: Many primary school classrooms display student artwork along the hallway walls.", type: "Trap" },
            { text: "TRAP: University professors divide their time between teaching lectures and publishing research.", type: "Trap" }
        ]
    },
    {
        prompt: "Open-plan offices without walls or private cubicles have become the standard in modern workplaces. Do the advantages outweigh the disadvantages?",
        bucketA_label: "Advantages (Open-Plan)",
        bucketB_label: "Disadvantages (Private Spaces)",
        arguments: [
            { text: "Removing physical walls lowers real estate costs and encourages spontaneous brainstorming across departments.", type: "A" },
            { text: "Shared workspaces allow junior staff to observe and learn quickly from experienced colleagues nearby.", type: "A" },
            { text: "Constant background chatter and ringing phones severely disrupt deep concentration and lower productivity.", type: "B" },
            { text: "Lack of visual and acoustic privacy increases workplace stress and accelerates the spread of seasonal illnesses.", type: "B" },
            { text: "TRAP: Ergonomic office chairs are designed to support the lower spine during long workdays.", type: "Trap" },
            { text: "TRAP: Many corporate skyscrapers feature rooftop solar arrays to offset electricity costs.", type: "Trap" }
        ]
    },
    {
        prompt: "All university degree programs should include a mandatory, paid work placement in industry before students are allowed to graduate. Do you agree or disagree?",
        bucketA_label: "Agree (Mandatory Placements)",
        bucketB_label: "Disagree (Keep Optional)",
        arguments: [
            { text: "Hands-on industry experience bridges the gap between classroom theory and real employer expectations.", type: "A" },
            { text: "Mandatory placements help graduates build professional networks and secure full-time offers faster.", type: "A" },
            { text: "There are rarely enough quality host companies to absorb every student, especially in humanities fields.", type: "B" },
            { text: "Extending degrees to fit placements delays graduation and adds extra living expenses for students.", type: "B" },
            { text: "TRAP: University graduation ceremonies traditionally involve wearing academic gowns and caps.", type: "Trap" },
            { text: "TRAP: Student cafeterias often offer discounted vegetarian meals for undergraduates.", type: "Trap" }
        ]
    },
    {
        prompt: "Ordinary citizens filming and reporting breaking news on their smartphones ('citizen journalism') is replacing traditional newsrooms. Is this a positive or negative development?",
        bucketA_label: "Positive Development",
        bucketB_label: "Negative Development",
        arguments: [
            { text: "Eyewitnesses on the ground can broadcast urgent disasters and human-rights abuses immediately before reporters arrive.", type: "A" },
            { text: "It democratizes media by giving underrepresented communities a voice ignored by mainstream broadcasters.", type: "A" },
            { text: "Amateur uploaders lack formal fact-checking training, frequently spreading unverified rumors and panic.", type: "B" },
            { text: "Edited short clips often strip away crucial context, distorting complex events into misleading viral outrage.", type: "B" },
            { text: "TRAP: Smartphone camera lenses have improved dramatically in low-light photography.", type: "Trap" },
            { text: "TRAP: Television studios use bright overhead lighting rigs to illuminate news anchors.", type: "Trap" }
        ]
    },
    {
        prompt: "Many consumers now pay monthly subscriptions for software, music, cars, and even clothing instead of owning them outright. Is this a positive or negative development?",
        bucketA_label: "Positive (Subscription Model)",
        bucketB_label: "Negative (Ownership Better)",
        arguments: [
            { text: "Low monthly fees remove steep upfront purchase costs, giving people access to expensive tools and media.", type: "A" },
            { text: "Subscribers receive automatic upgrades and maintenance without worrying about resale value or repairs.", type: "A" },
            { text: "Over several years, recurring charges cost consumers far more than buying a product once.", type: "B" },
            { text: "If a user stops paying or a company shuts down, they instantly lose access to everything they paid for.", type: "B" },
            { text: "TRAP: Online banking apps allow customers to review their monthly statements on their phones.", type: "Trap" },
            { text: "TRAP: Many music fans still collect vinyl records for their warm analog sound quality.", type: "Trap" }
        ]
    },
    {
        prompt: "Some people view street art and graffiti as a valuable form of public expression, while others consider it illegal vandalism. Discuss both views.",
        bucketA_label: "Valuable Public Art",
        bucketB_label: "Illegal Vandalism",
        arguments: [
            { text: "Vibrant murals revitalize neglected concrete alleys and turn ordinary neighborhoods into cultural attractions.", type: "A" },
            { text: "Street art gives marginalized youth an accessible public canvas to voice political and social commentary.", type: "A" },
            { text: "Unsolicited spray-painting defaces private property and historic stonework without the owner's consent.", type: "B" },
            { text: "Removing unauthorized graffiti from trains and bridges costs municipal taxpayers millions every year.", type: "B" },
            { text: "TRAP: Aerosol paint cans must be disposed of carefully because they contain pressurized gas.", type: "Trap" },
            { text: "TRAP: Art museums often host temporary retrospective exhibitions of famous twentieth-century painters.", type: "Trap" }
        ]
    },
    {
        prompt: "Criminal court trials should be broadcast live on television and the internet to ensure public transparency. Do you agree or disagree?",
        bucketA_label: "Agree (Broadcast Trials)",
        bucketB_label: "Disagree (Keep Cameras Out)",
        arguments: [
            { text: "Public broadcasts allow citizens to witness the justice system firsthand, deterring judicial bias and misconduct.", type: "A" },
            { text: "Televised proceedings educate the public about legal rights, evidence standards, and courtroom procedures.", type: "A" },
            { text: "Cameras encourage lawyers and witnesses to perform for public opinion rather than focusing on sober legal facts.", type: "B" },
            { text: "Viral courtroom clips can permanently destroy the reputation of an innocent defendant even after acquittal.", type: "B" },
            { text: "TRAP: Law students often participate in mock courtroom debates to practice public speaking.", type: "Trap" },
            { text: "TRAP: Courtroom stenographers type verbatim transcripts of every word spoken during a hearing.", type: "Trap" }
        ]
    },
    {
        prompt: "Some scientists propose 'geoengineering'—such as spraying reflective particles into the upper atmosphere—to cool the planet artificially. Should this technology be pursued?",
        bucketA_label: "Support Geoengineering",
        bucketB_label: "Oppose Geoengineering",
        arguments: [
            { text: "Rapid artificial cooling could buy humanity critical decades to transition away from fossil fuels and prevent ice-sheet collapse.", type: "A" },
            { text: "Deploying reflective aerosols is far cheaper than the trillions of dollars in damage caused by unchecked warming.", type: "A" },
            { text: "Tampering with global weather systems could unpredictably disrupt Asian monsoons and trigger regional droughts.", type: "B" },
            { text: "Promising a quick technical fix reduces political urgency to cut carbon emissions and does nothing to stop ocean acidification.", type: "B" },
            { text: "TRAP: Weather balloons carry small sensors into the stratosphere to measure wind speed.", type: "Trap" },
            { text: "TRAP: Volcanic eruptions naturally release large clouds of ash and sulfur dioxide.", type: "Trap" }
        ]
    },
    {
        prompt: "Large desalination plants that turn ocean saltwater into drinking water are being built to solve droughts. Do the advantages outweigh the disadvantages?",
        bucketA_label: "Advantages (Build Desalination)",
        bucketB_label: "Disadvantages (Use Alternatives)",
        arguments: [
            { text: "Oceans offer an inexhaustible, rainfall-independent water supply for arid coastal cities facing severe climate droughts.", type: "A" },
            { text: "Modern filtration membranes produce exceptionally pure drinking water that safeguards public health.", type: "A" },
            { text: "Pumping seawater through high-pressure filters consumes enormous electricity, often increasing fossil fuel emissions.", type: "B" },
            { text: "Discharging concentrated salty brine back into coastal waters can kill seagrass and local marine life.", type: "B" },
            { text: "TRAP: Underground aquifers take centuries to refill naturally after prolonged dry seasons.", type: "Trap" },
            { text: "TRAP: Installing low-flow showerheads helps households reduce their monthly water bills.", type: "Trap" }
        ]
    },
    {
        prompt: "All retail products should be required by law to display a standardized carbon-footprint score on their labels. Do you agree or disagree?",
        bucketA_label: "Agree (Mandate Carbon Labels)",
        bucketB_label: "Disagree (Oppose Mandate)",
        arguments: [
            { text: "Clear climate ratings allow eco-conscious shoppers to compare competing brands and choose lower-emission goods.", type: "A" },
            { text: "Public carbon scores incentivize manufacturers to clean up their supply chains to avoid embarrassing ratings.", type: "A" },
            { text: "Accurately measuring emissions across complex global supply chains is extraordinarily costly for small producers.", type: "B" },
            { text: "Most budget-strapped consumers still prioritize price over environmental labels when buying daily necessities.", type: "B" },
            { text: "TRAP: Barcodes printed on product packaging allow supermarket scanners to calculate totals instantly.", type: "Trap" },
            { text: "TRAP: Cargo ships transport the majority of international manufactured goods across oceans.", type: "Trap" }
        ]
    },
    {
        prompt: "Many countries still adjust their clocks forward and backward twice a year for Daylight Saving Time. Should this practice be abolished?",
        bucketA_label: "Agree (Abolish Clock Changes)",
        bucketB_label: "Disagree (Keep Seasonal Shift)",
        arguments: [
            { text: "Abruptly shifting sleep schedules twice a year triggers measurable spikes in heart attacks and morning traffic accidents.", type: "A" },
            { text: "Modern studies show that extra evening air-conditioning cancels out any historical savings in indoor lighting electricity.", type: "A" },
            { text: "Extended summer evening daylight encourages outdoor exercise, boosts restaurant spending, and lowers street crime.", type: "B" },
            { text: "Keeping a single fixed time all year would force children in northern regions to walk to school in pitch darkness.", type: "B" },
            { text: "TRAP: Atomic clocks maintain the official international time standard to a fraction of a second.", type: "Trap" },
            { text: "TRAP: Crossing multiple time zones on a long-haul flight often causes temporary jet lag.", type: "Trap" }
        ]
    },
    {
        prompt: "Governments should offer financial payments to citizens who donate blood or plasma rather than relying solely on unpaid volunteers. Do you agree or disagree?",
        bucketA_label: "Agree (Pay Donors)",
        bucketB_label: "Disagree (Keep Voluntary)",
        arguments: [
            { text: "Modest financial compensation rapidly eliminates chronic hospital shortages of life-saving blood and plasma.", type: "A" },
            { text: "Paying donors fairly recognizes the time and physical inconvenience involved in medical donation.", type: "A" },
            { text: "Financial incentives may tempt desperate individuals to hide medical conditions, compromising blood supply safety.", type: "B" },
            { text: "Turning a noble civic act into a cash transaction risks exploiting low-income citizens and discouraging unpaid volunteers.", type: "B" },
            { text: "TRAP: Human blood is classified into four primary groups: A, B, AB, and O.", type: "Trap" },
            { text: "TRAP: Mobile medical vans often park near university campuses during community health drives.", type: "Trap" }
        ]
    },
    {
        prompt: "Mega-cruise ships bring thousands of visitors to small coastal ports. Do the advantages of cruise tourism outweigh the disadvantages?",
        bucketA_label: "Advantages (Support Cruises)",
        bucketB_label: "Disadvantages (Restrict Cruises)",
        arguments: [
            { text: "Port docking fees and shore excursions inject vital seasonal revenue into remote island economies.", type: "A" },
            { text: "All-inclusive voyages offer elderly and mobility-limited travelers an accessible way to see multiple countries.", type: "A" },
            { text: "Giant vessels burn heavy marine fuel that blankets coastal towns in sulfur pollution and damages coral reefs.", type: "B" },
            { text: "Because passengers eat and sleep onboard, local hotels and restaurants earn far less than from overnight tourists.", type: "B" },
            { text: "TRAP: Modern cruise liners often feature onboard theaters, rock-climbing walls, and buffets.", type: "Trap" },
            { text: "TRAP: Lighthouses along rocky coastlines have guided mariners safely into harbors for centuries.", type: "Trap" }
        ]
    },
    {
        prompt: "Governments should spend public money building wildlife bridges and underground tunnels across highways to protect wild animals. Do you agree or disagree?",
        bucketA_label: "Agree (Build Wildlife Crossings)",
        bucketB_label: "Disagree (Not Worth the Cost)",
        arguments: [
            { text: "Vegetated overpasses reconnect fragmented forests, allowing isolated animal populations to migrate and breed safely.", type: "A" },
            { text: "Keeping deer and large mammals off busy freeways prevents costly vehicle damage and fatal driver collisions.", type: "A" },
            { text: "Constructing specialized green bridges costs tens of millions of dollars that could fund rural hospitals instead.", type: "B" },
            { text: "Cheaper alternatives such as roadside warning sensors and lower nighttime speed limits can reduce crashes effectively.", type: "B" },
            { text: "TRAP: Suspension bridges use thick steel cables to span wide rivers and deep valleys.", type: "Trap" },
            { text: "TRAP: Many nocturnal mammals rely on acute hearing to hunt prey after sunset.", type: "Trap" }
        ]
    },
    {
        prompt: "When natural disasters strike abroad, wealthy nations should prioritize helping their own domestic citizens before sending foreign relief. To what extent do you agree or disagree?",
        bucketA_label: "Agree (Prioritize Domestic Needs)",
        bucketB_label: "Disagree (Send Foreign Relief)",
        arguments: [
            { text: "A government's primary duty is to the taxpayers who fund it, especially when domestic homelessness and healthcare suffer.", type: "A" },
            { text: "Emergency supplies sent overseas are sometimes delayed or mismanaged by weak local logistics networks.", type: "A" },
            { text: "Wealthy nations possess specialized rescue teams and aircraft that can save thousands of lives immediately after a quake.", type: "B" },
            { text: "Humanitarian aid builds lasting diplomatic goodwill and prevents regional instability from spilling across borders.", type: "B" },
            { text: "TRAP: Seismographs measure the magnitude of underground earthquakes in real time.", type: "Trap" },
            { text: "TRAP: Emergency preparedness kits typically include bottled water, flashlights, and first-aid supplies.", type: "Trap" }
        ]
    },
    {
        prompt: "Traditional handmade crafts (such as pottery, weaving, and woodworking) are dying out. Should governments subsidize artisans to keep these skills alive?",
        bucketA_label: "Agree (Subsidize Crafts)",
        bucketB_label: "Disagree (Let Market Decide)",
        arguments: [
            { text: "State grants preserve centuries-old intangible heritage that defines a nation's unique artistic identity.", type: "A" },
            { text: "Supporting rural craft workshops sustains local cultural tourism and creates skilled jobs outside major cities.", type: "A" },
            { text: "Subsidizing outdated manual trades wastes public money when consumers prefer affordable factory-made goods.", type: "B" },
            { text: "Artisans should adapt by marketing their work online to global niche collectors rather than relying on state aid.", type: "B" },
            { text: "TRAP: Ceramic kilns must reach temperatures above a thousand degrees Celsius to harden clay.", type: "Trap" },
            { text: "TRAP: Many department stores sell mass-produced kitchenware imported from overseas factories.", type: "Trap" }
        ]
    },
    {
        prompt: "Cognitive-enhancement drugs and brain-computer implants that boost human memory and focus may soon become widely available. Is this a positive or negative development?",
        bucketA_label: "Positive Development",
        bucketB_label: "Negative Development",
        arguments: [
            { text: "Neural technologies could restore memory for Alzheimer's patients and help paralyzed individuals control prosthetic limbs.", type: "A" },
            { text: "Enhanced human concentration could accelerate breakthroughs in medical research and complex engineering.", type: "A" },
            { text: "Expensive brain upgrades would create a biological class divide where only the wealthy can afford top intellect.", type: "B" },
            { text: "Students and office workers would face intense pressure to alter their brains just to stay competitive.", type: "B" },
            { text: "TRAP: Neuroscientists use MRI scanners to map blood flow across different regions of the brain.", type: "Trap" },
            { text: "TRAP: Solving crossword puzzles is a popular mental pastime among retired adults.", type: "Trap" }
        ]
    },
    {
        prompt: "Coastal megacities are increasingly building artificial islands and reclaiming land from the sea to house growing populations. Do the advantages outweigh the disadvantages?",
        bucketA_label: "Advantages (Reclaim Land)",
        bucketB_label: "Disadvantages (Oppose Reclamation)",
        arguments: [
            { text: "Creating new coastal land relieves severe housing shortages and provides space for modern airports and ports.", type: "A" },
            { text: "Engineered sea walls surrounding reclaimed districts can double as protective barriers against storm surges.", type: "A" },
            { text: "Dredging millions of tons of marine sand destroys coastal wetlands, coral reefs, and vital fish breeding grounds.", type: "B" },
            { text: "Low-lying artificial islands face extreme long-term risks from soil liquefaction during earthquakes and rising sea levels.", type: "B" },
            { text: "TRAP: Natural coral atolls form slowly over thousands of years around sunken volcanic peaks.", type: "Trap" },
            { text: "TRAP: Ferry terminals connect offshore islands to mainland rail networks every day.", type: "Trap" }
        ]
    },
    {
        prompt: "Single-use disposable coffee cups should be completely banned in favor of reusable deposit-return mugs. To what extent do you agree or disagree?",
        bucketA_label: "Agree (Ban Disposable Cups)",
        bucketB_label: "Disagree (Keep Disposables)",
        arguments: [
            { text: "Most paper coffee cups are lined with waterproof plastic, making them virtually unrecyclable and a huge source of litter.", type: "A" },
            { text: "Refundable deposit schemes make returning reusable mugs effortless while dramatically cutting landfill waste.", type: "A" },
            { text: "Washing and sanitizing thousands of returned cups daily requires extra hot water, energy, and staff labor for small cafes.", type: "B" },
            { text: "Busy commuters who forget their own tumblers may simply stop buying coffee, hurting local hospitality businesses.", type: "B" },
            { text: "TRAP: Espresso machines force hot pressurized water through finely ground coffee beans.", type: "Trap" },
            { text: "TRAP: Tea is the most widely consumed hot beverage across many parts of Asia and Britain.", type: "Trap" }
        ]
    },
    {
        prompt: "Restorative justice—where non-violent offenders meet their victims directly to make amends—is more effective than traditional courtroom punishment. Discuss both views.",
        bucketA_label: "Support Restorative Justice",
        bucketB_label: "Support Traditional Punishment",
        arguments: [
            { text: "Facing the real human harm they caused fosters genuine remorse and sharply lowers repeat offending rates.", type: "A" },
            { text: "Direct mediation gives victims a voice and practical compensation rather than leaving them sidelined by lawyers.", type: "A" },
            { text: "Forcing traumatized victims to sit across from someone who harmed them can cause severe emotional distress.", type: "B" },
            { text: "Standardized court fines and sentences ensure equal, predictable justice regardless of an offender's charm.", type: "B" },
            { text: "TRAP: Judges wear traditional black robes in many courtrooms to symbolize impartiality.", type: "Trap" },
            { text: "TRAP: Public defenders are appointed by the state to represent defendants who cannot afford lawyers.", type: "Trap" }
        ]
    },
    {
        prompt: "Schools should discourage regional accents and dialects and require all students to speak a single standard national pronunciation. Do you agree or disagree?",
        bucketA_label: "Agree (Standard Pronunciation)",
        bucketB_label: "Disagree (Preserve Dialects)",
        arguments: [
            { text: "Mastering a standard national accent prevents rural graduates from facing unfair bias during corporate job interviews.", type: "A" },
            { text: "A uniform spoken standard ensures clear communication across regions in broadcasting, aviation, and business.", type: "A" },
            { text: "Suppressing local dialects shames children for their family roots and erases centuries of regional cultural heritage.", type: "B" },
            { text: "Students can naturally switch between formal standard speech and home dialects without banning regional accents.", type: "B" },
            { text: "TRAP: Speech therapists help children overcome physical pronunciation difficulties like stutters.", type: "Trap" },
            { text: "TRAP: Subtitles on television programs make dialogue accessible for deaf and hard-of-hearing viewers.", type: "Trap" }
        ]
    },
    {
        prompt: "Large hydroelectric dams are an effective way to produce clean energy, yet they cause major environmental and social disruption. Do the advantages outweigh the disadvantages?",
        bucketA_label: "Advantages (Build Mega-Dams)",
        bucketB_label: "Disadvantages (Avoid Mega-Dams)",
        arguments: [
            { text: "Hydroelectric reservoirs generate reliable, low-carbon electricity on demand and help control downstream river flooding.", type: "A" },
            { text: "Stored water behind dams provides vital year-round irrigation for agriculture during dry summer months.", type: "A" },
            { text: "Flooding vast river valleys forces tens of thousands of rural residents to abandon their ancestral villages.", type: "B" },
            { text: "Concrete barriers block migrating fish species and trap fertile river silt needed by downstream delta farms.", type: "B" },
            { text: "TRAP: Concrete mixes gravel, sand, water, and cement to form a solid structural material.", type: "Trap" },
            { text: "TRAP: Kayaking on fast-flowing mountain rivers is a popular adventure sport.", type: "Trap" }
        ]
    },
    {
        prompt: "There should be a single standardized international university entrance exam accepted by colleges worldwide. Do the advantages outweigh the disadvantages?",
        bucketA_label: "Advantages (Global Exam)",
        bucketB_label: "Disadvantages (Local Systems)",
        arguments: [
            { text: "A universal benchmark lets admissions officers fairly compare applicants from different countries on an equal scale.", type: "A" },
            { text: "Students applying abroad would only need to prepare for one test instead of paying for multiple national exams.", type: "A" },
            { text: "A single global curriculum would force schools worldwide to abandon local history, literature, and cultural priorities.", type: "B" },
            { text: "Wealthy families would dominate a high-stakes international test through expensive commercial prep courses.", type: "B" },
            { text: "TRAP: Many universities offer campus tours for prospective high school students every spring.", type: "Trap" },
            { text: "TRAP: Student visas typically restrict the number of hours international students may work per week.", type: "Trap" }
        ]
    }
];