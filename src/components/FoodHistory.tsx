import { useEffect, useState } from "react";
import api from "../services/api";

interface FoodItem {
    id: number;
    food: string;
    calories: number;
    glycemic: string;
    confidence: number;
    created_at: string;
}

const FoodHistory = () => {
    const [foods, setFoods] = useState<FoodItem[]>([]);

    useEffect(() => {
        loadHistory();
    }, []);

    const loadHistory = async () => {
        try {

            const userId =
                localStorage.getItem("user_id");

            if (!userId) return;

            const response = await api.get(
                `/api/food-history/${userId}`
            );

            setFoods(response.data);

        } catch (error) {

            console.error(error);

        }
    };
    return (
        <section className="py-20 bg-slate-50">
            <div className="max-w-6xl mx-auto px-6">

                <h2 className="text-4xl font-bold mb-3">
                    Food Analysis History
                </h2>

                <p className="text-slate-500 mb-10">
                    Previously analyzed food items.
                </p>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

                    {foods.map((item) => (
                        <div
                            key={item.id}
                            className="bg-white rounded-3xl shadow-lg p-6"
                        >
                            <h3 className="text-xl font-bold">
                                {item.food}
                            </h3>

                            <p className="mt-3 text-blue-600 font-semibold">
                                Calories: {item.calories}
                            </p>

                            <p className="mt-2">
                                Glycemic: {item.glycemic}
                            </p>

                            <p className="mt-2">
                                Confidence: {item.confidence}%
                            </p>

                            <p className="mt-3 text-xs text-slate-400">
                                {new Date(
                                    item.created_at
                                ).toLocaleString()}
                            </p>
                        </div>
                    ))}

                </div>

            </div>
        </section>
    );
};

export default FoodHistory;