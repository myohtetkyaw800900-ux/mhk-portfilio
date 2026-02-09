import React, { useState } from "react";
import { FaFacebook, FaGithub, FaYoutube } from "react-icons/fa";
// import { atom, useRecoilState } from "recoil";
// import { textState } from "../recoil/TextState.js";

const Footer = () => {
    const [email, setEmail] = useState('')

    const handleClick=(e)=>{
        e.preventDefault()
        if(!email){
            alert("require email!")
        }
        else{
            alert("Thank You For Your Support!!!")
            setEmail('')
        }
    }

    // const [text , setText ] = useRecoilState(textState)

    // const handleClick = (e) => {
    //     e.preventDefault()

    //     if(!text){
    //       alert("Require text")
    //     }else{
    //       alert("Thank you for your support")
    //     }
    //     setText('')

    // }
  return (
    <footer className="text-[color:var(--ink)] py-12" id="footer">
      <div className="container mx-auto px-8 md:px-16 lg:px-24">
        <div className="flex flex-col md:flex-row md:space-x-12 items-center mb-8 panel rounded-[22px] p-8">
          <div className="flex-1 mb-6 md:mb-0">
            <h3 className="text-2xl font-bold mb-2 mono text-[color:var(--accent)]">MHK</h3>
            <p className="text-[color:var(--muted)]">
              Web developer based in Myanmar, specializing in web and
              software development.
            </p>
          </div>
          <div className="flex-1 w-full">
            <form className="flex items-center justify-center" onSubmit={handleClick}>
              <input
                type="email"
                value={email} required
                onChange={(e)=> setEmail(e.target.value)}
                placeholder="Your email"
                className="w-full p-3 rounded-l-2xl bg-[#0d111a] border border-[color:var(--card-border)] 
                focus:outline-none focus:border-[color:var(--accent)]"
              />
              <button
                type="submit"
                className="bg-[color:var(--accent)] text-[#0b0f14] font-semibold px-4 
                py-3 rounded-r-2xl hover:cursor-pointer hover:opacity-85"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div
          className="border-t border-gray-600 pt-4 flex flex-col md:flex-row 
          justify-between items-center"
        >
          <p className="text-[color:var(--muted)]">
            &copy; {new Date().getFullYear()} MHK. All rights reserved.
          </p>
          <div className="flex space-x-4 my-4 md:my-0">
            <a href="https://www.facebook.com/share/16ZSHB6bvd/" className="text-[color:var(--muted)] hover:text-[color:var(--ink)]">
              <FaFacebook />
            </a>
            {/* <a href="#" className="text-gray-400 hover:text-white">
              <FaTwitter />
            </a> */}
            <a href="https://www.youtube.com/feed/you" className="text-[color:var(--muted)] hover:text-[color:var(--ink)]">
              <FaYoutube />
            </a>
            <a href="https://github.com/myohtetkyaw800900-ux" className="text-[color:var(--muted)] hover:text-[color:var(--ink)]">
              <FaGithub />
            </a>
          </div>
          <div className="flex space-x-4">
            <a href="#" className="text-[color:var(--muted)] hover:text-[color:var(--ink)]">
              Privacy
            </a>
            <a href="#" className="text-[color:var(--muted)] hover:text-[color:var(--ink)]">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
