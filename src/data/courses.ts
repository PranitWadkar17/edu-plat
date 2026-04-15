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
        content: `Machine Learning (ML) is a way of teaching computers to make decisions or predictions based on data. 

Imagine you want to teach a computer to tell the difference between a cat and a dog. 
1. **The Old Way (Rules):** You would write a long list of rules: "If it has pointy ears and a small nose, it's a cat. If it has floppy ears and a big nose, it's a dog." But what about cats with floppy ears? The rules get too complicated!
2. **The ML Way (Data):** You show the computer thousands of pictures of cats and dogs. The computer looks for patterns itself. It might notice that cats have a certain eye shape or dogs have a specific tail movement. 

**Key Types of ML:**
- **Supervised Learning:** The computer learns with a "teacher." We give it the answers (e.g., "This is a cat," "This is a dog").
- **Unsupervised Learning:** The computer looks for patterns on its own without being told what the data is. It's like sorting a big pile of mixed LEGOs into groups by color without knowing the color names.`,
        concepts: [
          'Data as the teacher',
          'Patterns vs Rules',
          'Supervised vs Unsupervised Learning'
        ],
        example: 'Netflix suggesting movies you might like based on what you\'ve watched before. It looks at patterns in your history and compares them to millions of other users.',
        quiz: [
          {
            question: 'In Machine Learning, what acts as the "teacher" for the computer?',
            options: ['Hardcoded rules', 'Data', 'The programmer', 'The internet'],
            correctIndex: 1
          }
        ],
        coding: {
          question: 'Calculate the average (mean) score of a student who got [85, 90, 78, 92, 88].',
          starter_code: 'scores = [85, 90, 78, 92, 88]\naverage = sum(scores) / len(scores)\nprint(average)',
          expected_output: '86.6'
        }
      },
      {
        id: 'ml-m-2',
        title: 'Decision Trees: The Logic of Choices',
        content: `A Decision Tree is one of the simplest and most popular ML algorithms. It works exactly like a flow chart or a game of "20 Questions."

**How it works:**
The tree starts at a "Root" (the first question). Based on the answer (Yes or No), it moves down to a "Branch" and asks another question. Finally, it reaches a "Leaf," which is the final decision.

**Example: Should I go outside?**
1. **Question 1:** Is it raining? 
   - Yes -> **Leaf:** Stay inside.
   - No -> **Question 2:** Is it too cold?
     - Yes -> **Leaf:** Stay inside.
     - No -> **Leaf:** Go outside!

**Why use it?**
It's very easy for humans to understand. You can literally draw it on a piece of paper and follow the lines to see why the computer made a certain choice.`,
        concepts: ['Nodes (Questions)', 'Branches (Paths)', 'Leaves (Decisions)'],
        example: 'A bank uses a decision tree to decide if someone should get a loan. Questions might include: "Is their income > $50k?" and "Do they have existing debt?"',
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
      },
      {
        id: 'ml-m-3',
        title: 'Linear Regression: Predicting Numbers',
        content: `Linear Regression is used when we want to predict a specific number, like a price or a temperature.

**The Simple Idea:**
Imagine you are selling lemonade. You notice that when it's hotter outside, you sell more cups. 
- 70°F -> 10 cups
- 80°F -> 20 cups
- 90°F -> 30 cups

You can draw a straight line through these points on a graph. Linear Regression is the math that finds that "Best Fit Line." Once you have the line, you can predict: "If it's 100°F tomorrow, I'll probably sell 40 cups!"

**Real-World Use:**
Predicting house prices based on square footage. Usually, as the size goes up, the price goes up in a predictable way.`,
        concepts: ['Independent Variable (Input)', 'Dependent Variable (Output)', 'Best Fit Line'],
        example: 'Predicting how much a car will cost based on how many miles it has been driven.',
        quiz: [
          {
            question: 'What is Linear Regression best used for?',
            options: ['Sorting images', 'Predicting a specific number', 'Playing chess', 'Grouping similar items'],
            correctIndex: 1
          }
        ]
      },
      {
        id: 'ml-m-4',
        title: 'Logistic Regression: Yes or No?',
        content: `Don't let the name fool you! Logistic Regression is actually used for classification (sorting things into groups), not predicting numbers.

**How it works:**
It calculates the probability that something belongs to a certain group. If the probability is over 50%, it says "Yes." If it's under 50%, it says "No."

**Example:**
Is this email spam?
- The computer looks for words like "Free," "Winner," and "Click here."
- It calculates a score. If the score is high, it marks it as "Spam."`,
        concepts: ['Probability', 'Sigmoid Function', 'Binary Classification'],
        example: 'A medical test predicting if a patient has a certain condition based on their symptoms.',
        quiz: [
          {
            question: 'What is Logistic Regression primarily used for?',
            options: ['Predicting house prices', 'Sorting things into groups (Classification)', 'Generating images', 'Cleaning data'],
            correctIndex: 1
          }
        ]
      },
      {
        id: 'ml-m-5',
        title: 'K-Nearest Neighbors (KNN): Birds of a Feather',
        content: `KNN is one of the most intuitive algorithms. It follows the idea: "Tell me who your neighbors are, and I'll tell you who you are."

**How it works:**
To classify a new data point, the computer looks at the "K" closest points (neighbors). If most of the neighbors are "Apples," then the new point is probably an "Apple" too.

**Example:**
If you move into a new neighborhood and all your neighbors love gardening, there's a good chance you'll start gardening too!`,
        concepts: ['Distance Metrics', 'Choosing K', 'Similarity'],
        example: 'Recommending products based on what similar customers bought.',
        quiz: [
          {
            question: 'What does the "K" in KNN stand for?',
            options: ['Knowledge', 'The number of neighbors to check', 'Kernel', 'Key'],
            correctIndex: 1
          }
        ]
      },
      {
        id: 'ml-m-6',
        title: 'Support Vector Machines (SVM): The Great Divider',
        content: `SVM is like a referee trying to draw the best possible boundary between two teams.

**How it works:**
It looks for the "widest street" (margin) that separates two groups of data. The goal is to find a line (or boundary) that keeps the groups as far apart as possible.

**Why use it?**
It's very effective when you have complex data that isn't easily separated by a simple line.`,
        concepts: ['Hyperplane', 'Margin', 'Support Vectors'],
        example: 'Classifying images as "Cats" or "Dogs" by finding the most distinct differences between them.',
        quiz: [
          {
            question: 'What is the "Margin" in SVM?',
            options: ['The edge of the paper', 'The distance between the boundary and the closest data points', 'The total number of errors', 'A type of data cleaning'],
            correctIndex: 1
          }
        ]
      },
      {
        id: 'ml-m-7',
        title: 'Random Forests: Wisdom of the Crowd',
        content: `If one Decision Tree is good, why not use a whole forest? 

**How it works:**
A Random Forest is a collection of many Decision Trees. Each tree makes its own prediction. The forest then takes a "vote." The prediction with the most votes becomes the final answer.

**Why it's better:**
One tree might make a mistake, but it's unlikely that hundreds of trees will all make the same mistake. This makes the model much more accurate and stable.`,
        concepts: ['Ensemble Learning', 'Voting', 'Bagging'],
        example: 'Asking 100 different experts for their opinion on a stock before deciding whether to buy it.',
        quiz: [
          {
            question: 'Why is a Random Forest usually better than a single Decision Tree?',
            options: ['It is faster', 'It uses less data', 'It reduces errors by combining many predictions', 'It is easier to draw'],
            correctIndex: 2
          }
        ]
      },
      {
        id: 'ml-m-8',
        title: 'Overfitting vs Underfitting: The Goldilocks Problem',
        content: `In ML, we want our model to be "just right."

1. **Underfitting:** The model is too simple. It's like trying to learn math by only memorizing "1+1=2." You won't be able to solve harder problems.
2. **Overfitting:** The model is too complex. It's like memorizing every single question on a practice test but not understanding the concepts. You'll get 100% on the practice test but fail the real exam because the questions are slightly different.

**The Goal:**
We want a model that learns the general patterns, not just the specific details of the training data.`,
        concepts: ['Generalization', 'Training vs Testing Error', 'Complexity'],
        example: 'A student who memorizes the answers to a textbook instead of learning the formulas.',
        quiz: [
          {
            question: 'What happens when a model "Overfits"?',
            options: ['It is too simple', 'It performs great on training data but poorly on new data', 'It is very fast', 'It uses too much memory'],
            correctIndex: 1
          }
        ]
      },
      {
        id: 'ml-m-9',
        title: 'Feature Engineering: Preparing the Ingredients',
        content: `Data is like raw ingredients. Feature Engineering is the process of chopping, seasoning, and preparing those ingredients so the computer can "cook" a great model.

**How it works:**
It involves selecting the most important information and sometimes creating new information from what you already have.
- **Example:** If you have a "Date of Birth," you can create a new feature called "Age." Age is much easier for a computer to use than a birth date.`,
        concepts: ['Feature Selection', 'Scaling', 'Encoding'],
        example: 'Turning a "House Address" into "Distance to nearest school" to help predict house prices.',
        quiz: [
          {
            question: 'What is the main goal of Feature Engineering?',
            options: ['To delete data', 'To make data more useful for the model', 'To write faster code', 'To buy more servers'],
            correctIndex: 1
          }
        ]
      },
      {
        id: 'ml-m-10',
        title: 'Model Evaluation: How Good is it?',
        content: `How do we know if our model is actually working? We use metrics!

1. **Accuracy:** What percentage of the time was the model right?
2. **Precision:** When the model said "Yes," how often was it actually "Yes"?
3. **Recall:** Out of all the "Yes" cases, how many did the model find?

**Example:**
In a medical test, **Recall** is very important. We don't want to miss anyone who is actually sick!`,
        concepts: ['Confusion Matrix', 'F1 Score', 'Precision vs Recall'],
        example: 'Checking how many spam emails actually ended up in the spam folder vs. your inbox.',
        quiz: [
          {
            question: 'Which metric is most important if you want to make sure you don\'t miss any positive cases?',
            options: ['Accuracy', 'Recall', 'Speed', 'File Size'],
            correctIndex: 1
          }
        ]
      },
      {
        id: 'ml-m-11',
        title: 'Cross-Validation: The Ultimate Test',
        content: `Cross-Validation is a way to make sure your model's success isn't just a "lucky guess."

**How it works:**
Instead of testing the model once, you split your data into several groups. You train the model on some groups and test it on others. You repeat this process multiple times, using different groups for testing each time.

**Why use it?**
It gives you a much more reliable estimate of how well your model will perform in the real world.`,
        concepts: ['K-Fold', 'Validation Set', 'Reliability'],
        example: 'Taking 5 different practice exams instead of just one to see how well you really know a subject.',
        quiz: [
          {
            question: 'What is the main benefit of Cross-Validation?',
            options: ['It makes the model faster', 'It provides a more reliable estimate of model performance', 'It uses less data', 'It is easier to explain'],
            correctIndex: 1
          }
        ]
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
        title: 'Neural Networks: The Digital Brain',
        content: `Deep Learning is a subset of Machine Learning that uses "Neural Networks." These are inspired by how the human brain works.

**The Anatomy of a Neuron:**
In your brain, neurons send signals to each other. In a computer, a "neuron" is just a small mathematical function.
1. **Input:** It receives information (like the brightness of a pixel).
2. **Weight:** It decides how important that information is. (Is this pixel part of an edge?)
3. **Activation:** If the information is important enough, it "fires" and sends a signal to the next layer.

**Layers of the Network:**
- **Input Layer:** Where the data enters.
- **Hidden Layers:** Where the "thinking" happens. Deep Learning is called "Deep" because it has many hidden layers.
- **Output Layer:** The final result (e.g., "This is a 9").`,
        concepts: ['Neurons', 'Weights and Biases', 'Input/Hidden/Output Layers'],
        example: 'Face ID on your phone. It uses a deep neural network to recognize your face from different angles and in different lighting.',
        quiz: [
          {
            question: 'Why is it called "Deep" Learning?',
            options: ['Because it is very hard', 'Because it uses many hidden layers', 'Because it was invented in the deep ocean', 'Because it stores data deep in the hard drive'],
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
      },
      {
        id: 'dl-d-2',
        title: 'CNNs: How Computers See',
        content: `Convolutional Neural Networks (CNNs) are a special kind of neural network designed for images.

**The "Magnifying Glass" Concept:**
Instead of looking at the whole image at once, a CNN uses "filters." Imagine sliding a small magnifying glass over a picture.
- The first layer might only look for **edges** (horizontal or vertical lines).
- The next layer looks for **shapes** (circles or squares).
- The final layers look for **complex features** (eyes, noses, or wheels).

By stacking these layers, the computer can eventually say, "I see two eyes, a nose, and whiskers—this must be a cat!"`,
        concepts: ['Filters (Kernels)', 'Feature Maps', 'Pooling (Simplifying)'],
        example: 'Self-driving cars use CNNs to identify stop signs, pedestrians, and other cars in real-time.',
        quiz: [
          {
            question: 'What is the primary use of a CNN?',
            options: ['Translating text', 'Analyzing images', 'Predicting stock prices', 'Cleaning data'],
            correctIndex: 1
          }
        ]
      },
      {
        id: 'dl-d-3',
        title: 'RNNs: Understanding Sequences',
        content: `Recurrent Neural Networks (RNNs) are designed for data that comes in a sequence, like time, music, or sentences.

**The "Memory" Concept:**
Unlike standard networks that treat every input as new, RNNs have a "memory." They remember what happened just before. 
- If you are reading the word "Hello," when the computer sees "o," it remembers it just saw "l," "l," "e," and "H."

**Real-World Use:**
- **Predictive Text:** Your phone guessing the next word you want to type.
- **Stock Market:** Predicting if a price will go up based on the last 10 days of prices.`,
        concepts: ['Sequential Data', 'Hidden State (Memory)', 'Vanishing Gradient (The limit of memory)'],
        example: 'Siri or Alexa understanding your voice commands by processing the sequence of sounds you make.',
        quiz: [
          {
            question: 'What makes RNNs different from standard neural networks?',
            options: ['They are faster', 'They have a "memory" of previous inputs', 'They only work with images', 'They are easier to build'],
            correctIndex: 1
          }
        ]
      },
      {
        id: 'dl-d-4',
        title: 'Activation Functions: The On/Off Switch',
        content: `Activation functions decide whether a neuron should "fire" or not. They add non-linearity to the network, which is a fancy way of saying they help the network learn complex patterns.

**Common Functions:**
1. **ReLU (Rectified Linear Unit):** The most popular one. It says: "If the input is positive, keep it. If it's negative, make it zero."
2. **Sigmoid:** Squashes numbers between 0 and 1. Great for probabilities.
3. **Tanh:** Squashes numbers between -1 and 1.

**Analogy:**
It's like a light switch with a dimmer. It doesn't just turn on or off; it decides exactly how much light (information) to let through.`,
        concepts: ['Non-linearity', 'ReLU', 'Sigmoid'],
        example: 'A neuron deciding if a specific pixel is important enough to be part of a "cat\'s ear."',
        quiz: [
          {
            question: 'Which activation function is most commonly used in hidden layers today?',
            options: ['Sigmoid', 'ReLU', 'Linear', 'Step'],
            correctIndex: 1
          }
        ]
      },
      {
        id: 'dl-d-5',
        title: 'Backpropagation: Learning from Mistakes',
        content: `Backpropagation is the "magic" that allows neural networks to learn. 

**How it works:**
1. The network makes a guess (Forward Pass).
2. We measure how wrong the guess was (The Loss).
3. We go backwards through the network and adjust the weights to reduce the error next time.

**Analogy:**
It's like practicing archery. You shoot an arrow, see where it lands, and then adjust your aim for the next shot.`,
        concepts: ['Chain Rule', 'Gradient', 'Loss Function'],
        example: 'The network adjusting its weights after incorrectly identifying a "9" as a "4."',
        quiz: [
          {
            question: 'What is the main purpose of Backpropagation?',
            options: ['To make the network faster', 'To adjust weights based on errors', 'To delete data', 'To generate images'],
            correctIndex: 1
          }
        ]
      },
      {
        id: 'dl-d-6',
        title: 'Optimization: Finding the Best Path',
        content: `Optimization algorithms are the "GPS" for our neural network. They help it find the lowest point of error as quickly as possible.

**Common Optimizers:**
1. **SGD (Stochastic Gradient Descent):** The classic way. It takes small steps towards the goal.
2. **Adam:** The modern favorite. It's like SGD but with "momentum," helping it move faster and avoid getting stuck.

**Analogy:**
Imagine you are on a mountain in the fog and want to find the valley. You feel the slope with your feet and always step downwards.`,
        concepts: ['Learning Rate', 'Momentum', 'Convergence'],
        example: 'Using the Adam optimizer to train a model 2x faster than standard methods.',
        quiz: [
          {
            question: 'What does a "Learning Rate" control?',
            options: ['How much data the model sees', 'The size of the steps the model takes during training', 'The number of layers', 'The speed of the computer'],
            correctIndex: 1
          }
        ]
      },
      {
        id: 'dl-d-7',
        title: 'Dropout: Preventing Over-Reliance',
        content: `Dropout is a clever trick to prevent a network from becoming too dependent on specific neurons.

**How it works:**
During training, we randomly "turn off" some neurons. This forces the other neurons to step up and learn the patterns themselves.

**Analogy:**
It's like a sports team practicing without their star player. The rest of the team has to learn how to play better so they don't rely on just one person.`,
        concepts: ['Regularization', 'Generalization', 'Robustness'],
        example: 'Turning off 20% of neurons during training to make the model more reliable on new data.',
        quiz: [
          {
            question: 'What is the main goal of using Dropout?',
            options: ['To make the model faster', 'To prevent overfitting', 'To use more memory', 'To increase accuracy on training data'],
            correctIndex: 1
          }
        ]
      },
      {
        id: 'dl-d-8',
        title: 'Batch Normalization: Keeping Data Stable',
        content: `Batch Normalization is like a "reset button" for the data as it passes through the layers.

**Why use it?**
As data moves through many layers, the numbers can become very large or very small, making it hard for the network to learn. Batch Norm "normalizes" the data (keeps it in a healthy range) at each step.

**Analogy:**
It's like a teacher grading on a curve. It ensures that the scores (data) stay within a consistent range so everyone can be compared fairly.`,
        concepts: ['Internal Covariate Shift', 'Scaling', 'Stability'],
        example: 'Adding Batch Norm layers to a deep network to allow it to train with a higher learning rate.',
        quiz: [
          {
            question: 'How does Batch Normalization help a neural network?',
            options: ['It makes the images clearer', 'It keeps data in a stable range for faster learning', 'It deletes unnecessary data', 'It adds more layers'],
            correctIndex: 1
          }
        ]
      },
      {
        id: 'dl-d-9',
        title: 'Transfer Learning: Standing on Giants',
        content: `Why start from scratch when you can use a pre-trained brain?

**How it works:**
You take a model that has already been trained on millions of images (like ImageNet) and "fine-tune" it for your specific task (like identifying rare birds).

**Why it's amazing:**
You can get world-class results with very little data and very little time. It's like hiring a master chef and just teaching them your specific family recipes.`,
        concepts: ['Pre-trained Models', 'Fine-tuning', 'Knowledge Transfer'],
        example: 'Using a model trained by Google to build a custom app that identifies different types of leaves in your garden.',
        quiz: [
          {
            question: 'What is the main advantage of Transfer Learning?',
            options: ['It is cheaper', 'It allows you to build great models with less data and time', 'It is more complex', 'It doesn\'t require a computer'],
            correctIndex: 1
          }
        ]
      },
      {
        id: 'dl-d-10',
        title: 'GANs: The AI Artists',
        content: `Generative Adversarial Networks (GANs) are two neural networks that "fight" each other to create something new.

**The Two Players:**
1. **The Generator:** Tries to create fake images (like a fake painting).
2. **The Discriminator:** Tries to tell if the image is real or fake (like an art critic).

**The Result:**
As they compete, the Generator gets better at faking, and the Discriminator gets better at detecting. Eventually, the Generator can create images that look 100% real!`,
        concepts: ['Generative Models', 'Adversarial Training', 'Deepfakes'],
        example: 'AI creating realistic photos of people who don\'t actually exist.',
        quiz: [
          {
            question: 'What are the two components of a GAN?',
            options: ['Teacher and Student', 'Generator and Discriminator', 'Input and Output', 'Fast and Slow'],
            correctIndex: 1
          }
        ]
      },
      {
        id: 'dl-d-11',
        title: 'Autoencoders: The Great Compressors',
        content: `Autoencoders are networks that learn how to compress data and then reconstruct it perfectly.

**How it works:**
1. **Encoder:** Shrinks the data into a tiny "bottleneck" (the core features).
2. **Decoder:** Takes that tiny bit of info and tries to rebuild the original data.

**Use Case:**
**Denoising.** If you give an autoencoder a blurry photo, it learns to ignore the "noise" and rebuild a clean version of the photo.`,
        concepts: ['Compression', 'Latent Space', 'Denoising'],
        example: 'An app that removes background static from a voice recording.',
        quiz: [
          {
            question: 'What is a common use for Autoencoders?',
            options: ['Playing games', 'Removing noise from data', 'Predicting the weather', 'Sorting emails'],
            correctIndex: 1
          }
        ]
      },
      {
        id: 'dl-d-12',
        title: 'LSTMs: Long-Term Memory',
        content: `LSTMs are a special kind of RNN that are really good at remembering things for a long time.

**The Problem with RNNs:**
Standard RNNs have "short-term memory loss." They forget the beginning of a long sentence by the time they reach the end.

**The LSTM Solution:**
They have a "Cell State" (like a long-term conveyor belt) and "Gates" that decide what to remember and what to forget. This allows them to understand context across long paragraphs.`,
        concepts: ['Forget Gate', 'Input Gate', 'Cell State'],
        example: 'An AI that can write a consistent story where the character\'s name stays the same from the first page to the last.',
        quiz: [
          {
            question: 'What problem do LSTMs solve?',
            options: ['They make models smaller', 'They help RNNs remember information for longer', 'They only work with images', 'They are easier to train'],
            correctIndex: 1
          }
        ]
      },
      {
        id: 'dl-d-13',
        title: 'GRUs: The Efficient Memory',
        content: `GRUs are like LSTMs but simplified. They are faster and use less memory while still being great at understanding sequences.

**Why use them?**
If you have a smaller computer or need your AI to work in real-time (like a live translator), GRUs are often the better choice because they are more efficient.

**Analogy:**
If an LSTM is a heavy-duty truck, a GRU is a fast sports car. Both get you there, but the GRU is quicker and uses less fuel.`,
        concepts: ['Update Gate', 'Reset Gate', 'Efficiency'],
        example: 'Real-time speech translation on a mobile phone.',
        quiz: [
          {
            question: 'How do GRUs compare to LSTMs?',
            options: ['They are more complex', 'They are simpler and faster', 'They are only for images', 'They are older'],
            correctIndex: 1
          }
        ]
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
        content: `Natural Language Processing (NLP) is how computers understand human language (like English or Spanish).

**The Challenge:**
Human language is messy! We use slang, sarcasm, and words that have multiple meanings (like "bank" - a place for money or the side of a river).

**Step 1: Tokenization**
Before a computer can read a sentence, it has to break it into pieces called "tokens."
- **Sentence:** "I love AI."
- **Tokens:** ["I", "love", "AI"]

**Step 2: Cleaning (Stop Words)**
We remove common words that don't add much meaning, like "the," "is," and "at." These are called "Stop Words." This helps the computer focus on the important parts.`,
        concepts: ['Tokenization', 'Stop Words', 'Stemming/Lemmatization'],
        example: 'Spam filters in your email. They look for "tokens" like "Free," "Winner," or "Click here" to decide if an email is junk.',
        quiz: [
          {
            question: 'What is "Tokenization"?',
            options: ['Translating text', 'Breaking text into smaller pieces (words)', 'Deleting text', 'Encrypting text'],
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
      },
      {
        id: 'nlp-f-2',
        title: 'Sentiment Analysis: Reading Emotions',
        content: `Sentiment Analysis is a technique used to determine if a piece of text is positive, negative, or neutral.

**How it works:**
The computer is trained on thousands of reviews. It learns that words like "amazing," "fast," and "happy" are positive, while "broken," "slow," and "angry" are negative.

**Why it matters:**
Companies use this to scan thousands of tweets or reviews to see if people are happy with their new product. Instead of reading every single one, the computer gives them a "Sentiment Score."`,
        concepts: ['Positive/Negative/Neutral', 'Sentiment Score', 'Context Matters'],
        example: 'Amazon analyzing product reviews to give a "Customer Satisfaction" summary.',
        quiz: [
          {
            question: 'What does Sentiment Analysis measure?',
            options: ['The length of a sentence', 'The emotional tone of text', 'The number of typos', 'The language used'],
            correctIndex: 1
          }
        ]
      },
      {
        id: 'nlp-f-3',
        title: 'Transformers: The Tech Behind ChatGPT',
        content: `Transformers are the modern "superstars" of NLP. They are the technology that makes tools like ChatGPT possible.

**The "Attention" Mechanism:**
Older NLP tools read sentences from left to right. Transformers can look at the **whole sentence** at once. They use "Attention" to figure out which words are related to each other.
- **Sentence:** "The animal didn't cross the street because **it** was too tired."
- The Transformer uses "Attention" to know that "**it**" refers to the **animal**, not the street.

**Why they are better:**
They are much faster to train and can understand much longer and more complex sentences than older methods.`,
        concepts: ['Self-Attention', 'Encoder-Decoder Architecture', 'Contextual Embeddings'],
        example: 'ChatGPT writing a story or summarizing a long article. It uses Transformers to keep track of the plot over many paragraphs.',
        quiz: [
          {
            question: 'What is the key innovation in Transformers?',
            options: ['They are smaller', 'The "Attention" mechanism', 'They only work with numbers', 'They are slower but more accurate'],
            correctIndex: 1
          }
        ]
      },
      {
        id: 'nlp-f-4',
        title: 'Word Embeddings: Math with Words',
        content: `How does a computer understand that "King" and "Queen" are related? It turns them into numbers!

**How it works:**
Word Embeddings (like Word2Vec) represent words as lists of numbers (vectors). Words with similar meanings are placed close together in a mathematical space.
- **Example:** If you take the vector for "King," subtract "Man," and add "Woman," the result is very close to "Queen."

**Analogy:**
It's like a map where "Paris" and "France" are close together, but "Paris" and "Pizza" are far apart.`,
        concepts: ['Word2Vec', 'GloVe', 'Vector Space'],
        example: 'A search engine understanding that if you search for "puppy," you might also be interested in "dog."',
        quiz: [
          {
            question: 'What is the main goal of Word Embeddings?',
            options: ['To delete words', 'To represent words as numbers based on their meaning', 'To check for typos', 'To count the number of words'],
            correctIndex: 1
          }
        ]
      },
      {
        id: 'nlp-f-5',
        title: 'NER: Finding Names in Text',
        content: `Named Entity Recognition (NER) is the process of finding and labeling specific "entities" like people, places, and dates.

**How it works:**
The computer scans a sentence and highlights important names.
- **Sentence:** "Steve Jobs founded Apple in California in 1976."
- **NER Result:** [Steve Jobs -> Person], [Apple -> Organization], [California -> Location], [1976 -> Date].

**Use Case:**
News apps use this to automatically categorize stories by the people or companies mentioned in them.`,
        concepts: ['Entity Extraction', 'Labeling', 'Information Retrieval'],
        example: 'An app that automatically adds an event to your calendar when it sees a date and time in an email.',
        quiz: [
          {
            question: 'What does NER stand for?',
            options: ['New Entity Reader', 'Named Entity Recognition', 'Next Email Receiver', 'Number Entry Record'],
            correctIndex: 1
          }
        ]
      },
      {
        id: 'nlp-f-6',
        title: 'POS Tagging: Grammar for AI',
        content: `Part-of-Speech (POS) Tagging is when the computer identifies the grammatical role of every word in a sentence.

**How it works:**
It labels words as Nouns, Verbs, Adjectives, etc.
- **Sentence:** "The fast cat ran."
- **POS Tags:** [The -> Determiner], [fast -> Adjective], [cat -> Noun], [ran -> Verb].

**Why it matters:**
It helps the computer understand the structure of a sentence. For example, it helps distinguish between "book" as a noun (a physical book) and "book" as a verb (to book a flight).`,
        concepts: ['Syntax', 'Grammar', 'Contextual Meaning'],
        example: 'A grammar checker (like Grammarly) using POS tagging to suggest better word choices.',
        quiz: [
          {
            question: 'What is the purpose of POS Tagging?',
            options: ['To translate text', 'To identify the grammatical role of words', 'To count words', 'To delete punctuation'],
            correctIndex: 1
          }
        ]
      },
      {
        id: 'nlp-f-7',
        title: 'Seq2Seq: Sentence to Sentence',
        content: `Sequence-to-Sequence (Seq2Seq) models are used when you want to turn one sequence of words into another.

**How it works:**
1. **Encoder:** Reads the input sentence and turns it into a "thought vector."
2. **Decoder:** Takes that "thought" and turns it into a new sentence in a different language or format.

**Use Case:**
**Machine Translation.** Turning an English sentence into a French one.`,
        concepts: ['Encoder-Decoder', 'Machine Translation', 'Summarization'],
        example: 'Google Translate taking your English sentence and giving you the Spanish version.',
        quiz: [
          {
            question: 'What is a common application of Seq2Seq models?',
            options: ['Image editing', 'Machine Translation', 'Playing music', 'Cleaning data'],
            correctIndex: 1
          }
        ]
      },
      {
        id: 'nlp-f-8',
        title: 'Attention: Focusing on What Matters',
        content: `The "Attention" mechanism is what allows AI to focus on the most important parts of a sentence.

**How it works:**
When translating or generating text, the AI gives more "weight" to certain words. 
- **Sentence:** "The cat sat on the mat."
- If the AI is trying to translate "sat," it pays "attention" to "cat" (who did it) and "mat" (where it happened).

**Analogy:**
It's like a spotlight. Instead of looking at the whole stage, the AI shines a light on the most important actors at each moment.`,
        concepts: ['Weights', 'Context', 'Focus'],
        example: 'A summarization tool knowing which sentences in a long article are the most important to keep.',
        quiz: [
          {
            question: 'What does the "Attention" mechanism do?',
            options: ['It makes the AI faster', 'It helps the AI focus on relevant words in a sentence', 'It deletes unimportant data', 'It checks for spelling errors'],
            correctIndex: 1
          }
        ]
      },
      {
        id: 'nlp-f-9',
        title: 'BERT: Understanding Context',
        content: `BERT (Bidirectional Encoder Representations from Transformers) was a huge breakthrough by Google.

**What makes it special?**
Older models read text from left to right or right to left. BERT reads text in **both directions** at the same time. This helps it understand the full context of a word based on everything around it.

**Example:**
In the sentence "I went to the bank," BERT looks at the words before and after "bank" to know if it's a river bank or a money bank.`,
        concepts: ['Bidirectional', 'Pre-training', 'Contextual Understanding'],
        example: 'Google Search using BERT to better understand the intent behind your search queries.',
        quiz: [
          {
            question: 'What does the "B" in BERT stand for?',
            options: ['Best', 'Bidirectional', 'Big', 'Basic'],
            correctIndex: 1
          }
        ]
      },
      {
        id: 'nlp-f-10',
        title: 'GPT: The Master Writer',
        content: `GPT (Generative Pre-trained Transformer) is the "brain" behind ChatGPT. 

**How it works:**
It is trained on a massive amount of text from the internet. Its main job is to **predict the next word** in a sentence. Because it has seen so much text, it is incredibly good at generating human-like stories, code, and explanations.

**Why it's powerful:**
It doesn't just copy-paste; it "understands" the patterns of language so well that it can create entirely new and creative content.`,
        concepts: ['Generative AI', 'Autoregressive', 'Large Language Models (LLMs)'],
        example: 'Asking an AI to write a poem about a robot who loves pizza.',
        quiz: [
          {
            question: 'What is the primary goal of a GPT model?',
            options: ['To classify images', 'To predict the next word in a sequence', 'To clean data', 'To play video games'],
            correctIndex: 1
          }
        ]
      },
      {
        id: 'nlp-f-11',
        title: 'Text Generation: Creating Content',
        content: `Text Generation is the ability of an AI to write new text that sounds like it was written by a human.

**How it works:**
The AI starts with a "prompt" (a starting sentence) and then adds one word at a time based on what is most likely to come next.

**Use Cases:**
- Writing emails.
- Creating marketing copy.
- Writing code for programmers.`,
        concepts: ['Prompts', 'Sampling', 'Creativity'],
        example: 'An AI assistant helping you write a professional email to your boss.',
        quiz: [
          {
            question: 'What is a "Prompt" in text generation?',
            options: ['A type of error', 'The starting text given to the AI', 'The final result', 'A way to delete text'],
            correctIndex: 1
          }
        ]
      },
      {
        id: 'nlp-f-12',
        title: 'Machine Translation: Breaking Barriers',
        content: `Machine Translation is the use of AI to automatically translate text or speech from one language to another.

**The Evolution:**
1. **Old Way:** Using a dictionary and grammar rules. (Often resulted in very weird sentences).
2. **New Way (Neural MT):** Using deep learning to understand the *meaning* of the sentence before translating it.

**Why it's hard:**
Idioms and cultural context are difficult. For example, "Break a leg" doesn't actually mean you want someone to get hurt!`,
        concepts: ['NMT (Neural Machine Translation)', 'Idioms', 'Fluency'],
        example: 'Using your phone to translate a menu in a foreign country in real-time.',
        quiz: [
          {
            question: 'Why is modern Neural Machine Translation better than old rule-based methods?',
            options: ['It is faster', 'It understands the meaning and context of the whole sentence', 'It uses more colors', 'It doesn\'t need an internet connection'],
            correctIndex: 1
          }
        ]
      },
      {
        id: 'nlp-f-13',
        title: 'Chatbots: Conversational AI',
        content: `Chatbots are AI programs designed to simulate conversation with human users.

**Types of Chatbots:**
1. **Rule-based:** They follow a strict script. If you ask something outside the script, they get confused.
2. **AI-powered:** They use NLP to understand what you are saying and can handle complex, natural conversations.

**Real-World Use:**
Customer support on websites, virtual assistants like Siri, and educational tutors.`,
        concepts: ['Dialogue Management', 'Intent Recognition', 'User Experience'],
        example: 'A customer support chatbot helping you track your package without needing a human agent.',
        quiz: [
          {
            question: 'What is the main advantage of an AI-powered chatbot over a rule-based one?',
            options: ['It is cheaper', 'It can understand and respond to natural, unscripted language', 'It is faster to build', 'It uses less electricity'],
            correctIndex: 1
          }
        ]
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
        content: `To a computer, an image isn't a picture—it's a giant grid of numbers.

**Pixels:**
Every image is made of millions of tiny dots called pixels. Each pixel has a number that represents its color.
- **Grayscale:** One number from 0 (Black) to 255 (White).
- **Color (RGB):** Three numbers representing Red, Green, and Blue. By mixing these, the computer can create any color!

**Resolution:**
The more pixels you have, the "sharper" the image. A 1080p screen has about 2 million pixels!`,
        concepts: ['Pixels', 'RGB Color Model', 'Grayscale vs Color'],
        example: 'When you zoom in really far on a digital photo, you start to see the individual colored squares—those are the pixels.',
        quiz: [
          {
            question: 'What does RGB stand for?',
            options: ['Red, Green, Blue', 'Real, Great, Best', 'Run, Go, Back', 'Read, Get, Build'],
            correctIndex: 0
          }
        ]
      },
      {
        id: 'cv-2',
        title: 'Object Detection: Finding Things',
        content: `Object Detection is when a computer not only recognizes *what* is in an image but also *where* it is.

**The Bounding Box:**
When a computer detects an object, it draws a "Bounding Box" around it. It then gives it a label (like "Person" or "Car") and a confidence score (like "98% sure this is a dog").

**How it works:**
The computer scans the image looking for specific patterns it learned during training. It looks for the shape of a wheel to find a car or the shape of a face to find a person.`,
        concepts: ['Bounding Boxes', 'Classification + Localization', 'Confidence Scores'],
        example: 'Security cameras that can automatically detect if a person enters a restricted area.',
        quiz: [
          {
            question: 'What is a "Bounding Box"?',
            options: ['A box to ship computers', 'A rectangle drawn around a detected object', 'A type of camera lens', 'A way to delete images'],
            correctIndex: 1
          }
        ]
      },
      {
        id: 'cv-3',
        title: 'Face Recognition: Who is it?',
        content: `Face Recognition is a specialized type of Computer Vision that identifies specific people.

**The "Face Print":**
Instead of just seeing a face, the computer measures specific distances:
- The distance between the eyes.
- The width of the nose.
- The shape of the jawline.

It turns these measurements into a unique "Face Print" (a string of numbers). It then compares this print to a database of known faces to find a match.`,
        concepts: ['Landmark Detection', 'Face Embeddings', 'Biometric Security'],
        example: 'Unlocking your smartphone with your face or Facebook automatically suggesting tags for your friends in a photo.',
        quiz: [
          {
            question: 'How does a computer "remember" a face?',
            options: ['By saving a high-res photo', 'By creating a numerical "Face Print" of measurements', 'By asking the person their name', 'By looking at their clothes'],
            correctIndex: 1
          }
        ]
      },
      {
        id: 'cv-4',
        title: 'Image Segmentation: Pixel-Perfect Selection',
        content: `Image Segmentation is like a super-accurate version of object detection. Instead of drawing a box, the computer colors in every single pixel that belongs to an object.

**How it works:**
The computer looks at every pixel and decides: "Is this part of the car, the road, or the sky?" This allows it to understand the exact shape and boundaries of everything in the image.

**Use Case:**
**Self-driving cars.** They need to know exactly where the road ends and the sidewalk begins to stay safe.`,
        concepts: ['Semantic Segmentation', 'Instance Segmentation', 'Pixel Classification'],
        example: 'A photo editing app that lets you remove the background from a portrait with one click.',
        quiz: [
          {
            question: 'What is the main difference between Object Detection and Image Segmentation?',
            options: ['Segmentation is faster', 'Segmentation identifies the exact pixels of an object, not just a box', 'Detection only works for people', 'Segmentation only works in black and white'],
            correctIndex: 1
          }
        ]
      },
      {
        id: 'cv-5',
        title: 'Edge Detection: Finding Outlines',
        content: `Edge Detection is one of the most basic but important tools in Computer Vision. It helps the computer find the outlines of objects.

**How it works:**
The computer looks for areas where the brightness changes suddenly. A sudden jump from light to dark usually means there is an edge or a boundary.

**Analogy:**
It's like a coloring book. The computer finds the black outlines so it can understand the structure of the image before it starts "coloring" or analyzing it.`,
        concepts: ['Canny Edge Detection', 'Gradients', 'Sobel Filter'],
        example: 'A scanner app that automatically finds the edges of a document you are trying to photograph.',
        quiz: [
          {
            question: 'How does a computer find an "edge" in an image?',
            options: ['By looking for specific colors', 'By looking for sudden changes in brightness', 'By asking the user', 'By guessing'],
            correctIndex: 1
          }
        ]
      },
      {
        id: 'cv-6',
        title: 'Image Augmentation: Creating More Data',
        content: `What if you only have 100 pictures of cats but need 1,000 to train your AI? You use Image Augmentation!

**How it works:**
You take your existing images and make small changes to them:
- Flip them horizontally.
- Rotate them slightly.
- Change the brightness.
- Zoom in or out.

**Why it matters:**
To the computer, a flipped cat looks like a brand-new cat! This helps the AI become more robust and learn that a cat is still a cat even if it's upside down or in the dark.`,
        concepts: ['Data Augmentation', 'Robustness', 'Overfitting Prevention'],
        example: 'A medical AI being trained on X-rays that have been rotated and shifted to make sure it can find a fracture from any angle.',
        quiz: [
          {
            question: 'What is the purpose of Image Augmentation?',
            options: ['To make images look prettier', 'To create more training data from existing images', 'To delete bad photos', 'To save memory'],
            correctIndex: 1
          }
        ]
      },
      {
        id: 'cv-7',
        title: 'OCR: Reading Text from Images',
        content: `Optical Character Recognition (OCR) is the ability of a computer to read text from a picture.

**How it works:**
1. The computer finds the lines and words in the image.
2. It analyzes the shape of each character (e.g., "Two circles on top of each other is an 8").
3. It converts those shapes into digital text that you can copy and paste.

**Use Case:**
**Google Lens.** You can point your camera at a menu in a foreign language and it will read and translate the text for you.`,
        concepts: ['Character Recognition', 'Text Extraction', 'Document Digitization'],
        example: 'An app that lets you take a picture of a business card and automatically saves the contact info to your phone.',
        quiz: [
          {
            question: 'What does OCR stand for?',
            options: ['Only Color Reading', 'Optical Character Recognition', 'Open Camera Record', 'Object Color Range'],
            correctIndex: 1
          }
        ]
      },
      {
        id: 'cv-8',
        title: 'Pose Estimation: Tracking Movement',
        content: `Pose Estimation is when a computer tracks the position and movement of a human body.

**How it works:**
The computer identifies "keypoints" on the body, like the shoulders, elbows, knees, and ankles. It then connects these points to create a digital "skeleton" that moves in real-time.

**Use Case:**
**Fitness apps.** An app can watch you do squats and tell you if your form is correct by measuring the angle of your knees.`,
        concepts: ['Keypoint Detection', 'Skeleton Tracking', 'Human-Computer Interaction'],
        example: 'A video game (like Just Dance) that tracks your movements to see if you are following the choreography.',
        quiz: [
          {
            question: 'What are "Keypoints" in Pose Estimation?',
            options: ['Important words in a sentence', 'Specific points on the body like joints', 'The brightest pixels in an image', 'The corners of a bounding box'],
            correctIndex: 1
          }
        ]
      },
      {
        id: 'cv-9',
        title: 'Style Transfer: AI Art',
        content: `Style Transfer is a fun application of Computer Vision where the computer takes the "content" of one image and the "style" of another.

**How it works:**
It extracts the shapes and objects from your photo (Content) and the colors and brushstrokes from a famous painting (Style). It then blends them together.

**Example:**
Taking a photo of your dog and making it look like it was painted by Vincent van Gogh in the style of "Starry Night."`,
        concepts: ['Neural Style Transfer', 'Content Loss', 'Style Loss'],
        example: 'Apps like Prisma that turn your everyday photos into works of art.',
        quiz: [
          {
            question: 'What two things does Style Transfer combine?',
            options: ['Two different photos', 'The content of one image and the style of another', 'A photo and a video', 'A photo and a song'],
            correctIndex: 1
          }
        ]
      },
      {
        id: 'cv-10',
        title: 'Video Analysis: Understanding Motion',
        content: `Video Analysis is like Computer Vision but with the added dimension of time.

**How it works:**
Instead of looking at one frame, the computer looks at a sequence of frames to understand motion. It can track an object as it moves across the screen and predict where it will go next.

**Use Case:**
**Sports analytics.** Tracking the path of a soccer ball to see if it crossed the goal line or analyzing a player's speed and distance covered.`,
        concepts: ['Object Tracking', 'Action Recognition', 'Temporal Features'],
        example: 'A security system that ignores a swaying tree but alerts you if it sees a person walking towards your door.',
        quiz: [
          {
            question: 'What is the main difference between Image Analysis and Video Analysis?',
            options: ['Video analysis is cheaper', 'Video analysis considers how things change over time', 'Image analysis only works in color', 'There is no difference'],
            correctIndex: 1
          }
        ]
      },
      {
        id: 'cv-11',
        title: '3D Computer Vision: Depth Perception',
        content: `Standard cameras see in 2D (flat). 3D Computer Vision helps computers understand depth and distance.

**How it works:**
It often uses two cameras (like human eyes) or special sensors (like LiDAR) to measure how far away objects are. This allows the computer to build a 3D map of its surroundings.

**Use Case:**
**Augmented Reality (AR).** When you place a digital furniture item in your room using an app, the computer needs to know where the floor and walls are so the item looks realistic.`,
        concepts: ['Depth Mapping', 'Stereo Vision', 'LiDAR'],
        example: 'The "Measure" app on your phone that lets you find the length of a table just by pointing your camera at it.',
        quiz: [
          {
            question: 'Why is depth perception important for robots and AR?',
            options: ['To make them look cooler', 'To understand how far away objects are and avoid bumping into them', 'To save battery', 'To take better selfies'],
            correctIndex: 1
          }
        ]
      },
      {
        id: 'cv-12',
        title: 'Medical Imaging: AI in Healthcare',
        content: `Computer Vision is saving lives by helping doctors analyze medical scans like X-rays, MRIs, and CT scans.

**How it works:**
The AI is trained on millions of scans to find tiny patterns that a human eye might miss, such as a very small tumor or a hairline fracture.

**Why it matters:**
It acts as a "second pair of eyes" for doctors, helping them make faster and more accurate diagnoses.`,
        concepts: ['Radiology AI', 'Anomaly Detection', 'Computer-Aided Diagnosis'],
        example: 'An AI system that flags suspicious areas on a mammogram for a radiologist to review.',
        quiz: [
          {
            question: 'How does AI help in medical imaging?',
            options: ['By performing surgery', 'By helping doctors find patterns and anomalies in scans', 'By replacing doctors entirely', 'By making scans faster'],
            correctIndex: 1
          }
        ]
      },
      {
        id: 'cv-13',
        title: 'Autonomous Navigation: Vision for Robots',
        content: `Autonomous Navigation is what allows robots and drones to move through the world without a human pilot.

**How it works:**
The robot uses a combination of object detection (to see obstacles), segmentation (to find the path), and depth perception (to know how far things are) to decide where to go.

**Analogy:**
It's like giving a robot eyes and a brain so it can walk through a crowded room without hitting anyone, just like a human does.`,
        concepts: ['Path Planning', 'SLAM (Simultaneous Localization and Mapping)', 'Obstacle Avoidance'],
        example: 'A delivery drone navigating through a neighborhood to drop off a package at your doorstep.',
        quiz: [
          {
            question: 'What is "Obstacle Avoidance"?',
            options: ['A way to delete data', 'The ability of a robot to see and move around objects in its path', 'A type of camera lens', 'A game for robots'],
            correctIndex: 1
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
        content: `Data Science is the art of turning raw data into useful insights. It's like being a detective for information.

**The Data Science Lifecycle:**
1. **Ask a Question:** "Why are sales dropping?"
2. **Collect Data:** Gather receipts, customer surveys, and website logs.
3. **Clean Data:** Fix mistakes (like a price listed as -$10).
4. **Analyze:** Look for patterns. "Sales drop whenever it rains."
5. **Communicate:** Tell the boss, "We should sell umbrellas!"

**Why is it important?**
Without Data Science, companies are just guessing. With it, they can make decisions based on facts.`,
        concepts: ['The Lifecycle', 'Insights vs Data', 'Hypothesis Testing'],
        example: 'A grocery store notices that people who buy diapers also often buy beer. They move the beer closer to the diapers and sales go up!',
        quiz: [
          {
            question: 'What is the goal of Data Science?',
            options: ['To write as much code as possible', 'To turn raw data into useful insights', 'To build faster computers', 'To store data forever'],
            correctIndex: 1
          }
        ]
      },
      {
        id: 'ds-f-2',
        title: 'Data Cleaning: The Most Important Step',
        content: `In the real world, data is "dirty." It has errors, missing values, and duplicates.

**Common Problems:**
- **Missing Values:** A customer forgot to enter their age.
- **Outliers:** A person listed their height as 20 feet tall (probably a typo!).
- **Duplicates:** The same sale was recorded twice.

**Why Clean?**
If you put "garbage" data into an AI, you will get "garbage" results. This is known as **GIGO (Garbage In, Garbage Out)**. Cleaning ensures your AI is learning from the truth.`,
        concepts: ['GIGO (Garbage In, Garbage Out)', 'Handling Missing Data', 'Removing Duplicates'],
        example: 'Before calculating the average height of a class, you remove the entry that says "999 inches" because it\'s clearly a mistake.',
        quiz: [
          {
            question: 'What does "GIGO" stand for?',
            options: ['Go In, Go Out', 'Garbage In, Garbage Out', 'Great Insights, Great Outcomes', 'Get Information, Get Organized'],
            correctIndex: 1
          }
        ]
      },
      {
        id: 'ds-f-3',
        title: 'Data Visualization: Telling Stories',
        content: `Data Visualization is the use of charts and graphs to communicate what the data is saying.

**Why use charts?**
Most people find it hard to see patterns in a giant spreadsheet of numbers. But a simple line graph can show a trend instantly.

**Common Chart Types:**
- **Bar Charts:** Great for comparing different groups (e.g., Sales in Apple vs Orange).
- **Line Graphs:** Best for showing how something changes over time (e.g., Temperature over a week).
- **Scatter Plots:** Used to see if two things are related (e.g., Does height relate to weight?).`,
        concepts: ['Storytelling with Data', 'Chart Selection', 'Visual Integrity'],
        example: 'A weather app using a line graph to show you the forecast for the week so you can see when it will be warmest.',
        quiz: [
          {
            question: 'Why do we use Data Visualization?',
            options: ['To make the data look pretty', 'To make it easier to see patterns and trends', 'To hide mistakes in the data', 'To use more colors'],
            correctIndex: 1
          }
        ]
      },
      {
        id: 'ds-f-4',
        title: 'EDA: Exploring Your Data',
        content: `Exploratory Data Analysis (EDA) is the first thing a data scientist does when they get a new dataset. It's like "interviewing" the data.

**How it works:**
You look at the data from different angles to understand its "personality":
- What is the average?
- What are the highest and lowest values?
- Are there any weird patterns?

**Analogy:**
It's like meeting a new person. You ask them questions to find out where they are from, what they like, and what their story is.`,
        concepts: ['Descriptive Statistics', 'Data Distribution', 'Correlation'],
        example: 'Looking at a list of student grades and noticing that most students scored between 70 and 80.',
        quiz: [
          {
            question: 'What is the main purpose of EDA?',
            options: ['To build a final model', 'To understand the basic characteristics and patterns of the data', 'To delete data', 'To write a report'],
            correctIndex: 1
          }
        ]
      },
      {
        id: 'ds-f-5',
        title: 'Statistics: The Language of Data',
        content: `Statistics is the math we use to understand data. Two of the most important concepts are **Mean** and **Median**.

**How it works:**
- **Mean (Average):** Add all the numbers and divide by the count.
- **Median (Middle):** The middle number when you line them up from smallest to largest.

**Why both?**
If you have 9 people who earn $50k and 1 person who earns $1 million, the **Mean** will be $145k (which is misleading!). The **Median** will be $50k, which is a much better "typical" value.`,
        concepts: ['Mean/Median/Mode', 'Standard Deviation', 'Outliers'],
        example: 'Using the median house price to understand the "typical" cost of a home in a city, so one mansion doesn\'t skew the results.',
        quiz: [
          {
            question: 'When is the Median better than the Mean?',
            options: ['Always', 'When there are extreme "outliers" (very high or very low values)', 'Never', 'When the data is small'],
            correctIndex: 1
          }
        ]
      },
      {
        id: 'ds-f-6',
        title: 'Probability: Predicting the Future',
        content: `Probability is the study of how likely something is to happen. It's the foundation of how AI makes "guesses."

**How it works:**
It's a number between 0 (Impossible) and 1 (Certain).
- **Example:** The probability of a coin landing on heads is 0.5 (or 50%).

**In Data Science:**
We use probability to say things like, "There is an 80% chance this customer will cancel their subscription next month."`,
        concepts: ['Likelihood', 'Events', 'Independent vs Dependent'],
        example: 'A weather app saying there is a "30% chance of rain" tomorrow.',
        quiz: [
          {
            question: 'What does a probability of 0.9 mean?',
            options: ['It will never happen', 'It is very likely to happen', 'It is a 50/50 chance', 'It is impossible'],
            correctIndex: 1
          }
        ]
      },
      {
        id: 'ds-f-7',
        title: 'SQL: Talking to Databases',
        content: `SQL (Structured Query Language) is the language used to talk to databases. It's how you "ask" for the data you need.

**How it works:**
Instead of looking at a giant file, you write a command:
- **Command:** "SELECT name FROM customers WHERE city = 'New York';"
- **Result:** The database gives you a list of all customers in NYC.

**Why it matters:**
Most of the world's data is stored in databases. If you want to be a data scientist, SQL is your most important tool for getting the data.`,
        concepts: ['Queries', 'SELECT/FROM/WHERE', 'Joining Tables'],
        example: 'A manager asking the database for a list of all products that sold more than 100 units yesterday.',
        quiz: [
          {
            question: 'What is SQL used for?',
            options: ['Editing photos', 'Communicating with and getting data from databases', 'Building websites', 'Writing emails'],
            correctIndex: 1
          }
        ]
      },
      {
        id: 'ds-f-8',
        title: 'Big Data: When Data is Too Big',
        content: `Big Data refers to datasets that are so large and complex that traditional software can't handle them.

**The 3 Vs of Big Data:**
1. **Volume:** There is a massive amount of data (Terabytes or Petabytes).
2. **Velocity:** The data is coming in very fast (like thousands of tweets per second).
3. **Variety:** The data comes in many forms (text, images, video, sensor data).

**Analogy:**
If standard data is a bucket of water, Big Data is the entire ocean. You need special tools (like Hadoop or Spark) to "swim" in it.`,
        concepts: ['Volume/Velocity/Variety', 'Distributed Computing', 'Scalability'],
        example: 'Facebook processing billions of likes, comments, and photos every single day.',
        quiz: [
          {
            question: 'Which of these is one of the "3 Vs" of Big Data?',
            options: ['Value', 'Velocity', 'Vision', 'Vocabulary'],
            correctIndex: 1
          }
        ]
      },
      {
        id: 'ds-f-9',
        title: 'Data Ethics: Doing the Right Thing',
        content: `Just because we *can* do something with data doesn't mean we *should*. Data Ethics is about using data responsibly.

**Key Concerns:**
- **Privacy:** Are we protecting people's personal information?
- **Bias:** Is our AI being unfair to certain groups of people?
- **Transparency:** Can we explain why the AI made a certain decision?

**Example:**
If an AI for hiring only suggests men for a job because it was trained on old data, that is a "Bias" problem that needs to be fixed.`,
        concepts: ['Privacy', 'Algorithmic Bias', 'Fairness'],
        example: 'A company deciding not to sell customer data to third parties to protect user privacy.',
        quiz: [
          {
            question: 'What is "Algorithmic Bias"?',
            options: ['A type of computer virus', 'When an AI makes unfair decisions because of the data it learned from', 'A way to make code faster', 'A type of data storage'],
            correctIndex: 1
          }
        ]
      },
      {
        id: 'ds-f-10',
        title: 'A/B Testing: The Science of Choice',
        content: `A/B Testing is a way to compare two versions of something to see which one performs better.

**How it works:**
1. You show **Version A** (the original) to half your users.
2. You show **Version B** (with one small change) to the other half.
3. You see which group clicked more, bought more, or stayed longer.

**Example:**
Netflix might test two different covers for the same movie. If more people click on the second cover, they make that the official one!`,
        concepts: ['Control vs Treatment', 'Hypothesis', 'Conversion Rate'],
        example: 'A website testing if a "Red" button gets more clicks than a "Blue" button.',
        quiz: [
          {
            question: 'What is the goal of an A/B test?',
            options: ['To delete data', 'To compare two versions and see which one works better', 'To make the website look pretty', 'To check for bugs'],
            correctIndex: 1
          }
        ]
      },
      {
        id: 'ds-f-11',
        title: 'Time Series: Data Over Time',
        content: `Time Series data is a sequence of data points collected at regular time intervals.

**How it works:**
It's used to track how something changes over time and to predict what will happen next.
- **Examples:** Stock prices, daily temperature, or website traffic.

**Why it's unique:**
The order of the data matters! You can't shuffle the days of the week and still understand the trend.`,
        concepts: ['Trends', 'Seasonality', 'Forecasting'],
        example: 'A toy store noticing that sales always spike in December (Seasonality) and using that to plan for next year.',
        quiz: [
          {
            question: 'What is a key characteristic of Time Series data?',
            options: ['It only uses images', 'The order of data points over time is very important', 'It is always random', 'It doesn\'t use numbers'],
            correctIndex: 1
          }
        ]
      },
      {
        id: 'ds-f-12',
        title: 'Dimensionality Reduction: Simplifying Data',
        content: `Sometimes data has too many "features" (columns), which can confuse the AI. Dimensionality Reduction helps simplify it.

**How it works:**
It combines or removes features that aren't very important, while keeping the most essential information. 

**Analogy:**
It's like summarizing a 500-page book into a 5-page summary. You lose some details, but you still understand the main story.`,
        concepts: ['PCA (Principal Component Analysis)', 'Feature Selection', 'Simplification'],
        example: 'Reducing 100 different measurements of a house into just 3 main factors: Size, Location, and Age.',
        quiz: [
          {
            question: 'Why would we want to reduce the "dimensions" of our data?',
            options: ['To make it more complex', 'To simplify the data and make it easier for the AI to learn', 'To delete data', 'To use more memory'],
            correctIndex: 1
          }
        ]
      },
      {
        id: 'ds-f-13',
        title: 'Data Storytelling: Making an Impact',
        content: `Data Storytelling is the ability to communicate your findings in a way that is easy to understand and persuasive.

**The Three Pillars:**
1. **Data:** The facts and numbers.
2. **Visuals:** The charts and graphs.
3. **Narrative:** The story that explains *why* the data matters.

**Why it matters:**
A great insight is useless if you can't explain it to your boss or your customers. You need to turn the "What" into a "So What?"`,
        concepts: ['Communication', 'Persuasion', 'Context'],
        example: 'A data scientist giving a presentation that shows why the company should launch a new product based on customer trends.',
        quiz: [
          {
            question: 'What are the three parts of a good data story?',
            options: ['Code, Data, and Servers', 'Data, Visuals, and Narrative', 'Math, Science, and English', 'Images, Videos, and Audio'],
            correctIndex: 1
          }
        ]
      }
    ]
  }
];
