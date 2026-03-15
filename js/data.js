// 大学城美食地图 - 模拟数据（3–5 所高校联盟）
window.CAMPUS_FOOD_DATA = {
  schools: [
    { id: "A", name: "A 校", x: 18, y: 22 },
    { id: "B", name: "B 校", x: 52, y: 25 },
    { id: "C", name: "C 校", x: 82, y: 45 },
    { id: "D", name: "D 校", x: 25, y: 65 },
  ],
  restaurants: [
    { id: 1, name: "川味小馆", school: "A", cuisine: "川菜", priceLevel: 2, priceYuan: 42, score: 4.5, recommendCount: 128, x: 22, y: 18, icon: "🌶️", verdict: "安利", reviews: [{ verdict: "安利", author: "A校·小明", text: "口水鸡和担担面绝了，人均 40 吃饱。" }, { verdict: "安利", author: "A校·小红", text: "辣度可以选，不能吃辣也能来。" }] },
    { id: 2, name: "学友茶餐厅", school: "A", cuisine: "粤菜", priceLevel: 2, priceYuan: 38, score: 4.2, recommendCount: 96, x: 28, y: 28, icon: "🍳", verdict: "安利", reviews: [{ verdict: "安利", author: "A校·阿杰", text: "煲仔饭和奶茶都很正，适合小组讨论完来吃。" }, { verdict: "拔草", author: "A校·路人", text: "饭点排队久，建议错峰。" }] },
    { id: 3, name: "东门牛肉面", school: "A", cuisine: "面食", priceLevel: 1, priceYuan: 22, score: 4.8, recommendCount: 203, x: 12, y: 30, icon: "🍜", verdict: "安利", reviews: [{ verdict: "安利", author: "A校·面食党", text: "汤头浓，加一份牛肉很划算。" }] },
    { id: 4, name: "麦记简餐", school: "A", cuisine: "快餐", priceLevel: 1, priceYuan: 28, score: 3.2, recommendCount: 31, x: 15, y: 15, icon: "🍔", verdict: "拔草", reviews: [{ verdict: "拔草", author: "A校·某同学", text: "就是普通快餐，不如去食堂。" }] },
    { id: 5, name: "蜜雪冰城", school: "A", cuisine: "奶茶", priceLevel: 1, priceYuan: 12, score: 4.6, recommendCount: 520, x: 20, y: 35, icon: "🧋", verdict: "安利", reviews: [{ verdict: "安利", author: "A校·奶茶精", text: "性价比之王，夏天必买。" }] },
    { id: 6, name: "B 校后街烤鱼", school: "B", cuisine: "川菜", priceLevel: 3, priceYuan: 65, score: 4.5, recommendCount: 187, x: 48, y: 20, icon: "🐟", verdict: "安利", reviews: [{ verdict: "安利", author: "B校·烤鱼爱好者", text: "宿舍聚餐常来，蒜香和麻辣都好吃。" }] },
    { id: 7, name: "螺蛳粉先生", school: "B", cuisine: "面食", priceLevel: 1, priceYuan: 18, score: 4.3, recommendCount: 412, x: 55, y: 30, icon: "🍜", verdict: "安利", reviews: [{ verdict: "安利", author: "B校·螺蛳粉党", text: "味道正，加炸蛋 yyds。" }, { verdict: "拔草", author: "B校·不吃辣", text: "味道大，衣服会沾味。" }] },
    { id: 8, name: "C 区咖啡轻食", school: "C", cuisine: "快餐", priceLevel: 2, priceYuan: 45, score: 4.4, recommendCount: 88, x: 78, y: 42, icon: "☕", verdict: "安利", reviews: [{ verdict: "安利", author: "C校·自习人", text: "环境安静，适合写论文加吃饭。" }] },
    { id: 9, name: "粤式烧腊", school: "C", cuisine: "粤菜", priceLevel: 2, priceYuan: 48, score: 4.7, recommendCount: 156, x: 86, y: 50, icon: "🥢", verdict: "安利", reviews: [{ verdict: "安利", author: "C校·烧腊控", text: "叉烧和烧鸭都很入味，分量足。" }] },
    { id: 10, name: "D 校小吃街炸鸡", school: "D", cuisine: "快餐", priceLevel: 1, priceYuan: 25, score: 3.5, recommendCount: 44, x: 20, y: 60, icon: "🍗", verdict: "拔草", reviews: [{ verdict: "拔草", author: "D校·减肥人", text: "油大，偶尔解馋可以。" }] },
    { id: 11, name: "深夜食堂", school: "D", cuisine: "面食", priceLevel: 2, priceYuan: 35, score: 4.6, recommendCount: 269, x: 32, y: 70, icon: "🍜", verdict: "安利", reviews: [{ verdict: "安利", author: "D校·夜猫", text: "开到很晚，复习完来一碗很治愈。" }] },
  ],
};

// 价格档位文案
function getPriceLabel(level) {
  if (level === 1) return "￥30 以下";
  if (level === 2) return "￥30–50";
  return "￥50+";
}
