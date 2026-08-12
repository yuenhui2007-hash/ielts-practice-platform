// Complete IELTS Practice Data - All 4 Sections Pre-loaded

const listeningTests = [
  {
    id: 1,
    title: "Test 1: Job Application",
    audioScript: `You will hear a conversation between a student and a hotel manager about a part-time job. First, you have some time to look at questions 1 to 5.`,
    parts: [
      {
        partNumber: 1,
        instructions: "Complete the notes below. Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer.",
        questions: [
          { id: 1, type: "fill-in-blank", text: "Job position: __________", answer: "receptionist", hint: "Position title" },
          { id: 2, type: "fill-in-blank", text: "Work hours: __________ per week", answer: "20 hours", hint: "Number of hours" },
          { id: 3, type: "fill-in-blank", text: "Pay rate: $__________ per hour", answer: "18", hint: "Hourly wage" },
          { id: 4, type: "fill-in-blank", text: "Required: __________ experience", answer: "customer service", hint: "Type of experience" },
          { id: 5, type: "fill-in-blank", text: "Start date: __________", answer: "15 June", hint: "Date" }
        ]
      },
      {
        partNumber: 2,
        instructions: "Choose the correct letter, A, B, or C.",
        questions: [
          { id: 6, type: "multiple-choice", text: "The hotel is located:", options: ["A. Near the train station", "B. In the city center", "C. Close to the airport"], answer: "B", hint: "Location" },
          { id: 7, type: "multiple-choice", text: "The manager suggests the applicant should:", options: ["A. Call back tomorrow", "B. Send an email", "C. Come for an interview"], answer: "C", hint: "Next step" },
          { id: 8, type: "multiple-choice", text: "The uniform provided is:", options: ["A. A black suit", "B. A white shirt and black trousers", "C. Casual clothes"], answer: "B", hint: "Dress code" }
        ]
      }
    ]
  },
  {
    id: 2,
    title: "Test 2: University Tour",
    audioScript: `You will hear a tour guide talking to new students about the university campus.`,
    parts: [
      {
        partNumber: 1,
        instructions: "Complete the table below. Write NO MORE THAN TWO WORDS for each answer.",
        questions: [
          { id: 1, type: "fill-in-blank", text: "Library opening hours: __________", answer: "8am to 10pm", hint: "Time" },
          { id: 2, type: "fill-in-blank", text: "Student ID required for: __________", answer: "book borrowing", hint: "Activity" },
          { id: 3, type: "fill-in-blank", text: "Cafeteria location: __________ floor", answer: "ground", hint: "Floor level" },
          { id: 4, type: "fill-in-blank", text: "Gym membership cost: $__________", answer: "50", hint: "Price per semester" }
        ]
      },
      {
        partNumber: 2,
        instructions: "Label the map below. Write the correct letter A-G next to questions 5-8.",
        questions: [
          { id: 5, type: "matching", text: "Science Building", options: ["A", "B", "C", "D", "E", "F", "G"], answer: "C", hint: "Main academic building" },
          { id: 6, type: "matching", text: "Student Accommodation", options: ["A", "B", "C", "D", "E", "F", "G"], answer: "E", hint: "Living quarters" },
          { id: 7, type: "matching", text: "Sports Center", options: ["A", "B", "C", "D", "E", "F", "G"], answer: "G", hint: "Athletic facilities" },
          { id: 8, type: "matching", text: "Medical Center", options: ["A", "B", "C", "D", "E", "F", "G"], answer: "A", hint: "Health services" }
        ]
      }
    ]
  }
];

const readingTests = [
  {
    id: 1,
    title: "Test 1: The History of Tea",
    passage: `Tea is one of the most widely consumed beverages in the world, second only to water. The story of tea begins in China, where, according to legend, Emperor Shen Nung discovered it in 2737 BC when leaves from a wild tree blew into his pot of boiling water. The emperor was intrigued by the pleasant aroma and refreshing taste of the resulting brew.

The cultivation and drinking of tea spread throughout China during the Tang Dynasty (618-907 AD). It was during this period that tea became China's national drink and the beverage we recognize today began to take shape. The Tang Dynasty also saw the publication of the first known monograph on tea, "The Classic of Tea" by Lu Yu, which detailed the cultivation, processing, and preparation of tea.

Tea reached Japan in the 9th century when Buddhist monks brought tea seeds back from China. The Japanese tea ceremony, known as "chanoyu," developed as a spiritual and aesthetic practice, emphasizing harmony, respect, purity, and tranquility. Unlike in China, where tea was often consumed informally, the Japanese transformed tea drinking into a highly ritualized art form.

Europeans were introduced to tea in the 16th century by Portuguese priests and merchants who had traveled to the East. However, it was the Dutch who first imported tea commercially to Europe in 1610. Tea quickly became fashionable among the wealthy classes in Amsterdam, and from there, its popularity spread to France, Germany, and eventually England.

In England, tea initially remained an expensive import reserved for the upper classes. Catherine of Braganza, the Portuguese wife of King Charles II, is credited with making tea fashionable at the English court in the 1660s. The marriage of Charles and Catherine also included the Portuguese territories of Bombay and Tangier as part of Catherine's dowry, which gave England strategic trading posts that facilitated the tea trade.

The British East India Company played a crucial role in expanding tea consumption. By the 18th century, tea had become Britain's most popular beverage, and tea imports accounted for a significant portion of the company's profits. The demand for tea was so great that it led to trade imbalances, as Britain had few goods that China wanted in exchange. This trade deficit contributed to the Opium Wars of the 19th century.

Today, tea is grown in over 60 countries, with China, India, Kenya, and Sri Lanka being the largest producers. The global tea industry is worth billions of dollars, and tea culture continues to evolve, from traditional ceremonies to modern bubble tea shops. Despite these changes, the fundamental appeal of tea remains unchanged: a simple, comforting beverage that brings people together.`,
    questions: [
      {
        id: 1,
        type: "true-false-not-given",
        text: "According to legend, Emperor Shen Nung intentionally added tea leaves to his water.",
        answer: "FALSE",
        explanation: "The passage states leaves 'blew into his pot' — it was accidental, not intentional."
      },
      {
        id: 2,
        type: "true-false-not-given",
        text: "The Tang Dynasty was when tea first became popular in China.",
        answer: "TRUE",
        explanation: "The passage states 'tea became China's national drink' during the Tang Dynasty."
      },
      {
        id: 3,
        type: "true-false-not-given",
        text: "The Japanese tea ceremony focuses primarily on the health benefits of tea.",
        answer: "FALSE",
        explanation: "The ceremony emphasizes 'harmony, respect, purity, and tranquility' — spiritual and aesthetic, not health."
      },
      {
        id: 4,
        type: "multiple-choice",
        text: "Who first imported tea commercially to Europe?",
        options: ["A. The Portuguese", "B. The Dutch", "C. The English", "D. The French"],
        answer: "B",
        explanation: "The passage states 'it was the Dutch who first imported tea commercially to Europe in 1610.'"
      },
      {
        id: 5,
        type: "fill-in-blank",
        text: "Catherine of Braganza was from __________.",
        answer: "Portugal",
        explanation: "The passage describes her as 'the Portuguese wife of King Charles II.'"
      },
      {
        id: 6,
        type: "matching-headings",
        text: "Which paragraph contains the following information? The spread of tea to Europe.",
        options: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F"],
        answer: "Paragraph D",
        explanation: "Paragraph D discusses Europeans being introduced to tea and its spread to various European countries."
      }
    ]
  },
  {
    id: 2,
    title: "Test 2: Climate Change and Agriculture",
    passage: `Climate change poses one of the greatest threats to global food security in the 21st century. Rising temperatures, changing precipitation patterns, and increased frequency of extreme weather events are already affecting agricultural production worldwide. Scientists predict that if current trends continue, global crop yields could decline by 10-25% by 2050, potentially leading to food shortages and increased prices.

The effects of climate change on agriculture vary significantly by region. In tropical and subtropical areas, higher temperatures are already reducing yields of major crops such as wheat, rice, and maize. These regions, which include many developing countries in Africa and South Asia, are particularly vulnerable because they lack the resources to adapt to changing conditions. Subsistence farmers, who make up a large portion of the agricultural workforce in these areas, are especially at risk.

In contrast, some temperate regions may initially benefit from longer growing seasons and increased atmospheric carbon dioxide, which can enhance photosynthesis in certain crops. However, these benefits are likely to be temporary and outweighed by negative impacts such as increased pest pressure, water scarcity, and soil degradation. Furthermore, the overall global food system is interconnected, meaning that production problems in one region can affect food availability and prices worldwide.

Adaptation strategies are crucial for maintaining food security. These include developing heat-resistant crop varieties, improving irrigation systems, diversifying agricultural systems, and implementing precision agriculture techniques. Many of these solutions require significant investment in research and infrastructure, which may be difficult for developing countries to afford.

International cooperation is essential for addressing the challenges of climate change and agriculture. The Paris Agreement on climate change includes provisions for supporting developing countries in their adaptation efforts. Additionally, organizations such as the Food and Agriculture Organization (FAO) of the United Nations are working to promote sustainable agricultural practices and help farmers adapt to changing conditions.

Ultimately, the future of agriculture depends on our ability to both mitigate climate change through reducing greenhouse gas emissions and adapt to the changes that are already occurring. This will require coordinated action from governments, businesses, and individuals around the world.`,
    questions: [
      {
        id: 1,
        type: "true-false-not-given",
        text: "All regions of the world will experience reduced crop yields due to climate change.",
        answer: "FALSE",
        explanation: "The passage states some temperate regions 'may initially benefit from longer growing seasons.'"
      },
      {
        id: 2,
        type: "multiple-choice",
        text: "Which group is described as especially at risk from climate change effects on agriculture?",
        options: ["A. Commercial farmers in Europe", "B. Subsistence farmers in developing countries", "C. Agricultural researchers", "D. Food distributors"],
        answer: "B",
        explanation: "The passage states 'Subsistence farmers... are especially at risk.'"
      },
      {
        id: 3,
        type: "fill-in-blank",
        text: "The Paris Agreement includes support for developing countries' __________ efforts.",
        answer: "adaptation",
        explanation: "The passage mentions 'supporting developing countries in their adaptation efforts.'"
      }
    ]
  }
];

const writingTests = [
  {
    id: 1,
    title: "Academic Writing Task 1: Bar Chart",
    taskType: "Task 1",
    instructions: "You should spend about 20 minutes on this task. The chart below shows the number of men and women in further education in Britain in three periods and whether they were studying full-time or part-time. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
    imageDescription: "Bar chart showing: 1970/71 - Men FT: 1000, Men PT: 100, Women FT: 700, Women PT: 50; 1980/81 - Men FT: 900, Men PT: 200, Women FT: 800, Women PT: 200; 1990/91 - Men FT: 800, Men PT: 300, Women FT: 1100, Women PT: 500",
    sampleAnswer: `The bar chart illustrates the number of males and females in further education in Britain across three time periods (1970/71, 1980/81, and 1990/91), divided into full-time and part-time study.

Overall, there was a significant increase in the total number of students in further education over the period, with a notable shift from male-dominated to female-dominated enrollment. Part-time education saw the most dramatic growth, particularly among women.

In 1970/71, men outnumbered women in all categories. The highest figure was for men studying full-time, at approximately 1,000, compared to around 700 women in the same category. Part-time numbers were considerably lower, with only about 100 men and 50 women.

By 1980/81, the gap had narrowed. While full-time male students decreased slightly to around 900, female full-time students rose to about 800. Part-time study became more popular for both genders, reaching 200 for each.

The trend reversed completely by 1990/91. Women studying full-time increased to approximately 1,100, surpassing men's 800. The most striking change was in part-time study, where women reached about 500, significantly more than men's 300.`,
    tips: [
      "Use a clear structure: Introduction, Overview, Body paragraphs",
      "Include specific data points to support your descriptions",
      "Use comparative language: 'significantly more than', 'considerably lower'",
      "Avoid giving opinions — only describe what you see"
    ]
  },
  {
    id: 2,
    title: "Academic Writing Task 2: Education & Technology",
    taskType: "Task 2",
    instructions: "You should spend about 40 minutes on this task. Write about the following topic: In many countries, traditional foods are being replaced by international fast food. This is having a negative effect on families and communities. To what extent do you agree or disagree? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
    sampleAnswer: `The proliferation of international fast food chains in countries around the world has sparked debate about their impact on families and communities. While some argue that this trend is detrimental, I strongly agree that the replacement of traditional foods with fast food has negative consequences for family bonds and community structures.

Firstly, traditional meals often serve as important social occasions for families. In many cultures, preparing and sharing home-cooked food is a time for family members to connect, communicate, and strengthen their relationships. When families opt for fast food instead, they miss these valuable opportunities for interaction. The convenience of fast food may save time, but it comes at the cost of quality family time.

Moreover, traditional cooking knowledge is typically passed down through generations, creating a sense of continuity and cultural identity. Grandmothers teach their grandchildren family recipes, and parents involve children in meal preparation. The decline in traditional food preparation threatens this intergenerational transfer of knowledge and skills.

At the community level, traditional food markets and local restaurants often serve as social hubs where neighbors meet and interact. The replacement of these establishments with international fast food chains can erode community cohesion. Additionally, traditional foods are usually sourced from local farmers and producers, supporting the local economy. Fast food chains typically import ingredients, diverting economic benefits away from local communities.

In conclusion, while fast food offers convenience, its replacement of traditional foods poses significant risks to family relationships and community structures. Governments and communities should take steps to preserve culinary traditions and promote the social benefits of shared meals.`,
    tips: [
      "State your position clearly in the introduction",
      "Use topic sentences to introduce each paragraph",
      "Support arguments with specific examples",
      "Conclude by summarizing your main points",
      "Aim for 250-300 words minimum"
    ]
  }
];

const speakingTests = [
  {
    id: 1,
    title: "Speaking Test 1: Daily Life",
    parts: [
      {
        partNumber: 1,
        title: "Introduction & Interview",
        duration: "4-5 minutes",
        instructions: "The examiner will ask you general questions about yourself and a range of familiar topics.",
        questions: [
          "Can you tell me your full name, please?",
          "Where are you from?",
          "Do you work or are you a student?",
          "What do you like about your hometown?",
          "Do you enjoy cooking? Why or why not?",
          "What kind of food do you prefer?",
          "How do you usually spend your weekends?",
          "Do you prefer to spend time alone or with others?"
        ],
        sampleAnswers: [
          "My full name is [Your Name].",
          "I'm from [City, Country].",
          "I currently work as a / I'm a student at...",
          "What I really like about my hometown is the friendly community and the beautiful parks.",
          "Yes, I do enjoy cooking. I find it quite relaxing, and I love experimenting with different flavors.",
          "I prefer healthy food, especially dishes with lots of vegetables and lean protein.",
          "On weekends, I usually meet friends for coffee, go for a walk in the park, or catch up on reading.",
          "It depends on my mood. Sometimes I need alone time to recharge, but I also enjoy socializing with friends."
        ]
      },
      {
        partNumber: 2,
        title: "Individual Long Turn (Cue Card)",
        duration: "3-4 minutes",
        instructions: "You will be given a topic card. You have 1 minute to prepare and should speak for 1-2 minutes.",
        cueCard: {
          topic: "Describe a place you have visited that had a positive impact on you.",
          bulletPoints: [
            "Where the place is",
            "When you visited it",
            "What you did there",
            "Explain why it had a positive impact on you"
          ]
        },
        sampleAnswer: `I'd like to talk about a trip I took to Kyoto, Japan, last spring. Kyoto is a city famous for its traditional temples, beautiful gardens, and historic districts.

I visited in April during cherry blossom season, which made the experience even more magical. The city was covered in pink blossoms, and the atmosphere was incredibly peaceful.

During my visit, I explored several ancient temples, participated in a traditional tea ceremony, and walked through the famous Arashiyama Bamboo Grove. I also tried authentic Japanese cuisine at local restaurants.

This trip had a profound positive impact on me because it taught me the value of mindfulness and simplicity. Seeing how the Japanese culture emphasizes balance, respect for nature, and living in the moment inspired me to incorporate these principles into my daily life. The tranquility of Kyoto provided a much-needed break from my busy routine, and I returned home feeling refreshed and more focused on what truly matters.`
      },
      {
        partNumber: 3,
        title: "Two-Way Discussion",
        duration: "4-5 minutes",
        instructions: "The examiner will ask you further questions connected to the topic in Part 2.",
        questions: [
          "Do you think traveling is important for personal development?",
          "How has tourism changed in your country over the years?",
          "What are the negative impacts of tourism on local communities?",
          "Should governments encourage or restrict tourism?",
          "How do you think travel will change in the future?"
        ],
        sampleAnswers: [
          "Absolutely. Traveling exposes us to different cultures, perspectives, and ways of life, which broadens our understanding of the world and helps us grow as individuals.",
          "Tourism has grown significantly. More international visitors are coming, and there's been development of infrastructure like hotels and transport networks.",
          "Tourism can lead to overcrowding, increased prices for locals, environmental damage, and sometimes a loss of cultural authenticity.",
          "I think governments should encourage sustainable tourism that benefits both visitors and local communities while protecting cultural heritage and the environment.",
          "I believe we'll see more eco-tourism and virtual travel options. Technology might allow people to experience destinations remotely, though I don't think it will replace physical travel completely."
        ]
      }
    ]
  },
  {
    id: 2,
    title: "Speaking Test 2: Technology",
    parts: [
      {
        partNumber: 1,
        title: "Introduction & Interview",
        duration: "4-5 minutes",
        instructions: "The examiner will ask you general questions about yourself and familiar topics.",
        questions: [
          "Do you use technology every day?",
          "What devices do you use most often?",
          "How has technology changed the way you communicate?",
          "Do you think people spend too much time on their phones?",
          "What technology do you think will be important in the future?"
        ],
        sampleAnswers: [
          "Yes, absolutely. I use technology from the moment I wake up until I go to bed.",
          "My smartphone and laptop are my most-used devices. I rely on them for work, communication, and entertainment.",
          "Technology has made communication instant and global. I can video call family across the world in seconds.",
          "In many cases, yes. I think people, especially young people, are often addicted to their phones and miss out on real-world experiences.",
          "I believe artificial intelligence and renewable energy technology will be crucial for solving future challenges."
        ]
      },
      {
        partNumber: 2,
        title: "Individual Long Turn (Cue Card)",
        duration: "3-4 minutes",
        instructions: "You will be given a topic card. You have 1 minute to prepare and should speak for 1-2 minutes.",
        cueCard: {
          topic: "Describe a piece of technology you find useful.",
          bulletPoints: [
            "What the technology is",
            "What you use it for",
            "How long you have been using it",
            "Explain why you find it useful"
          ]
        },
        sampleAnswer: `I'd like to talk about my noise-canceling headphones, which I consider one of the most useful pieces of technology I own.

I use them primarily for work and study, as they help me concentrate in noisy environments like coffee shops or shared workspaces. I also use them during my commute and for listening to podcasts.

I've been using them for about two years now, and they've become an essential part of my daily routine.

What makes them so useful is their ability to block out distracting background noise, which significantly improves my productivity. They're also wireless, making them convenient to use anywhere. The sound quality is excellent, and they're comfortable enough to wear for hours. In our increasingly noisy world, having a personal quiet space is invaluable.`
      },
      {
        partNumber: 3,
        title: "Two-Way Discussion",
        duration: "4-5 minutes",
        instructions: "The examiner will ask further questions connected to the topic in Part 2.",
        questions: [
          "How has technology affected relationships between people?",
          "Do you think older people struggle with new technology? Why?",
          "Should children be taught about technology from a young age?",
          "What are the risks of relying too heavily on technology?",
          "How can we ensure technology benefits everyone in society?"
        ],
        sampleAnswers: [
          "Technology has both connected and isolated people. While we can communicate globally, face-to-face interaction has decreased.",
          "Some do, because technology evolves rapidly and interfaces aren't always intuitive for those who didn't grow up with it.",
          "Yes, but with balance. Digital literacy is essential, but children also need offline skills and experiences.",
          "Risks include privacy concerns, job displacement, reduced critical thinking, and potential addiction.",
          "Governments and companies should invest in digital education and ensure affordable access for all socioeconomic groups."
        ]
      }
    ]
  }
];

module.exports = {
  listeningTests,
  readingTests,
  writingTests,
  speakingTests
};