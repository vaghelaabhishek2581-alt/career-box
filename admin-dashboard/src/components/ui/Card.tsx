"use client"
import React from 'react';
import { DynamicIcon } from 'lucide-react/dynamic';
interface CardItem {
    title: string;
    value: string | number;
    percentageChange: number;
    lastMonth: string;
    icon?: any | string;
    iconColor?: string;
}

interface CardStyleProps {
    cardContainer: string;
    cardStyle: string;
    card: string;
    nestedItem: string;
    cardText: string;
    cardTitle: string;
    cardFooter: string;
    cardFooterText: string;
    iconContainer: string;
}

export interface CardProps {
    iconClassName?: string;
    className?: Partial<CardStyleProps>;
    data: CardItem[];

}

export default function Card({
    className = {},
    data,
}: CardProps) {
    return (
        <>
            <div className={className.cardContainer}>
                {data.map((item, i) => {
                    const isPositive = item.percentageChange > 5;
                    const formattedValue = typeof item.value === 'number'
                        ? item.value.toLocaleString()
                        : item.value;

                    const icon = item.icon;
                    return (
                        <div key={i} className={className.cardStyle}>
                            <div className={className.card}>
                                <div className={className.nestedItem}>
                                    <div className={className.cardText}>{item.title}</div>
                                    <div className={className.cardTitle}>{formattedValue}</div>
                                </div>
                                <div className={className.cardFooter}>
                                    <div className={className.cardFooterText}>
                                        <span className={`${isPositive ? 'text-green-500' : 'text-red-500'} mr-1`}>
                                            {isPositive ? '↑' : '↓'} {Math.abs(item.percentageChange)}%
                                        </span>
                                        <span>{item.lastMonth}</span>
                                    </div>
                                </div>
                                <div className={className.iconContainer}>
                                    {item.icon &&  <DynamicIcon name={icon} color="red" size={24} />}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </>
    );
}