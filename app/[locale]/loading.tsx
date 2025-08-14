'use client';

import React, { useEffect, useState } from 'react';
import { Loader } from "@/app/components/ui";


const Loading = () => {
  const [showLoader, setShowLoader] = useState(false);

  useEffect(() => {
    // Timer to delay loader appearance (300ms in this example)
    const timer = setTimeout(() => setShowLoader(true), 300);
    
    return () => clearTimeout(timer);
  }, []);

  if (!showLoader) return null;

  return (
    <div className="">
      <Loader />
    </div>
  );
};

export default Loading;