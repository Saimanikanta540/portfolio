const ai = 'AI & Machine Learning',
  gen = 'Generative AI',
  back = 'Backend & Microservices',
  full = 'Full Stack',
  front = 'Frontend'
export const categories = ['All', ai, gen, back, full, front]
export const projects = [
  {
    title: 'Smart Job Shop Optimizer',
    repo: 'Smart-job-shop-optimizer',
    description:
      'Schedules jobs across machines with a constraint solver and simulates factory operations to identify bottlenecks.',
    tech: 'Python, FastAPI, Google OR-Tools CP-SAT, SimPy',
    categories: [ai, back],
  },
  {
    title: 'LLM from Scratch',
    repo: 'LLM_Scratch',
    progress: true,
    description:
      'Builds a language model step by step, from tokenizing text to preparing training windows and positional embeddings.',
    tech: 'Python, PyTorch, BPE tokenization',
    categories: [ai, gen],
  },
  {
    title: 'Arbeit',
    repo: 'Arbeit-cicd',
    description:
      'Combines job postings and application tracking with AI-powered résumé analysis using Gemini.',
    tech: 'Gemini API, Java, Spring Boot, React, MySQL',
    categories: [gen, full, back],
  },
  {
    title: 'ClimateShield AI',
    repo: 'Gudiewire_DEVTrails_Hackthon',
    description:
      'A parametric insurance prototype that uses environmental data to assess income disruption risks for gig workers.',
    tech: 'React, Node.js, TensorFlow.js, MongoDB',
    categories: [ai, full],
    demo: 'https://gudiewire-dev-trails-hackthon.vercel.app/',
  },
  {
    title: 'Vehicle Rental Management System',
    repo: 'Vehicle-Rental-Management-System',
    progress: true,
    description:
      'Separates vehicle inventory, bookings and authentication into Spring Boot microservices.',
    tech: 'Spring Boot, MySQL, Flyway, JWT, Postman',
    categories: [back, full],
  },
  {
    title: 'NytLyf',
    repo: 'NytLyf',
    description:
      'A cross-platform app for discovering events and booking tickets, with a web dashboard for organizers.',
    tech: 'React Native, Expo, TypeScript, Node.js',
    categories: [front, full],
  },
  {
    title: 'Budget Buddy',
    repo: 'Budget-Buddy',
    description:
      'Tracks income, expenses and savings goals with spending categories and financial summaries.',
    tech: 'React, CSS',
    categories: [front],
  },
  {
    title: 'Car Rental System',
    repo: 'CarRental',
    description:
      'Lets users browse available cars, book rentals and manage reservations.',
    tech: 'React, Spring Boot, MySQL',
    categories: [full, back],
  },
  {
    title: 'Job Market Analysis',
    repo: 'Job_Market_Analysis',
    description:
      'Summarizes demand for skills, salary trends and job locations in an interactive dashboard.',
    tech: 'React, Java, Spring Boot',
    categories: [full, back],
  },
]
