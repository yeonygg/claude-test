import figma from "@figma/code-connect";
import { Chip } from "./chip";

figma.connect(Chip, "https://www.figma.com/design/mVNGBzphgu9E5l3ME7cq4z/MG-Ant-Design-System?node-id=CHIP_NODE_ID", {
  props: {
    variant: figma.enum("Variant", {
      "Primary": "primary",
      "Blue": "blue",
      "Red": "red",
      "Neutral": "neutral",
    }),
    children: figma.string("Label"),
    hasClose: figma.boolean("Has Close"),
  },
  example: (props) => (
    <Chip
      variant={props.variant}
      onClose={props.hasClose ? () => {} : undefined}
    >
      {props.children}
    </Chip>
  ),
});
