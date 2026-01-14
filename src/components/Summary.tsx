import { useAppSelector } from "../app/hooks";
import { calculateOffers } from "../features/offers/offerUtils";

const Summary = () => {
  const grocery = useAppSelector(s => s.grocery);
  const products = useAppSelector(s => s.products);

  const items = grocery.map(b => ({
    product: products.find(p => p.id === b.productId)!,
    quantity: b.quantity,
    totalPrice: products.find(p => p.id === b.productId)!.price * b.quantity,
  }));

  const subtotal = items.reduce(
    (sum, item) => sum + item.totalPrice,
    0
  );

  const { totalSavings, itemSavings } = calculateOffers(items);

  return (
    <div className="p-4 bg-white rounded shadow">
      <p>Subtotal: £{subtotal.toFixed(2)}</p>

      {/* Savings breakdown */}
      {Object.entries(itemSavings).map(([productId, saving]) => (
        saving > 0 && (
          <p key={productId} className="text-red-500 text-sm">
            {productId} savings: £{saving.toFixed(2)}
          </p>
        )
      ))}

      <p className="font-bold mt-2">
        Total: £{(subtotal - totalSavings).toFixed(2)}
      </p>
    </div>
  );
};

export default Summary;
