import { shop } from '../shop.js'
import Price from './Price.jsx'

// PCの2列の高さがなるべくそろうように、カテゴリを左右に分ける。
// 見出し1つを商品2.3行分として数え、最初のカテゴリは必ず左に置く
const splitColumns = (groups) => {
  const heights = groups.map((g) => g.items.length + 2.3)
  const total = heights.reduce((a, b) => a + b, 0)
  let best = { diff: Infinity, right: 0 }
  for (let right = 2 ** groups.length - 2; right >= 0; right -= 2) {
    const sum = heights.reduce((a, h, i) => (right & (1 << i) ? a + h : a), 0)
    const diff = Math.abs(total - sum * 2)
    if (diff < best.diff - 0.001) best = { diff, right }
  }
  const entries = groups.map((group, order) => ({ group, order }))
  const isRight = ({ order }) => Boolean(best.right & (1 << order))
  return [entries.filter((e) => !isRight(e)), entries.filter(isRight)]
}

const columns = splitColumns(shop.menu)

export default function Menu() {
  return (
    <section className="bg-kinari-deep py-16 md:py-24">
      <div className="wrap">
        <h2 className="text-[1.625rem] md:text-3xl">商品一覧</h2>
        {shop.menuNote && <p className="mt-3">{shop.menuNote}</p>}
        <div className="mt-9 flex flex-col gap-11 md:mt-12 md:grid md:grid-cols-2 md:gap-16">
          {columns.map((column, c) => (
            // スマホでは列をなくし、shop.js に書いた順に並べる
            <div key={c} className="contents md:flex md:flex-col md:gap-11">
              {column.map(({ group, order }) => (
                <div key={group.category} style={{ order }}>
                  <h3 className="border-b border-koge pb-2 text-xl">{group.category}</h3>
                  <ul className="mt-2">
                    {group.items.map((item, i) => (
                      <li key={i} className="flex items-baseline gap-2 py-1.5">
                        <span className="min-w-0">
                          {item.name}
                          {item.unit && <span className="ml-2 inline-block text-[0.9375rem] text-koge-soft">{item.unit}</span>}
                        </span>
                        <span aria-hidden="true" className="min-w-6 flex-1 border-b-2 border-dotted border-[#BBA98C]" />
                        <Price value={item.price} />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
