"use client"
import CardPage from "@/components/ui/Card";
import { useEffect, useState } from "react";
const studentCards = () => {
    const [cards, setCards] = useState<any[]>([]); // Add type annotation
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch('/api/student_Inquiries');
                const data = await response.json();
                setCards(data);
                // setLoading(false);
            } catch (error) {
                console.error('Error fetching businesses:', error);
                // setLoading(false);
            }
        };
        fetchData().then(r => '');
    }, []);
    return (
        <>

            {/* Your component code */}
            <>
                <CardPage
                    data={cards}
                    iconClassName="w-6 h-6 text-blue-600"
                    className={{
                        cardContainer: "cardContainer",
                        cardStyle: "cardStyle",
                        card: "card",
                        nestedItem: "nested-item",
                        cardText: "card-text",
                        cardTitle: "card-title",
                        cardFooter: "card-footer",
                        cardFooterText: "card-footer-text",
                        iconContainer: "iconContainer",
                    }}
                />
            </>
        </>
    )
}
export default studentCards;