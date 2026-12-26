import { shop } from '../shop.js'
import Price from './Price.jsx'

export default function Menu() {
  return (
    <section className="bg-kinari-deep py-16 md:py-24">
      <div className="wrap">
        <h2 className="text-[1.625rem] md:text-3xl">商品一覧</h2>
        {shop.menuNote && <p className="mt-3">{shop.menuNote}</p>}
        <div className="mt-9 md:mt-12 md:columns-2 md:gap-16">
          {shop.menu.map((group) => (
            <div key={group.category} className="mb-11 break-inside-avoid last:mb-0">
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
      </div>
    </section>
  )
}
