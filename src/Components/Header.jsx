import { useState } from "react";

function Header () {
    const [menuOpen, setMenuOpen] = useState(false);

    return (

         <header className="bg-accent w-full   top-0 z-50 ">

          <section className="flex flex-row justify-center p-sm ">


              {/* Desktop Navigation */}
              <nav className="hidden md:block md:flex md:flex-row md:gap-3xl md:items-center md:text-neutral md:font-body md:font-bold">

                <ul className="flex flex-row gap-md font-body text-white underline underline-offset-8">
                    <li><a href="#about"> About Me</a> </li>
                </ul>


                  <button className="bg-bg cursor-pointer text-neutral font-body font-bold text-s
 px-3 py-1 rounded-full border-2 border-neutral shadow-[2px_2px_0px_#3e130f]
 hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[4px_4px_0px_#3e130f]
active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"> <a href="#order"> Order Now </a> </button>
            </nav>

              {/*Mobile Hamburger*/}
              <button className="md:hidden flex flex-col gap-1.5 p-2"
                      onClick={() => setMenuOpen(!menuOpen)}
                      aria-label={menuOpen ? "Close navigation" : "Open navigation"}
                      aria-expanded={menuOpen}
                      aria-controls="mobile-menu"
              >
                  <span className="w-6 h-0.5 bg-white"/>
                  <span className="w-6 h-0.5 bg-white"/>
                  <span className="w-6 h-0.5 bg-white"/>


              </button>

            </section>

             {/* Mobile Navigation */}
             <nav
                 className={`md:hidden grid transition-all duration-300 ease-in-out
                     ${menuOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
}`}
>

                 <div className="overflow-hidden">
                    <div className="flex flex-col gap-md p-lg font-body text-white font-bold items-center">

                        <a href="#about" onClick={() => setMenuOpen(false)}>
                                                About Me
                                            </a>

                        <a href="#visit" onClick={() => setMenuOpen(false)}>
                                                How It Works
                                            </a>

                     <button className="bg-bg text-neutral font-body font-bold text-s px-3 py-1 rounded-full border-2 border-neutral shadow-[2px_2px_0px_#3e130f]"> <a href="#order"> Order Now </a>
                                             </button>
                 </div>
                 </div>

                </nav>


            </header>

    )
}

export default Header
