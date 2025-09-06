"use client"
export default function MainHeader({ title, klass, year }: { title: any, klass?: string,  year?: any }) {
    return (
        <h2 className={[klass].join(' ')}>{title}&nbsp;{year}</h2>
    )
}
