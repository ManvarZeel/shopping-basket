import React from "react";
import { useAppDispatch, useAppSelector } from "../app/hooks";
// import { addItem, decrementItem, removeItem } from "../features/basket/basketSlice";
import { calculateOffers } from "../features/offers/offerUtils";
import { addItem, decrementItem } from "../features/grocery/grocerySlice";

const Basket: React.FC = () => {
  const dispatch = useAppDispatch();
  const basket = useAppSelector(state => state.grocery);
  const products = useAppSelector(state => state.products);

  // Map basket items with product details
  const items = basket.map(b => {
    const product = products.find(p => p.id === b.productId)!;
    return {
      ...b,
      product,
      totalPrice: product.price * b.quantity,
    };
  });

  const subTotal = items.reduce((sum, item) => sum + item.totalPrice, 0);
  const { totalSavings, itemSavings } = calculateOffers(items);
  const finalTotal = subTotal - totalSavings;

  if (items.length === 0) {
    return (
      <div className="p-6 bg-white rounded shadow text-gray-500">
        Basket is empty
      </div>
    );
  }

  return (
    <div className="p-6 bg-white rounded shadow w-full">
      <h2 className="text-xl font-semibold mb-4">Basket</h2>

      {items.map(item => {
        const saving = itemSavings[item.product.id] ?? 0;
        const itemCost = item.totalPrice - saving;

        return (
          <div key={item.product.id} className="border-b py-4">
            {/* Product row */}
            <div className="flex justify-between items-center">
              <div>
                <p className="font-medium">{item.product.name}</p>
                <p className="text-sm text-gray-500">
                  £{item.product.price.toFixed(2)}
                </p>
              </div>

              {/* Quantity controls */}
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => dispatch(decrementItem(item.product.id))}
                  className="w-8 h-8 border rounded text-blue-500"
                >
                  −
                </button>

                <span className="w-6 text-center">{item.quantity}</span>

                <button
                  onClick={() => dispatch(addItem(item.product.id))}
                  className="w-8 h-8 bg-blue-500 text-white rounded"
                >
                  +
                </button>
              </div>
            </div>

            {/* Price breakdown */}
            <div className="mt-2 text-sm text-gray-600">
              Item price £{item.product.price.toFixed(2)} × {item.quantity} = £
              {item.totalPrice.toFixed(2)}
            </div>

            {saving > 0 && (
              <div className="text-sm text-red-500 mt-1">
                Savings £{saving.toFixed(2)}
              </div>
            )}

            <div className="font-medium mt-1">
              Item cost £{itemCost.toFixed(2)}
            </div>
          </div>
        );
      })}

      {/* Summary */}
      <div className="pt-4 space-y-2">
        <div className="flex justify-between">
          <span>Sub Total:</span>
          <span>£{subTotal.toFixed(2)}</span>
        </div>

        <div className="flex justify-between text-red-500">
          <span>Savings:</span>
          <span>£{totalSavings.toFixed(2)}</span>
        </div>

        <div className="flex justify-between font-bold text-lg">
          <span>Total Amount:</span>
          <span>£{finalTotal.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
};

export default Basket;
