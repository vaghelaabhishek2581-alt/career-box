import React from 'react';
import BusinessLayout from '../../../components/layouts/AdminLayout';
export default function Layout({
    children,
    cards,
    inquiries,
}: {
    children: React.ReactNode,
    cards: React.ReactNode,
    inquiries: React.ReactNode,
}) {
    return (
        <>
            {/* Layout UI */}
            {/* Place children where you want to render a page or nested layout */}
            <BusinessLayout>
                <div className="min-h-screen bg-gray-50 pt-16">
                    <div className='p-6 space-y-6'>
                        <div>{children}</div>
                        <div>{cards}</div>
                        <div>{inquiries}</div>
                    </div>
                </div>
            </BusinessLayout>
        </>
    )
}