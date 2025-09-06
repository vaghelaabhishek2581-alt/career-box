/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
export function TargetComponent({ icon: Icon }: any) {
  return Icon ? <Icon /> : null;
}
interface ButtonConfig {
  text: string;
  onClick?: (e?: any) => void;
  required?: boolean;
  icon?: any;
  klass?: string;
  kailass?: string;
}
interface HeaderWithButtonProps {
  title: string;
  description: string;
  buttons: ButtonConfig[];
}
export default function HeaderWithButton({
  title,
  description,
  buttons = [],
}: HeaderWithButtonProps) {
  return (
    <div className="flex flex-col lg:flex-row justify-start lg:justify-between item-start lg:items-center w-full space-y-4 lg:space-y-0">
      <div className="space-y-1 max-w-content">
        <h1 className="text-lg lg:text-2xl font-bold text-neutral-600">
          {title}
        </h1>
        <p className="text-neutral-600 font-medium text-[12px] lg:text-[14px]">
          {description}
        </p>
      </div>
      <div className="flex items-center justify-start gap-3 max-w-content">
        {/* Bulk Upload Buttons */}
        {buttons.map(
          (button, index) =>
            button.required && (
              <div key={index} className="flex  items-center gap-3 group">
                <button onClick={button.onClick} className={button.klass}>
                  {button.icon && <TargetComponent icon={button.icon} />}
                  <span className={button.kailass}>{button.text}</span>
                </button>
              </div>
            )
        )}
        {/* Add Course Button */}
      </div>
    </div>
  );
}
