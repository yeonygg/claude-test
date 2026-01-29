import figma from "@figma/code-connect";
import { Button } from "./button";

figma.connect(Button, "https://www.figma.com/design/mVNGBzphgu9E5l3ME7cq4z/MG-Ant-Design-System?node-id=3745-8164", {
  props: {
    variant: figma.enum("Variant", {
      "Primary": "primary",
      "Outline": "outline",
      "Ghost": "ghost",
    }),
    size: figma.enum("Size", {
      "Small": "sm",
      "Medium": "md",
      "Large": "lg",
    }),
    disabled: figma.boolean("Disabled"),
    children: figma.string("Label"),
  },
  example: (props) => (
    <Button
      variant={props.variant}
      size={props.size}
      disabled={props.disabled}
    >
      {props.children}
    </Button>
  ),
});
