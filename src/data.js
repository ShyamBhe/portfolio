export const nav = [
  { href: "#header", icon: "fa-home", label: "Home" },
  { href: "#about", icon: "fa-user", label: "About" },
  { href: "#projects", icon: "fa-briefcase", label: "Projects" },
  { href: "#publications", icon: "fa-book", label: "Publications" },
  { href: "#contact", icon: "fa-envelope", label: "Contact" },
];

export const skills = [
  {
    label: "Programming languages",
    text: "JavaScript, Python, TypeScript",
  },
  {
    label: "Frameworks",
    text: "React, Redux, Node, FastAPI, Flask, Express, .Net, WebSockets, Pandas, Numpy, scikit-earn, Matplotlib, Seaborn, PyPl, OpenCV, Pathlib and many others",
  },
  {
    label: "Data Science",
    text: "Data Analysis, AI, Machine Learning, Deep Learning, CNN, R-CNN, LLMs and many others libraries and tools",
  },
  {
    label: "Agile Methodologies and Collaboration Tools",
    text: "Git, Scrum, Jira, GitLab, SVN",
  },
  {
    label: "Database Design and Data Integration tools",
    text: "SQL, PostgreSQL, APIs, MySQL, MongoDB, RestAPIs, GraphQL API",
  },
  {
    label: "Research and Analysis",
    text: "Advanced applied AI using Google Scholar, PubMed, Zotero, LaTeX",
  },
  {
    label: "Knowledgeable and Better Understandings",
    text: "Internet of things, Security, Networkings, C#, Java, PHP, Testing, Cloud (Azure/GCP), DevOps, Linux OS, Power BI, Documentation",
  },
];

export const experience = [
  {
    period: "01/2025 - Current",
    text: "Senior Software and AI Consultant — Freelancer parttime(Advanced Healthcare responsible AI powered Systems, AI in Food Technology, mental Health and Software Systems )",
  },
  {
    period: "02/2024 - Current",
    text: "Lead AI and Software Engineer — University of Turku (Advanced Machine Vision System)",
  },
  {
    period: "05/2023 - 08/2023",
    text: "R&D Summer Project Developer — Vaisala",
  },
  {
    period: "01/2022 - 04/2023",
    text: "Freelance Fullstack Developer — Client Based Consulting",
  },
  {
    period: "01/2023 - 04/2023",
    text: "R&D Summer Project Developer — Oulu University Of Applied Sciences",
  },
  {
    period: "10/2020 - 01/2021",
    text: "Project Trainee — Technological University Dublin",
  },
  {
    period: "11/2019 - 04/2020",
    text: "Software Developer Trainee — PiiMega Oy",
  },
];

export const education = [
  {
    period: "University of Turku (2023 - 2025)",
    text: 'Master\u2019s in IT Engineering — Advanced Software Engineering with Data Science. Grade 4/5 and Thesis (Graded 5/5): "Comparing the Accuracy and Efficiency of Existing AI Based Food Detection Tools" — Developing an AIoT based automated platform.',
  },
  {
    period: "Oulu University of Applied Sciences (2018 - 2022)",
    text: "Bachelor\u2019s in IT Engineering — Software Development Technologies with Data Science, Security and IoT",
  },
];

export const projects = [
  {
    id: "calorie-tracking",
    categories: ["ai", "research"],
    title: "AIoT Based Machine Vision System for Calorie Tracking",
    image: "/images/systems.JPG",
    text: "This is my latest advanced AIoT system work, ongoing at the University of Turku. I researched and developed a machine vision-based food detection system for analysis and re-correction of food detection. Developed with AI/ML algorithms, React, Python, advanced image processing libraries and sensors. With 3 novel publications and a product tested in hospital and restaurant settings. Solved key challenges and enhanced accuracy.",
    caseStudy: {
      role: "Lead AI and software engineer; research, implementation, validation, and system integration.",
      challenge: "AI-generated food predictions needed reliable validation and correction in real hospital and restaurant workflows.",
      approach: "Combined machine vision, contextual and standardized ground-truth data, sensor inputs, and a React/Python platform for detection, review, and re-correction.",
      result: "Improved food identification and weight estimation, contributed to three publications, and validated the platform in real-world settings.",
      technologies: "React, Python, machine vision, AI/ML, image processing, sensors, FastAPI, and AIoT.",
    },
    action: {
      label: "Live Link",
      type: "window",
      url: "https://www.researchgate.net/publication/398328841_Comparing_the_Accuracy_and_Efficiency_of_Existing_AI_Based_Food_Detection_Tools_Developing_Automated_AIoT_based_Platform_for_real_time_food_detection_recognition_analysis_and_re-correction_from_Multip",
    },
  },
  {
    id: "mental-health",
    categories: ["ai", "full-stack", "research"],
    title: "Agentic AI integrated Mental Health Care System",
    image: "/images/mentalUI.png",
    text: "An ongoing, versatile AI/ML-assisted joint mental health care advanced work, a platform for all concerned parties (clinicians, hospitals and patients). Possible to discuss with trained AI models and human specialists (if needed at the end) based on needs. Sensors, NLP, LLMs, integrated responsible AI system. This is going to be a patented product. Building with deep learning and NLP-based algorithms, with integrated sensors for voice, heart-rate and other data.",
    caseStudy: {
      role: "Full-stack and applied-AI engineer across system design, AI workflows, sensor integration, and responsible-AI considerations.",
      challenge: "Mental-health support must be accessible while remaining safe, context-aware, and appropriate for clinician oversight.",
      approach: "Designed an agentic support workflow that combines trained AI models, structured patient context, human escalation, and multimodal sensor data.",
      result: "Created a researched, evolving prototype for responsible mental-health assistance, with sensitive implementation details protected by patent considerations.",
      technologies: "React, FastAPI, Python, deep learning, NLP, LLMs, agentic AI, voice and heart-rate sensors.",
    },
    action: {
      label: "Live Link",
      type: "anchor",
      url: "https://mindsightaitool.onrender.com/",
    },
  },
  {
  "id": "software-engineering-agent",
  "categories": ["ai", "full-stack"],
  "title": "AI Software Engineering Agent",
  "image": "/images/swui.png",
  "text": "An AI-powered software engineering agent that automates the development workflow: understanding tasks, exploring codebases, planning implementations, writing code, running tests, fixing errors, reviewing changes, and performing security checks. Built with Claude API, LangGraph, FastAPI, Docker, and GitHub, with isolated Git branches and human approval before merging pull requests.",
  "caseStudy": {
    "role": "AI application engineer responsible for workflow design, tool orchestration, repository isolation, and human approval gates.",
    "challenge": "Automating software changes was risky when repository state, test failures, security issues, and user intent could be misinterpreted.",
    "approach": "Built an agent workflow that separates exploration, planning, implementation, validation, review, and security checks across isolated Git branches.",
    "result": "Produced a controlled engineering workflow where AI-generated changes remain reviewable and merge approval stays with a human.",
    "technologies": "Claude API, LangGraph, FastAPI, Python, Docker, Git, GitHub, and isolated pull-request workflows.",
  },
  "action": {
    "label": "More Info",
    "type": "anchor",
    "url": "https://github.com/ShyamBhe/SoftwareEngineeeringAgent.git"
  },
},
  {
    id: "country-finder",
    categories: ["ai", "full-stack"],
    title: "Country Finder AI assisted App",
    image: "/images/countryuiai.png",
    text: "An AI poweredchatbot assisted countryfinder, users can get info from chatbot Shows detailed country information, or specific answer for questions related to country.Users can get summary and detail info about country from app. Also lets users chat with an AI-assisted bot for country info, and displays details on an interactive map. built with React, OpenAI, Gemini, React Hooks and CSS. Country finder API has been used to fetch the information from Country. ",
    action: {
      label: "Live Link",
      type: "anchor",
      url: "https://countryfinderapplication.netlify.app/",
    },
  },
  {
    id: "autoanalytics",
    categories: ["ai", "data", "full-stack"],
    title: "AutoAnalytics: Automated Data Analysis Platform",
    image: "/images/autoAnalysis.png",
    text: "A web platform that analyzes data automatically and updates itself when new or changed data arrives. It loads only new or changed records, cleans messy CSV, JSON, XML and Excel files by finding missing values, outliers and duplicates, and produces plain-language findings with charts for distributions, trends and correlations. Built with Python, FastAPI, pandas, SQLite, Chart.js and Docker.",
    action: {
      label: "Live Link",
      type: "anchor",
      url: "https://automated-data-analysis-platform.onrender.com/",
    },
  },
  {
    id: "cv-maker",
    categories: ["full-stack"],
    title: "Full-Stack CV Maker Application",
    image: "/images/cvui.png",
    text: "A full-stack web application for creating professional CVs quickly and easily. Features CV creation, PDF generation, document parsing, and downloadable, printable CVs. Built with FastAPI, Python, React, and deployed online in render. Users no need to Login for basic use. To download users need to register with email and password",
    action: {
      label: "Live Link",
      type: "anchor",
      url: "https://cv-maker-application.onrender.com/",
    },
  },
  {
    id: "digital-repo",
    categories: ["full-stack", "research"],
    title: "National Digital Repository",
    image: "/images/NationalDigitalRepo.png",
    text: "Part of a broader R&D project, built in React and Redux with a Python/FastAPI backend and authentication. Was a real product developed for University's project.UI developed for an educational project for searching and uploading thesis information from students.  Only a sample UI is included here.",
    action: {
      label: "Live Link",
      type: "anchor",
      url: "https://national-digital-repository.netlify.app/",
    },
  },
  {
    id: "learning-management-system",
    categories: ["full-stack"],
    title: "Learning Management System",
    image: "/images/LearningManagement.png",
    text: "A full-stack LMS for managing teachers, courses, students, enrollments, lessons, quizzes, assignments, attendance, and student progress. Technologies and tools: ASP.NET Core, C#, Entity Framework, REST APIs, PostgreSQL/SQL Server, React, TypeScript, JWT authentication, Docker, Visual Studio Code, Git, Swagger, and Vite.",
    action: {
      label: "More Info",
      type: "anchor",
      url: "https://github.com/ShyamBhe/platform_for_elearning_Csharp_typescript.git",
    },
  },
];

export const recommendations = [
  {
    id: "tuomas-makila",
    author: "Tuomas Mäkilä",
    title: "Associate Professor of Software Engineering",
    organization: "University of Turku",
    email: "tuomas.makila@utu.fi",
    text: `I supervised Shyam Bhetuwal's Master's thesis and his research and development work in the Business Finland-funded Flavoria Flex project at the University of Turku. Throughout this work, Shyam has demonstrated a strong ability to bridge applied AI research with practical software engineering, contributing across the R&D lifecycle, including research, AI model evaluation, full-stack development, data pipelines, system integration, and real-world testing.
        A particularly noteworthy aspect of his work was his contribution to developing approaches for validating and correcting AI-generated food predictions using contextual, standardized, and ground-truth data. This work demonstrated his ability to combine research-oriented thinking with practical technical implementation. His contributions have also resulted in three scientific publications, two of which he led as first author.
       Shyam is highly self-motivated, research-oriented, technically capable, and effective in interdisciplinary collaboration. He combines strong software engineering skills with a solid understanding of AI and machine learning, as well as the ability to approach complex problems systematically and develop practical solutions.
       I strongly recommend Shyam for positions as a Project Researcher, Full-Stack Developer, Software Engineer, or AI/ML Engineer, particularly in areas combining applied AI, intelligent systems, software engineering, and research and development. I am confident that his technical skills, research capabilities, and ability to work effectively across disciplines will enable him to make valuable contributions in both academic research and practical development work.`,
  },

  {
    id: "kirsi-laitinen",
    author: "Kirsi Laitinen",
    title:
      "Professor, Institute of Biomedicine and Director, Nutrition and Food Research Center",
    organization: "Faculty of Medicine, University of Turku",
    email: "kirsi.laitinen@utu.fi",
    text: `I had the opportunity to work with Mr. Bhetuwal in the Flavoria Flex project at the University of Turku. He contributed to the development of AI-driven solutions integrating machine learning, data analytics, and sensing technologies. He demonstrated strong technical skills, a research-oriented approach, and the ability to work effectively in multidisciplinary teams. His work also contributed to scientific publications. I recommend him for positions in AI, software engineering, and research and development.`,
  },

  {
    id: "paavo-nevalainen",
    author: "Paavo Nevalainen",
    title:
      "Senior Researcher, Data Analytics — Algorithmics and Computational Intelligence",
    organization: "University of Turku",
    email: "paavo.nevalainen@utu.fi",
    text: `I am pleased to recommend Mr. Shyam Bhetuwal in support of his application. I have observed his work in the Flavoria Flex project, where he applied pattern recognition and machine learning to the challenging problem of estimating the calorie content of food dishes from images in a real-world laboratory environment. He demonstrated the ability to plan, implement, evaluate, and integrate complex AI-based solutions into real-time processes. His work combined hardware, software, AI and machine learning models, multimodal approaches, and transfer learning for data collection and analysis.
        He also developed automated processes for food-name mapping across multiple languages into Finnish terminology and for nutritional-information re-correction, while contributing to the automation of data collection and independently analyzing the resulting data. His work resulted in a first-author paper accepted at the IEEE Global Conference on Artificial Intelligence & Internet of Things (IEEE GCAIoT) 2025.
        I taught Mr. Bhetuwal Machine Learning and Pattern Recognition, in which he received the highest grade (5/5). He has strong technical skills in advanced software engineering, data analytics, machine learning, and AI algorithms, together with concrete research experience. He is highly motivated, positive, honest, and research-oriented, and I have no doubt that he can thrive in a demanding research environment. I highly recommend Mr. Bhetuwal for researcher and PhD positions. Please feel free to contact me if you require any further information.`,
  },
];

export const publications = [
  {
    id: "energy-composition",
    type: "Conference Paper \u00b7 Nov 2025",
    title:
      "Automated Image Recognition System for Determining Energy Composition of Meals: A Study Utilizing Flavoria Flex",
    text: "Shows how AI predictions and heterogeneous data can be automatically integrated for real-world scenarios, validated and tested in real restaurant settings, improving the accuracy of AI-based food detection with near-100% accuracy in weight estimation.",
    url: "https://www.researchgate.net/publication/398716879_Automated_Image_Recognition_System_for_Determining_Energy_Composition_of_Meals_by_AI-Powered_Detection_and_Identification_of_Food_Items_-_A_Study_Utilizing_Flavoria_Flex",
  },
  {
    id: "food-name-mapping",
    type: "Conference Paper \u00b7 Jan 2026",
    title:
      "Multi-source Food Names Mapping Using OpenAI Vision, Manual Dictionary and Fuzzy Matching Techniques",
    text: "Tackles the problem of reconciling food names across multilingual, inconsistent AI-generated outputs by combining OpenAI Vision output with a manual dictionary and fuzzy-matching logic, improving name-matching accuracy and downstream calorie estimation.",
    url: "https://www.researchgate.net/publication/408463388_Multi-source_Food_Names_Mapping_Using_OpenAI_vision_Manual_Dictionary_and_Fuzzy_Matching_Techniques",
  },
  {
    id: "hospital-feasibility",
    type: "Conference Paper \u00b7 Jan 2026",
    title:
      "Assessing Hospital Patient Nutrient Intake with an AI-Powered Food Recognition System — A Feasibility Study of the FlavoriaFlex Solution",
    text: "Co-authored publication reporting a feasibility study testing FlavoriaFlex in a real hospital ward, evaluating whether AI-based food recognition can replace the manual, subjective process of tracking patient nutrient intake.",
    url: "https://www.researchgate.net/publication/408462814_Assessing_Hospital_Patient_Nutrient_Intake_with_an_AI-Powered_Food_Recognition_System_-_A_Feasibility_Study_of_the_FlavoriaFlex_solution",
  },
  {
  id: "nepalilainen-ai-employment", // or a unique number/ID
  type: "Article / Media",
  title: "AI is changing the employment landscape: What will a software engineer in Finland do now?",
  text: "AI is changing not only the way we work, but also the nature of jobs and the skills required. But is it taking away jobs, or creating new opportunities?This is a research article by me published in Nepali Lainen, a Finnish media outlet, discussing the impact of AI on the employment sector and providing insights for software engineers in Finland.",
  url: "https://nepalilainen.fi/ai-is-changing-the-employment-sector-what-should-software-engineers-in-finland-do-now/"
}
];

export const researchGateProfile =
  "https://www.researchgate.net/profile/Shyam-Bhetuwal";

export const contact = {
  email: "shyambhetuwal254@gmail.com",
  phone: "0453519888",
  githubPrimary: { url: "https://github.com/ShyamBhe", label: "ShyamBhe" },
  githubSecondary: { url: "https://github.com/Shyamraja", label: "Shyamraja" },
  linkedin: "https://www.linkedin.com/in/rshyamvetwal/",
  nepalilainen_Profile: {
    url: "https://nepalilainen.fi/ai-is-changing-the-employment-sector-what-should-software-engineers-in-finland-do-now/",
    label: "Nepalilainen News",
  },
};
