import figma from "@figma/code-connect";
import { Toggle } from "./toggle";

figma.connect(Toggle, "https://www.figma.com/design/mVNGBzphgu9E5l3ME7cq4z/MG-Ant-Design-System?node-id=TOGGLE_NODE_ID", {
  props: {
    checked: figma.boolean("On"),
    label: figma.string("Label"),
  },
  example: (props) => (
    <Toggle
      checked={props.checked}
      onChange={(checked) => console.log(checked)}
      label={props.label}
    />
  ),
});
