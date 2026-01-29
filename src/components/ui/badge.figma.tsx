import figma from "@figma/code-connect";
import { Badge } from "./badge";

figma.connect(Badge, "https://www.figma.com/design/mVNGBzphgu9E5l3ME7cq4z/MG-Ant-Design-System?node-id=BADGE_NODE_ID", {
  props: {
    variant: figma.enum("Variant", {
      "Tier": "tier",
      "Scale": "scale",
      "Trend Up": "trend-up",
      "Trend Down": "trend-down",
    }),
    children: figma.string("Label"),
  },
  example: (props) => (
    <Badge variant={props.variant}>
      {props.children}
    </Badge>
  ),
});
