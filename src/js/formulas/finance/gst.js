/**
 * GST calculation — exclusive (add) and inclusive (remove).
 */
export function calcGST(amount, rate, mode) {
  let basePrice, gstAmount, totalPrice;

  if (mode === "exclusive") {
    basePrice = amount;
    gstAmount = amount * rate / 100;
    totalPrice = amount + gstAmount;
  } else {
    totalPrice = amount;
    basePrice = amount * 100 / (100 + rate);
    gstAmount = totalPrice - basePrice;
  }

  return {
    basePrice,
    gstAmount,
    totalPrice,
    cgst: gstAmount / 2,
    sgst: gstAmount / 2,
  };
}
