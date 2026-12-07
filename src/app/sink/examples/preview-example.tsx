import { PreviewTrigger, Preview } from "@/components/ui/preview"
import { Button } from "@/components/ui/button"
import { Link } from "@/components/ui/link"
import { Text, TextLink } from "@/components/ui/text"

export function PreviewExample() {
  return (
    <Text>
      Deployment is currently blocked by{" "}
      <PreviewTrigger>
        <TextLink href="#">#1842</TextLink>
        <Preview>
          <div className="space-y-1">
            <div className="font-medium">Authentication redirect loop after session expiration</div>
            <Text>
              Users returning to protected routes are redirected repeatedly between the login page
              and the application.
            </Text>
          </div>
          <div className="flex gap-2 mt-4">
            <Button isCircle size="sm">
              View issue
            </Button>
            <Button isCircle size="sm" intent="secondary">
              Assign to me
            </Button>
          </div>
        </Preview>
      </PreviewTrigger>{" "}
      and{" "}
      <PreviewTrigger>
        <Link href="#" className="text-primary-subtle-foreground">
          #1917
        </Link>
        <Preview>
          <div className="space-y-1">
            <div className="font-medium">
              Duplicate webhook deliveries during deployment retries
            </div>
            <Text>
              Retried deployments can enqueue the same webhook more than once when the initial
              request times out.
            </Text>
          </div>
          <div className="flex gap-2 mt-4">
            <Button isCircle size="sm">
              Review pull request
            </Button>
            <Button isCircle size="sm" intent="secondary">
              View checks
            </Button>
          </div>
        </Preview>
      </PreviewTrigger>
      .
    </Text>
  )
}
