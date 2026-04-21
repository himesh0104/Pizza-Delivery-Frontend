export function MenuItemSkeleton() {
  return (
    <div className="py-5 md:py-6 border-b border-charcoal/8 animate-pulse">
      <div className="flex items-center justify-between gap-4">
        <div className="flex-1">
          <div className="h-5 w-52 bg-charcoal/10 mb-2" />
          <div className="h-4 w-80 max-w-full bg-charcoal/10" />
        </div>
        <div className="h-5 w-14 bg-charcoal/10" />
      </div>
    </div>
  )
}

export function CartItemSkeleton() {
  return (
    <div className="py-4 border-b border-charcoal/6 animate-pulse">
      <div className="h-4 w-40 bg-charcoal/10 mb-2" />
      <div className="h-3 w-24 bg-charcoal/10 mb-3" />
      <div className="flex justify-between items-center">
        <div className="h-7 w-24 bg-charcoal/10" />
        <div className="h-3 w-12 bg-charcoal/10" />
      </div>
    </div>
  )
}
