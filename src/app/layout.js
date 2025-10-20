import "./globals.css";
import { CartProvider } from "./context/CartContext";

export const metadata = {
  title: "My Shop",
  description: "示例电商网站",
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh">
      <body>
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}