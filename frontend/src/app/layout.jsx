import "./globals.css";
export const metadata = {
  title: "FinanceAI • Cash flow",
  description:
    "Track income and expenses, check your budget and review receipt drafts.",
};
export default function Layout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
