import figma from "@figma/code-connect";
import { Avatar } from "./avatar";

figma.connect(Avatar, "https://www.figma.com/design/mVNGBzphgu9E5l3ME7cq4z/MG-Ant-Design-System?node-id=AVATAR_NODE_ID", {
  props: {
    size: figma.enum("Size", {
      "Small": "sm",
      "Medium": "md",
    }),
    initials: figma.string("Initials"),
  },
  example: (props) => (
    <Avatar
      size={props.size}
      initials={props.initials}
    />
  ),
});
