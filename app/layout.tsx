/**
 * すべてのページに共通する「外わく」。
 * <html> や <body>、ページのタイトル(ブラウザのタブに出る文字)をここで決めます。
 *
 * CSS は次の順番で読み込みます(後のものが優先):
 *   1. styles/tokens.css      … キットの部品の標準の見た目
 *   2. app/globals.css        … このサイトの色・フォント・全体の設定
 *   3. styles/theme-pixel.css … キットの部品をドット絵風にする上書き
 */
import type { Metadata } from "next";
import "@/styles/tokens.css";
import "./globals.css";
import "@/styles/theme-pixel.css";
import SkipLink from "@/components/kit/layout/SkipLink";

export const metadata: Metadata = {
  title: "トイレは、ひとつだけ。",
  description: "車いすで暮らす大学生・ユナの、トイレをめぐる小さな冒険の物語。",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ja">
      <body>
        <SkipLink />
        {children}
      </body>
    </html>
  );
}
