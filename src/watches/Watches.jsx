import React from "react";
import { watchData } from "../data/Watch";
import Card from "../utils/Card";

const Watches = () => {
    return (
        <div className="min-h-screen px-6 py-10 bg-gray-100">
            <h1 className="mb-10 text-4xl font-bold text-center text-gray-800">
                Explore Our Watches
            </h1>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {watchData.map((watch) => (
                    <Card key={watch.id} {...watch} />
                ))}
            </div>
        </div>
    );
};

export default Watches;
