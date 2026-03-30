export const PRODUCT_CATEGORIES = [
  {
    name: "Electronics",
    subCategories: [
      "Mobiles",
      "Smartphones",
      "Feature Phones",
      "Accessories",
      "Laptops",
      "Desktops",
      "Monitors",
      "Computer Accessories",
      "Televisions",
      "Refrigerators",
      "Washing Machines",
      "Air Conditioners",
      "DSLR",
      "Mirrorless",
      "Camera Accessories",
    ],
  },
  {
    name: "Fashion",
    subCategories: [
      "Men Clothing",
      "Footwear",
      "Watches",
      "Accessories",
      "Women Clothing",
      "Jewelry",
      "Handbags",
      "Kids Clothing",
      "Toys",
    ],
  },
  {
    name: "Home & Furniture",
    subCategories: [
      "Beds",
      "Sofas",
      "Chairs",
      "Tables",
      "Wall Art",
      "Lighting",
      "Clocks",
      "Cookware",
      "Dinner Sets",
      "Kitchen Tools",
    ],
  },
  {
    name: "Beauty & Personal Care",
    subCategories: [
      "Face Makeup",
      "Eye Makeup",
      "Lip Products",
      "Shampoo",
      "Conditioner",
      "Hair Oil",
      "Face Wash",
      "Creams",
      "Sunscreen",
    ],
  },
  {
    name: "Sports & Fitness",
    subCategories: [
      "Dumbbells",
      "Treadmills",
      "Cricket",
      "Football",
      "Yoga Mats",
      "Resistance Bands",
    ],
  },
  {
    name: "Books & Stationery",
    subCategories: [
      "Fiction",
      "Non-Fiction",
      "Educational",
      "Notebooks",
      "Pens",
      "Office Supplies",
    ],
  },
  {
    name: "Toys & Baby Products",
    subCategories: [
      "Educational Toys",
      "Action Figures",
      "Diapers",
      "Baby Food",
      "Baby Clothing",
    ],
  },
  {
    name: "Automotive",
    subCategories: ["Car Accessories", "Bike Accessories", "Spare Parts"],
  },
  {
    name: "Grocery",
    subCategories: ["Rice", "Atta", "Dal", "Chips", "Biscuits", "Tea", "Coffee", "Juice"],
  },
  {
    name: "Pet Supplies",
    subCategories: ["Dog Supplies", "Cat Supplies", "Pet Food"],
  },
];

export const getSubCategoriesByCategory = (categoryName = "") => {
  const category = PRODUCT_CATEGORIES.find((item) => item.name === categoryName);
  return category ? category.subCategories : [];
};

export const isValidCategorySelection = (category, subCategory) => {
  if (!category || !subCategory) return false;
  const subCategories = getSubCategoriesByCategory(category);
  return subCategories.includes(subCategory);
};