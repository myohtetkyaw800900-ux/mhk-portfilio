import React from 'react'
import img1 from '../assets/myp1.jpg'
import { MdFileDownload } from "react-icons/md";
import cv from '../../public/Myo Htet Kyaw.pdf';

const Hero = () => {
  return (
    <div className='text-[color:var(--ink)] py-28' id="home">
        <div className='container mx-auto px-8 md:px-16 lg:px-24 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center'>
          <div>
            <div data-aos="fade-up" data-aos-delay="100" className='inline-flex items-center gap-2 px-4 py-2 rounded-full tag mono'>
              AVAILABLE • 2026
            </div>
            <h1 data-aos="fade-up" data-aos-delay="200" className='mt-6 text-4xl md:text-6xl lg:text-7xl font-display leading-tight'>
                Crafting dark, elegant web experiences.
            </h1>
            <p data-aos="fade-up" data-aos-delay="300" className='mt-5 text-lg text-[color:var(--muted)] max-w-xl'>
                I'm <span className='text-[color:var(--ink)] font-semibold'>Myo Htet Kyaw</span>, a frontend developer focused on clean UI,
                performance, and premium visual polish.
            </p>
            <div className='mt-8 flex flex-wrap gap-4' data-aos="fade-up" data-aos-delay="400">
                <a href="#project" className='bg-[color:var(--accent)] text-[#0b0f14] px-6 py-3 rounded-full
                transform transition-transform duration-300 hover:scale-105 font-semibold'>
                  View Projects
                </a>
                <a href={cv} className='inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[color:var(--card-border)]
                transform transition-transform duration-300 hover:scale-105 text-[color:var(--ink)]' download>
                  Download CV <MdFileDownload size={18}/>
                </a>
            </div>
            <div className='mt-10 flex flex-wrap gap-6 text-sm text-[color:var(--muted)]'>
              <div className='panel-soft rounded-2xl px-4 py-3'>
                <span className='mono text-[color:var(--accent)]'>10+</span> Projects
              </div>
              <div className='panel-soft rounded-2xl px-4 py-3'>
                <span className='mono text-[color:var(--accent-2)]'>UI</span> Focused
              </div>
              <div className='panel-soft rounded-2xl px-4 py-3'>
                <span className='mono text-[color:var(--accent-3)]'>React</span> Ready
              </div>
            </div>
          </div>
          <div className='relative'>
            <div className='absolute -top-6 -left-6 w-24 h-24 rounded-3xl bg-[color:var(--accent)] opacity-15 blur-2xl'></div>
            <div className='absolute -bottom-8 -right-6 w-32 h-32 rounded-full bg-[color:var(--accent-2)] opacity-15 blur-2xl'></div>
            <div className='relative'>
              <div className='glow-ring'></div>
              <div className='panel rounded-[28px] p-6'>
                <img data-aos="fade-up" data-aos-delay="300" src={img1} alt="" className='w-full h-[440px] rounded-[22px] object-cover'/>
                <div className='mt-4 flex items-center justify-between text-sm text-[color:var(--muted)]'>
                  <span className='mono'>UI • React • Vite</span>
                  <span className='font-semibold text-[color:var(--ink)]'>2026</span>
                </div>
              </div>
            </div>
          </div>
        </div>
    </div>
  )
}

export default Hero
