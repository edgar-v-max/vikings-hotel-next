import '../styles/style.css';

export const metadata = {
  title: 'The Vikings Hotel',
  description: 'Luxury rooms, fine dining, and exceptional service.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
