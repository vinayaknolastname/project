const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

export const api = {
  getProducts: (params = '') => request(`/products${params ? `?${params}` : ''}`),
  getProduct: (id) => request(`/products/${id}`),
  addProduct: (body) => request('/products', { method: 'POST', body: JSON.stringify(body) }),
  toggleProductStock: (id) => request(`/products/${id}/stock`, { method: 'PATCH' }),

  getStores: (params = '') => request(`/stores${params ? `?${params}` : ''}`),
  getStore: (id) => request(`/stores/${id}`),
  createStore: (body) => request('/stores', { method: 'POST', body: JSON.stringify(body) }),
  updateStoreStatus: (id, status) =>
    request(`/stores/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }),
  toggleStoreActive: (id) => request(`/stores/${id}/active`, { method: 'PATCH' }),

  getOrders: (params = '') => request(`/orders${params ? `?${params}` : ''}`),
  placeOrder: (body) => request('/orders', { method: 'POST', body: JSON.stringify(body) }),
  updateOrderStatus: (id, status) =>
    request(`/orders/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }),

  getCoupons: () => request('/coupons'),
  getCoupon: (code) => request(`/coupons/${code}`),
  addCoupon: (body) => request('/coupons', { method: 'POST', body: JSON.stringify(body) }),
  deleteCoupon: (code) => request(`/coupons/${code}`, { method: 'DELETE' }),

  getAddresses: (userId = 'user_buyer') => request(`/addresses?userId=${userId}`),
  addAddress: (body) => request('/addresses', { method: 'POST', body: JSON.stringify(body) }),

  getRatings: (params = '') => request(`/ratings${params ? `?${params}` : ''}`),
  addRating: (body) => request('/ratings', { method: 'POST', body: JSON.stringify(body) }),

  getAdminDashboard: () => request('/dashboard/admin'),
  getStoreDashboard: (storeId = 'store_happy') => request(`/dashboard/store?storeId=${storeId}`),
};

export default api;
