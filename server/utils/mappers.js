function parseImages(images) {
  if (Array.isArray(images)) return images;
  if (typeof images === 'string') {
    try {
      return JSON.parse(images);
    } catch {
      return [images];
    }
  }
  return [];
}

function mapUser(row) {
  if (!row) return null;
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    image: row.image,
  };
}

function mapStore(row, user) {
  if (!row) return null;
  return {
    id: row.id,
    userId: row.user_id,
    name: row.name,
    description: row.description,
    username: row.username,
    address: row.address,
    status: row.status,
    isActive: Boolean(row.is_active),
    logo: row.logo,
    email: row.email,
    contact: row.contact,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    user: user || undefined,
  };
}

function mapProduct(row, store, ratings = []) {
  if (!row) return null;
  return {
    id: row.id,
    name: row.name,
    description: row.description,
    mrp: Number(row.mrp),
    price: Number(row.price),
    images: parseImages(row.images),
    category: row.category,
    storeId: row.store_id,
    inStock: Boolean(row.in_stock),
    store: store || undefined,
    rating: ratings,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function mapAddress(row) {
  if (!row) return null;
  return {
    id: row.id,
    userId: row.user_id,
    name: row.name,
    email: row.email,
    street: row.street,
    city: row.city,
    state: row.state,
    zip: row.zip,
    country: row.country,
    phone: row.phone,
    createdAt: row.created_at,
  };
}

function mapCoupon(row) {
  if (!row) return null;
  return {
    id: row.id,
    code: row.code,
    description: row.description,
    discount: Number(row.discount),
    forNewUser: Boolean(row.for_new_user),
    forMember: Boolean(row.for_member),
    isPublic: Boolean(row.is_public),
    expiresAt: row.expires_at,
    createdAt: row.created_at,
  };
}

function mapRating(row, user, product) {
  if (!row) return null;
  return {
    id: row.id,
    rating: Number(row.rating),
    review: row.review,
    productId: row.product_id,
    orderId: row.order_id,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    user: user || { name: row.user_name, image: row.user_image },
    product: product || (row.product_name
      ? { id: row.product_id, name: row.product_name, category: row.product_category }
      : undefined),
  };
}

module.exports = {
  parseImages,
  mapUser,
  mapStore,
  mapProduct,
  mapAddress,
  mapCoupon,
  mapRating,
};
