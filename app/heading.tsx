import { Fragment } from "react";

export default function Heading({ children }: { children: string }) {
  return (
    <h2>
      {children.split("\n").map((line, lineIndex) => (
        <Fragment key={lineIndex}>
          {lineIndex > 0 && <br />}
          {line.split(" ").map((word, index) => (
            <Fragment key={index}>
              {index > 0 && " "}
              <span data-word="">{word}</span>
            </Fragment>
          ))}
        </Fragment>
      ))}
    </h2>
  );
}
