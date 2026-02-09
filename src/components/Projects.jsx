import React from "react";
import dashboard from "../assets/dashboard.png";
import login from "../assets/login.png";
import job from "../assets/project2.png";

const projects = [
  {
    id: 1,
    name: "Dashboard",
    technologies: "UI Practice",
    image: dashboard,
    github: "https://dashboard-rouge-three-85.vercel.app/",
  },
  {
    id: 2,
    name: "Login",
    technologies: "Auth UI",
    image: login,
    github: "https://login-psi-seven-70.vercel.app/",
  },
  {
    id: 3,
    name: "Jobs",
    technologies: "MERN Stack",
    image: job,
    github: "https://project2-orpin-mu.vercel.app/",
  },
];

const Projects = () => {
  return (
    <div className="text-[color:var(--ink)] py-28" id="project">
      <div className="container mx-auto px-8 md:px-16 lg:px-24">
        <div className="flex items-center justify-between mb-12">
          <div>
            <p className="mono text-[color:var(--muted)] text-xs tracking-[0.35em]">PORTFOLIO</p>
            <h2 data-aos="fade-up" data-aos-delay="300" className="section-title mt-2">My Projects</h2>
            <div className="accent-line mt-4"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project) => (
            <div  data-aos="fade-up" data-aos-delay="300" key={project.id} className="panel p-5 rounded-[22px] 
            transform transition-transform duration-300 hover:translate-y-[-4px]">
              <div className="overflow-hidden rounded-[18px] border border-[color:var(--card-border)]">
                <img src={project.image} alt={project.name} className="w-full h-52 object-cover" />
              </div>

              <h3 className="text-2xl font-semibold mt-4">{project.name}</h3>
              <p className="text-[color:var(--muted)] mb-4">{project.technologies}</p>

              <a href={project.github} className="inline-block bg-[color:var(--accent)] text-[#0b0f14] px-4 py-2 rounded-full font-semibold" target="_blank" 
              rel="noopener noreferrer">GitHub</a>

            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;
