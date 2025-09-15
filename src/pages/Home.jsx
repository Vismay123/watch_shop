import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";

// ✅ Import images from assets
import RolexExplorer from "../assets/RolexExplorer.png";
import OmegaSpeedmaster from "../assets/OmegaSpeedmaster.png";
import SeikoPresage from "../assets/SeikoPresage.png";

// ✅ Define demo products with imported images
const demoProducts = [
  { id: "1", name: "Rolex Explorer", price: 2500, image: RolexExplorer },
  { id: "2", name: "Omega Speedmaster", price: 3000, image: OmegaSpeedmaster },
  { id: "3", name: "Seiko Presage", price: 500, image: SeikoPresage },
];

export default function Home() {
  const [products, setProducts] = useState(demoProducts); // Use demoProducts directly
  const [filtered, setFiltered] = useState(demoProducts);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");
  const navigate = useNavigate();

  // ✅ Filtering + sorting
  useEffect(() => {
    let data = [...products];
    if (search) {
      data = data.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase())
      );
    }
    if (sort === "priceLow") data.sort((a, b) => a.price - b.price);
    if (sort === "priceHigh") data.sort((a, b) => b.price - a.price);
    if (sort === "name") data.sort((a, b) => a.name.localeCompare(b.name));
    setFiltered(data);
  }, [search, sort, products]);

  // ✅ Add to cart
  const addToCart = (product) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    toast.success(`${product.name} added to cart!`);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <Toaster position="top-center" />

      {/* 🔍 Search + Sort */}
      <div className="flex justify-between items-center px-8 py-4">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded-lg px-3 py-2 w-1/2"
        />
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="border rounded-lg px-3 py-2"
        >
          <option value="default">Default</option>
          <option value="priceLow">Price: Low → High</option>
          <option value="priceHigh">Price: High → Low</option>
          <option value="name">Name</option>
        </select>
      </div>

      {/* 🛍 Product Grid */}
      <main className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-8 flex-grow">
        {filtered.length === 0 ? (
          <p className="col-span-full text-center text-gray-500 text-lg">
            No products found
          </p>
        ) : (
          filtered.map((p) => (
            <div
              key={p.id}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition flex flex-col"
            >
              <img
                src={p.image}
                alt={p.name}
                className="w-full h-56 object-contain"
              />
              <div className="p-4 flex-grow">
                <h2 className="text-lg font-semibold truncate">{p.name}</h2>
                <p className="text-gray-700 font-medium mt-1">${p.price}</p>
              </div>
              <div className="p-4 flex gap-2">
                <button
                  onClick={() => addToCart(p)}
                  className="bg-green-500 text-white px-4 py-2 rounded-lg flex-1"
                >
                  Add to Cart
                </button>
                <button
                  onClick={() => navigate("/checkout", { state: { cart: [p] } })}
                  className="bg-amber-500 text-white px-4 py-2 rounded-lg flex-1"
                >
                  Buy Now
                </button>
              </div>
            </div>
          ))
        )}
      </main>
    </div>
  );
}
