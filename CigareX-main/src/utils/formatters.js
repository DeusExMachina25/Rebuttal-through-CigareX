import { CITY_CONFIG } from "../data/constants";

export const getDisplayCost = (amount, cityMode) => {
  const city = CITY_CONFIG[cityMode];
  return amount * city.costMultiplier;
};

export const formatCurrency = (amount, cityMode, options = {}) => {
  const city = CITY_CONFIG[cityMode];
  const value = getDisplayCost(amount, cityMode);
  return new Intl.NumberFormat(cityMode === "hyderabad" ? "en-IN" : "en-BE", {
    style: "currency",
    currency: city.currency,
    maximumFractionDigits: options.maximumFractionDigits ?? 1,
    minimumFractionDigits: options.minimumFractionDigits ?? 0,
  }).format(value);
};

export const formatCostPerUnit = (amount, cityMode) =>
  formatCurrency(amount, cityMode, {
    maximumFractionDigits: cityMode === "hyderabad" ? 2 : 2,
    minimumFractionDigits: cityMode === "hyderabad" ? 2 : 2,
  });
