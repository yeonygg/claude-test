import figma from "@figma/code-connect";
import { IconButton } from "./icon-button";

figma.connect(IconButton, "https://www.figma.com/design/mVNGBzphgu9E5l3ME7cq4z/MG-Ant-Design-System?node-id=ICON_BUTTON_NODE_ID", {
  props: {
    active: figma.boolean("Active"),
  },
  example: (props) => (
    <IconButton
      icon={<span>Icon</span>}
      label="Action"
      active={props.active}
    />
  ),
});
