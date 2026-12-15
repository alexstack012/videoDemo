window.dataLayer ??= [];
let history = [];
try {
  const saved = JSON.parse(sessionStorage.getItem("fieldwork-events"));
  if (Array.isArray(saved)) history = saved;
} catch {}
export function track(event, parameters = {}) {
  const payload = { event, ...parameters };
  if (parameters.ecommerce) window.dataLayer.push({ ecommerce: null });
  window.dataLayer.push(payload);
  history = [
    ...history.slice(-199),
    { time: new Date().toISOString(), payload },
  ];
  try {
    sessionStorage.setItem("fieldwork-events", JSON.stringify(history));
  } catch {}
  if (import.meta.env.DEV) console.debug("Fieldwork analytics", payload);
}
export const eventHistory = () => history;
export const item = (p, quantity = 1) => ({
  item_id: p.id,
  item_name: p.product,
  item_category: p.name,
  price: p.price,
  quantity,
});
export function commerce(event, items, extra = {}) {
  track(event, { ecommerce: { items, ...extra } });
}
export function cartEvent(event, items) {
  commerce(event, items, {
    currency: "USD",
    value: items.reduce((n, p) => n + p.price * p.quantity, 0),
  });
}
