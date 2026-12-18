import React, { useState} from "react";

function RockIndexCard({ data }) {

  const [user, setUser] = useState("");

  // Check missing data
  if (!data) return null;

  // BUY / SELL direction
  const isCall = data.direction?.toUpperCase() === "BUY";
  const direction = data.direction?.toUpperCase() || "N/A";


  return (

    <div className={`w-64 min-w-60 max-w-60 relative dark:text-white h-69 pt-2 py-3 px-2 rounded-2xl border shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300
      ${
        isCall
          ? "bg-green-50 border-green-200 dark:bg-zinc-800 dark:border-none"
          : "bg-red-50 border-red-200 dark:bg-zinc-800 dark:border-none"
      }`}>

      {/* Header */}
      <div className="flex justify-between items-center">

        <div className="bg-white dark:bg-zinc-600 px-3 py-2 rounded-full shadow-sm">
          <h2 className="font-semibold text-xs tracking-wide">
            {data.indexName || "Unknown Index"}
          </h2>
        </div>

        <span className={`px-3 py-2 rounded-full text-[10px] font-bold text-white shadow-sm
          ${isCall ? "bg-green-600" : "bg-red-600"}`}>
          {direction}
        </span>

      </div>

      {/* Trade Data */}
      <div className="h-45 bg-white dark:bg-zinc-900 rounded-2xl border border-gray-100 dark:border-none shadow-sm mt-3 p-2">

        {/* Current Index Price */}
        <div className={`h-9 flex justify-center gap-3 items-center rounded-lg font-medium
          ${isCall ? "bg-green-50 dark:bg-zinc-900" : "bg-red-50 dark:bg-zinc-700"}`}>

          <p className="text-[13px] text-gray-900 dark:text-gray-300">
            Index Price -
          </p>

          <p>
            {data.indexPrice ?? "N/A"}
          </p>

        </div>

        {/* Other Details */}
        <div className="grid grid-cols-2 gap-2 mt-2">

          {/* Stop Loss */}
          <div className="h-9 flex bg-red-100 dark:bg-zinc-700 justify-center items-center rounded-lg">
            <p className="text-[12px]">
              <span className="text-gray-900 dark:text-gray-300">
                SL -
              </span>
              {data.stopLoss ?? "N/A"}
            </p>
          </div>

          {/* Entry Price */}
          <div className="h-9 flex bg-blue-100 dark:bg-zinc-700 justify-center items-center rounded-lg">
            <p className="text-[12px]">
              <span className="text-gray-900 dark:text-gray-300">
                Entry -
              </span>
              {data.entryPrice ?? "N/A"}
            </p>
          </div>

          {/* Minimum Target */}
          <div className="h-9 flex bg-green-100 dark:bg-zinc-700 justify-center items-center rounded-lg">
            <p className="text-[12px]">
              <span className="text-gray-900 dark:text-gray-300">
                MinT -
              </span>
              {data.minTarget ?? "N/A"}
            </p>
          </div>

          {/* Maximum Target */}
          <div className="h-9 flex bg-green-200 dark:bg-zinc-700 justify-center items-center rounded-lg">
            <p className="text-[12px]">
              <span className="text-gray-900 dark:text-gray-300">
                MaxT -
              </span>
              {data.maxTarget ?? "N/A"}
            </p>
          </div>

        </div>

        {/* Direction Status */}
       {/* Result Status */}
          <div className={`mt-2 h-8 text-[14px] rounded-lg flex justify-center items-center font-bold shadow-sm
           ${
    Number(data.result) >= 0
      ? "bg-green-100 text-green-700"
      : "bg-red-100 text-red-700"
  }`}>
  Result: {data.result != null
    ? `${Number(data.result) > 0 ? "+" : ""}${data.result}%`
    : "N/A"}
         </div>

      </div>

      {/* Footer */}
      <div className="mt-2">

        <div className="flex justify-between text-[10px] text-gray-700 dark:text-zinc-300">
          <span>{data.date ?? ""}</span>
          <span>{data.time ?? ""}</span>
        </div>

        <p className="text-[8px] text-center text-gray-700 dark:text-gray-300 mt-1 leading-3">
          Educational purposes only. Please trade at your own risk.
        </p>

      </div>

    </div>

  );

}

export default RockIndexCard;
