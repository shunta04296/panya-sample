// 写真。src が空のときは、色のついた仮枠に「Photo」と表示する
export default function Photo({ src, alt, tone = 'bg-komugi', className = '' }) {
  if (src) {
    return <img src={src} alt={alt} className={`block w-full object-cover ${className}`} />
  }
  return (
    <div
      role="img"
      aria-label={`${alt}（写真は準備中）`}
      className={`flex w-full items-center justify-center ${tone} ${className}`}
    >
      <span className="font-maru text-base font-medium text-koge-soft">Photo</span>
    </div>
  )
}
