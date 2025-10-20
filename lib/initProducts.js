import { MongoClient } from "mongodb";

async function main() {
  const client = new MongoClient("mongodb://localhost:27017"); // 本地 MongoDB
  try {
    await client.connect();
    const db = client.db("myshop");
    const products = db.collection("products");

    await products.deleteMany({}); // 清空旧数据

    const data = [
      { name: "iPhone 15", price: 999, category: "手机", description: "最新 iPhone 15，支持 5G。", image: "/images/iphone15.jpg" },
      { name: "Samsung Galaxy S23", price: 899, category: "手机", description: "三星旗舰手机，拍照神器。", image: "/images/galaxys23.jpg" },
      { name: "MacBook Pro 16\"", price: 2499, category: "电脑", description: "Apple M2 芯片，轻薄高效。", image: "/images/macbookpro.jpg" },
      { name: "Dell XPS 15", price: 1999, category: "电脑", description: "戴尔高性能笔记本，适合工作和娱乐。", image: "/images/dellxps15.jpg" },
      { name: "AirPods Pro", price: 199, category: "配件", description: "苹果无线降噪耳机。", image: "/images/airpods.jpg" },
      { name: "Sony WH-1000XM5", price: 349, category: "配件", description: "索尼降噪耳机，音质出色。", image: "/images/sonyxm5.jpg" },
      { name: "iPad Pro 12.9", price: 1099, category: "平板", description: "苹果 iPad Pro，大屏设计。", image: "/images/ipadpro.jpg" },
      { name: "PlayStation 5", price: 499, category: "游戏", description: "索尼新一代游戏主机。", image: "/images/ps5.jpg" },
      { name: "Nintendo Switch OLED", price: 349, category: "游戏", description: "任天堂游戏机，家庭娱乐。", image: "/images/switcholed.jpg" },
      // 可继续增加更多产品
    ];

    const result = await products.insertMany(data);
    console.log(`成功插入 ${result.insertedCount} 条商品`);
  } catch (err) {
    console.error("插入失败:", err);
  } finally {
    await client.close();
  }
}

main();