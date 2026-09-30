
const blogs = [
  {
    id: 1,
    title: "The Future of Artificial Intelligence",
    category: "AI",
    author: "Admin",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995",
    description:
      "Artificial intelligence is changing the way we work, learn and communicate.",
    content:
      "Artificial Intelligence is one of the fastest growing technologies in the world. From healthcare to education and software development, AI is changing the way people solve problems and interact with technology."
  },

  {
    id: 2,
    title: "Getting Started With React",
    category: "Web Development",
    author: "Fiza",
    image:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee",
    description:
      "Learn the basic concepts you need to start building applications with React.",
    content:
      "React is a JavaScript library used for creating user interfaces. It allows developers to create reusable components and build modern single-page applications."
  },

  {
    id: 3,
    title: "JavaScript Tips Every Beginner Should Know",
    category: "Programming",
    author: "Admin",
    image:
      "https://images.unsplash.com/photo-1627398242454-45a1465c2479",
    description:
      "Some useful JavaScript concepts that every beginner developer should understand.",
    content:
      "JavaScript is one of the most popular programming languages. Beginners should understand variables, functions, arrays, objects, loops and asynchronous programming."
  },

  {
    id: 4,
    title: "Why Responsive Web Design Matters",
    category: "Web Development",
    author: "Admin",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    description:
      "Learn why websites should work perfectly on mobile, tablet and desktop.",
    content:
      "Responsive web design allows a website to adapt to different screen sizes. CSS Grid, Flexbox and media queries are important tools for creating responsive websites."
  },

  {
    id: 5,
    title: "Technology in Modern Education",
    category: "Education",
    author: "Fiza",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7",
    description:
      "Technology is transforming the way students learn and teachers teach.",
    content:
      "Modern education is increasingly using digital tools, online classrooms, artificial intelligence and interactive learning platforms."
  },

  {
    id: 6,
    title: "Building a Successful Tech Career",
    category: "Lifestyle",
    author: "Admin",
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902",
    description:
      "Some practical tips for students who want to build a career in technology.",
    content:
      "Building a technology career requires continuous learning, practical projects, communication skills and consistency."
  },
  {
    id: 7,
    title: "How Connected Devices Are Changing Everyday Life",
    category: "Technology",
    author: "Admin",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475",
    description: "A practical look at the connected devices quietly reshaping homes and workplaces.",
    content: "Connected devices can make routine tasks more convenient, from monitoring energy use to keeping track of equipment. Their usefulness depends on solving a real problem, working reliably, and giving people clear control over the information they share.\n\nBefore adopting a connected product, check how long it will receive updates, whether it works with existing tools, and what happens if its service goes offline. Thoughtful choices make connected technology more helpful and less likely to become another device to maintain."
  },
  {
    id: 8,
    title: "A Practical Guide to Protecting Your Digital Privacy",
    category: "Technology",
    author: "Fiza",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3",
    description: "Simple habits that reduce risk without making daily technology harder to use.",
    content: "Digital privacy improves when people know which accounts and apps hold their information. Start with unique passwords stored in a password manager, enable multi-factor authentication, and remove apps that no longer serve a purpose.\n\nReview location, camera, and contact permissions every few months. Be cautious with unexpected links and requests for verification codes. These small routines cannot eliminate every threat, but they make common account takeovers and accidental oversharing much less likely."
  },
  {
    id: 9,
    title: "Choosing the Right Tools for a Small Tech Setup",
    category: "Technology",
    author: "Admin",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    description: "Build a reliable everyday setup by matching tools to the work you actually do.",
    content: "A useful technology setup begins with the tasks it needs to support. A dependable computer, a comfortable display, secure backups, and a stable internet connection usually matter more than collecting specialized accessories.\n\nWrite down the bottlenecks you encounter during a normal week before buying anything. Compare repairability, support life, and compatibility alongside the headline specifications. A smaller set of well-supported tools is easier to secure, maintain, and use consistently."
  },
  {
    id: 10,
    title: "Understanding Variables, Functions, and Scope",
    category: "Programming",
    author: "Fiza",
    image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4",
    description: "Learn how the basic building blocks of a program fit together in practice.",
    content: "Variables give meaningful names to values, while functions package steps that can be run when needed. Scope describes where a name is available, helping keep implementation details local and reducing accidental interference between parts of a program.\n\nA good way to practice is to write a small function that accepts input, transforms it, and returns a result. Give values descriptive names and keep each function focused. These habits make even short programs easier to test and extend."
  },
  {
    id: 11,
    title: "Debugging Programs with a Repeatable Method",
    category: "Programming",
    author: "Admin",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c",
    description: "Turn confusing bugs into smaller questions you can investigate and verify.",
    content: "When a program behaves unexpectedly, first reproduce the issue with the smallest input that still causes it. Read the error message carefully, inspect the values at the point of failure, and compare what the code does with what you expected it to do.\n\nChange one thing at a time and rerun the same reproduction. Once the fix works, add a test for the discovered edge case. A repeatable debugging process replaces guesswork with evidence and helps prevent the same defect from returning."
  },
  {
    id: 12,
    title: "Where Artificial Intelligence Helps Most Today",
    category: "AI",
    author: "Admin",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995",
    description: "Explore practical AI uses while keeping human judgment in the loop.",
    content: "AI systems are useful when they reduce repetitive work, find patterns in large collections of information, or help people explore a first draft. Examples include sorting support requests, transcribing meetings, and helping researchers search documents.\n\nThese systems can also produce confident mistakes or reflect gaps in their training data. Good deployments make outputs reviewable, protect sensitive information, and provide a way to correct errors. The strongest results come when AI supports accountable people rather than replacing their judgment."
  },
  {
    id: 13,
    title: "Making Sense of Machine Learning Data",
    category: "AI",
    author: "Fiza",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
    description: "Why representative, carefully prepared data matters to machine learning.",
    content: "A machine-learning model learns patterns from examples, so the examples shape what it can and cannot do. Missing values, duplicated records, unbalanced groups, and labels that do not reflect reality can all undermine a model before training begins.\n\nDocument where data came from, check how well it represents the intended use, and keep a separate evaluation set. Measuring errors across different groups can reveal problems hidden by a single overall score. Reliable data work is as important as choosing an algorithm."
  },
  {
    id: 14,
    title: "Building Faster Websites Without Sacrificing Quality",
    category: "Web Development",
    author: "Admin",
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6",
    description: "A balanced approach to web performance, from image delivery to efficient code.",
    content: "A fast website starts with measuring what visitors experience. Large images are a common source of delay, so choose appropriate dimensions, modern formats, and responsive delivery. Avoid loading scripts or fonts that the page does not need.\n\nUse browser performance tools to identify the slowest resources and test on mobile connections as well as a fast desktop. Make improvements one at a time and verify that accessibility and visual quality remain intact. Performance work is most effective when it follows real measurements."
  },
  {
    id: 15,
    title: "Designing Better Habits for Lifelong Learning",
    category: "Education",
    author: "Fiza",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7",
    description: "Use small goals, active practice, and reflection to make learning stick.",
    content: "Learning becomes more manageable when a broad goal is divided into concrete weekly tasks. Instead of only rereading notes, try recalling ideas from memory, explaining them in your own words, and applying them to a small project.\n\nLeave time between practice sessions so you revisit material after a delay. Keep a short record of what was difficult and what improved. This feedback helps you adjust your approach and makes progress visible even when a subject takes time to master."
  },
  {
    id: 16,
    title: "Making Online Classes More Engaging",
    category: "Education",
    author: "Admin",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b",
    description: "Simple ways educators can make digital lessons more active and inclusive.",
    content: "Online lessons work best when learners have regular opportunities to do more than watch. Short questions, guided exercises, small-group discussion, and clear milestones help participants stay involved and show where they need support.\n\nOffer materials in accessible formats and provide more than one way to participate. A concise recap after class gives learners a dependable reference point. Thoughtful structure makes a remote classroom feel welcoming without filling every minute with activity."
  },
  {
    id: 17,
    title: "Creating a Sustainable Workday Routine",
    category: "Lifestyle",
    author: "Admin",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72",
    description: "Build a daily rhythm that protects attention, rest, and time away from work.",
    content: "A sustainable routine is less about filling every hour and more about deciding where attention matters. Choose a short list of priorities, group similar tasks, and leave space for unexpected work. Regular breaks can make focused periods easier to maintain.\n\nSet a clear stopping point and create a small end-of-day ritual, such as noting the next task and closing work tabs. Routines should adapt to real responsibilities and energy levels. The aim is a repeatable structure that supports good work without taking over the rest of life."
  },
  {
    id: 18,
    title: "Finding Balance in a Screen-Filled World",
    category: "Lifestyle",
    author: "Fiza",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    description: "Make technology use more intentional with a few practical boundaries.",
    content: "Screens are part of work, communication, and entertainment, so balance rarely means avoiding them completely. It can help to identify the moments when automatic checking interrupts something important, then change the environment: silence nonessential alerts or keep a phone outside the bedroom.\n\nReplace a habit with something specific, such as a short walk or reading a paper book. Review how the change feels after a week and adjust it to fit your day. Intentional use is a flexible practice, not a strict rulebook."
  },
  {
    id: 19,
    title: "Designing Clear Interfaces with Visual Hierarchy",
    category: "Design",
    author: "Admin",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5",
    description: "Use scale, spacing, and contrast to help people find what matters first.",
    content: "Visual hierarchy helps people understand a page without reading every element in order. A clear heading, consistent spacing, and deliberate contrast can show which information is primary and what action is available next.\n\nStart by ranking content by importance, then use a small set of type sizes and spacing values to express that order. Check the page at a glance and with keyboard navigation. When hierarchy is working, the interface feels easier to scan rather than merely more decorated."
  },
  {
    id: 20,
    title: "Choosing Color for Readable Digital Products",
    category: "Design",
    author: "Fiza",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d",
    description: "Build a useful color system that supports readability and clear meaning.",
    content: "Color can establish emphasis and communicate states, but it should not carry meaning alone. Pair color with text, icons, or shape so that important feedback remains understandable to people with different forms of color vision.\n\nCheck text contrast against its actual background and test the palette across buttons, errors, and disabled states. A small, consistent palette is easier to maintain than a collection of one-off colors. Good color choices support content instead of competing with it."
  },
  {
    id: 21,
    title: "From Sketch to Useful Product Prototype",
    category: "Design",
    author: "Admin",
    image: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c",
    description: "Use lightweight prototypes to answer design questions before implementation.",
    content: "A prototype is most valuable when it tests a specific question. A rough paper sketch can reveal whether a flow makes sense, while an interactive mockup can test labels, navigation, or the order of steps. The appropriate level of detail depends on what the team needs to learn.\n\nAsk participants to complete a realistic task and watch where they hesitate. Record observations rather than explaining the interface as they use it. Use those findings to refine the design before investing in production code."
  },
  {
    id: 22,
    title: "Understanding Cash Flow in a Small Business",
    category: "Business",
    author: "Admin",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f",
    description: "Track the timing of money in and out to make clearer operating decisions.",
    content: "A business can be profitable on paper and still struggle if payments arrive after bills are due. A cash-flow forecast lists expected receipts and expenses by date, making timing gaps visible before they become urgent.\n\nUpdate the forecast regularly with actual figures and note which assumptions are uncertain. Follow up on invoices, plan for taxes, and keep an appropriate reserve where possible. Clear cash-flow information helps owners make measured decisions about hiring, inventory, and investment."
  },
  {
    id: 23,
    title: "Building Customer Trust Through Reliable Service",
    category: "Business",
    author: "Fiza",
    image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902",
    description: "Consistent communication and follow-through are the foundation of lasting trust.",
    content: "Customers learn whether a business is dependable through repeated small interactions. Clear pricing, realistic delivery estimates, and prompt updates help people know what to expect. When something goes wrong, acknowledging it early is more useful than making promises that cannot be kept.\n\nInvite feedback through a channel someone will actually monitor, then close the loop by explaining what changed. Reliable service is a process that teams can practice and improve, not simply a slogan on a website."
  },
  {
    id: 24,
    title: "Setting Useful Goals for a Growing Team",
    category: "Business",
    author: "Admin",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978",
    description: "Connect team priorities to measurable outcomes without losing flexibility.",
    content: "Useful goals describe an outcome people can recognize, not just a list of activities. A team might aim to reduce the time it takes customers to get help, then choose measures that show both speed and quality.\n\nLimit active priorities so that people can focus, and revisit assumptions as conditions change. Regular check-ins should surface obstacles and support coordination rather than turn every task into a status report. Shared goals work best when teams understand why they matter."
  },
  {
    id: 25,
    title: "How Scientists Test an Explanation",
    category: "Science",
    author: "Admin",
    image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d",
    description: "A closer look at evidence, repeatable methods, and the limits of a conclusion.",
    content: "Scientific explanations are evaluated by comparing their predictions with observations. Researchers define a question, choose a method that can address it, and record how evidence was gathered so others can assess the result.\n\nOne study rarely settles a complex question. Replication, different methods, and careful review help show whether a finding is robust. Good science also communicates uncertainty and the limits of what the evidence can support, leaving room for better explanations as knowledge grows."
  },
  {
    id: 26,
    title: "The Hidden Work Behind Clean Drinking Water",
    category: "Science",
    author: "Fiza",
    image: "https://images.unsplash.com/photo-1530053969600-caed2596d242",
    description: "Explore the monitoring and treatment steps that make safe water possible.",
    content: "Safe drinking water depends on a chain of protections, from the health of a source to treatment, testing, and distribution. Treatment plants use processes such as filtration and disinfection to remove particles and reduce harmful microorganisms.\n\nRegular sampling helps operators detect changes and respond before a problem reaches households. Local water systems publish information about their sources and testing, giving residents a clearer picture of the work behind a reliable tap. Protecting watersheds is an important part of that system too."
  },
  {
    id: 27,
    title: "Reading the Night Sky with a Beginner's Telescope",
    category: "Science",
    author: "Admin",
    image: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564",
    description: "Start observing the Moon and planets with patient, practical preparation.",
    content: "A first telescope does not need to be complicated. Learn to align its finder, steady the mount, and begin with a bright object such as the Moon. A low magnification makes it easier to locate targets and keeps more of the sky in view.\n\nGive your eyes time to adjust to darkness and choose a location away from bright lights. A star chart or astronomy app can help identify what is visible, but looking carefully matters more than expensive equipment. Keep notes about the conditions and what you observe."
  },
  {
    id: 28,
    title: "Planning a Relaxed Weekend City Break",
    category: "Travel",
    author: "Fiza",
    image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455",
    description: "See more by leaving room in your itinerary for slow moments and surprises.",
    content: "A short city trip can feel richer when it has a few anchors instead of a packed schedule. Choose one or two neighborhoods to explore each day, check transit options, and reserve time for meals and rest.\n\nLook for local museums, markets, or walking routes that match your interests, and keep a backup plan for weather. Leave one open block in the itinerary for a recommendation or discovery along the way. A little flexibility often makes travel more enjoyable than rushing between every landmark."
  },
  {
    id: 29,
    title: "Traveling Light with a Thoughtful Packing List",
    category: "Travel",
    author: "Admin",
    image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828",
    description: "Pack for the activities and conditions you expect, not every possibility.",
    content: "A useful packing list begins with the trip itself: weather, length, planned activities, and access to laundry. Choose clothes that work together and prioritize comfortable shoes. Keep essential medication, documents, and a change of clothes easy to reach.\n\nCheck baggage limits before leaving and remove items that do not support a specific need. A small repair kit and reusable water bottle can be useful, but avoid packing duplicates out of habit. Traveling with less makes moving between places simpler and leaves room for what you bring home."
  },
  {
    id: 30,
    title: "Being a Considerate Guest in a New Place",
    category: "Travel",
    author: "Admin",
    image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1",
    description: "Small choices can help visitors respect local customs, communities, and places.",
    content: "Responsible travel starts with learning a little about local customs and following guidance from the people who live there. Ask before photographing individuals, support locally owned businesses when practical, and treat shared spaces with care.\n\nStay on marked paths in natural areas, reduce unnecessary waste, and be mindful of noise in residential neighborhoods. No visitor can know every local expectation in advance, but listening, asking respectfully, and correcting mistakes goes a long way toward making a visit more considerate."
  }
];

export default blogs;
