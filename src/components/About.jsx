import React from 'react'
import img2 from '../assets/myp2.jpeg'

const About = () => {
    return (
        <div className="text-[color:var(--ink)] py-28" id="about">
          <div className="container mx-auto px-8 md:px-16 lg:px-24">
            <div className="flex items-center justify-between mb-12">
              <div>
                <p className="mono text-[color:var(--muted)] text-xs tracking-[0.35em]">PROFILE</p>
                <h2 data-aos="fade-up" data-aos-delay="300" className="section-title mt-2">About Me</h2>
                <div className="accent-line mt-4"></div>
              </div>
            </div>
            <div className="flex flex-col md:flex-row items-center md:space-x-12">
              <img  data-aos="fade-up" data-aos-delay="200"
                src={img2}
                alt=""
                className="w-80 h-[420px] rounded-[22px] object-cover mb-8 md:mb-0 shadow-xl"
              />
              <div  data-aos="fade-up" data-aos-delay="200" className="flex-1 panel rounded-[22px] p-8">
                <p className="text-lg mb-6 text-[color:var(--muted)]">
                      I am an enthusiastic and motivated web developer with a strong interest in building responsive,
                      user-friendly interfaces. I have hands-on experience with HTML, CSS, Java, and JavaScript, and I am
                      continuously learning modern frameworks and tools to expand my skills.
                </p>
                <div  data-aos="fade-up" data-aos-delay="300" className="space-y-4">
                  <div className="flex items-center">
                    <label htmlFor="htmlandcss" className="w-3/12 text-sm uppercase tracking-widest text-[color:var(--muted)]">
                      HTML & CSS
                    </label>
                    <div className="grow bg-black/10 rounded-full h-2.5">
                      <div
                        className="bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] h-2.5 rounded-full 
                        transform transition-transform duration-300 hover:scale-105 w-10/12"
                      ></div>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <label htmlFor="reactjs" className="w-3/12 text-sm uppercase tracking-widest text-[color:var(--muted)]">
                      React JS
                    </label>
                    <div className="grow bg-black/10 rounded-full h-2.5">
                      <div
                        className="bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] h-2.5 rounded-full 
                        transform transition-transform duration-300 hover:scale-105 w-11/12"
                      ></div>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <label htmlFor="nodejs" className="w-3/12 text-sm uppercase tracking-widest text-[color:var(--muted)]">
                      Node JS
                    </label>
                    <div className="grow bg-black/10 rounded-full h-2.5">
                      <div
                        className="bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] h-2.5 rounded-full 
                        transform transition-transform duration-300 hover:scale-105 w-9/12"
                      ></div>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <label htmlFor="java" className="w-3/12 text-sm uppercase tracking-widest text-[color:var(--muted)]">
                      Java
                    </label>
                    <div className="grow bg-black/10 rounded-full h-2.5">
                      <div
                        className="bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] h-2.5 rounded-full 
                        transform transition-transform duration-300 hover:scale-105 w-8/12"
                      ></div>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <label htmlFor="C++" className="w-3/12 text-sm uppercase tracking-widest text-[color:var(--muted)]">
                      C++
                    </label>
                    <div className="grow bg-black/10 rounded-full h-2.5">
                      <div
                        className="bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] h-2.5 rounded-full 
                        transform transition-transform duration-300 hover:scale-105 w-8/12"
                      ></div>
                    </div>
                  </div>
                </div>
                <div  data-aos="fade-up" data-aos-delay="300" className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
                    <div className="rounded-2xl border border-[color:var(--card-border)] p-4">
                        <h3 className="text-2xl font-bold text-transparent bg-clip-text 
                    bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)]">
                            0+
                        </h3>
                        <p className="text-sm text-[color:var(--muted)]">Years Learning</p>
                    </div>
                    <div className="rounded-2xl border border-[color:var(--card-border)] p-4">
                        <h3 className="text-2xl font-bold text-transparent bg-clip-text 
                    bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)]">
                            10+
                        </h3>
                        <p className="text-sm text-[color:var(--muted)]">Projects Built</p>
                    </div>
                    <div className="rounded-2xl border border-[color:var(--card-border)] p-4">
                        <h3 className="text-2xl font-bold text-transparent bg-clip-text 
                    bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)]">
                            7+
                        </h3>
                        <p className="text-sm text-[color:var(--muted)]">Core Skills</p>
                    </div>
                </div>
              </div>
            </div>
          </div>
        </div>
    );
}

export default About
