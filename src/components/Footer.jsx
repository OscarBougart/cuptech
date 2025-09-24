import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaTwitter, FaDatabase, FaInstagram, FaDiscord} from "react-icons/fa";
import Title from "./Title"; // ← Import your Title component

const Footer = () => {
  const socials = [
    {
      id: 1,
      icon: <FaGithub size={20} />,
      url: "https://github.com/oscarbougart",
      title: "GitHub",
    },
    {
      id: 2,
      icon: <FaTwitter size={20} />,
      url: "https://twitter.com/BougartDev",
      title: "Twitter",
    },
    {
      id: 3,
      icon: <FaDatabase size={20} />,
      url: "https://yourwebsite.com/projects",
      title: "Projects",
    },
    {
      id: 4,
      icon: <FaInstagram size={20} />,
      url: "https://instagram.com/carbonell_os/",
      title: "Instagram",
    },
    {
    id: 5,
    icon: <FaDiscord size={20} />,
    url: "https://discordapp.com/users/oscar_bougart", // Replace with your actual invite link
    title: "Discord",
  }
  ];

  return (
    <footer className="w-full bg-red-grain text-white pt-10 pb-6  sm:px-10 flex flex-col items-center gap-6">
      {/* Brand Title */}
      <div className="bg-ls-2 px-8 py-2 rounded-full shadow-[6px_6px_0_#8B1E00]">
        <Title  size="text-3xl md:text-3xl" center />
      </div>

      {/* Social Buttons */}
      <ul className="flex gap-4 flex-wrap justify-center sm:justify-end mt-4">
        {socials.map((item) => (
          <motion.a
            key={item.id}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            title={item.title}
            className="flex items-center justify-center w-12 h-12 bg-yellow-300 text-[#8B1E00] rounded-full border-4 border-[#8B1E00] shadow-[3px_3px_0_#5A0F00] hover:bg-yellow-400 transition-colors duration-150"
            whileHover={{ scale: 1.15, rotate: -6 }}
            whileTap={{ scale: 0.95, rotate: 3 }}
          >
            {item.icon}
          </motion.a>
        ))}
      </ul>

      {/* Copyright */}
      <p className="text-md sm:text-base font-luckiest tracking-wider drop-shadow-md text-center">
        © {new Date().getFullYear()} SpiritStack. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
