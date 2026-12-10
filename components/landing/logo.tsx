import { AudioLines } from "@/components/landing/icons"

export function Logo({ href = "#top" }: { href?: string }) {
  return (
    <a href={href} className="flex items-center gap-2 font-semibold tracking-tight">
      <span className="grid size-8 place-items-center rounded-xl bg-primary text-primary-foreground">
        <AudioLines className="size-4.5" />
      </span>
      <span className="text-lg">
        Sync<span className="text-primary">Pocket</span>
      </span>
    </a>
  )
}
