import { cn } from "cn"
import { PageContainer } from "@/components/page-container"
import { Heading, type HeadingProps } from "@/components/ui/heading"
import { Text } from "@/components/ui/text"
import { FadeIn } from "@/components/fade-in"

export function Header({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div className={cn("border-page", className)}>
      <PageContainer>
        <div className="pt-32 pb-12 lg:border-x lg:px-6 lg:pt-56">
          <FadeIn>{props.children}</FadeIn>
        </div>
      </PageContainer>
    </div>
  )
}

export function HeaderInner({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("max-w-xl sm:mx-0", className)} {...props} />
}

export function HeaderTitle({ className, ...props }: Omit<HeadingProps, "level">) {
  return (
    <Heading
      level={1}
      className={cn(
        "font-medium sm:[&_br]:block [&_br]:hidden text-3xl/9.5 sm:text-[1.78rem]/9.5",
        className
      )}
      {...props}
    />
  )
}

export function HeaderDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <Text className={cn("mt-4 text-pretty text-base/7 sm:text-base/8", className)} {...props} />
  )
}
