import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useRef } from "react";
import { FaXmark } from "react-icons/fa6";

export default function NavLinks({ showMenu, setShowMenu }) {
  const navRef = useRef();

  useGSAP(() => {
    gsap.from(navRef.current, { x: -100, duration: 2, delay: 0.5 });
  });

  const closeMenu = () => {
    setShowMenu(false);
  };

  const goTo = (id) => {
    closeMenu();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav ref={navRef} className={showMenu ? "menu-mobile" : "menu-web"}>
      <ul className={`${showMenu && "bg-[#161513]"} flex gap-6`}>
        <FaXmark
          className={`${
            showMenu ? "block" : "hidden"
          } absolute text-2xl top-4 right-4 cursor-pointer`}
          onClick={closeMenu}
        />
        {["Home", "About", "Experience", "Skills", "Portfolio", "Contact"].map(
          (label) => (
            <li key={label} className="px-2 py-2">
              <button
                type="button"
                onClick={() => goTo(label.toLowerCase())}
                className="nav-link text-white hover:text-[#0092ca]"
              >
                {label}
              </button>
            </li>
          )
        )}
      </ul>
    </nav>
  );
}
