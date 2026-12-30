
import { useState } from "react";
import "./App.css";

function App() {

  // Featured Projects
  const projects = [
    {
      title: "Student Management System",
      description:
        "A web-based student management application featuring student registration, login, dashboard, and student information management using Django and MySQL.",
      technologies: ["Python", "Django", "MySQL", "HTML", "CSS"],
      link: "https://student-management-system-lrjv.vercel.app/"
    },
    {
      title: "AI Interviewer",
      description:
        "An AI-powered interview platform that generates personalized interview questions based on resumes and job roles, evaluates answers, and provides AI-generated feedback.",
      technologies: ["Python", "Streamlit", "Groq API", "LLMs", "Generative AI"],
      link: "https://ai-interviewer-zuqn.vercel.app/"
    },
    {
      title: "React-Django Online Shopping",
      description:
        "A full-stack online shopping application integrating a React frontend with a Django backend, REST API integration, shopping cart functionality, and MySQL database.",
      technologies: ["React.js", "Python", "Django REST Framework", "MySQL"],
      link: "https://github.com/deekshitha23174/react-django-online-shopping"
    },
    {
      title: "Smart Document Reader",
      description:
        "A web-based document reading application built using Python and Streamlit.",
      technologies: ["Python", "Streamlit"],
      link: "https://smart-document-reader-2026.streamlit.app/"
    }
  ];

  // Technical Skills
  const skills = [
    {
      name: "Python",
      icon: "🐍",
      concepts: [
        "Data Types",
        "Variables",
        "Loops",
        "Functions",
        "OOP Concepts",
        "File Handling",
        "Exception Handling"
      ],
      description:
        "Developing applications and backend solutions using Python programming."
    },
    {
      name: "SQL",
      icon: "🗄️",
      concepts: [
        "SQL Queries",
        "CRUD Operations",
        "Joins",
        "Subqueries",
        "Group By",
        "Database Design",
        "Normalization"
      ],
      description:
        "Managing relational databases and performing efficient data operations."
    },
    {
      name: "JavaScript",
      icon: "🟨",
      concepts: [
        "Variables",
        "Data Types",
        "Functions",
        "Arrays",
        "Objects",
        "ES6+",
        "Callbacks",
        "DOM Manipulation",
        "Promises",
        "Async/Await"
      ],
      description:
        "Building interactive and dynamic web applications using JavaScript."
    },
    {
      name: "HTML",
      icon: "🌐",
      concepts: [
        "HTML Elements",
        "Forms",
        "Tables",
        "Lists",
        "Semantic HTML",
        "Links",
        "Input Elements"
      ],
      description:
        "Creating structured and accessible web pages using HTML."
    },
    {
      name: "CSS",
      icon: "🎨",
      concepts: [
        "Selectors",
        "Colors",
        "Box Model",
        "Flexbox",
        "Grid",
        "Responsive Design",
        "Animations"
      ],
      description:
        "Designing attractive and responsive web interfaces using CSS."
    },
    {
      name: "React.js",
      icon: "⚛️",
      concepts: [
        "Components",
        "JSX",
        "Props",
        "State",
        "useState Hook",
        "Event Handling",
        "Component Rendering",
        "API Integration"
      ],
      description:
        "Building reusable and interactive user interfaces using React.js."
    },
    {
      name: "Django",
      icon: "🎯",
      concepts: [
        "MVT Architecture",
        "Models",
        "Views",
        "Templates",
        "URL Routing",
        "ORM",
        "Authentication",
        "CRUD Operations"
      ],
      description:
        "Developing database-driven web applications using Django."
    },
    {
      name: "API Integration",
      icon: "🔗",
      concepts: [
        "REST APIs",
        "HTTP Methods",
        "GET",
        "POST",
        "PUT",
        "DELETE",
        "JSON",
        "API Requests",
        "Frontend-Backend Integration"
      ],
      description:
        "Connecting frontend and backend applications using REST APIs."
    },
    {
      name: "Generative AI",
      icon: "🤖",
      concepts: [
        "Large Language Models",
        "Prompt Engineering",
        "LLM Integration",
        "Groq API",
        "OpenAI API",
        "AI Chatbots",
        "AI Applications"
      ],
      description:
        "Building AI-powered applications using Generative AI and Large Language Models."
    }
  ];

  // Active Skill State
  const [activeSkill, setActiveSkill] = useState(0);

  const changeSkill = (index) => {
    setActiveSkill((index + skills.length) % skills.length);
  };

  const currentSkill = skills[activeSkill];

  return (
    <div className="portfolio">

      {/* Navigation Bar */}
      <nav className="top-nav">
        <div className="nav-links">

          <a href="#skills" className="skills-link">
            Skills
          </a>

          <a href="#contact" className="contact-link">
            Contact Info
          </a>

        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">

        <h1>
          Hi, I'm <span>Deekshitha</span>
        </h1>

        <p>
          Full Stack Developer / Generative AI Enthusiast
        </p>

        <p className="hero-description">
          Building scalable web applications and intelligent
          AI-powered solutions using modern technologies.
        </p>

        {/* Social Buttons */}
        <div className="social-buttons">

          <a
            href="https://github.com/deekshitha23174"
            target="_blank"
            rel="noopener noreferrer"
            className="github-btn"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/deekshitha-karnati-33338a283/"
            target="_blank"
            rel="noopener noreferrer"
            className="linkedin-btn"
          >
            LinkedIn
          </a>

          <a
            href="/Karnati%20Deekshitha.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="resume-btn"
          >
            Resume
          </a>

        </div>

      </section>

      {/* Featured Projects Section */}
      <section className="projects">

        <h2>Featured Projects</h2>

        <p className="project-subtitle">
          Check out some of my recent work
        </p>

        <div className="project-container">

          {projects.map((project, index) => (

            <div className="project-card" key={index}>

              <div className="card-content">

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="tech-stack">

                  {project.technologies.map((tech, i) => (
                    <span key={i}>{tech}</span>
                  ))}

                </div>

                <a
                  href={project.link}
                  className="view-btn"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  ↗ View
                </a>

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* Technical Skills Section */}
      <section id="skills" className="skills-section">

        <div className="section-heading">

          <span className="section-tag">
            〈/〉 My Skills
          </span>

          <h2>
            Technical <span>Skills</span>
          </h2>

          <p>
            Explore my technical expertise and key concepts
          </p>

        </div>

        {/* Skill Carousel */}
        <div className="skill-carousel">

          <button
            className="carousel-arrow"
            onClick={() => changeSkill(activeSkill - 1)}
            aria-label="Previous skill"
          >
            ❮
          </button>

          <div className="skill-main-card">

            <div className="skill-logo">

              <span>{currentSkill.icon}</span>

              <h3>{currentSkill.name}</h3>

            </div>

            <div className="skill-details">

              <h3>Core Concepts</h3>

              <div className="concepts-container">

                {currentSkill.concepts.map((concept, index) => (

                  <span className="concept" key={index}>

                    <span className="check-icon">✓</span>

                    {concept}

                  </span>

                ))}

              </div>

              <p>{currentSkill.description}</p>

            </div>

          </div>

          <button
            className="carousel-arrow"
            onClick={() => changeSkill(activeSkill + 1)}
            aria-label="Next skill"
          >
            ❯
          </button>

        </div>

        {/* Carousel Dots */}
        <div className="carousel-dots">

          {skills.map((skill, index) => (

            <button
              key={index}
              className={
                activeSkill === index
                  ? "dot active-dot"
                  : "dot"
              }
              onClick={() => changeSkill(index)}
              aria-label={`Show ${skill.name}`}
            />

          ))}

        </div>

        {/* Technology Cards */}
        <div className="skill-list">

          {skills.map((skill, index) => (

            <button
              key={index}
              className={
                activeSkill === index
                  ? "skill-item selected-skill"
                  : "skill-item"
              }
              onClick={() => changeSkill(index)}
            >

              <span>{skill.icon}</span>

              <p>{skill.name}</p>

            </button>

          ))}

        </div>

      </section>

      {/* Contact Information Section */}
      <section id="contact" className="contact-section">

        <span className="contact-tag">
          GET IN TOUCH
        </span>

        <h2>
          Contact <span>Information</span>
        </h2>

        <p className="contact-description">
          Feel free to reach out to me for opportunities
          or collaborations.
        </p>

        <div className="contact-details">

          <div className="contact-card">

            <span>👤</span>

            <div>
              <h3>Name</h3>
              <p>Deekshitha</p>
            </div>

          </div>

          <div className="contact-card">

            <span>✉️</span>

            <div>
              <h3>Email</h3>
              <p>deekshithakarnati12@gmail.com</p>
            </div>

          </div>

          <div className="contact-card">

            <span>📞</span>

            <div>
              <h3>Phone Number</h3>
              <p>+91 9398472528</p>
            </div>

          </div>

          <div className="contact-card">

            <span>📍</span>

            <div>
              <h3>Address</h3>
              <p>Hyderabad, Telangana, India</p>
            </div>

          </div>

        </div>

      </section>

    </div>
  );
}

export default App;
