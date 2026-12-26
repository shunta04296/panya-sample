import { shop } from '../shop.js'

export default function Days() {
  const memos = shop.memos.filter((m) => m.text)
  return (
    <section className="wrap pb-16 md:pb-24">
      <h2 className="text-[1.625rem] md:text-3xl">営業日</h2>
      <p className="mt-3 text-lg font-bold text-midori">{shop.closedDays}</p>
      <div className="mt-5 grid gap-10 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:items-start md:gap-14">
        <div>
          <table className="w-full border-collapse border-t border-line text-left">
            <thead className="sr-only">
              <tr>
                <th scope="col">曜日</th>
                <th scope="col">営業時間</th>
              </tr>
            </thead>
            <tbody>
              {shop.week.map((d) => (
                <tr key={d.day} className={`border-b border-line ${d.closed ? 'bg-kinari-deep text-midori' : ''}`}>
                  <th scope="row" className="w-20 py-2.5 pl-4 font-bold">{d.day}</th>
                  <td className={`py-2.5 pr-4 tabular-nums ${d.closed ? 'font-bold' : ''}`}>
                    {d.closed ? '定休日' : d.hours || shop.openHours}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {shop.openHoursNote && <p className="mt-3">{shop.openHoursNote}</p>}
        </div>
        {memos.length > 0 && (
          <aside aria-label="お休みのメモ" className="border-2 border-koge bg-kami px-6 py-6 md:px-8 md:py-8">
            <div className="space-y-6">
              {memos.map((m, i) => (
                <div key={i}>
                  {m.title && <h3 className="text-lg">{m.title}</h3>}
                  <p className="mt-1.5 whitespace-pre-line">{m.text}</p>
                </div>
              ))}
            </div>
          </aside>
        )}
      </div>
    </section>
  )
}
