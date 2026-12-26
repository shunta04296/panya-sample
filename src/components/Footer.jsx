import { shop } from '../shop.js'
import { PhoneText } from './Phone.jsx'

export default function Footer() {
  return (
    <footer className="bg-kinari-deep py-12 md:py-14">
      <div className="wrap">
        <div className="md:flex md:items-start md:justify-between md:gap-10">
          <p className="font-maru text-xl font-medium [word-break:keep-all]">{shop.name}</p>
          <div className="mt-4 md:mt-0">
            <p>{shop.address}</p>
            <p>電話 <PhoneText /></p>
            <p className="mt-2">
              {shop.openDays} {shop.openHours}
              {shop.openHoursNote && <span className="inline-block">（{shop.openHoursNote}）</span>}
            </p>
            <p>{shop.closedDays}</p>
          </div>
        </div>
        {shop.sampleNote && (
          <p className="mt-9 border-t border-line pt-5 text-sm leading-relaxed text-koge-soft">{shop.sampleNote}</p>
        )}
      </div>
    </footer>
  )
}
