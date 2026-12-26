import { shop } from '../shop.js'
import Photo from './Photo.jsx'

// スマホは写真が上。PCは文字が左、写真は右端いっぱいまで
// 左の余白の 11/5 は、列の比率 5:6 から画面全体の幅を求めるための値
export default function Hero() {
  return (
    <header className="flex flex-col-reverse md:grid md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:items-stretch">
      <div className="px-5 pt-7 pb-4 md:flex md:flex-col md:justify-center md:py-16 md:pr-10 md:pl-[max(2.5rem,calc((100%*11/5-68rem)/2+2.5rem))]">
        <h1 className="text-[2.125rem] [word-break:keep-all] lg:text-[2.75rem]">{shop.name}</h1>
        <p className="mt-4 font-maru text-xl leading-relaxed font-medium whitespace-pre-line lg:text-2xl">
          {shop.catchcopy}
        </p>
        <p className="mt-5 max-w-md">{shop.introduction}</p>
        <div className="mt-7 border-l-4 border-midori pl-4">
          <p className="text-xl leading-normal font-bold">
            <span className="mr-3 inline-block">{shop.openDays}</span>
            <span className="inline-block">{shop.openHours}</span>
          </p>
          <p className="mt-1">
            {[shop.openHoursNote, shop.closedDays].filter(Boolean).map((t) => (
              <span key={t} className="mr-4 inline-block">{t}</span>
            ))}
          </p>
        </div>
      </div>
      <Photo
        src={shop.heroPhoto}
        alt={shop.heroPhotoAlt}
        tone="bg-kogashi"
        className="aspect-[8/5] md:aspect-auto md:h-full md:min-h-[34rem]"
      />
    </header>
  )
}
