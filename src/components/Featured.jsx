import { shop } from '../shop.js'
import Photo from './Photo.jsx'
import Price from './Price.jsx'

const featured = shop.menu
  .flatMap((group) => group.items)
  .filter((item) => item.featured)
  .sort((a, b) => a.featured - b.featured)
  .slice(0, 3)

const Text = ({ item, large }) => (
  <>
    <h3 className={large ? 'text-2xl md:text-[1.75rem]' : 'text-xl'}>{item.name}</h3>
    <p className="mt-1">
      {item.unit && <span className="mr-2">{item.unit}</span>}
      <Price value={item.price} />
    </p>
    <p className={`mt-2 ${large ? 'max-w-lg' : 'leading-[1.75]'}`}>{item.description}</p>
  </>
)

export default function Featured() {
  const [first, ...rest] = featured
  if (!first) return null
  return (
    <section className="wrap py-16 md:py-24">
      <h2 className="text-[1.625rem] md:text-3xl">看板商品</h2>
      <div className="mt-7 grid gap-12 md:mt-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,6fr)] lg:gap-14">
        <article>
          <Photo src={first.photo} alt={first.name} tone="bg-kogashi" className="aspect-[4/3]" />
          <div className="mt-5">
            <Text item={first} large />
          </div>
        </article>
        <div className="space-y-10 lg:space-y-14 lg:pt-20">
          {rest.map((item, i) => (
            <article
              key={item.name}
              className={`flex items-center gap-5 md:gap-7 ${i % 2 ? 'flex-row-reverse' : ''}`}
            >
              <div className="w-[36%] shrink-0 md:w-[42%]">
                <Photo
                  src={item.photo}
                  alt={item.name}
                  tone={i % 2 ? 'bg-komugi' : 'bg-bata'}
                  className={i % 2 ? 'aspect-[4/5]' : 'aspect-square'}
                />
              </div>
              <div className="min-w-0 flex-1">
                <Text item={item} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
