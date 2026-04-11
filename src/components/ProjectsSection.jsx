import { ArrowRight, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const projects = [
  {
    id: 1,
    title: "To Do List",
    description: "A simple Todo List web application built using HTML, CSS, and JavaScript to add, delete, and manage daily tasks efficiently.",
    image: "/projects/todolist.png",
    tags: ["HTML", "CSS","JS"],
    demoUrl: "https://shriharini1809.github.io/to-do-list-js/",
    githubUrl: "https://github.com/Shriharini1809/to-do-list-js",
  },
  {
    id: 2,
    title: "Chicken Landing Page",
    description: "A beautiful Chicken Landing Page using HTML and CSS",
    image: "/projects/chicken.png",
    tags: ["HTML", "CSS"],
    demoUrl: "https://shriharini1809.github.io/tender-chicken/",
    githubUrl: "https://github.com/Shriharini1809/tender-chicken",
  },
  {
    id: 3,
    title: "Shoe E-commence Website",
    description: "A Royal Store E-commence using HTML and CSS",
    image: "/projects/e_commence1.png",
    tags: ["HTML", "CSS"],
    demoUrl: "https://shriharini1809.github.io/e-commence-1/",
    githubUrl: "https://github.com/Shriharini1809/e-commence-1",
  },
  {
    id: 4,
    title: "Calculator",
    description: "Simple Calculator",
    image: "/projects/calculator.png",
    tags: ["HTML", "CSS","JS"],
    demoUrl: "https://shriharini1809.github.io/calculator/",
    githubUrl: "https://github.com/Shriharini1809/calculator",
  },
  {
    id: 5,
    title: "New Year Count",
    description: "New Year Count Using JS",
    image: "/projects/newyear.png",
    tags: ["HTML", "CSS","JS"],
    demoUrl: "https://shriharini1809.github.io/newyear-countdown-js/",
    githubUrl: "https://github.com/Shriharini1809/newyear-countdown-js",
  },
  {
    id: 6,
    title: "Converter Inch and Cm",
    description: "Convert Inch to Cm and Cm to Inch",
    image: "/projects/inch-cm.png",
    tags: ["HTML", "CSS","JS"],
    demoUrl: "https://shriharini1809.github.io/inch-cm/",
    githubUrl: "https://github.com/Shriharini1809/inch-cm",
  },
  {
    id: 7,
    title: "Old Portfolio",
    description: "My Old Portfolio using HTML,CSS,JS",
    image: "/projects/oldportfolio.png",
    tags: ["HTML", "CSS","JS"],
    demoUrl: "https://shriharini1809.github.io/my-old-portfolio-using-html-css/",
    githubUrl: "https://github.com/Shriharini1809/my-old-portfolio-using-html-css",
  },
  {
    id: 8,
    title: "Quiz Application",
    description: "Quiz Application Using HTML, CSS, JS",
    image: "/projects/quiz.png",
    tags: ["HTML", "CSS","JS"],
    demoUrl: "https://shriharini1809.github.io/quiz-application-js/",
    githubUrl: "https://github.com/Shriharini1809/quiz-application-js",
  },
  {
    id: 9,
    title: "Student Performance Prediction",
    description: "Student Performance Prediction using Machine Learning",
    image: "/projects/student_prediction.png",
    tags: ["Python", "Machine Learning"],
    demoUrl: "https://student-performance-analysis-1tai.onrender.com/",
    githubUrl: "https://github.com/Shriharini1809/student-performance-analysis",
  },
  {
    id: 10,
    title: "Alumini Management System",
    description: "A Web Application for managing alumni data, events, and communications, built with python and Flask",
    image: "/projects/alumini_img.png",
    tags: ["Python", "Flask","HTML","CSS"],
    demoUrl: "https://alumini-management.onrender.com/",
    githubUrl: "https://github.com/Shriharini1809/alumini-management",
  },
  {
    id: 11,
    title: "Real Time Chat Application",
    description: "A real-time chat application built with Node.js,Express and socket.io that allows users to communicate instantly in a chat room environment.",
    image: "/projects/real_time.png",
    tags: ["Node.js","Express","Javascript"],
    demoUrl: "https://real-time-chat-application-three-chi.vercel.app/",
    githubUrl: "https://github.com/Shriharini1809/real-time-chat-application",
  },
 
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Featured <span className="text-primary">Projects</span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Here are some of my recent projects. Each project was carefully
          crafted with attention to detail, performance, and user experience.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover"
            >
              {/* Image */}
              <div className="h-48 overflow-hidden">
                <img
                  src={project.image}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  alt={project.title}
                />
              </div>

              {/* Content */}
              <div className="p-6 bg-cards ">
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 text-xs font-medium rounded-full bg-secondary text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold mb-1">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="flex justify-center text-muted-foreground text-sm mb-4 ">
                  {project.description}
                </p>

                {/* Links */}
                <div className="flex justify-between items-center">
                  <div className="flex gap-3">
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <ExternalLink size={20} />
                    </a>
                    <a href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer">
                      <FaGithub />
                    </a>

                   
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-content mt-12">
          <a 
            href="https://github.com/Shriharini1809"
            className="cosmic-button w-fit flex items-center mx-auto gap-2"
            target="_blank"
            >
              Check My Github <ArrowRight size={16}/>
            </a>
        </div>
      </div>
    </section>
  );
};