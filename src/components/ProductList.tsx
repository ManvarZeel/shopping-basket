import { useAppDispatch, useAppSelector } from "../app/hooks";
import { addItem } from "../features/grocery/grocerySlice";

export const ProductList = () => {
    const products = useAppSelector(s => s.products);
    const dispatch = useAppDispatch();
  
    return (
      <div className="space-y-2">
        {products.map(p => (
          <div key={p.id} className="flex justify-between">
            <span>{p.name}</span>
            <div className="flex space-x-2 justify-center ">
            <span>£{p.price}</span>
            <button onClick={() => dispatch(addItem(p.id))}
              className="bg-blue-500 text-white px-2 rounded">
              Add
            </button>
            </div>
          </div>
        ))}
      </div>
    );
  };
  