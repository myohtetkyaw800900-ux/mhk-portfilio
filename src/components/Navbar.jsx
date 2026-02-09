import React from 'react'
import { Link } from 'react-router-dom';

const Navbar = () => {
    const nav = [
      {
        name: "Home",
        path: "#",
      },
      {
        name: "About",
        path: "#about",
      },
      {
        name: "Services",
        path: "#service",
      },
      {
        name: "Projects",
        path: "#project",
      },
      {
        name: "Contact",
        path: "#contact",
      },
    ]


  return (
    <nav className='sticky top-4 z-50 px-6 md:px-12 lg:px-20'>
        <div className='container mx-auto panel rounded-full py-3 px-6 flex justify-between items-center'>
            <div className='text-xl font-bold tracking-[0.3em] mono text-[color:var(--accent)]'>
              MHK
            </div>
            <div className='hidden md:flex space-x-10 text-[0.7rem] uppercase tracking-[0.35em] text-[color:var(--muted)]'>
                {/* <a href="#home" className='hover:text-gray-400'>Home</a>
                <a href="#about" className='hover:text-gray-400'>About</a>
                <a href="#service" className='hover:text-gray-400'>Services</a>
                <a href="#project" className='hover:text-gray-400'>Projects</a>
                <a href="#contact" className='hover:text-gray-400'>Contact</a> */}

                {nav.map((item, index) =>
                  item.path.startsWith("#") ? (
                    <a key={index} href={item.path} className='hover:text-[color:var(--accent)] transition-colors'>
                      {item.name}
                    </a>
                  ) : (
                    <Link key={index} to={item.path} className='hover:text-[color:var(--accent)] transition-colors'>
                      {item.name}
                    </Link>
                  )
                )}

            </div>
            <div className='flex items-center gap-3'>
                <a href="#footer" className='hidden md:inline-block bg-[color:var(--accent)] text-[#0b0f14]
                transform transition-transform duration-300 hover:scale-105 px-5 py-2 rounded-full font-semibold'>
                  Connect
                </a>
            </div>
        </div>
    </nav>
  )
}

export default Navbar
