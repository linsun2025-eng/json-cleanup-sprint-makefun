// make.fun 參賽入口：把同目錄的 main.mjs 原封不動複製成輸出目錄下的 entry.txt。
import { access, mkdir, readFile, writeFile } from "node:fs/promises";
import { constants } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// 用 import.meta.url 找出這個檔案自己所在的目錄。
const here: string = dirname(fileURLToPath(import.meta.url));
const sourcePath: string = join(here, "main.mjs");

// 先確認來源檔案存在，不存在就丟出清楚的錯誤，不要靜默失敗。
try {
  await access(sourcePath, constants.F_OK);
} catch {
  throw new Error(
    `找不到來源檔案 main.mjs，預期路徑：${sourcePath}。請確認 main.mjs 與 main.ts 放在同一個目錄後再重跑。`,
  );
}

// 以 UTF-8 讀入 main.mjs 的全部內容。
const content: string = await readFile(sourcePath, "utf8");

// 輸出目錄：有設環境變數 MAKEFUN_OUTPUT_DIR 就用它，否則用 /output。
const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR
  ? process.env.MAKEFUN_OUTPUT_DIR
  : "/output";

// 目錄不存在就建立（含上層目錄）。
await mkdir(outputDir, { recursive: true });

// 把內容一字不改寫到 <輸出目錄>/entry.txt。
const destinationPath: string = join(outputDir, "entry.txt");
await writeFile(destinationPath, content, "utf8");

console.log(`已把 main.mjs 的內容寫到：${destinationPath}`);
