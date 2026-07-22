export const UNIT_1_DATA = {
  id: 1,
  title: "Unit 1: Hello Adventure!",
  themeColor: "from-orange-400 to-yellow-400",
  targetVocabulary: ["Hello", "Goodbye", "I am", "Adam", "Leo"],
  
  // المراحل الـ 11 بالكامل
  stages: {
    // Stage 1: Goal
    goal: {
      title: "Our Mission Today! 🎯",
      description: "Learn how to say HELLO and introduce yourself to new friends!",
      audioPrompt: "In this unit, you will learn how to greet friends with Adam and Leo!",
    },

    // Stage 2: Story Script
    story: {
      title: "Playground Meeting 📖",
      scenes: [
        {
          id: 1,
          speaker: "Adam 🧑‍🦱",
          dialogue: "Hello! I am Adam. What's your name?",
          avatar: "/images/adam.png",
          bgImage: "/images/bg_playground.png",
        },
        {
          id: 2,
          speaker: "Leo 🐼",
          dialogue: "Hello Adam! I am Leo!",
          avatar: "/images/leo.png",
          bgImage: "/images/bg_playground.png",
        },
        {
          id: 3,
          speaker: "Joe 🤖",
          dialogue: "Yay! Now Adam and Leo are best friends!",
          avatar: "/images/joe_avatar.png",
          bgImage: "/images/bg_playground.png",
        },
      ],
    },

    // Stage 3: Adventure Exploration
    adventure: {
      title: "Explore the Playground 🧭",
      interactiveObjects: [
        { id: "obj1", label: "Adam", word: "HELLO", x: "20%", y: "50%" },
        { id: "obj2", label: "Leo", word: "I AM LEO", x: "70%", y: "50%" },
      ],
    },

    // Stage 4: Game
    game: {
      title: "Match the Word 🎮",
      question: "Which card says HELLO?",
      options: [
        { id: "hello", text: "Hello 👋", isCorrect: true, image: "/images/card_hello.png" },
        { id: "bye", text: "Goodbye 👋", isCorrect: false, image: "/images/card_bye.png" },
      ],
    },

    // Stage 5: Practice
    practice: {
      title: "Complete the Sentence ✏️",
      prompt: "Hello, ____ Adam!",
      missingWord: "I am",
      choices: ["I am", "Goodbye", "Leo"],
    },

    // Stage 6: Song
    song: {
      title: "Bella's Phonics Song 🎵",
      lyrics: [
        "Hello, Hello! What's your name?",
        "I am Adam, I am Leo!",
        "Hello, Hello! Let's play together!",
      ],
      audioUrl: "/audio/songs/unit1_hello_song.mp3",
    },

    // Stage 7: Phonics Lab
    phonics: {
      title: "Phonics Lab with Bella & Joe 🎙️",
      targetWord: "HELLO",
      phonemes: "/h/ /e/ /l/ /o/",
      sampleAudio: "/audio/phonics/hello.mp3",
      passScore: 70,
    },

    // Stage 8: Challenge
    challenge: {
      title: "Pinky's Star Challenge 🏆",
      durationSeconds: 30,
      rewardStars: 50,
      rewardCoins: 100,
    },

    // Stage 9: Assessment
    assessment: {
      title: "Quick Fun Quiz 🧐",
      questions: [
        {
          id: "q1",
          question: "How do you say hi to a friend?",
          options: ["Hello", "Sleep", "Run"],
          correct: "Hello",
        },
      ],
    },

    // Stage 10: AI Analysis Parameters
    aiAnalysis: {
      trackedSkills: ["Pronunciation Accuracy", "Vocabulary Retention", "Listening Comprehension"],
    },

    // Stage 11: Personal Recommendation
    personalRec: {
      defaultSuggestion: "Great progress! Repeat Phonics Lab to earn 20 bonus coins!",
    },
  },
};
