const products = [
  {
    id: "P01",
    name: "Laptio macbook Pro M03",
    price: 2000,
    category: "Laptop",
    inStock: true,
  },
  {
    id: "P02",
    name: "Chuột không dây Logitech",
    price: 45,
    category: "Phụ kiện",
    inStock: true,
  },
  {
    id: "P03",
    name: "Bàn phím có Keychron",
    price: 95,
    category: "Phụ kiện",
    inStock: false,
  },
  {
    id: "P04",
    name: "Màn hình Dell UltraSharp",
    price: 450,
    category: "Màn hình",
    inStock: true,
  },
  {
    id: "P05",
    name: "Tai nghe Sony WH-1000XM5",
    price: 350,
    category: "Phụ Kiện",
    inStock: true,
  },
];

// lọc và sắp xếp danh sách ưu tiên
const locvasapxep = () => {
  return products
    .filter((product) => product.inStock === true)
    .sort((a, b) => b.price - a.price);
};
const inStockProducts = locvasapxep();
console.log("Sản phẩm còn hàng (sắp xếp theo giá giảm dần):", inStockProducts);

// lọc và chỉ có tên
const groupAccessories = () => {
  return products.filter(
    (p) => p.category && p.category.toLowerCase() === "phụ kiện"
  );
};

const accessories = groupAccessories();
const chicoten = () => accessories.map((p) => p.name);

console.log("Sản phẩm thuộc danh mục 'Phụ kiện':", accessories);
console.log("Danh sách tên (chỉ tên):", chicoten());
