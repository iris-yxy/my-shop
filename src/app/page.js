// /src/app/page.js 首页
import Header from "./components/Header";
import ClientApp from "./components/ClientApp";


export const revalidate = 0; // 每次请求都重新获取数据


export default async function HomePage({ searchParams }) {
  try {
    const res = await fetch("http://localhost:3000/api/products");
    const data = await res.json();
    const products = Array.isArray(data.products) ? data.products : [];

    return (
      <div>
        <Header />
        <ClientApp initialProducts={products} />
      </div>
    );
  } catch (err) {
    console.error("加载商品失败:", err);
    return <div>加载商品失败，请稍后重试</div>;
  }
}

//CSR
/*export default function HomePage() {
  // 购物车数量
  const [cartCount, setCartCount] = useState(0);
  // 购物车总价
  const [cartTotal, setCartTotal] = useState(0);
  const [products, setProducts] = useState([]); // 初始空数组
  const [loading,setLoading] = useState(true);
  const [error,setError] = useState(null);
  useEffect(() => {
  setLoading(true);   // 请求开始 → loading = true
  setError(null);     // 清空上次错误

  fetch("/api/products")
    .then(res => {
      if (!res.ok)  throw new Error("HTTP 错误: " + res.status);
      return res.json(); // 解析 JSON
    })
    .then(data => {
      setProducts(data);   // 保存数据到 state
      setLoading(false);   // 数据拿到 → loading = false
    })
    .catch(err => {
      console.error("获取数据失败:", err);
      setError(err.message || "获取数据失败"); // 保存错误信息
      setLoading(false);   // 出错也结束 loading
    });
    }, []);

  // 点击加入购物车
  function addToCart(productPrice) {
    setCartCount(cartCount + 1);
    setCartTotal(cartTotal + productPrice);
  }
  function clearCart()
  {
    setCartCount(0);
    setCartTotal(0);
  }
  if (loading) {
    return <div>加载中...</div>;
  }

  if (error) {
    return <div style={{ color: "red" }}>加载失败：{error}</div>;
  }

  return (
    <div>
      <Header cartCount={cartCount} cartTotal={cartTotal} onClearCart={clearCart}/>
      <ProductList products={products} addToCart={addToCart} />
    </div>
  );
}*/