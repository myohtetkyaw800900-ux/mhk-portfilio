import React from "react";

const services = [
  {
    id: 1,
    title: "UI Design",
    description: "Designing clean, modern interfaces that feel intuitive.",
  },
  {
    id: 2,
    title: "Frontend Development",
    description: "Building responsive and interactive web experiences.",
  },
  {
    id: 3,
    title: "API Integration",
    description: "Connecting apps to REST APIs and third-party services.",
  },
  {
    id: 4,
    title: "Full-Stack Development",
    description: "Delivering end-to-end features from UI to data.",
  },
  {
    id: 5,
    title: "Performance & SEO",
    description: "Optimizing speed, accessibility, and search visibility.",
  },
  {
    id: 6,
    title: "Deployment",
    description: "Shipping projects to production with modern tooling.",
  },
];
const Service = () => {
  return (
    <div className="text-[color:var(--ink)] py-28" id="service">
      <div className="container mx-auto px-8 md:px-16 lg:px-24">
        <div className="flex items-center justify-between mb-12">
          <div>
            <p className="mono text-[color:var(--muted)] text-xs tracking-[0.35em]">SERVICES</p>
            <h2 data-aos="fade-up" data-aos-delay="300" className="section-title mt-2">My Services</h2>
            <div className="accent-line mt-4"></div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div  data-aos="fade-up" data-aos-delay="300"
              key={service.id}
              className="panel rounded-[22px] px-6 pb-6 pt-5 transform 
              transition-transform duration-300 hover:translate-y-[-4px]"
            >
              <div
                className="text-right text-xs uppercase tracking-[0.35em] text-[color:var(--muted)]"
              >
                0{service.id}
              </div>
              <h3 className="mt-4 text-2xl font-semibold">
                {service.title}
              </h3>
              <p className="mt-2 text-[color:var(--muted)]">{service.description}</p>
              <div className="mt-5 h-1 w-12 rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)]"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Service;
