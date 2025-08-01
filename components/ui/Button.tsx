import React from 'react';
import Spinner from './Spinner';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
    isLoading?: boolean;
    children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ 
    variant = 'primary', 
    isLoading = false, 
    children, 
    className = '', 
    disabled,
    ...props 
}) => {
    const baseClasses = "font-bold py-2 px-4 rounded border transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed";

    const variantClasses = {
        primary: 'bg-cyber-cyan border-cyber-cyan text-black hover:bg-cyber-cyan-light hover:shadow-lg hover:shadow-cyber-cyan/30',
        secondary: 'bg-slate-700/50 border-slate-600 hover:bg-slate-700 text-text-primary',
        danger: 'bg-danger/80 border-danger hover:bg-danger text-white hover:shadow-lg hover:shadow-danger/30',
        ghost: 'bg-transparent border-transparent text-cyber-cyan hover:bg-cyber-cyan/10',
    };
    
    const combinedClasses = `${baseClasses} ${variantClasses[variant]} ${className}`;

    return (
        <button className={combinedClasses} disabled={disabled || isLoading} {...props}>
            {isLoading && <Spinner size="sm" />}
            {children}
        </button>
    );
};

export default Button;
