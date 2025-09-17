import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaTwitter, FaDatabase } from "react-icons/fa";

const Footer = () => {
  const socials = [
    {
      id: 1,
      icon: <FaGithub size={20} />,
      url: "https://github.com/yourusername",
      title: "GitHub",
    },
    {
      id: 2,
      icon: <FaTwitter size={20} />,
      url: "https://twitter.com/yourusername",
      title: "Twitter",
    },
    {
      id: 3,
      icon: <FaDatabase size={20} />,
      url: "https://yourwebsite.com/projects",
      title: "Projects",
    },
  ];

  return (
    <footer className="w-full bg-red-grain text-white py-2 sm:px-10 flex flex-col sm:flex-row justify-between items-center gap-4 ">
      <p className="text-md sm:text-base font-luckiest tracking-wider drop-shadow-md text-center sm:text-left">
        © {new Date().getFullYear()} SpiritStack. All rights reserved.
      </p>

      <ul className="flex gap-4 flex-wrap justify-center sm:justify-end">
        {socials.map((item) => (
          <motion.a
            key={item.id}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            title={item.title}
            className="flex items-center justify-center w-12 h-12 bg-ls-1 text-cyan-900 rounded-full  hover:bg-yellow-300 transition-colors duration-150"
            whileHover={{ scale: 1.1, rotate: -5 }}
            whileTap={{ scale: 0.95, rotate: 2 }}
          >
            {item.icon}
          </motion.a>
        ))}
      </ul>
    </footer>
  );
};

export default Footer;
