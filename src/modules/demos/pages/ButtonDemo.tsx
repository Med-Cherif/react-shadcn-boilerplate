import { cn } from "@/shared/utils/cn.utils";
import { LuPlus, LuUser } from "react-icons/lu";
import { horizontalStackClassName } from "@/shared/data/classnames.data";
import { Button } from "@/shared/components/ui/Button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/shared/components/ui/Card";

const ButtonDemo = () => {
  return (
    <div className="space-y-5">
      <div>
        <h2>Button</h2>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Colors</CardTitle>
        </CardHeader>
        <CardContent className={horizontalStackClassName}>
          <Button color="primary">Primary</Button>
          <Button color="secondary">Secondary</Button>
          <Button color="success">Success</Button>
          <Button color="warning">Warning</Button>
          <Button color="destructive">Destructive</Button>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Variants</CardTitle>
        </CardHeader>
        <CardContent className={horizontalStackClassName}>
          <Button color="primary" variant="solid">
            Solid
          </Button>
          <Button color="primary" variant="outline">
            Outline
          </Button>
          <Button color="primary" variant="ghost">
            Ghost
          </Button>
          <Button color="primary" variant="link">
            Link
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Sizes</CardTitle>
        </CardHeader>
        <CardContent className={cn(horizontalStackClassName, "items-end")}>
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Radius</CardTitle>
        </CardHeader>
        <CardContent className={horizontalStackClassName}>
          <Button radius="none">None</Button>
          <Button radius="md">Medium</Button>
          <Button radius="full">Full</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>With Icons</CardTitle>
        </CardHeader>
        <CardContent className={horizontalStackClassName}>
          <Button>
            <LuUser /> Start Icon
          </Button>

          <Button>
            End Icon <LuUser />
          </Button>

          <Button>
            <LuUser /> Start and End <LuPlus />
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Icons Only</CardTitle>
        </CardHeader>
        <CardContent className={cn(horizontalStackClassName, "items-end")}>
          <Button size="icon-sm">
            <LuUser />
          </Button>

          <Button size="icon-md">
            <LuUser />
          </Button>

          <Button size="icon-lg">
            <LuUser />
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>States</CardTitle>
        </CardHeader>
        <CardContent className={horizontalStackClassName}>
          <Button isLoading>Loading</Button>

          <Button disabled>Disabled</Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default ButtonDemo;
