import figma from "@figma/code-connect";
import { Select } from "./select";

figma.connect(Select, "https://www.figma.com/design/mVNGBzphgu9E5l3ME7cq4z/MG-Ant-Design-System?node-id=SELECT_NODE_ID", {
  props: {
    label: figma.string("Label"),
    placeholder: figma.string("Placeholder"),
  },
  example: (props) => (
    <Select
      label={props.label}
      placeholder={props.placeholder}
      options={[
        { value: "option1", label: "Option 1" },
        { value: "option2", label: "Option 2" },
      ]}
      onChange={(value) => console.log(value)}
    />
  ),
});
