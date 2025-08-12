import React from 'react';
import { Instagram, Twitter, Youtube, Facebook } from 'lucide-react';

function Footer() {
  const socialLinks = [
    { icon: <Instagram size={24} />, url: 'https://www.instagram.com/gauripaighan/' },
    { icon: <Facebook size={24} />, url: 'https://www.facebook.com/gauripaighan/' },
    { icon: <Youtube size={24} />, url: 'https://www.youtube.com/@gauripaighan-ra/videos' },
    { icon: <Twitter size={24} />, url: 'https://x.com/gauripaighan?lang=en' }
  ];

  return (
    <footer className="flex flex-col gap-1 bg-[#181818] items-center text-white py-4 w-full mt-8">
      <ul className=" flex flex-row gap-20 ">
        {socialLinks.map((link, index) => (
          <li key={index}>
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-transform transform hover:scale-110 hover:text-blue-400"
            >
              {link.icon}
            </a>
          </li>
        ))}
      </ul>

      <div className="flex flex-col items-center mt-4">
        <p>&copy; {new Date().getFullYear()} Gauri. All rights reserved.</p>
        <p className="text-shadow-blue-400 bg-amber-50/20 p-2 m-0.5 rounded-2xl">
          Powered by Athinemmusic.com
        </p>
      </div>
    </footer>
  );
}

export default Footer;
