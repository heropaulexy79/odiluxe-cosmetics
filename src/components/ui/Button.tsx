import * as React from "react";

// Assuming we have a standard cn utility. If not, I can just use template literals.
// Since we don't have a utils.ts yet, I'll create a basic button without a complex utility.

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    
    const baseStyles = "inline-flex items-center justify-center font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold disabled:pointer-events-none disabled:opacity-50";
    
    const variants = {
      primary: "bg-gold text-white hover:bg-gold-light",
      secondary: "bg-dark text-white hover:bg-dark-gray",
      outline: "border border-gray-300 bg-transparent hover:border-dark hover:text-dark text-gray-700",
      ghost: "hover:bg-gray-100 hover:text-dark text-gray-700",
    };

    const sizes = {
      sm: "h-9 px-3 text-sm",
      md: "h-11 px-8 py-2",
      lg: "h-14 px-10 text-lg",
    };

    return (
      <button
        ref={ref}
        className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className || ""}`}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
