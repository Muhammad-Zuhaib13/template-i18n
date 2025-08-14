'use client';
import React, { useEffect } from 'react';

const Loader = (props: any) => {
  const { isDark = false } = props;
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);
  return (
    // <div className={`flex h-screen w-full flex-col items-center justify-center gap-[14px] ${isDark ? 'bg-black' : 'bg-white'} `}>
    <div className={`flex h-screen w-full flex-col items-center justify-center gap-[14px] dark:bg-black bg-white `}>
      <div className="dark:block hidden">
        <img src="/assets/icons/loader-one-tech-dark.svg" className="flash-animation" alt="loading" />
      </div>
      <div className="dark:hidden block">
        <img src="/assets/icons/loader-one-tech-light.svg" className="flash-animation" alt="loading" />
      </div>
    </div>
  );
};

export default Loader;
