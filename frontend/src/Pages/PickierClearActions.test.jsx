import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { StoreContext } from "../Context/shop-context";
import Basket from "./Basket/basket";
import ComparisonTable from "../Components/ComparisonTable";
import BasketAddedToast from "../Components/BasketAddedToast";

jest.mock("../Components/DishCustomisationModal", () => () => null);

const dishes = [
  { itemID: 1, itemName: "Margherita Pizza", restaurantName: "Pizza Express", restaurantID: 1, price: 7.5, ingredients: "Flour, Mozzarella" },
  { itemID: 2, itemName: "Cheese Burger", restaurantName: "Burger & Co", restaurantID: 2, price: 8.5, ingredients: "Beef, Cheese" },
];
function withContext(ui, value) {
  return render(<StoreContext.Provider value={value}><MemoryRouter>{ui}</MemoryRouter></StoreContext.Provider>);
}

test("clear basket asks for confirmation and does not clear on cancel", () => {
  const clearBasket = jest.fn();
  withContext(<Basket />, { basketItems: { 1: 1 }, demoCustomLines: {}, foodList: dishes, clearBasket });
  fireEvent.click(screen.getByRole("button", { name: /clear basket/i }));
  expect(screen.getByRole("alertdialog")).toHaveTextContent("Clear your basket?");
  fireEvent.click(screen.getByRole("button", { name: /keep my basket/i }));
  expect(clearBasket).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button", { name: /clear basket/i }));
  fireEvent.click(screen.getByRole("button", { name: /yes, clear basket/i }));
  expect(clearBasket).toHaveBeenCalledTimes(1);
});

test("clear showdown action only invokes comparison-clear callback", () => {
  const onClearShowdown = jest.fn();
  const addToBasket = jest.fn();
  withContext(<ComparisonTable items={dishes} onClearShowdown={onClearShowdown} />, { addToBasket, showBasketToast: jest.fn() });
  fireEvent.click(screen.getByRole("button", { name: /clear showdown/i }));
  expect(onClearShowdown).toHaveBeenCalledTimes(1);
  expect(addToBasket).not.toHaveBeenCalled();
});

test("food-focused notification retains View basket and dismiss", () => {
  const clearBasketToast = jest.fn();
  withContext(<BasketAddedToast />, { basketToast: { name: "Margherita Pizza", quantity: 1, price: 7.5 }, clearBasketToast });
  expect(screen.getByText("Added to basket")).toBeInTheDocument();
  expect(screen.getByText("Margherita Pizza")).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /view basket/i })).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: /dismiss notification/i }));
  expect(clearBasketToast).toHaveBeenCalledTimes(1);
});
