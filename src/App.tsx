import React from "react";
// import ProductList from "./components/ProductList";
import Basket from "./components/Basket";
import Summary from "./components/Summary";
import { ProductList } from "./components/ProductList";

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-2xl font-bold mb-6 text-center">
        Shopping Basket
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Products */}
        <div className="md:col-span-1">
          <ProductList />
        </div>

        {/* Basket + Summary */}
        <div className="md:col-span-2 space-y-6">
          <Basket />
          <Summary />
        </div>
      </div>
    </div>
  );
};

export default App;
