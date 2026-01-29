import figma from "@figma/code-connect";
import { SearchInput } from "./search-input";

figma.connect(SearchInput, "https://www.figma.com/design/mVNGBzphgu9E5l3ME7cq4z/MG-Ant-Design-System?node-id=SEARCH_INPUT_NODE_ID", {
  props: {
    placeholder: figma.string("Placeholder"),
  },
  example: (props) => (
    <SearchInput
      placeholder={props.placeholder}
    />
  ),
});
