import "./globals.css";
export const metadata = {
  title: "FinanceHub | Personal & business finance",
  description:
    "Keep household and business ledgers separate and track cash flow against budgets.",
};
export default function Layout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
