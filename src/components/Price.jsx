export default function Price({ value }) {
  return (
    <span className="whitespace-nowrap">
      <span className="text-lg font-bold tabular-nums">{value.toLocaleString('ja-JP')}</span>円
    </span>
  )
}
