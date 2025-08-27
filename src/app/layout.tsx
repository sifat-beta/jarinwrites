import "@/styles/globals.css"
import { ReactNode } from "react"

export const metadata = {
  title: "jarinwrites",
  description: "Words that rank, stories that convert."
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        {process.env.GA_MEASUREMENT_ID && (
          <>
            <script async src={`https://www.googletagmanager.com/gtag/js?id=${process.env.GA_MEASUREMENT_ID}`}></script>
            <script id="ga-setup" dangerouslySetInnerHTML={{__html: `
              window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${process.env.GA_MEASUREMENT_ID}');
            `}} />
          </>
        )}
        {children}
      </body>
    </html>
  )
}
