import { cn } from "@/lib/utils"

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn("rounded-none bg-[#d9ddd9]", className)}
      {...props}
    />
  )
}

export { Skeleton }
