
import React, { useState } from "react";
import Navbar from "../others/navbar";
import { AddIndexData } from "../service/rockService";
import { useNavigate } from "react-router-dom";

function AddIndexPrice() {

    const [index, setIndex] = useState({ indexName: "", indexPrice: "", entryPrice: "", minTarget: "", maxTarget: "", stopLoss: "", direction: "", result: "" });
    const navigate = useNavigate();

    const handleData = (e) => {
        setIndex({ ...index, [e.target.name]: e.target.value });
    };

    const addIndex = async (e) => {
        e.preventDefault();
        try {
            let res = await AddIndexData(index);
            if (res.status === 200) {
                navigate("/result", { state: { value: true, message: "add success", next: "/" } });
            } else {
                navigate("/result", { state: { value: false, message: "something wrong", next: "/addIndexPrice" } });
            }
        } catch (error) {
            console.log(error);
            navigate("/result", { state: { value: false, message: "something wrong", next: "/addIndexPrice" } });
        }
    };

    const resultColor = Number(index.result) > 0 ? "border-green-500 text-green-600 focus:ring-green-500" : Number(index.result) < 0 ? "border-red-500 text-red-600 focus:ring-red-500" : "border-gray-300 dark:border-gray-700 text-gray-800 dark:text-white focus:ring-gray-400";

    return (
        <>
            <Navbar />
            <div className="addindexprice pt-20 w-full min-h-screen bg-gray-50 dark:bg-black p-6">
                <div className="max-w-5xl mx-auto">

                    <div className="mb-6">
                        <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Add Index Price</h1>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Add index price and trading analysis</p>
                    </div>

                    <form onSubmit={addIndex} className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800 overflow-hidden">

                        <div className="px-6 py-5 border-b border-gray-200 dark:border-gray-800">
                            <h2 className="text-lg font-semibold text-gray-800 dark:text-white">Index Analysis</h2>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Enter index trading information</p>
                        </div>

                        <div className="p-6 grid md:grid-cols-2 gap-5">

                            <div>
                                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Index Name</label>
                                <select name="indexName" value={index.indexName} onChange={handleData} required className="w-full mt-1 p-2.5 rounded-lg border bg-gray-50 dark:bg-gray-800 dark:border-gray-700 dark:text-white">
                                    <option value="">Select Index</option>
                                    <option value="NIFTY">NIFTY</option>
                                    <option value="BANKNIFTY">BANKNIFTY</option>
                                </select>
                            </div>

                            <div>
                                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Index Price</label>
                                <input type="number" step="0.01" name="indexPrice" value={index.indexPrice} onChange={handleData} placeholder="Enter index price" required className="w-full mt-1 p-2.5 rounded-lg border bg-gray-50 dark:bg-gray-800 dark:border-gray-700 dark:text-white" />
                            </div>

                            <div>
                                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Entry Price</label>
                                <input type="number" step="0.01" name="entryPrice" value={index.entryPrice} onChange={handleData} placeholder="Enter entry price" required className="w-full mt-1 p-2.5 rounded-lg border bg-gray-50 dark:bg-gray-800 dark:border-gray-700 dark:text-white" />
                            </div>

                            <div>
                                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Minimum Target</label>
                                <input type="number" step="0.01" name="minTarget" value={index.minTarget} onChange={handleData} placeholder="Enter minimum target" required className="w-full mt-1 p-2.5 rounded-lg border bg-gray-50 dark:bg-gray-800 dark:border-gray-700 dark:text-white" />
                            </div>

                            <div>
                                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Maximum Target</label>
                                <input type="number" step="0.01" name="maxTarget" value={index.maxTarget} onChange={handleData} placeholder="Enter maximum target" required className="w-full mt-1 p-2.5 rounded-lg border bg-gray-50 dark:bg-gray-800 dark:border-gray-700 dark:text-white" />
                            </div>

                            <div>
                                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Stop Loss</label>
                                <input type="number" step="0.01" name="stopLoss" value={index.stopLoss} onChange={handleData} placeholder="Enter stop loss" required className="w-full mt-1 p-2.5 rounded-lg border bg-gray-50 dark:bg-gray-800 dark:border-gray-700 dark:text-white" />
                            </div>

                            <div>
                                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Direction</label>
                                <select name="direction" value={index.direction} onChange={handleData} required className="w-full mt-1 p-2.5 rounded-lg border bg-gray-50 dark:bg-gray-800 dark:border-gray-700 dark:text-white">
                                    <option value="">Select Direction</option>
                                    <option value="BUY">BUY</option>
                                    <option value="SELL">SELL</option>
                                </select>
                            </div>

                            <div>
                                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Trade Result (%)</label>
                                <input type="number" step="0.01" name="result" value={index.result} onChange={handleData} placeholder="Example: +5 or -3" className={`w-full mt-1 p-2.5 rounded-lg border outline-none focus:ring-2 ${resultColor}`} />
                                <p className={`text-xs mt-2 font-semibold ${Number(index.result) > 0 ? "text-green-500" : Number(index.result) < 0 ? "text-red-500" : "text-gray-500"}`}>
                                    {index.result === "" ? "Enter your trade profit or loss percentage" : Number(index.result) > 0 ? `Profit: +${index.result}%` : Number(index.result) < 0 ? `Loss: ${index.result}%` : "Breakeven: 0%"}
                                </p>
                            </div>

                        </div>

                        <div className="px-6 py-4 bg-gray-50 dark:bg-gray-950 border-t border-gray-200 dark:border-gray-800 flex justify-end">
                            <button type="submit" className="px-6 py-2.5 rounded-lg bg-green-600 text-white text-sm font-semibold hover:bg-green-700 transition-colors">Add Index</button>
                        </div>

                    </form>
                </div>
            </div>
        </>
    );
}

export default AddIndexPrice;
