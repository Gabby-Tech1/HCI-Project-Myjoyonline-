
import React, { useEffect, useState } from 'react';

interface LoadingBarProps {
  isLoading: boolean;
}

const LoadingBar: React.FC<LoadingBarProps> = ({ isLoading }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (isLoading) {
      setProgress(0);
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 90) {
            clearInterval(interval);
            return 90;
          }
          return prev + Math.random() * 15;
        });
      }, 200);

      return () => clearInterval(interval);
    } else {
      setProgress(100);
      setTimeout(() => setProgress(0), 300);
    }
  }, [isLoading]);

  return (
    <div
      className={`fixed top-0 left-0 h-1 bg-red-600 z-50 transition-all duration-300 ${
        isLoading || progress > 0 ? 'opacity-100' : 'opacity-0'
      }`}
      style={{ width: `${progress}%` }}
    />
  );
};

export default LoadingBar;
