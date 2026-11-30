/** English section: marks the page content as English (root <html lang> stays "vi"). */
export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <div lang="en">{children}</div>;
}
