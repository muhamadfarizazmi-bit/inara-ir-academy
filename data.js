/**
 * =========================================================================
 *  INARA SAFIYA'S STUDY HUB — EDITABLE DATA FILE (data.js)
 * =========================================================================
 *  Everything shown on the website comes from this single file!
 *  Edit any text, names, times, or links below, save, and refresh the page.
 *  All entries marked "Sample" are starter placeholders you can replace.
 * =========================================================================
 */

window.SCHOOL_DATA = {
  // 1. STUDENT PROFILE
  profile: {
    name: "Inara Safiya",
    nickname: "Inara",
    turningAge: 8,
    turningYear: 2027,
    school: "IR Academy",
    grade: "Year 2 / Grade 2 (Sample)",
    classRoom: "Lavender Stars",
    motto: "Stay curious, shine bright, and keep smiling! ✨",
    favoriteColor: "Purple & Lilac",
    favoriteCharacter: "Cheeky Bunny Buddy",
    avatar: "assets/inara-avatar.jpg",
    mascot: "assets/mascot.jpg",
    banner: "assets/study-banner.jpg"
  },

  // 2. DAILY MOODS & MASCOT CHEERS
  moods: [
    { id: "excited", label: "Excited", icon: "✨", reply: "Yay! That sparkle energy is going to make today amazing!" },
    { id: "happy", label: "Happy", icon: "💜", reply: "Love that big smile, Inara! Ready for a fun school day?" },
    { id: "focused", label: "Focused", icon: "🎯", reply: "Superstar mode ON! Let's check off one mission at a time." },
    { id: "creative", label: "Creative", icon: "🎨", reply: "Ooh! Grab your purple pencils—today is great for big ideas!" },
    { id: "sleepy", label: "Sleepy", icon: "🌙", reply: "Stretch your arms, sip some water, and take it nice and easy!" }
  ],

  mascotQuotes: [
    "You've got this, Inara! One tiny step makes a big win! 💜",
    "Cheeky reminder: drinking water gives your brain sparkle power!",
    "Mistakes just mean your brain is growing stronger. Keep going!",
    "Time for a quick stretch? Wiggle your ears like a bunny! 🐰",
    "Every completed homework earns you shiny purple stars! ⭐",
    "Be kind, ask cool questions, and enjoy learning at IR Academy!"
  ],

  // 3. QUICK LINKS / STUDY SHELF (replace "#" with real school URLs)
  quickLinks: [
    {
      id: "link-classroom",
      title: "Online Classroom",
      description: "Join live IR Academy lessons",
      url: "#replace-with-classroom-link",
      color: "lilac",
      icon: "laptop",
      tag: "Daily"
    },
    {
      id: "link-library",
      title: "Story Library",
      description: "Read fun picture books online",
      url: "#replace-with-library-link",
      color: "berry",
      icon: "book",
      tag: "Reading"
    },
    {
      id: "link-math",
      title: "Math Playground",
      description: "Play number & puzzle games",
      url: "#replace-with-math-link",
      color: "plum",
      icon: "calculator",
      tag: "Fun"
    },
    {
      id: "link-art",
      title: "Art & Drawing Pad",
      description: "Share doodles for class showcase",
      url: "#replace-with-art-link",
      color: "lilac",
      icon: "palette",
      tag: "Creative"
    },
    {
      id: "link-notice",
      title: "School Notice Board",
      description: "Announcements from IR Academy",
      url: "#replace-with-notice-link",
      color: "sky",
      icon: "bell",
      tag: "Updates"
    },
    {
      id: "link-parent",
      title: "Parent Portal",
      description: "Quick access for Mom & Dad",
      url: "#replace-with-parent-link",
      color: "berry",
      icon: "shield",
      tag: "Parents"
    }
  ],

  // 4. WEEKLY TIMETABLE
  // Tip: Prefer Sunday–Thursday? Simply reorder/rename the keys below!
  timetable: {
    Monday: [
      { time: "08:30 – 09:00", subject: "Morning Assembly", teacher: "Ms. Hana", room: "Main Hall (Online)", color: "lilac", type: "Homeroom", url: "#assembly" },
      { time: "09:00 – 09:45", subject: "English Reading", teacher: "Ms. Hana Rahman", room: "Room A1", color: "berry", type: "Live Class", url: "#english" },
      { time: "09:45 – 10:05", subject: "Snack & Stretch Break", teacher: "—", room: "Grab a yummy snack!", color: "break", type: "Break", url: "" },
      { time: "10:05 – 10:50", subject: "Mathematics", teacher: "Mr. Amir Hakim", room: "Room B2", color: "plum", type: "Live Class", url: "#math" },
      { time: "10:50 – 11:35", subject: "Science Explorers", teacher: "Ms. Nadia Yusuf", room: "Lab Stream", color: "mint", type: "Live Class", url: "#science" },
      { time: "11:35 – 12:15", subject: "Creative Art", teacher: "Ms. Sofia Lee", room: "Art Studio", color: "peach", type: "Activity", url: "#art" }
    ],
    Tuesday: [
      { time: "08:30 – 09:15", subject: "Mathematics", teacher: "Mr. Amir Hakim", room: "Room B2", color: "plum", type: "Live Class", url: "#math" },
      { time: "09:15 – 10:00", subject: "English Writing", teacher: "Ms. Hana Rahman", room: "Room A1", color: "berry", type: "Live Class", url: "#english" },
      { time: "10:00 – 10:20", subject: "Snack & Stretch Break", teacher: "—", room: "Water + blink break!", color: "break", type: "Break", url: "" },
      { time: "10:20 – 11:05", subject: "World & Community", teacher: "Ms. Nadia Yusuf", room: "Room C1", color: "sky", type: "Live Class", url: "#social" },
      { time: "11:05 – 11:50", subject: "Computing & Coding", teacher: "Mr. Daniel Tan", room: "Tech Lab", color: "lilac", type: "Lab", url: "#coding" }
    ],
    Wednesday: [
      { time: "08:30 – 09:15", subject: "Science Explorers", teacher: "Ms. Nadia Yusuf", room: "Lab Stream", color: "mint", type: "Live Class", url: "#science" },
      { time: "09:15 – 10:00", subject: "English Phonics", teacher: "Ms. Hana Rahman", room: "Room A1", color: "berry", type: "Live Class", url: "#english" },
      { time: "10:00 – 10:20", subject: "Snack & Stretch Break", teacher: "—", room: "Rest your eyes!", color: "break", type: "Break", url: "" },
      { time: "10:20 – 11:05", subject: "Mathematics", teacher: "Mr. Amir Hakim", room: "Room B2", color: "plum", type: "Live Class", url: "#math" },
      { time: "11:05 – 11:50", subject: "Music & Rhythm", teacher: "Ms. Sofia Lee", room: "Studio M", color: "peach", type: "Activity", url: "#music" }
    ],
    Thursday: [
      { time: "08:30 – 09:15", subject: "English Storytelling", teacher: "Ms. Hana Rahman", room: "Room A1", color: "berry", type: "Live Class", url: "#english" },
      { time: "09:15 – 10:00", subject: "Mathematics Games", teacher: "Mr. Amir Hakim", room: "Room B2", color: "plum", type: "Workshop", url: "#math" },
      { time: "10:00 – 10:20", subject: "Snack & Stretch Break", teacher: "—", room: "Stretch like a star!", color: "break", type: "Break", url: "" },
      { time: "10:20 – 11:05", subject: "Creative Art", teacher: "Ms. Sofia Lee", room: "Art Studio", color: "peach", type: "Activity", url: "#art" },
      { time: "11:05 – 11:50", subject: "Language Club", teacher: "Ms. Farah Azman", room: "Room D1", color: "sky", type: "Live Class", url: "#lang" }
    ],
    Friday: [
      { time: "08:30 – 09:15", subject: "Weekly Revision", teacher: "Ms. Hana Rahman", room: "Room A1", color: "lilac", type: "Review", url: "#review" },
      { time: "09:15 – 10:00", subject: "Show & Tell", teacher: "All Teachers", room: "Main Hall (Online)", color: "berry", type: "Special", url: "#showtell" },
      { time: "10:00 – 10:20", subject: "Snack & Stretch Break", teacher: "—", room: "Happy Friday break!", color: "break", type: "Break", url: "" },
      { time: "10:20 – 11:05", subject: "Mini Quiz Time", teacher: "Mr. Amir Hakim", room: "Room B2", color: "plum", type: "Quiz", url: "#quiz" },
      { time: "11:05 – 11:45", subject: "Fun Coding & Puzzles", teacher: "Mr. Daniel Tan", room: "Tech Lab", color: "mint", type: "Club", url: "#coding" }
    ]
  },

  // 5. STARTER HOMEWORK LIST
  homework: [
    {
      id: "hw-1",
      title: "Read 'The Little Star Lantern' (Pages 1–10)",
      subject: "English",
      due: "2027-01-05",
      notes: "Underline 3 new words you like and practice reading aloud.",
      done: false,
      color: "berry"
    },
    {
      id: "hw-2",
      title: "Addition & Subtraction Practice Sheet #1",
      subject: "Mathematics",
      due: "2027-01-06",
      notes: "Complete questions 1–10 using numbers up to 100.",
      done: false,
      color: "plum"
    },
    {
      id: "hw-3",
      title: "Draw Your Favorite Plant or Flower",
      subject: "Science",
      due: "2027-01-08",
      notes: "Label roots, stem, leaf, and petal with your favorite colors!",
      done: false,
      color: "mint"
    },
    {
      id: "hw-4",
      title: "Decorate Your Online Notebook Cover",
      subject: "Creative Art",
      due: "2027-01-04",
      notes: "Use purple, pink, stars, or stickers to show your style.",
      done: true,
      color: "peach"
    },
    {
      id: "hw-5",
      title: "Write 3 Sentences About Yourself",
      subject: "English",
      due: "2027-01-07",
      notes: "Tell your class your name, favorite hobby, and a fun fact!",
      done: false,
      color: "berry"
    }
  ],

  // 6. QUIZZES, TESTS & EXAMS
  assessments: [
    {
      id: "as-1",
      title: "Number Bonds & Skip Counting Quiz",
      kind: "Quiz",
      subject: "Mathematics",
      date: "2027-01-12",
      time: "10:20 AM",
      status: "Upcoming",
      score: "",
      topics: ["Skip counting by 2s, 5s, and 10s", "Adding within 50", "Simple word puzzles"],
      tip: "Count on your fingers or draw little purple stars to double-check!",
      color: "plum"
    },
    {
      id: "as-2",
      title: "Spelling Bee Check-In #1",
      kind: "Quiz",
      subject: "English",
      date: "2027-01-15",
      time: "09:15 AM",
      status: "Upcoming",
      score: "",
      topics: ["Days of the week", "Color words (purple, lilac, pink)", "Friendly action verbs"],
      tip: "Say each word slowly and clap the syllables together.",
      color: "berry"
    },
    {
      id: "as-3",
      title: "Living Things & Habitats Test",
      kind: "Test",
      subject: "Science",
      date: "2027-01-22",
      time: "10:50 AM",
      status: "Upcoming",
      score: "",
      topics: ["Parts of a plant", "Needs of animals", "Day and night sky"],
      tip: "Remember: plants need sunlight, water, air, and soil!",
      color: "mint"
    },
    {
      id: "as-4",
      title: "Term 1 Mid-Year Showcase Exam",
      kind: "Exam",
      subject: "All Core Subjects",
      date: "2027-02-18",
      time: "09:00 AM",
      status: "Upcoming",
      score: "",
      topics: ["Reading comprehension", "Addition & subtraction", "Creative short writing"],
      tip: "Sleep early the night before and smile—you already learned so much!",
      color: "lilac"
    },
    {
      id: "as-5",
      title: "Welcome Warm-Up Mini Check",
      kind: "Quiz",
      subject: "Homeroom",
      date: "2026-12-22",
      time: "09:00 AM",
      status: "Completed",
      score: "10 / 10 ⭐",
      topics: ["Using the mute button", "Raising your virtual hand", "Classroom kindness rules"],
      tip: "Awesome job completing your very first IR Academy check-in!",
      color: "sky"
    }
  ],

  // 7. BUILT-IN INTERACTIVE PRACTICE QUIZ (for fun + earning stars!)
  practiceQuiz: [
    {
      question: "What is 24 + 16?",
      options: ["38", "40", "42", "36"],
      answer: 1,
      hint: "20 + 10 = 30, and 4 + 6 = 10!",
      subject: "Math"
    },
    {
      question: "Which part of a plant drinks up water from the soil?",
      options: ["Petals", "Leaves", "Roots", "Seeds"],
      answer: 2,
      hint: "They hide underneath the ground like tiny straws.",
      subject: "Science"
    },
    {
      question: "Which word is spelled correctly?",
      options: ["Purpel", "Pirple", "Purple", "Purpll"],
      answer: 2,
      hint: "Inara's favorite color starts with P-U-R!",
      subject: "English"
    },
    {
      question: "How many days are there in one full week?",
      options: ["5 days", "6 days", "7 days", "8 days"],
      answer: 2,
      hint: "Count Monday all the way through Sunday!",
      subject: "Trivia"
    },
    {
      question: "If you skip count by 5s: 5, 10, 15, ___, 25. What number is missing?",
      options: ["18", "20", "21", "22"],
      answer: 1,
      hint: "Add 5 more to 15.",
      subject: "Math"
    }
  ],

  // 8. CLASSMATES (Sample placeholder friends — replace with real classmates)
  classmates: [
    { id: "cm-1", name: "Amina Khalid", nickname: "Mina", hobby: "Origami & drawing cats", favorite: "Art", birthday: "March", animal: "cat", bg: "#FCE4F3" },
    { id: "cm-2", name: "Maya Chen", nickname: "May", hobby: "Piano & sticker collecting", favorite: "Music", birthday: "June", animal: "bunny", bg: "#EDE4FF" },
    { id: "cm-3", name: "Zara Patel", nickname: "Zee", hobby: "Space facts & puzzles", favorite: "Science", birthday: "September", animal: "fox", bg: "#FFEFE0" },
    { id: "cm-4", name: "Lina Ahmed", nickname: "Lili", hobby: "Reading mystery books", favorite: "English", birthday: "November", animal: "bear", bg: "#E1F5FE" },
    { id: "cm-5", name: "Chloe Tan", nickname: "Coco", hobby: "Baking cupcakes with Mom", favorite: "Math", birthday: "January", animal: "panda", bg: "#E6F9F0" },
    { id: "cm-6", name: "Noor Hassan", nickname: "Nori", hobby: "Block coding & robotics", favorite: "Coding", birthday: "April", animal: "owl", bg: "#F0E6FF" },
    { id: "cm-7", name: "Emma Grace", nickname: "Em", hobby: "Ballet & gardening", favorite: "Nature", birthday: "July", animal: "koala", bg: "#FFF0F5" },
    { id: "cm-8", name: "Yara Mansour", nickname: "Yari", hobby: "Painting rainbows", favorite: "Art", birthday: "October", animal: "deer", bg: "#ECE8FF" }
  ],

  // 9. TEACHERS (Sample placeholder teachers)
  teachers: [
    {
      id: "tc-1",
      name: "Ms. Hana Rahman",
      role: "Homeroom & English Teacher",
      email: "hana.rahman@ir-academy.example",
      hours: "Mon–Thu, 1:00 – 2:00 PM",
      note: "Welcome to our class, Inara! I can't wait to hear your favorite stories.",
      color: "berry",
      animal: "owl",
      roomUrl: "#english"
    },
    {
      id: "tc-2",
      name: "Mr. Amir Hakim",
      role: "Mathematics Teacher",
      email: "amir.hakim@ir-academy.example",
      hours: "Tue & Thu, 2:00 – 3:00 PM",
      note: "Numbers are like magic puzzles—let's solve them together with a smile!",
      color: "plum",
      animal: "bear",
      roomUrl: "#math"
    },
    {
      id: "tc-3",
      name: "Ms. Nadia Yusuf",
      role: "Science & World Teacher",
      email: "nadia.yusuf@ir-academy.example",
      hours: "Mon & Wed, 1:30 – 2:30 PM",
      note: "Bring your biggest 'Why?' questions—every explorer starts with curiosity!",
      color: "mint",
      animal: "cat",
      roomUrl: "#science"
    },
    {
      id: "tc-4",
      name: "Ms. Sofia Lee",
      role: "Art & Music Teacher",
      email: "sofia.lee@ir-academy.example",
      hours: "Wed & Thu, 12:30 – 1:30 PM",
      note: "Use all your favorite purples, sparkles, and bold lines in Art Studio!",
      color: "peach",
      animal: "bunny",
      roomUrl: "#art"
    },
    {
      id: "tc-5",
      name: "Mr. Daniel Tan",
      role: "Computing & Coding Teacher",
      email: "daniel.tan@ir-academy.example",
      hours: "Tue & Fri, 1:00 – 2:00 PM",
      note: "Get ready to build cute animations, games, and clever little projects!",
      color: "lilac",
      animal: "fox",
      roomUrl: "#coding"
    },
    {
      id: "tc-6",
      name: "Ms. Farah Azman",
      role: "Language Club Mentor",
      email: "farah.azman@ir-academy.example",
      hours: "Thu, 1:30 – 2:30 PM",
      note: "Learning new words opens doors to friends all around the world.",
      color: "sky",
      animal: "deer",
      roomUrl: "#lang"
    }
  ],

  // 10. SCHOOL ACTIVITIES & EVENTS
  activities: [
    {
      id: "act-1",
      title: "Virtual Pajama & Story Day",
      category: "Fun Day",
      date: "2027-01-08",
      time: "10:00 AM",
      description: "Wear your coziest pajamas, bring a plushie buddy, and enjoy storytime together!",
      badge: "Bring a plushie!",
      color: "lilac",
      joined: true
    },
    {
      id: "act-2",
      title: "Show & Tell: Something Purple!",
      category: "Show & Tell",
      date: "2027-01-15",
      time: "09:15 AM",
      description: "Pick one favorite purple toy, drawing, or book and tell the class why you love it.",
      badge: "Stage time",
      color: "berry",
      joined: false
    },
    {
      id: "act-3",
      title: "DIY Bookmark Art Workshop",
      category: "Art",
      date: "2027-01-20",
      time: "11:30 AM",
      description: "Fold and decorate your own bunny-ear bookmark using paper, markers, and ribbon.",
      badge: "Supplies: paper & pens",
      color: "peach",
      joined: false
    },
    {
      id: "act-4",
      title: "Mini Science Lab: Magic Walking Water",
      category: "Science",
      date: "2027-01-27",
      time: "10:50 AM",
      description: "Watch colors climb across paper towels to mix brand new pastel shades!",
      badge: "Parent helper fun",
      color: "mint",
      joined: false
    },
    {
      id: "act-5",
      title: "10-Book Reading Star Challenge",
      category: "Challenge",
      date: "2027-02-01 – 2027-02-28",
      time: "Anytime",
      description: "Read 10 picture or chapter books and earn a shiny IR Academy Reader Certificate!",
      badge: "Certificate reward",
      color: "sky",
      joined: false
    },
    {
      id: "act-6",
      title: "ScratchJr Animation Club",
      category: "Club",
      date: "Every Friday",
      time: "11:05 AM",
      description: "Make cute characters dance, jump, and tell mini stories using colorful coding blocks.",
      badge: "Weekly club",
      color: "plum",
      joined: true
    }
  ],

  // 11. UNLOCKABLE STICKER COLLECTION (earned with Stars!)
  stickers: [
    { id: "st-1", name: "Welcome Star", icon: "⭐", starsNeeded: 0, desc: "Starting IR Academy!" },
    { id: "st-2", name: "Lilac Bow", icon: "🎀", starsNeeded: 10, desc: "Earn 10 purple stars" },
    { id: "st-3", name: "Study Bunny", icon: "🐰", starsNeeded: 20, desc: "Earn 20 purple stars" },
    { id: "st-4", name: "Night Moon", icon: "🌙", starsNeeded: 35, desc: "Earn 35 purple stars" },
    { id: "st-5", name: "Sparkle Heart", icon: "💜", starsNeeded: 50, desc: "Earn 50 purple stars" },
    { id: "st-6", name: "Royal Crown", icon: "👑", starsNeeded: 75, desc: "Earn 75 purple stars" }
  ],

  // 12. DEFAULT PERSONAL STICKY NOTES (Inara can add/delete her own!)
  defaultNotes: [
    { id: "note-1", text: "Practice typing my full name: Inara Safiya ✨", color: "lilac" },
    { id: "note-2", text: "Bring my purple water bottle before online class!", color: "pink" },
    { id: "note-3", text: "Goal: Read 15 minutes every evening 📖", color: "butter" }
  ]
};
