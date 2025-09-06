"use client"
import {ArrowLeft, Settings} from "lucide-react";
import Link from "next/link";
import * as React from "react"

const PageHeading = ({ title, description, icon, path, required, req, iconColor, mainTitleStyle, backIconStyle }: { title: string, description?: string, icon?: any, path?: string, required?: boolean, req?: boolean, iconColor?: string, mainTitleStyle?: string, backIconStyle?: string }) => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const [Icon] = React.useState<any>(icon || Settings);

    return (
        <div className="flex items-start justify-start space-x-[20px]">
            <div className="flex flex-col items-center justify-start">
                <div className="flex flex-col items-start justify-start space-y-[1px]">
                    <div className="flex items-center space-x-[10px]">
                        {
                            required && <Link
                                href={path || "/"}
                                className={backIconStyle || "text-black"}>
                                <ArrowLeft className={backIconStyle} />
                            </Link>
                        }
                        {
                            Icon && <Icon className={['m-0', iconColor].join(' ')} size={25} />
                        }
                        <div className={['flex items-center', mainTitleStyle].join(' ')}>
                            {title}
                        </div>
                    </div>
                    {req && <p className={['text-gray-600 dark:text-gray-300 m-0 text-[16px]', 'ml-[35px]'].join(' ')}>
                        {description}
                    </p>}
                </div>
            </div>
        </div>
    )
}
export { PageHeading };