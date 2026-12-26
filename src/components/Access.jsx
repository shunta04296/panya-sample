import { shop } from '../shop.js'
import { PhoneText } from './Phone.jsx'

const MapFrame = () =>
  shop.mapUrl ? (
    <iframe
      src={shop.mapUrl}
      title={`${shop.name}の地図`}
      loading="lazy"
      className="block aspect-square w-full border-0 md:aspect-[3/2]"
    />
  ) : (
    <div
      role="img"
      aria-label="地図（準備中）"
      className="relative aspect-square w-full overflow-hidden bg-wakaba md:aspect-[3/2]"
    >
      <svg aria-hidden="true" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
        <g fill="none" stroke="#FAF6EC">
          <path d="M-10 290 C150 270 330 300 610 250" strokeWidth="26" />
          <path d="M210 -10 C220 120 200 260 230 410" strokeWidth="16" />
          <path d="M420 -10 C410 90 430 180 425 270" strokeWidth="12" />
          <path d="M214 130 C300 120 360 130 420 125" strokeWidth="12" />
        </g>
        <circle cx="300" cy="235" r="11" fill="#47624A" />
      </svg>
      <span className="absolute inset-x-0 top-[66%] text-center font-maru font-medium md:top-[64%]">
        <span className="bg-wakaba px-2">地図</span>
      </span>
    </div>
  )

export default function Access() {
  const rows = [
    ['住所', shop.address],
    ['駐車場', shop.parking],
    ['電話', <PhoneText />],
  ]
  return (
    <section className="wrap pb-16 md:pb-24">
      <div className="grid gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] md:gap-14">
        <div>
          <h2 className="text-[1.625rem] md:text-3xl">アクセス</h2>
          {shop.accessNote && <p className="mt-3">{shop.accessNote}</p>}
          <dl className="mt-5 space-y-2">
            {rows.map(([label, value]) => (
              <div key={label} className="flex items-baseline gap-4">
                <dt className="w-14 shrink-0 font-bold">{label}</dt>
                <dd className="min-w-0">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <MapFrame />
      </div>
    </section>
  )
}
