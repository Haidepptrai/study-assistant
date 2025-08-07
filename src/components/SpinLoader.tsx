import React from "react";

const SpinLoader: React.FC = () => {
  return (
    <div className="fixed top-0 left-0 w-full h-full bg-gray-900/70 flex justify-center items-center z-50">
      <div className="w-16 h-16 border-t-4 border-blue-500 border-solid rounded-full animate-spin"></div>
    </div>
  );
};

export default SpinLoader;
