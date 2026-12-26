import { shop } from '../shop.js'

export default function Instagram() {
  if (!shop.instagramUrl) return null
  return (
    <section aria-label="Instagram" className="wrap">
      <div className="border-t border-line py-14 md:flex md:items-center md:justify-between md:gap-10 md:py-16">
        <p className="font-maru text-[1.375rem] leading-relaxed font-medium whitespace-pre-line md:text-2xl">
          {shop.instagramText}
        </p>
        <a
          href={shop.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-block border-b-2 border-midori py-2 text-lg font-bold text-midori hover:text-koge md:mt-0"
        >
          {shop.instagramLinkText}
        </a>
      </div>
    </section>
  )
}
