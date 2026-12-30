export function revenueScenario(customers: number, monthlyPrice: number) {
  if (!Number.isSafeInteger(customers) || customers < 0 || !Number.isFinite(monthlyPrice) || monthlyPrice < 0) throw new RangeError("Invalid assumptions");
  const monthly = customers * monthlyPrice;
  if (!Number.isFinite(monthly * 12)) throw new RangeError("Revenue overflow");
  return { monthly, annualized: monthly * 12 };
}
export const audiences = ["investor","sales","partner","lender","grant","acquisition"] as const;
export const sections = ["Vision","Problem","Solution","Market","Product demo","Business model","Financial scenario","Evidence","Milestones","Next steps"] as const;
