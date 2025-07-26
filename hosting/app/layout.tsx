import { backendUrl } from './config';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {/* Example of using backendUrl.  You might use it in a component rendered here */}
        {/* <MyComponent backendUrl={backendUrl} /> */}
        {children}
      </body>
    </html>
  );
}