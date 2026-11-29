// Exportacion estatica: "npm run build" genera HTML, CSS y JavaScript en la carpeta out/,
// sin servidor de Next.js. BASE_PATH solo se usa para publicar en una subcarpeta (GitHub Pages).
const basePath = process.env.BASE_PATH || "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  ...(basePath ? { basePath } : {}),
};

export default nextConfig;
