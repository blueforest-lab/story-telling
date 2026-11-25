/**
 * すべてのページに共通する「外わく」。
 * <html> や <body>、ページのタイトル（ブラウザのタブに出る文字）をここで決めます。
 */
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "トイレは、ひとつだけ。",
  description: "車いすで暮らす大学生・ユナの、トイレをめぐる小さな冒険の物語。",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
