import { unified } from "@astrojs/markdown-remark";
import { defineConfig } from "astro/config";

const rewriteLegacyImagePaths = () => {
  const visit = (node, callback) => {
    callback(node);

    if (Array.isArray(node.children)) {
      node.children.forEach((child) => visit(child, callback));
    }
  };

  return (tree) => {
    visit(tree, (node) => {
      if (node?.type === "image" && typeof node.url === "string" && node.url.startsWith("images/")) {
        node.url = `/${node.url}`;
      }
    });
  };
};

export default defineConfig({
  site: "https://www.civictechsaitama.com",
  output: "static",
  // Astro 7 の既定（"jsx"）は要素まわりの空白を消し、日付ラベルの間隔が変わるため、6 までの挙動に固定する
  compressHTML: true,
  outDir: "../dist",
  publicDir: "../public",
  markdown: {
    processor: unified({
      remarkPlugins: [rewriteLegacyImagePaths],
    }),
  },
  vite: {
    server: {
      fs: {
        allow: [".."],
      },
    },
  },
});
