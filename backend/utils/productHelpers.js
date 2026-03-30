export const parseJSONField = (field, fallback) => {
  if (!field) return fallback;

  if (typeof field === "object") return field;

  try {
    return JSON.parse(field);
  } catch (error) {
    return fallback;
  }
};

export const normalizeTags = (tags) => {
  if (!tags) return [];

  if (Array.isArray(tags)) {
    return tags.map((tag) => String(tag).trim()).filter(Boolean);
  }

  if (typeof tags === "string") {
    return tags
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean);
  }

  return [];
};

export const calculateDiscountPercent = (price, salePrice) => {
  if (!price || !salePrice || salePrice >= price) return 0;
  return Math.round(((price - salePrice) / price) * 100);
};