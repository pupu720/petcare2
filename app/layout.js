import "./globals.css";

export const metadata = {
  title: "泡泡爪印宠物洗护店",
  description:
    "泡泡爪印宠物洗护店提供猫狗洗护、美容造型、SPA护理、驱虫清洁与预约到店服务。",
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
