export const calculateOffers = (
    items: {
      product: { id: string; price: number };
      quantity: number;
      totalPrice: number;
    }[]
  ) => {
    const itemSavings: Record<string, number> = {};
    let totalSavings = 0;
  
    // Cheese: Buy 1 get 1 free
    const cheese = items.find(i => i.product.id === "cheese");
    if (cheese) {
      const free = Math.floor(cheese.quantity / 2);
      const saving = free * cheese.product.price;
      itemSavings.cheese = saving;
      totalSavings += saving;
    }
  
    // Soup + Bread: Bread half price
    const soup = items.find(i => i.product.id === "soup");
    const bread = items.find(i => i.product.id === "bread");
    if (soup && bread) {
      const discountCount = Math.min(soup.quantity, bread.quantity);
      const saving = discountCount * bread.product.price * 0.5;
      itemSavings.bread = (itemSavings.bread ?? 0) + saving;
      totalSavings += saving;
    }
  
    // Butter: 1/3 off
    const butter = items.find(i => i.product.id === "butter");
    if (butter) {
      const saving = butter.quantity * butter.product.price / 3;
      itemSavings.butter = saving;
      totalSavings += saving;
    }
  
    return { totalSavings, itemSavings };
  };
  