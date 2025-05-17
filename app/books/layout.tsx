import type { ReactNode } from "react"
import ConnectedLayout from "@/components/connected-layout"
import "@/app/books/styles.css"

export default function EnglishBooksLayout({ children }: { children: ReactNode }) {
  return <ConnectedLayout>{children}</ConnectedLayout>
}
