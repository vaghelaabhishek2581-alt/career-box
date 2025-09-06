/* eslint-disable react/display-name */
import * as React from "react";

export interface LabelProps
  extends Omit<React.LabelHTMLAttributes<HTMLLabelElement>, "color"> {
  size?: "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9";
  weight?: "light" | "regular" | "medium" | "bold";
  color?: "indigo" | "cyan" | "green" | "orange" | "crimson" | "gray";
  required?: boolean;
}

export const Label = React.forwardRef<HTMLLabelElement, LabelProps>(
  (
    {
      children,
      size = "2",
      weight = "medium",
      color,
      required,
      className,
      ...props
    },
    ref
  ) => {
    return (
      <label
        ref={ref}
        className={className}
        data-size={size}
        data-weight={weight}
        data-color={color}
        {...props}
      >
        {children}
        {required && (
          <span className="text-red-500 ml-1" aria-hidden="true">
            *
          </span>
        )}
      </label>
    );
  }
);
