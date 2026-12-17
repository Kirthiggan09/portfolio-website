// Marks content that still needs the owner's details. Shown in a dashed style so it is never mistaken for final copy.
export function Placeholder({ text }: { text: string }) {
  return (
    <span className="placeholder" data-placeholder="true">
      {text.replace(/^TODO:?\s*/, "Add: ")}
    </span>
  );
}
