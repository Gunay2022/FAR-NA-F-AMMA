export function requirements(items) {
  const totals = new Map();
  for (const item of items) {
    if (!Number.isInteger(item.quantity) || item.quantity < 1) throw Error('Invalid order quantity.');
    for (const r of item.recipe) {
      const existing = totals.get(r.ingredientId);
      if (existing && existing.unit !== r.unit) throw Error(`Unit mismatch: ${r.name}`);
      if (!Number.isFinite(r.quantity) || r.quantity <= 0) throw Error(`Invalid recipe: ${r.name}`);
      totals.set(r.ingredientId, {...r, quantity: (existing?.quantity || 0) + item.quantity * r.quantity});
    }
  }
  return [...totals.values()];
}
export function planDeduction(items, stockById) {
  return requirements(items).map(r => {
    const s = stockById.get(r.ingredientId);
    if (!s || s.unit !== r.unit || !Number.isFinite(s.quantity) || s.quantity < r.quantity) throw Error(`Insufficient stock: ${r.name} (need ${r.quantity} ${r.unit}; available ${s?.quantity ?? 0} ${r.unit}). Order remains New.`);
    return {...r, remaining: Math.round((s.quantity-r.quantity)*1000)/1000};
  });
}
