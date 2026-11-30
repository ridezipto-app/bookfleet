import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

interface InteractiveHoverButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  dotColor?: string
  revealBg?: string
  revealText?: string
}

export function InteractiveHoverButton({
  children,
  className,
  dotColor = "#000",
  revealBg = "#000",
  revealText = "#fff",
  style,
  ...props
}: InteractiveHoverButtonProps) {
  return (
    <button
      className={cn(
        "group relative w-auto cursor-pointer overflow-hidden rounded-full border p-2 px-6 text-center font-semibold transition-colors",
        className
      )}
      style={
        {
          "--dot-color": dotColor,
          "--reveal-bg": revealBg,
          "--reveal-text": revealText,
          ...style,
        } as React.CSSProperties
      }
      {...props}
    >
      <div className="flex items-center justify-center gap-2">
        <div
          className="h-2 w-2 rounded-full transition-all duration-300 group-hover:scale-[100.8]"
          style={{ backgroundColor: "var(--dot-color)" }}
        />
        <span className="inline-block transition-all duration-300 group-hover:translate-x-12 group-hover:opacity-0">
          {children}
        </span>
      </div>
      <div
        className="absolute top-0 z-10 flex h-full w-full translate-x-12 items-center justify-center gap-2 opacity-0 transition-all duration-300 group-hover:-translate-x-5 group-hover:opacity-100"
        style={{ color: "var(--reveal-text)" }}
      >
        <span>{children}</span>
        <ArrowRight />
      </div>
    </button>
  )
}
