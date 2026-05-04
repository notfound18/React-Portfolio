import { useState, useEffect } from 'react';

const Navbar = () => {
  const [active, setactive] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 150) {
        setactive(true);
      } else {
        setactive(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="navbar sticky top-0 z-50 py-7 flex items-center justify-between">
      <div className="logo">
        <h1 className="text-3xl font-bold bg-white text-black p-1 md:bg-transparent md:text-white">Portfolio</h1>
      </div>
      <ul
        className={
          'menu flex items-center sm:gap-10 gap-4 md:static fixed left-1/2 -translate-x-1/2 md:-translate-x-0  md:opacity-100  bg-white/30 backdrop-blur-md p-4 rounded-br-2xl rounded-bl-2xl md:bg-transparent transition-all md:transition-none z-40' +
          (active ? 'top-0 opacity-100' : '-top-10 opacity-0')
        }
      >
        <li>
          <a
            href="#beranda"
            className="relative sm:text-lg text-base font-medium 
                       after:content-[''] after:absolute after:left-0 after:bottom-0 
                       after:w-0 after:h-[2px] after:bg-white 
                       after:transition-all after:duration-300 
                       hover:after:w-full"
          >
            Beranda
          </a>
        </li>
        <li>
          <a
            href="#tentang"
            className="relative sm:text-lg text-base font-medium 
  after:content-[''] after:absolute after:left-0 after:bottom-0 
  after:w-0 after:h-[2px] after:bg-white 
  after:transition-all after:duration-300 
  hover:after:w-full"
          >
            Tentang
          </a>
        </li>
        <li>
          <a
            href="#proyek"
            className="relative sm:text-lg text-base font-medium  after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-white after:transition-all after:duration-300 hover:after:w-full"
          >
            Proyek
          </a>
        </li>
        <li>
          <a
            href="#kontak"
            className="relative sm:text-lg text-base font-medium after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-white after:transition-all after:duration-300 hover:after:w-full"
          >
            Contact
          </a>
        </li>
      </ul>
    </div>
  );
};

export default Navbar;
