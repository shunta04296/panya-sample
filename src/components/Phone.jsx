import { shop } from '../shop.js'

const href = `tel:${shop.phone.replace(/[^0-9+]/g, '')}`

// スマホでは押すと電話がかかるボタン、PCでは番号の表示だけ
export function PhoneButton() {
  return (
    <>
      <a
        href={href}
        className="flex min-h-14 w-full max-w-sm items-center justify-center gap-3 rounded-md bg-midori px-5 py-3 text-kinari active:opacity-85 pc:hidden"
      >
        <span>電話をかける</span>
        <span className="text-lg font-bold whitespace-nowrap">{shop.phone}</span>
      </a>
      <p className="hidden pc:block">
        電話 <span className="ml-2 text-2xl font-bold whitespace-nowrap text-midori">{shop.phone}</span>
      </p>
    </>
  )
}

export function PhoneText() {
  return (
    <>
      <a
        href={href}
        className="inline-block py-1 whitespace-nowrap text-midori underline underline-offset-4 pc:hidden"
      >
        {shop.phone}
      </a>
      <span className="hidden whitespace-nowrap pc:inline">{shop.phone}</span>
    </>
  )
}
