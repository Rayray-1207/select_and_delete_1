import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'icon';
  isLoading?: boolean;
  icon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  isLoading, 
  icon,
  className = '',
  ...props 
}) => {
  // Neumorphism Base Styles
  // The key is the double shadow: light on top-left, dark on bottom-right
  const baseStyles = "relative inline-flex items-center justify-center font-semibold transition-all duration-200 rounded-2xl active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    // Raised look
    primary: "px-6 py-3 bg-[#EFEEEE] text-gray-700 shadow-[6px_6px_12px_#c5c5c5,-6px_-6px_12px_#ffffff] hover:shadow-[8px_8px_16px_#c5c5c5,-8px_-8px_16px_#ffffff] active:shadow-[inset_4px_4px_8px_#c5c5c5,inset_-4px_-4px_8px_#ffffff]",
    
    // Slightly inset or flatter
    secondary: "px-6 py-3 bg-[#EFEEEE] text-gray-600 shadow-[4px_4px_8px_#c5c5c5,-4px_-4px_8px_#ffffff] active:shadow-[inset_3px_3px_6px_#c5c5c5,inset_-3px_-3px_6px_#ffffff]",
    
    // Red text, same soft body
    danger: "px-6 py-3 bg-[#EFEEEE] text-red-500 shadow-[5px_5px_10px_#c5c5c5,-5px_-5px_10px_#ffffff] hover:text-red-600 active:shadow-[inset_3px_3px_6px_#c5c5c5,inset_-3px_-3px_6px_#ffffff]",
    
    // Circular icon button
    icon: "w-12 h-12 rounded-full bg-[#EFEEEE] text-gray-600 shadow-[5px_5px_10px_#c5c5c5,-5px_-5px_10px_#ffffff] hover:text-blue-500 active:shadow-[inset_3px_3px_6px_#c5c5c5,inset_-3px_-3px_6px_#ffffff]"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant] || variants.primary} ${className}`}
      disabled={isLoading || props.disabled}
      {...props}
    >
      {isLoading ? (
        <svg className="w-5 h-5 mr-2 animate-spin text-gray-500" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
      ) : icon ? (
        <span className={children ? "mr-2" : ""}>{icon}</span>
      ) : null}
      {children}
    </button>
  );
};