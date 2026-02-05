import React, { useState } from "react";
interface Props {
  children: string;
  maxChars?: number;
}

const ExpandableText = ({ children, maxChars = 100 }: Props) => {
  const [isExpand, setIsExpand] = useState(false);
  if (children.length <= maxChars) return <p>{children}</p>;
  const text = isExpand ? children : children.substring(0, maxChars);
  return (
    <p>
      {text}...
      <button onClick={() => setIsExpand(!isExpand)}>
        {isExpand ? "less" : "more"}
      </button>
    </p>
  );
};

export default ExpandableText;
