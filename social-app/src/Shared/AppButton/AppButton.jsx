import { Button } from "@heroui/react";

export default function AppButton(x) {
  return (
    <Button
          {...x}
        >
          {x.children}
    </Button>
  );
}