"use client"
export interface HeaderProps {
    title: string;
    subtitle?: string;
    color: string;
    buttons?: {
        labels: string;
        klass: string;
        onClick: () => void;
        icon?: React.ReactNode;
    }[];
}
const PageHeader = ({ title, subtitle, buttons, color}: HeaderProps) => {
    return (
        <div className="flex">
            <div>
                <h1 className={color}>{title}</h1>
                <div className="text-[16px]">{subtitle}</div>
            </div>
            <div className="flex gap-2 ml-auto">
                {buttons?.map((button, index) => {
                    return (
                        <button
                            key={`header-btn-${index}`}
                            className={button.klass}
                            onClick={button.onClick}
                        >
                            <span>{button.icon}</span>
                            <span>{button.labels}</span>
                        </button>
                    )
                })}
            </div>
        </div>
    )
}

export default PageHeader;