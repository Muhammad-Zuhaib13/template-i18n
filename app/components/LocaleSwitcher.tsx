"use client";

import {
  localeNames,
  locales,
  usePathname,
  useRouter,
  type Locale,
} from "@/i18n.config";
import Image from "next/image";
import { useState } from "react";
export default function LocaleSwitcher({
  locale,
}: {
  locale: Locale;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const toggleOpen = () => setOpen(!open);
  const [lang, setLang] = useState(locale);
  const changeLang = (locale: Locale) => {
    toggleOpen();
    router.replace(pathname, { locale: locale });
  };
  return (
    <div className="lang-switch h-full flex items-center justify-center">
      <div className="lang-dropdown relative w-auto font-DINABold">
        <div
          className="lang-dropdown-select flex cursor-pointer flex-row gap-[4px]"
          onClick={toggleOpen}
        >
          <span className="font-medium text-[14px] leading-[14px] text-textprimary uppercase">{localeNames[lang]}</span>
          <button
            className="transform transition-transform"
            style={{
              transform: open ? "rotate(90deg)" : "rotate(0deg)",
            }}
          >
            <Image
              src={"/assets/icons/chevron-left.svg"}
              width={5}
              height={9}
              alt="chevron"
            />
          </button>
        </div>
        {open && (
          <div className="relative z-10 ">
            <div
              className="absolute right-0 top-[10px] w-[150px] rounded-[6px] py-[8px] bg-white"
              style={{
                boxShadow: "0px 0px 20px 0px #0000001A",
              }}
            >
              <ul>
                {locales.map((loc) => (
                  <li
                    key={loc}
                    value={loc}
                    className="cursor-pointer text-[14px] text-textprimary leading-[14px] font-medium px-[16px] py-[8px] transition duration-300 ease-in-out hover:bg-background hover:text-[#ffffff]] lang-switch-opt"
                    onClick={() => changeLang(loc)}
                  >
                    {localeNames[loc]}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
     
    </div>
  );
}
