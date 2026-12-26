import { shop } from '../shop.js'

export default function TopBars() {
  const notices = shop.notices.filter((n) => n.text)
  return (
    <>
      {shop.sampleBar && (
        <p className="bg-koge px-4 py-1.5 text-center text-sm leading-normal text-kinari">{shop.sampleBar}</p>
      )}
      {notices.length > 0 && (
        <section aria-label="お知らせ" className="border-b border-line bg-kinari-deep">
          <ul className="wrap space-y-2.5 py-3.5">
            {notices.map((n, i) => (
              <li key={i} className="flex items-start gap-3 leading-relaxed">
                {n.label && (
                  <span className="mt-px shrink-0 rounded-sm bg-midori px-2 py-0.5 text-sm font-bold whitespace-nowrap text-kinari">
                    {n.label}
                  </span>
                )}
                <span className="min-w-0">{n.text}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  )
}
