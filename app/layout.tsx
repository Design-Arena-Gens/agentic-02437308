export const metadata = {
  title: 'Jogerő a szabálysértési tv alapján',
  description: 'Prezentáció a jogerőről a szabálysértési eljárásban',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="hu">
      <body style={{ margin: 0, padding: 0, fontFamily: 'system-ui, -apple-system, sans-serif' }}>
        {children}
      </body>
    </html>
  )
}
