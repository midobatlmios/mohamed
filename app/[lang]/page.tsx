import { notFound } from "next/navigation"
import { Portfolio } from "@/components/portfolio"
import { isLocale } from "@/lib/i18n"

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  return <Portfolio locale={lang} />
}
