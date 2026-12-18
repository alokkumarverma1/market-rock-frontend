
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  FiTrendingUp,
  FiTrendingDown,
  FiTarget,
  FiShield,
  FiBarChart2,
  FiDollarSign,
  FiPieChart,
  FiArrowLeft,
  FiCalendar,
} from "react-icons/fi";

import Navbar from "../../../others/navbar";
import SmallHeading from "../../../others/smallHeading";
import StockFinanceChart from "./stockFinancialChart";
import StockHoldings from "./stockHoldings";
import Footer from "../../../others/footer";

function SwingStockDetails() {
  const location = useLocation();
  const navigate = useNavigate();

  // Data received from previous page
  const stock = location.state;

  // Handle missing stock data
  if (!stock) {
    return (
      <>
        <Navbar />
        <div className="min-h-[70vh] flex flex-col justify-center items-center bg-gray-50 dark:bg-zinc-900 px-4">
          <FiBarChart2 className="text-5xl text-gray-400 mb-4" />
          <h2 className="text-xl font-bold text-gray-800 dark:text-white">
            Stock Data Not Found
          </h2>
          <p className="text-gray-500 mt-2 text-center">
            Please go back and select a stock.
          </p>
          <button
            onClick={() => navigate(-1)}
            className="mt-5 px-6 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700"
          >
            Go Back
          </button>
        </div>
        <Footer />
      </>
    );
  }

  // Formatting helper
  const value = (data) =>
    data !== undefined && data !== null && data !== ""
      ? data
      : "N/A";

  const currency = (data) =>
    data !== undefined && data !== null && data !== ""
      ? `₹${Number(data).toLocaleString("en-IN")}`
      : "N/A";

  const percentage = (data) =>
    data !== undefined && data !== null && data !== ""
      ? `${data}%`
      : "N/A";

  // Profit data from swingStockProfitDto
  const profitData = stock.swingStockProfitDto || {};

  const years = [
    profitData.firstYearName,
    profitData.secondYearName,
    profitData.thirdYearName,
    profitData.fourthYearName,
  ];

  const profits = [
    profitData.firstYearProfit,
    profitData.secondYearProfit,
    profitData.thirdYearProfit,
    profitData.fourthYearProfit,
  ];

  // Holding data from Firebase
  const holding = {
    promoter: stock.promoter,
    fii: stock.fii,
    retail: stock.retail,
    other: stock.other,
  };

  // Reusable card
  const InfoCard = ({ title, data, icon, color = "green" }) => {
    const colors = {
      green: "bg-green-100 text-green-600 dark:bg-green-500/10 dark:text-green-400",
      red: "bg-red-100 text-red-600 dark:bg-red-500/10 dark:text-red-400",
      blue: "bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400",
      purple: "bg-purple-100 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400",
    };

    return (
      <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-700 rounded-2xl p-4 sm:p-5 shadow-sm hover:shadow-md transition-all">
        <div className="flex justify-between items-center gap-2">
          <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm">
            {title}
          </p>
          <div className={`p-2 rounded-xl ${colors[color]}`}>
            {icon}
          </div>
        </div>

        <h3 className="text-lg sm:text-2xl font-bold text-gray-900 dark:text-white mt-3 break-words">
          {data}
        </h3>
      </div>
    );
  };

  // Mini data card
  const MiniCard = ({ title, data }) => (
    <div className="flex-1 min-w-[140px] bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-700 rounded-xl p-4 shadow-sm">
      <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
        {title}
      </p>
      <h3 className="text-lg font-bold text-gray-800 dark:text-white mt-2 break-words">
        {data}
      </h3>
    </div>
  );

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-50 dark:bg-zinc-950 px-3 sm:px-6 py-7 sm:py-10">

        <div className="max-w-7xl mx-auto">

          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">

            <div>
              <button
                onClick={() => navigate(-1)}
                className="flex items-center gap-2 text-sm text-gray-500 hover:text-green-600 mb-4 transition"
              >
                <FiArrowLeft />
                Back to Stocks
              </button>

              <div className="flex items-center gap-2 text-green-600 text-sm font-medium mb-2">
                <FiTrendingUp />
                Rock Analysis
              </div>

              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                {value(stock.stockName)}
              </h1>

              <p className="text-gray-500 dark:text-gray-400 text-sm mt-2 flex items-center gap-2">
                <FiCalendar />
                Analysis Date: {value(stock.date)}
              </p>
            </div>

            <div className="bg-green-100 dark:bg-green-500/10 text-green-700 dark:text-green-400 px-4 py-2 rounded-xl text-sm font-semibold w-fit">
              Swing Stock Analysis
            </div>

          </div>

          {/* Stock Chart */}
          <section className="mb-10">

            <SmallHeading heading={"Stock Chart"} />

            <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-700 rounded-2xl p-5 shadow-sm">

              <div className="flex items-center gap-2 mb-5">
                <FiBarChart2 className="text-green-600" />
                <h2 className="font-semibold text-gray-800 dark:text-white">
                  Price Movement
                </h2>
              </div>

              <div className="h-52 sm:h-64 flex justify-center items-center text-gray-400">
                <p>Price chart coming soon...</p>
              </div>

            </div>
          </section>

          {/* Rock Analysis */}
          <section className="mb-10">

            <SmallHeading heading={"Rock Analysis"} />

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">

              <InfoCard
                title="Current Price"
                data={currency(stock.currentPrice)}
                icon={<FiDollarSign />}
                color="green"
              />

              <InfoCard
                title="Stop Loss"
                data={currency(stock.stopLoss)}
                icon={<FiShield />}
                color="red"
              />

              <InfoCard
                title="Minimum Target"
                data={currency(stock.minTarget)}
                icon={<FiTarget />}
                color="blue"
              />

              <InfoCard
                title="Maximum Target"
                data={currency(stock.maxTarget)}
                icon={<FiTrendingUp />}
                color="purple"
              />

            </div>

          </section>

          {/* Return Data */}
          <section className="mb-10">

            <SmallHeading heading={"Stock Returns"} />

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">

              <InfoCard
                title="Yearly Return"
                data={percentage(stock.yearlyReturn)}
                icon={<FiTrendingUp />}
                color="green"
              />

              <InfoCard
                title="6 Month Return"
                data={percentage(stock.halfReturn)}
                icon={<FiTrendingUp />}
                color="blue"
              />

              <InfoCard
                title="Monthly Return"
                data={percentage(stock.monthReturn)}
                icon={<FiBarChart2 />}
                color="purple"
              />

              <InfoCard
                title="Daily Return"
                data={percentage(stock.dayReturn)}
                icon={<FiTrendingDown />}
                color="red"
              />

            </div>

          </section>

          {/* Key Factors */}
          <section className="mb-10">

            <SmallHeading heading={"Fundamental Analysis"} />

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">

              <MiniCard
                title="P/E Ratio"
                data={value(stock.peRatio)}
              />

              <MiniCard
                title="Market Cap"
                data={value(stock.marketCap)}
              />

              <MiniCard
                title="Book Value"
                data={value(stock.bookValue)}
              />

              <MiniCard
                title="ROE"
                data={percentage(stock.roe)}
              />

            </div>

          </section>

          {/* Financial and Holding Data */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">

            {/* Financial Profit */}
            <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-700 rounded-2xl p-4 sm:p-6 shadow-sm">

              <div className="flex items-center gap-3 mb-5">
                <div className="p-2 rounded-xl bg-green-100 dark:bg-green-500/10 text-green-600">
                  <FiDollarSign />
                </div>

                <div>
                  <h2 className="font-bold text-gray-900 dark:text-white">
                    Yearly Profit
                  </h2>
                  <p className="text-xs text-gray-500">
                    Last four years financial performance
                  </p>
                </div>
              </div>

              <div className="min-h-64">
                <StockFinanceChart
                  year={years}
                  revenue={profits}
                  profitType="Profit"
                />
              </div>

            </div>

            {/* Holding Pattern */}
            <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-700 rounded-2xl p-4 sm:p-6 shadow-sm">

              <div className="flex items-center gap-3 mb-5">
                <div className="p-2 rounded-xl bg-purple-100 dark:bg-purple-500/10 text-purple-600">
                  <FiPieChart />
                </div>

                <div>
                  <h2 className="font-bold text-gray-900 dark:text-white">
                    Shareholding Pattern
                  </h2>
                  <p className="text-xs text-gray-500">
                    Company ownership distribution
                  </p>
                </div>
              </div>

              <div className="min-h-64">
                <StockHoldings holding={holding} />
              </div>

            </div>

          </section>

          {/* Disclaimer */}
          <section className="bg-amber-50 dark:bg-amber-500/5 border border-amber-200 dark:border-amber-500/20 rounded-2xl p-5 sm:p-6 mb-10">

            <h2 className="font-bold text-lg text-amber-800 dark:text-amber-400 mb-3">
              ⚠️ Disclaimer
            </h2>

            <p className="text-xs sm:text-sm leading-6 text-gray-600 dark:text-gray-400">
              This platform is created for educational and informational
              purposes only. All stock data, charts, financial metrics,
              and analysis shown here are for learning purposes and do
              not constitute financial or investment advice. Stock prices
              and company data may change over time. We do not guarantee
              the accuracy or completeness of any information displayed.
              Any investment decision made based on this information is
              strictly at your own risk. Always conduct your own research
              before making investment decisions.
            </p>

          </section>

        </div>

      </main>

      <Footer />
    </>
  );
}

export default SwingStockDetails;
