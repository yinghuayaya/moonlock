export const names = {
  S: "起点",
  ".": "地面",
  "#": "石墙",
  K: "钥匙",
  D: "锁门",
  C: "宝箱",
  B: "补给箱",
  E: "出口",
};
const cache = new Map();
export function sprite(tile) {
  if (cache.has(tile)) return cache.get(tile);
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 16;
  const c = canvas.getContext("2d");
  const rect = (x, y, w, h, color) => {
    c.fillStyle = color;
    c.fillRect(x, y, w, h);
  };
  const edge = "#172522",
    gold = "#ffc56a",
    light = "#fff2ae",
    green = "#b4ec99",
    red = "#f89061";
  if (tile === "#") {
    rect(0, 0, 16, 16, "#1b302e");
    for (const [x, y, w] of [
      [0, 0, 9],
      [10, 0, 6],
      [0, 6, 4],
      [5, 6, 11],
      [0, 12, 9],
      [10, 12, 6],
    ]) {
      rect(x, y, w, 5, "#526964");
      rect(x, y, w, 1, "#688178");
      rect(x, y + 3, w, 2, "#415953");
    }
  } else if (tile === "S") {
    rect(4, 3, 8, 10, edge);
    rect(3, 6, 10, 5, edge);
    rect(5, 2, 6, 2, green);
    rect(4, 4, 8, 3, "#79b781");
    rect(5, 6, 7, 4, "#f2d3a1");
    rect(10, 6, 1, 2, edge);
    rect(4, 10, 7, 3, "#60a888");
    rect(3, 10, 3, 2, green);
    rect(5, 13, 2, 2, edge);
    rect(10, 13, 2, 2, edge);
  } else if (tile === "K") {
    rect(2, 3, 6, 1, edge);
    rect(1, 4, 8, 6, edge);
    rect(2, 4, 6, 5, gold);
    rect(3, 5, 3, 2, edge);
    rect(7, 7, 3, 3, gold);
    rect(9, 9, 3, 3, gold);
    rect(11, 11, 3, 3, gold);
    rect(12, 9, 2, 2, light);
    rect(2, 4, 5, 1, light);
  } else if (tile === "D") {
    rect(3, 2, 10, 13, edge);
    rect(4, 2, 8, 1, gold);
    rect(4, 3, 8, 11, "#ac7645");
    rect(5, 4, 1, 9, "#d79b56");
    rect(9, 4, 1, 9, "#815437");
    rect(4, 7, 8, 3, gold);
    rect(8, 8, 1, 2, edge);
  } else if (tile === "C" || tile === "B") {
    const cl = tile === "B" ? green : red;
    rect(2, 5, 12, 8, edge);
    rect(3, 4, 10, 1, edge);
    rect(3, 5, 10, 3, cl);
    rect(3, 9, 10, 3, "#99663c");
    rect(4, 5, 1, 7, gold);
    rect(11, 5, 1, 7, gold);
    rect(7, 8, 2, 3, light);
    if (tile === "B") {
      rect(7, 3, 2, 4, green);
      rect(6, 4, 4, 2, green);
    }
  } else if (tile === "E") {
    rect(3, 2, 10, 12, edge);
    rect(4, 3, 8, 10, "#508b75");
    rect(5, 4, 6, 8, "#25483c");
    rect(6, 6, 3, 1, green);
    rect(8, 7, 2, 1, green);
    rect(6, 8, 5, 1, green);
    rect(8, 9, 2, 1, green);
    rect(7, 10, 2, 1, green);
    rect(2, 13, 12, 1, green);
  } else {
    rect(4, 10, 2, 1, "#698478");
    rect(10, 6, 1, 1, "#698478");
  }
  const url = 'url("' + canvas.toDataURL() + '")';
  cache.set(tile, url);
  return url;
}
