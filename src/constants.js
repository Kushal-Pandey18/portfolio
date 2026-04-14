// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import reduxLogo from './assets/tech_logo/redux.png';
import nextjsLogo from './assets/tech_logo/nextjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import firebaseLogo from './assets/tech_logo/firebase.png';
import cLogo from './assets/tech_logo/c.png';
import cppLogo from './assets/tech_logo/cpp.png';
import javaLogo from './assets/tech_logo/java.png';
import pythonLogo from './assets/tech_logo/python.png';
import typescriptLogo from './assets/tech_logo/typescript.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import figmaLogo from './assets/tech_logo/figma.png';
import netlifyLogo from './assets/tech_logo/netlify.png';
import vercelLogo from './assets/tech_logo/vercel.png';
import postgreLogo from './assets/tech_logo/postgre.png';
// Experience Section Logo's
import _1stop from './assets/company_logo/1Stop.png';
import growthlinklogo from './assets/company_logo/GrowthLink.png';

// Education Section Logo's
import glaLogo from './assets/education_logo/psit-logo-4.svg';
import kvslogo from './assets/education_logo/kv-logo.png';

// Project Section Logo's
import creditLogo from './assets/work_logo/credit_card_fraud.png';
import visualLogo from './assets/work_logo/visual_product_matcher.png';
import drowsyLogo from './assets/work_logo/drowsiness.png';
import npmLogo from './assets/work_logo/pdf_chat_app.png';
import durableLogo from './assets/work_logo/durable.png';
import fanoutLogo from './assets/work_logo/fanout.png';


export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Redux', logo: reduxLogo },
      { name: 'Next JS', logo: nextjsLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      { name: 'Bootstrap', logo: bootstrapLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node JS', logo: nodejsLogo },
      { name: 'Express JS', logo: expressjsLogo },
      { name: 'MySQL', logo: mysqlLogo },
      { name: 'MongoDB', logo: mongodbLogo },
      { name: 'Firebase', logo: firebaseLogo },
      { name: 'PostgreSQL', logo: postgreLogo },
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'C', logo: cLogo },
      { name: 'C++', logo: cppLogo },
      { name: 'Java', logo: javaLogo },
      { name: 'Python', logo: pythonLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'TypeScript', logo: typescriptLogo },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'Netlify', logo: netlifyLogo },
      { name: 'Figma', logo: figmaLogo },
      { name: 'Vercel', logo: vercelLogo }
    ],
  },
];

  export const experiences = [
    
    {
      id: 0,
      img: _1stop,
      role: "Data Science Intern",
      company: "1stop.ai",
      date: "Aug 2023 - Sep 2023",
      desc: "Worked on real-world machine learning projects including Hate Speech Detection and Spam SMS Classification. Gained hands-on experience in data preprocessing, feature engineering, and model development using supervised learning techniques. Collaborated with mentors to evaluate models, improve accuracy, and deploy data-driven solutions.",
      skills: [
          "Python",
          "Pandas",
          "NumPy",
          "Scikit-learn",
          "Matplotlib",
          "Seaborn",
          "Machine Learning",
          "Data Analysis",
          "NLP"
        ],
    },
    {
      id: 1,
      img: growthlinklogo,
      role: "Data Science Intern",
      company: "GrowthLink",
      date: "Feb 2025 - Mar 2025",
      desc: "Worked on real-world machine learning projects including Hate Speech Detection and Spam SMS Classification. Gained hands-on experience in data preprocessing, feature engineering, and model development using supervised learning techniques. Collaborated with mentors to evaluate models, improve accuracy, and deploy data-driven solutions.",
      skills: [
          "Python",
          "Pandas",
          "NumPy",
          "Scikit-learn",
          "Matplotlib",
          "Seaborn",
          "Machine Learning",
          "Data Analysis",
          "NLP"
        ],
    }
  ];
  
  export const education = [
    {
      id: 0,
      img: glaLogo,
      school: "Pranveer Singh Institute of Technology, Kanpur",
      date: "Dec 2022 - May 2026",
      grade: "8.20 CGPA",
      desc: "I have completed my Bachelor's degree (B.Tech) in Computer Science and Engineering (Data Science) from PSIT, KAnpur. During my time at PSIT, I gained a strong foundation in programming, software development, and computer science principles. I have studied courses such as Data Structures, Algorithms, Object-Oriented Programming, Database Management Systems, Data Sceince, Web Development, and Software Engineering. I actively participated in various workshops and technical events, which enhanced my skills and knowledge. My experience at PSIT has been instrumental in shaping my technical abilities and professional growth.",
      degree: "Bachelor of Computer Science and Engineering - B.Tech",
    },
    
    {
      id: 2,
      img: kvslogo,
      school: "Kendriya Vidyalaya, IIT Kanpur",
      date: "Apr 2020 - March 2021",
      grade: "92.8%",
      desc: "I completed my class 12 education from Kendriya Vidyalaya IIT Kanpur, under the CBSE board, where I studied Physics, Chemistry, and Mathematics (PCM) with Computer Science.",
      degree: "CBSE(XII) - PCM with Computer Science",
    },
    {
      id: 3,
      img: kvslogo,
      school: "Kendriya Vidyalaya, IIT Kanpur",
      date: "Apr 2018 - March 2019",
      grade: "94%",
      desc: "I completed my class 10 education from Kendriya Vidyalaya IIT Kanpur under the CBSE board, where I studied Science.",
      degree: "CBSE(X), Science ",
    },
  ];
  
  export const projects = [
    
    
     {
  id: 1,
  title: "Visual Product Matcher",
  description:
    "An advanced AI-powered search tool that allows users to find products based on visual similarity. By leveraging computer vision and React.js, the app analyzes uploaded images to identify and match products within a catalog, providing a streamlined and intuitive shopping experience. Perfect for bridging the gap between inspiration and purchase.",
 image: visualLogo ,// You might want to rename this variable if it's for the matcher!
  tags: ["React JS", "AI/ML", "Cloudinary", "Tailwind CSS", "API"],
  github: "https://github.com/Kushal-Pandey18/Visual-Product-Matcher",
  webapp: "https://visual-product-matcher-lilac.vercel.app/",
},

{
  id: 2, // Ensure the ID follows your previous project
  title: "AI PDF Chat (RAG + LLM)",
  description:
    "A sophisticated Retrieval-Augmented Generation (RAG) application that enables users to have interactive conversations with PDF documents. The system extracts text, generates semantic embeddings using Sentence Transformers, and stores them in a FAISS vector database for high-speed similarity search. It leverages Large Language Models (LLMs) via the HuggingFace API to provide context-aware, grounded answers, eliminating AI hallucinations.",
  image: npmLogo, // Replace with a dedicated RAG logo if you have one
  tags: ["Python", "Streamlit", "LangChain", "FAISS", "HuggingFace", "RAG"],
  github: "https://github.com/Kushal-Pandey18/rag-streamlit-app",
  webapp: "https://rag-app-app-mg8aeuyx9wakshr8kr5o9v.streamlit.app/",
},
{
      id: 0,
      title: "Credit Card Fraud Detection",
      description:
        "A powerful and user-friendly React.js application designed to uncover and showcase detailed GitHub profile information. Simply enter a GitHub username, and the app fetches comprehensive data, including profile stats, repositories, followers, and contributions. The intuitive interface ensures a seamless experience, making it a must-visit tool for developers and recruiters.",
      image: creditLogo,
      tags: ["HTML", "CSS", "JavaScript", "React JS", "API"],
      github: "https://github.com/Kushal-Pandey18/Credit-Card-Fraud-Detection",
      webapp: "https://github.com/Kushal-Pandey18/Credit-Card-Fraud-Detection",
    },
{
  id: 3, // Assuming this follows the RAG project
  title: "AI Drowsiness Detection System",
  description:
    "A real-time safety application designed to prevent road accidents by monitoring driver fatigue. Built with a Python-Flask backend and a Next.js frontend, it utilizes MediaPipe's 468 facial landmarks to calculate the Eye Aspect Ratio (EAR). The system intelligently distinguishes between natural blinks and micro-sleeps, triggering instant visual alerts and logging every drowsiness event to a Google Firestore cloud database for long-term safety auditing.",
  image: drowsyLogo, // Replace with a drowsiness-specific screenshot or icon
  tags: ["Python", "OpenCV", "MediaPipe", "Next JS", "Firebase", "Computer Vision"],
  github: "https://github.com/Kushal-Pandey18/Drowsiness-Detection-System",
  webapp: "https://github.com/Kushal-Pandey18/Drowsiness-Detection-System", // Or link your deployed URL if hosted
},
{
  id: 4, 
  title: "Durable Execution Engine",
  description:
    "A high-reliability orchestration engine built in Go, inspired by Temporal and Azure Durable Functions. It enables long-running workflows to survive system crashes by persisting execution states in SQLite. The engine uses custom memoization logic and sequence ID tracking to ensure idempotent execution, allowing complex workflows with loops and concurrency to resume exactly where they left off without re-running completed steps.",
  image: durableLogo, 
  tags: ["Go", "SQLite", "Distributed Systems", "Concurrency", "Backend"],
  github: "https://github.com/Kushal-Pandey18/durable-execution-engine",
  webapp: "https://github.com/Kushal-Pandey18/durable-execution-engine", 
},
{
  id: 5, 
  title: "High-Throughput Fan-Out Engine",
  description:
    "A distributed data transformation and dispatch engine built in Java. It processes large-scale flat files (up to 100GB) using a streaming architecture to prevent memory overflow. The system implements the Strategy Pattern for multi-format transformations (JSON, Protobuf, XML, Avro) and features a custom-built concurrency model with rate limiting, backpressure, and a retry mechanism to ensure zero data loss across multiple downstream sinks.",
  image: fanoutLogo, 
  tags: ["Java", "Maven", "Multithreading", "Strategy Pattern", "Performance"],
  github: "https://github.com/Kushal-Pandey18/Fanout-Engine",
  webapp: "https://github.com/Kushal-Pandey18/Fanout-Engine", 
},
  ];  
