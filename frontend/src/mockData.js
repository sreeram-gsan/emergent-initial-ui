// Mock user data
export const mockUsers = [
  {
    id: 'user-1',
    email: 'professor@university.edu',
    name: 'Dr. Sarah Chen',
    picture: 'https://ui-avatars.com/api/?name=Sarah+Chen&background=987D9C&color=fff',
    role: 'professor'
  },
  {
    id: 'user-2',
    email: 'student@university.edu',
    name: 'Alex Johnson',
    picture: 'https://ui-avatars.com/api/?name=Alex+Johnson&background=768597&color=fff',
    role: 'student'
  }
];

// Mock courses
export const mockCourses = [
  {
    id: 'course-1',
    professor_id: 'user-1',
    name: 'Introduction to Computer Science',
    description: 'Learn the fundamentals of programming, algorithms, and data structures',
    materials: [
      {
        id: 'mat-1',
        title: 'Lecture 1: Variables and Data Types',
        type: 'pdf',
        content: 'Variables are containers for storing data values. In Python, you do not need to declare variables before using them...'
      },
      {
        id: 'mat-2',
        title: 'Lecture 2: Control Flow',
        type: 'pdf',
        content: 'Control flow statements allow you to control the order in which code executes. If statements, loops, and functions...'
      }
    ],
    created_at: '2025-01-15T10:00:00Z',
    student_count: 45
  },
  {
    id: 'course-2',
    professor_id: 'user-1',
    name: 'Data Structures & Algorithms',
    description: 'Advanced concepts in computer science including trees, graphs, and algorithmic thinking',
    materials: [],
    created_at: '2025-01-20T10:00:00Z',
    student_count: 32
  }
];

// Mock chat history
export const mockChatHistory = [
  {
    id: 'chat-1',
    student_id: 'user-2',
    course_id: 'course-1',
    messages: [
      {
        role: 'user',
        content: 'Can you explain what a variable is?',
        timestamp: '2025-01-22T14:30:00Z'
      },
      {
        role: 'assistant',
        content: "Great question! A variable is like a labeled container that stores information in your program. Think of it like a box with a name tag on it.\n\nFor example, if you write:\n```python\nname = 'Alex'\nage = 20\n```\n\nYou're creating two variables: 'name' stores the text 'Alex', and 'age' stores the number 20. You can use these variables throughout your program instead of writing the values over and over.\n\nDoes this make sense? Would you like me to explain with a different analogy?",
        timestamp: '2025-01-22T14:30:15Z'
      },
      {
        role: 'user',
        content: 'Yes, that makes sense! What about data types?',
        timestamp: '2025-01-22T14:32:00Z'
      },
      {
        role: 'assistant',
        content: "Perfect! Since you understand variables, data types will be easy. Data types tell the computer what kind of information is stored in a variable.\n\nThe main types you'll use are:\n\n1. **String (str)**: Text, like 'Hello' or 'Alex'\n2. **Integer (int)**: Whole numbers, like 20 or -5\n3. **Float**: Decimal numbers, like 3.14 or -0.5\n4. **Boolean (bool)**: True or False values\n\nPython is smart - it figures out the type automatically:\n```python\nname = 'Alex'    # Python knows this is a string\nage = 20         # Python knows this is an integer\ngpa = 3.8        # Python knows this is a float\nis_student = True # Python knows this is a boolean\n```\n\nWant to try creating some variables yourself?",
        timestamp: '2025-01-22T14:32:20Z'
      }
    ],
    created_at: '2025-01-22T14:30:00Z'
  }
];

// Mock analytics data
export const mockAnalytics = {
  'course-1': {
    total_questions: 234,
    active_students: 38,
    avg_response_time: '2.3s',
    confusion_trends: [
      {
        concept: 'Pointers and Memory Management',
        struggle_count: 45,
        percentage: 78,
        recent_questions: [
          'What is the difference between pass by value and pass by reference?',
          'How do I allocate memory dynamically?',
          'Why does my pointer cause a segmentation fault?'
        ]
      },
      {
        concept: 'Recursion',
        struggle_count: 32,
        percentage: 65,
        recent_questions: [
          'How does recursion actually work?',
          'When should I use recursion vs iteration?',
          'Can you explain the base case in recursion?'
        ]
      },
      {
        concept: 'Object-Oriented Programming',
        struggle_count: 28,
        percentage: 58,
        recent_questions: [
          'What is inheritance?',
          'Difference between class and object?',
          'How do I use polymorphism?'
        ]
      }
    ],
    student_progress: [
      {
        student_name: 'Alex Johnson',
        questions_asked: 23,
        topics_mastered: 8,
        avg_understanding_score: 85,
        last_active: '2 hours ago'
      },
      {
        student_name: 'Emma Davis',
        questions_asked: 31,
        topics_mastered: 12,
        avg_understanding_score: 92,
        last_active: '1 day ago'
      },
      {
        student_name: 'Michael Brown',
        questions_asked: 15,
        topics_mastered: 6,
        avg_understanding_score: 78,
        last_active: '3 hours ago'
      }
    ],
    engagement_over_time: [
      { date: '2025-01-15', questions: 12 },
      { date: '2025-01-16', questions: 18 },
      { date: '2025-01-17', questions: 25 },
      { date: '2025-01-18', questions: 22 },
      { date: '2025-01-19', questions: 28 },
      { date: '2025-01-20', questions: 35 },
      { date: '2025-01-21', questions: 42 }
    ]
  }
};

// Helper function to get current user
export const getCurrentUser = (role = 'student') => {
  return role === 'professor' ? mockUsers[0] : mockUsers[1];
};

// Helper function to simulate AI response
export const simulateAIResponse = (question, courseId) => {
  const responses = [
    "That's a great question! Let me break this down for you in a way that's easier to understand...",
    "I can see why that might be confusing. Let me explain it differently...",
    "Excellent question! This is a common area where students need extra help. Here's how I'd explain it...",
    "Let me provide you with a practical example to make this clearer..."
  ];
  
  return responses[Math.floor(Math.random() * responses.length)] + " [This is a mock response. Real AI integration will provide personalized, context-aware answers based on your course materials and learning history.]";
};