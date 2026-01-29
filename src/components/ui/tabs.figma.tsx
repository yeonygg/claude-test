import figma from "@figma/code-connect";
import { Tabs } from "./tabs";

figma.connect(Tabs, "https://www.figma.com/design/mVNGBzphgu9E5l3ME7cq4z/MG-Ant-Design-System?node-id=TABS_NODE_ID", {
  props: {
    value: figma.string("Active Tab"),
  },
  example: (props) => (
    <Tabs
      tabs={[
        { value: "tab1", label: "Tab 1" },
        { value: "tab2", label: "Tab 2" },
        { value: "tab3", label: "Tab 3" },
      ]}
      value={props.value}
      onChange={(value) => console.log(value)}
    />
  ),
});
