import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';
import { calculateOffers } from './features/offers/offerUtils';

test("cheese offer applied", () => {
  const result = calculateOffers([
    {
      product: { id: "cheese", price: 0.9 },
      quantity: 2,
      totalPrice: 1.8,
    },
  ]);

  expect(result.totalSavings).toBe(0.9);
  expect(result.itemSavings.cheese).toBe(0.9);
});
