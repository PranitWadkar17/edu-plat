export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
}

export interface Module {
  title: string;
  content: string;
  concepts: string[];
  example: string;
  quiz: QuizQuestion[];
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
    modules: [
      {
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
          },
          {
            question: 'True or False: ML relies on fixed rules written by humans.',
            options: ['True', 'False'],
            correctIndex: 1
          }
        ]
      },
      {
        title: 'Supervised vs Unsupervised Learning',
        content: 'Supervised learning is like having a teacher check your homework. You have the answers (labels) to learn from. Unsupervised learning is like exploring a new city without a map; you find groups and patterns on your own.',
        concepts: [
          'Labeled Data',
          'Clustering',
          'Regression vs Classification'
        ],
        example: 'Spam detection (Supervised) vs Grouping customers by shopping habits (Unsupervised).',
        quiz: [
          {
            question: 'Which type of learning uses "labeled" data?',
            options: ['Supervised Learning', 'Unsupervised Learning', 'Reinforcement Learning', 'Deep Learning'],
            correctIndex: 0
          },
          {
            question: 'Grouping similar items together without labels is called...?',
            options: ['Regression', 'Classification', 'Clustering', 'Tokenization'],
            correctIndex: 2
          }
        ]
      },
      {
        title: 'Linear Regression: Predicting Numbers',
        content: 'Linear Regression is the simplest way to predict a number. Imagine drawing a straight line through a bunch of dots on a graph to see where the next dot might land. It\'s like predicting the price of a house based on its size.',
        concepts: [
          'Line of Best Fit',
          'Variables (X and Y)',
          'Prediction Errors'
        ],
        example: 'Predicting how much a car will cost based on its age.',
        quiz: [
          {
            question: 'Linear Regression is used to predict what kind of values?',
            options: ['Categories', 'Numerical values', 'Images', 'Sentiments'],
            correctIndex: 1
          },
          {
            question: 'What is the "Line of Best Fit"?',
            options: ['A line that connects all dots', 'A line that passes as close as possible to all data points', 'A line that only touches the first and last dot', 'A vertical line'],
            correctIndex: 1
          }
        ]
      },
      {
        title: 'Classification: Categorizing Data',
        content: 'Classification is about putting things into buckets. Is this email spam or not? Is this image a cat or a dog? We use algorithms to draw boundaries between different categories.',
        concepts: [
          'Decision Boundaries',
          'Binary vs Multi-class',
          'Accuracy'
        ],
        example: 'A bank deciding if a credit card transaction is fraudulent.',
        quiz: [
          {
            question: 'What is "Binary Classification"?',
            options: ['Sorting data into 10 categories', 'Sorting data into exactly two categories', 'Predicting a continuous number', 'Sorting data into infinite categories'],
            correctIndex: 1
          },
          {
            question: 'True or False: Predicting a house price is a classification task.',
            options: ['True', 'False'],
            correctIndex: 1
          }
        ]
      },
      {
        title: 'Decision Trees',
        content: 'A Decision Tree is like a game of "20 Questions". It asks a series of Yes/No questions to reach a conclusion. For example: "Is it raining?" -> Yes -> "Do I have an umbrella?" -> No -> "Stay inside".',
        concepts: [
          'Nodes and Leaves',
          'Splitting Criteria',
          'Intuitive Logic'
        ],
        example: 'A medical app asking symptoms to suggest a possible illness.',
        quiz: [
          {
            question: 'What do we call the final "answers" at the bottom of a decision tree?',
            options: ['Roots', 'Branches', 'Leaves', 'Stems'],
            correctIndex: 2
          },
          {
            question: 'Why are decision trees popular?',
            options: ['They are the fastest', 'They are easy for humans to understand', 'They require no data', 'They only work for numbers'],
            correctIndex: 1
          }
        ]
      }
    ]
  },
  {
    id: 'deep-learning',
    title: 'Deep Learning Decoded',
    description: 'Explore the power of Neural Networks and how they mimic the human brain to solve complex problems like image recognition.',
    level: 'Intermediate',
    duration: '15 Hours',
    thumbnail_url: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800',
    progress: 10,
    continue_learning: 'Natural Language Processing (NLP)',
    modules: [
      {
        title: 'Neural Networks Basics',
        content: 'Neural Networks are inspired by the human brain. They consist of layers of "neurons" that pass information to each other. Each connection has a "weight" that determines how important that piece of information is.',
        concepts: [
          'Input, Hidden, and Output Layers',
          'Weights and Biases',
          'Activation Functions'
        ],
        example: 'Recognizing handwritten digits on an envelope.',
        quiz: [
          {
            question: 'What are the three main types of layers in a neural network?',
            options: ['Start, Middle, End', 'Input, Hidden, Output', 'Top, Center, Bottom', 'Data, Process, Result'],
            correctIndex: 1
          },
          {
            question: 'What do "weights" represent in a connection?',
            options: ['The physical weight of the computer', 'The importance or strength of the signal', 'The number of neurons', 'The speed of the network'],
            correctIndex: 1
          }
        ]
      },
      {
        title: 'How Machines Learn: Backpropagation',
        content: 'Backpropagation is how a neural network learns from its mistakes. It\'s like a student getting a graded test back and realizing they need to study more on specific topics to get a better score next time.',
        concepts: [
          'Loss Function',
          'Gradient Descent',
          'Error Correction'
        ],
        example: 'A self-driving car learning to stay in its lane after drifting slightly.',
        quiz: [
          {
            question: 'What does a "Loss Function" measure?',
            options: ['How much money the AI costs', 'How far the prediction is from the actual answer', 'The speed of training', 'The number of neurons used'],
            correctIndex: 1
          },
          {
            question: 'What is the goal of Gradient Descent?',
            options: ['To increase the error', 'To minimize the error (loss)', 'To make the network larger', 'To delete the data'],
            correctIndex: 1
          }
        ]
      },
      {
        title: 'Convolutional Neural Networks (CNNs)',
        content: 'CNNs are the "eyes" of AI. They are specialized for processing images by looking for small patterns like edges, then shapes, and finally full objects.',
        concepts: [
          'Filters/Kernels',
          'Feature Extraction',
          'Pooling'
        ],
        example: 'Face ID unlocking your smartphone.',
        quiz: [
          {
            question: 'What are CNNs primarily used for?',
            options: ['Text translation', 'Image and video processing', 'Stock market prediction', 'Weather forecasting'],
            correctIndex: 1
          },
          {
            question: 'What is the purpose of a "Filter" in a CNN?',
            options: ['To blur the image', 'To detect specific features like edges', 'To resize the image', 'To change the colors'],
            correctIndex: 1
          }
        ]
      }
    ]
  },
  {
    id: 'nlp-fundamentals',
    title: 'Natural Language Processing (NLP)',
    description: 'Teach computers to understand, interpret, and generate human language. From sentiment analysis to chatbots.',
    level: 'Intermediate',
    duration: '12 Hours',
    thumbnail_url: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&q=80&w=800',
    progress: 0,
    continue_learning: 'Computer Vision (CV)',
    modules: [
      {
        title: 'Introduction to NLP',
        content: 'NLP is the bridge between human communication and computer understanding. It involves breaking down sentences into parts that a machine can process.',
        concepts: [
          'Tokenization',
          'Stop Words',
          'Stemming and Lemmatization'
        ],
        example: 'Google Search suggesting the rest of your query.',
        quiz: [
          {
            question: 'What is "Tokenization"?',
            options: ['Translating a sentence', 'Breaking a sentence into individual words', 'Deleting the sentence', 'Encrypting the sentence'],
            correctIndex: 1
          },
          {
            question: 'What are "Stop Words"?',
            options: ['Words that end a sentence', 'Common words like "the" or "is" often removed', 'Words that are spelled wrong', 'Words that are too long'],
            correctIndex: 1
          }
        ]
      },
      {
        title: 'Sentiment Analysis',
        content: 'Sentiment Analysis is like a "mood ring" for text. It helps computers decide if a piece of writing is positive, negative, or neutral.',
        concepts: [
          'Text Classification',
          'Polarity',
          'Subjectivity'
        ],
        example: 'A company tracking if Twitter reviews of their new product are happy or angry.',
        quiz: [
          {
            question: 'What is the main goal of Sentiment Analysis?',
            options: ['To count the words', 'To determine the emotional tone of a text', 'To check for grammar', 'To translate the text'],
            correctIndex: 1
          },
          {
            question: 'In sentiment analysis, what does "Polarity" represent?',
            options: ['The length of the text', 'How positive or negative the text is', 'The language of the text', 'The font of the text'],
            correctIndex: 1
          }
        ]
      }
    ]
  },
  {
    id: 'computer-vision',
    title: 'Computer Vision (CV)',
    description: 'Give machines the ability to "see" and understand the visual world. From object detection to image generation.',
    level: 'Advanced',
    duration: '14 Hours',
    thumbnail_url: 'https://images.unsplash.com/photo-1527430253228-e903248512bf?auto=format&fit=crop&q=80&w=800',
    progress: 5,
    continue_learning: 'AI Ethics and Safety',
    modules: [
      {
        title: 'Digital Image Fundamentals',
        content: 'To a computer, an image is just a big grid of numbers representing colors. Understanding these pixels is the first step in Computer Vision.',
        concepts: [
          'Pixels and Resolution',
          'Color Channels (RGB)',
          'Grayscale Images'
        ],
        example: 'A photo editing app adjusting the brightness of your picture.',
        quiz: [
          {
            question: 'What does RGB stand for?',
            options: ['Real, Great, Best', 'Red, Green, Blue', 'Run, Go, Back', 'Read, Get, Build'],
            correctIndex: 1
          },
          {
            question: 'True or False: A computer sees an image as a grid of numbers.',
            options: ['True', 'False'],
            correctIndex: 0
          }
        ]
      },
      {
        title: 'Object Detection',
        content: 'Object Detection goes a step further than classification. It finds *where* objects are in an image and draws boxes around them.',
        concepts: [
          'Bounding Boxes',
          'YOLO (You Only Look Once)',
          'Multiple Object Recognition'
        ],
        example: 'A security camera detecting a person entering a restricted area.',
        quiz: [
          {
            question: 'What is a "Bounding Box"?',
            options: ['A box to store the image', 'A rectangle drawn around a detected object', 'A filter to blur the background', 'A type of camera lens'],
            correctIndex: 1
          },
          {
            question: 'How is Object Detection different from Classification?',
            options: ['It is faster', 'It identifies the location of objects', 'It only works for videos', 'It doesn\'t use neural networks'],
            correctIndex: 1
          }
        ]
      }
    ]
  },
  {
    id: 'data-science-fundamentals',
    title: 'Data Science Fundamentals',
    description: 'The foundation of all AI. Learn how to collect, clean, and analyze data to find hidden insights.',
    level: 'Beginner',
    duration: '8 Hours',
    thumbnail_url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
    progress: 50,
    continue_learning: 'Intro to Machine Learning',
    modules: [
      {
        title: 'What is Data Science?',
        content: 'Data Science is the art of telling stories with data. It\'s like being a detective—you look at clues (data) to solve a mystery (business problem).',
        concepts: [
          'The Data Lifecycle',
          'Insights vs Information',
          'Hypothesis Testing'
        ],
        example: 'A grocery store analyzing sales to decide which items to put on discount.',
        quiz: [
          {
            question: 'What is the primary goal of Data Science?',
            options: ['To write complex code', 'To extract meaningful insights from data', 'To build faster computers', 'To delete old data'],
            correctIndex: 1
          },
          {
            question: 'True or False: Data Science is only about writing code.',
            options: ['True', 'False'],
            correctIndex: 1
          }
        ]
      },
      {
        title: 'Data Cleaning: The Unsung Hero',
        content: 'Real-world data is messy. It has missing values, typos, and duplicates. Cleaning data is like washing vegetables before cooking—it\'s necessary for a good result.',
        concepts: [
          'Handling Missing Values',
          'Outlier Detection',
          'Data Normalization'
        ],
        example: 'Fixing a spreadsheet where some people wrote "USA" and others wrote "United States".',
        quiz: [
          {
            question: 'Why is data cleaning important?',
            options: ['It makes the file smaller', 'Because "garbage in" leads to "garbage out" in AI', 'It is the fastest part of the job', 'It is not important'],
            correctIndex: 1
          },
          {
            question: 'What is an "Outlier"?',
            options: ['A person who works outside', 'A data point significantly different from others', 'A word that is spelled wrong', 'A type of chart'],
            correctIndex: 1
          }
        ]
      }
    ]
  }
];
