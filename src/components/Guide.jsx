import { shop } from '../shop.js'
import { PhoneButton } from './Phone.jsx'

export default function Guide() {
  return (
    <section className="wrap py-16 md:grid md:grid-cols-[14rem_minmax(0,1fr)] md:gap-10 md:py-24">
      <h2 className="text-[1.625rem] md:text-3xl">ご利用案内</h2>
      <dl className="mt-6 border-t border-line md:mt-0">
        {shop.guide.map((row) => (
          <div key={row.title} className="border-b border-line py-6 md:grid md:grid-cols-[9rem_minmax(0,1fr)] md:gap-6">
            <dt className="font-maru text-lg font-medium">{row.title}</dt>
            <dd className="mt-1.5 md:mt-0">
              <p>{row.text}</p>
              {row.showPhone && (
                <div className="mt-4">
                  <PhoneButton />
                </div>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
