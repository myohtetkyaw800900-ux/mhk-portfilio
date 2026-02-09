import React,{useState} from 'react'
import { FaEnvelope, FaMapMarkedAlt, FaPhone } from 'react-icons/fa'

const Contact = () => {

    const [name, setName] = useState("")
    const [email, setEmail] = useState('')
    const [message, setMessage] = useState('')

    const handleClick=(e)=>{
        e.preventDefault()
        if(!name){
            alert("require name!")
        }
        else if (!email){
            alert("require email!")
        }
        else if(!message){
            alert("require message!")
        }
        else{
            alert("Thank You For Your Feedback!!!")
            setName('')
            setEmail('')
            setMessage('')
        }
    }

  return (
    <div className="text-[color:var(--ink)] py-28" id="contact">
      <div className="container mx-auto px-8 md:px-16 lg:px-24">
        <div className="flex items-center justify-between mb-12">
          <div>
            <p className="mono text-[color:var(--muted)] text-xs tracking-[0.35em]">CONTACT</p>
            <h2 className="section-title mt-2">Contact Me</h2>
            <div className="accent-line mt-4"></div>
          </div>
        </div>
        <div className="flex flex-col md:flex-row items-start md:space-x-12">
          <div className="flex-1 panel rounded-[22px] p-8">
            <h3 className='text-3xl font-semibold mb-4'>Let's Talk</h3>
            <p className="text-[color:var(--muted)]">I'm open to discussing web development projects or partnership opportunities.</p>
            <div className='mb-4 mt-8'>
                <FaEnvelope className='inline-block text-[color:var(--accent)] mr-2'></FaEnvelope>
                <a href="mailto:youremail@example.com" className='hover:underline'>
                    myohtetkyaw800900@gmail.com
                </a>
            </div>
            <div className='mb-4'>
                <FaPhone className='inline-block text-[color:var(--accent)] mr-2'></FaPhone>
                <span>+959779362393</span>
            </div>
            <div className='mb-4'>
                <FaMapMarkedAlt className='inline-block text-[color:var(--accent)] mr-2'></FaMapMarkedAlt>
                <span>Mandalay, Myanmar</span>
            </div>
          </div>
          <div className='flex-1 w-full mt-10 md:mt-0'>
            <form className='panel rounded-[22px] p-8 space-y-4' onSubmit={handleClick}>
                <div>
                    <label htmlFor="name" className='block mb-2 text-sm uppercase tracking-widest text-[color:var(--muted)]'>Your Name</label>
                    <input type="text" 
                    value={name}
                    onChange={(e)=>setName(e.target.value)}
                    className='w-full p-3 rounded-2xl bg-[#0d111a] border border-[color:var(--card-border)] focus:outline-none
                    focus:border-[color:var(--accent)]'
                    placeholder='Enter Your Name'/>
                </div>
                <div>
                    <label htmlFor="email" className='block mb-2 text-sm uppercase tracking-widest text-[color:var(--muted)]'>Email</label>
                    <input type="email" required
                    value={email}
                    onChange={(e)=>setEmail(e.target.value)}
                    className='w-full p-3 rounded-2xl bg-[#0d111a] border border-[color:var(--card-border)] focus:outline-none
                    focus:border-[color:var(--accent)]'
                    placeholder='Enter Your Email'/>
                </div>
                <div>
                    <label htmlFor="message" className='block mb-2 text-sm uppercase tracking-widest text-[color:var(--muted)]'>Message</label>
                    <textarea type="text" required
                    value={message}
                    onChange={(e)=>setMessage(e.target.value)}
                    className='w-full p-3 rounded-2xl bg-[#0d111a] border border-[color:var(--card-border)] focus:outline-none
                    focus:border-[color:var(--accent)]'
                    rows="5"
                    placeholder='Enter Your Message'/>
                </div>
                <button type="submit" className='bg-[color:var(--accent)] text-[#0b0f14] font-semibold
            transform transition-transform duration-300 hover:scale-105 px-8 py-3 rounded-full hover:cursor-pointer'> Send</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
