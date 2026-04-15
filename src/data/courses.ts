export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
}

export interface CodingTask {
  question: string;
  starter_code: string;
  expected_output: string;
}

export interface MiniGame {
  type: 'decision_tree' | 'classification' | 'neural_network';
  title: string;
  description: string;
  interaction_logic: string;
  module_link: string;
}

export interface Module {
  id: string;
  title: string;
  content: string;
  concepts: string[];
  example: string;
  quiz: QuizQuestion[];
  coding?: CodingTask;
  mini_game?: MiniGame;
}

export interface YouTubeRecommendation {
  title: string;
  url: string;
}

export interface CourseData {
  id: string;
  title: string;
  description: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  thumbnail_url: string;
  modules: Module[];
  continue_learning: string;
  progress: number;
  youtube_recommendations: YouTubeRecommendation[];
}

export const coursesData: CourseData[] = [
  {
    id: 'ml-mastery',
    title: 'Machine Learning Mastery',
    description: 'Learn how computers learn from data without being explicitly programmed. From linear regression to advanced algorithms.',
    level: 'Beginner',
    duration: '10 Hours',
    thumbnail_url: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&q=80&w=800',
    progress: 20,
    continue_learning: 'Deep Learning Decoded',
    youtube_recommendations: [
      { title: 'Machine Learning Basics', url: 'https://www.youtube.com/watch?v=HcqpanDadyQ' },
      { title: 'Linear Regression Clearly Explained', url: 'https://www.youtube.com/watch?v=7ArmBVF2dCs' }
    ],
    modules: [
      {
        id: 'ml-m-1',
        title: 'What is Machine Learning?',
        content: 'Machine Learning (ML) is like teaching a child to recognize fruits. Instead of giving them a list of rules (like "apples are red"), you show them many pictures of apples until they figure it out themselves. In the digital world, we show computers "data" instead of pictures.',
        concepts: [
          'Data as the teacher',
          'Patterns vs Rules',
          'The Learning Process'
        ],
        example: 'Netflix suggesting movies you might like based on what you\'ve watched before.',
        quiz: [
          {
            question: 'In Machine Learning, what acts as the "teacher" for the computer?',
            options: ['Hardcoded rules', 'Data', 'The programmer', 'The internet'],
            correctIndex: 1
          }
        ],
        coding: {
          question: 'Calculate the mean of the list `data = [10, 20, 30, 40, 50]`.',
          starter_code: 'data = [10, 20, 30, 40, 50]\nmean = sum(data) / len(data)\nprint(mean)',
          expected_output: '30.0'
        }
      },
      {
        id: 'ml-m-2',
        title: 'Decision Trees',
        content: 'A Decision Tree is like a game of "20 Questions". It asks a series of Yes/No questions to reach a conclusion.',
        concepts: ['Nodes and Leaves', 'Splitting Criteria', 'Intuitive Logic'],
        example: 'A medical app asking symptoms to suggest a possible illness.',
        quiz: [
          {
            question: 'What do we call the final "answers" at the bottom of a decision tree?',
            options: ['Roots', 'Branches', 'Leaves', 'Stems'],
            correctIndex: 2
          }
        ],
        mini_game: {
          type: 'decision_tree',
          title: 'The Tree of Decisions',
          description: 'Build a tree to classify animals based on their traits.',
          interaction_logic: 'Drag and drop features to split nodes.',
          module_link: 'ml-m-2'
        }
      }
    ]
  },
  {
    id: 'deep-learning',
    title: 'Deep Learning Decoded',
    description: 'Explore the power of Neural Networks and how they mimic the human brain.',
    level: 'Intermediate',
    duration: '15 Hours',
    thumbnail_url: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800',
    progress: 10,
    continue_learning: 'Natural Language Processing (NLP)',
    youtube_recommendations: [
      { title: 'But what is a neural network?', url: 'https://www.youtube.com/watch?v=aircAruvnKk' },
      { title: 'CNNs Explained', url: 'https://www.youtube.com/watch?v=YRhxdVk_nps' }
    ],
    modules: [
      {
        id: 'dl-d-1',
        title: 'Neural Networks Basics',
        content: 'Neural Networks are inspired by the human brain. They consist of layers of "neurons" that pass information.',
        concepts: ['Input, Hidden, and Output Layers', 'Weights and Biases', 'Activation Functions'],
        example: 'Recognizing handwritten digits.',
        quiz: [
          {
            question: 'What are the three main types of layers in a neural network?',
            options: ['Start, Middle, End', 'Input, Hidden, Output', 'Top, Center, Bottom', 'Data, Process, Result'],
            correctIndex: 1
          }
        ],
        mini_game: {
          type: 'neural_network',
          title: 'Neuron Connector',
          description: 'Adjust weights and biases to help the network recognize a digit.',
          interaction_logic: 'Slider-based weight adjustment.',
          module_link: 'dl-d-1'
        }
      }
    ]
  },
  {
    id: 'nlp-fundamentals',
    title: 'Natural Language Processing (NLP)',
    description: 'Teach computers to understand, interpret, and generate human language.',
    level: 'Intermediate',
    duration: '12 Hours',
    thumbnail_url: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&q=80&w=800',
    progress: 0,
    continue_learning: 'Computer Vision (CV)',
    youtube_recommendations: [
      { title: 'NLP in 5 Minutes', url: 'https://www.youtube.com/watch?v=CMrHM8a3hqw' },
      { title: 'Word Embeddings Explained', url: 'https://www.youtube.com/watch?v=viZrOnJ627Y' }
    ],
    modules: [
      {
        id: 'nlp-f-1',
        title: 'Introduction to NLP',
        content: 'NLP is the bridge between human communication and computer understanding.',
        concepts: ['Tokenization', 'Stop Words', 'Stemming'],
        example: 'Google Search suggesting queries.',
        quiz: [
          {
            question: 'What is "Tokenization"?',
            options: ['Translating text', 'Breaking text into words', 'Deleting text', 'Encrypting text'],
            correctIndex: 1
          }
        ],
        mini_game: {
          type: 'classification',
          title: 'Sentiment Sorter',
          description: 'Sort reviews into Positive or Negative.',
          interaction_logic: 'Swipe left/right.',
          module_link: 'nlp-f-1'
        }
      }
    ]
  },
  {
    id: 'computer-vision',
    title: 'Computer Vision (CV)',
    description: 'Give machines the ability to "see" and understand the visual world.',
    level: 'Advanced',
    duration: '14 Hours',
    thumbnail_url: 'https://images.unsplash.com/photo-1527430253228-e903248512bf?auto=format&fit=crop&q=80&w=800',
    progress: 5,
    continue_learning: 'AI Ethics and Safety',
    youtube_recommendations: [
      { title: 'How CV Works', url: 'https://www.youtube.com/watch?v=2hXG8v8p0KM' },
      { title: 'CNNs Explained', url: 'https://www.youtube.com/watch?v=YRhxdVk_nps' }
    ],
    modules: [
      {
        id: 'cv-1',
        title: 'Digital Image Fundamentals',
        content: 'To a computer, an image is just a big grid of numbers representing colors.',
        concepts: ['Pixels', 'RGB', 'Grayscale'],
        example: 'Photo editing apps adjusting brightness.',
        quiz: [
          {
            question: 'What does RGB stand for?',
            options: ['Red, Green, Blue', 'Real, Great, Best', 'Run, Go, Back', 'Read, Get, Build'],
            correctIndex: 0
          }
        ]
      }
    ]
  },
  {
    id: 'data-science-fundamentals',
    title: 'Data Science Fundamentals',
    description: 'The foundation of all AI. Learn how to collect, clean, and analyze data.',
    level: 'Beginner',
    duration: '8 Hours',
    thumbnail_url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
    progress: 50,
    continue_learning: 'Intro to Machine Learning',
    youtube_recommendations: [
      { title: 'What is Data Science?', url: 'https://www.youtube.com/watch?v=X3paOmcrTjQ' },
      { title: 'Data Science Roadmap', url: 'https://www.youtube.com/watch?v=T_quR_r9_2w' }
    ],
    modules: [
      {
        id: 'ds-f-1',
        title: 'What is Data Science?',
        content: 'Data Science is the art of telling stories with data.',
        concepts: ['Lifecycle', 'Insights', 'Hypothesis'],
        example: 'Grocery stores analyzing sales.',
        quiz: [
          {
            question: 'What is the goal of Data Science?',
            options: ['Write code', 'Extract insights', 'Build hardware', 'Delete data'],
            correctIndex: 1
          }
        ]
      }
    ]
  }
];
