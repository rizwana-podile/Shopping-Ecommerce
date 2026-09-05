import React from 'react';
import { useParams } from 'react-router-dom';
import ProductsPage from './ProductsPage';

const categoryMap = {
  women: "Women's Fashion",
  men: "Men's Fashion",
  kids: "Kids",
  jewellery: "Jewellery",
  earrings: "Earrings",
  shoes: "Shoes",
  bags: "Bags",
  watches: "Watches",
  beauty: "Beauty",
  electronics: "Electronics",
  home: "Home & Living"
};

const CategoryPage = () => {
  const { categorySlug } = useParams();
  const normalizedCategory = categoryMap[categorySlug?.toLowerCase()] || categorySlug;

  return (
    <ProductsPage
      fixedCategory={normalizedCategory}
      pageTitle={`${normalizedCategory} Online Shopping`}
    />
  );
};

export default CategoryPage;
