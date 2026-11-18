/**
 * Next.js の設定ファイル。
 * このサイトでは特別な設定はいりません（create-next-app が作った初期設定のままです）。
 */
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
