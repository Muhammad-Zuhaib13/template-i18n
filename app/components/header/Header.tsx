"use client";
import { Link, Locale } from "@/i18n.config";
import { useLocale } from "next-intl";
import { usePathname } from "next/navigation";
import LocaleSwitcher from "../LocaleSwitcher";
import ScreenContainer from "../screencontainer/ScreenContainer";
import { useEffect, useState } from "react";
import { decreaseCSSProperties, increaseCSSProperties } from "../../utils/fontResize";

const Header = () => {
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const [theme, setTheme] = useState<string | null>(null);



  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    localStorage.setItem("theme", newTheme);
    document.body.classList.remove("dark", "light");
    document.body.classList.add(newTheme);
    setTheme(newTheme);
  };

  return (
    <section className="bg-background text-textprimary" >
      <ScreenContainer>
        <nav className="flex justify-between dark:bg-red">
          <div className="menu-container flex flex-1 flex-col items-end gap-[26px]">
            <div className="">
              <ul className="flex flex-row gap-[30px]">
                <li>
                  <LocaleSwitcher locale={locale} />
                </li>
                <li>
                  <button onClick={toggleTheme}>
                    {theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
                  </button>
                </li>
                <li>

                <div
                className="mx-[16px] mb-[8px] flex  gap-[8px] p-[8px]"
                role="none"
              >
                Font Size 
                <button onClick={increaseCSSProperties}>A+</button>
                <button onClick={decreaseCSSProperties}>A-</button>
              </div>
                </li>
              </ul>
            </div>
          </div>
        </nav>
      </ScreenContainer>
    </section>
  );
};

export default Header;
