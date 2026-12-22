/** Simple formatter for topic explanation strings with **bold** and `code`. */
export default function MarkdownLite({ text }) {
  const paragraphs = text.split("\n\n");
  return (
    <div className="markdown-lite">
      {paragraphs.map((para, idx) => {
        const parts = para.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
        return (
          <p key={idx}>
            {parts.map((part, i) => {
              if (part.startsWith("**") && part.endsWith("**")) {
                return <strong key={i}>{part.slice(2, -2)}</strong>;
              }
              if (part.startsWith("`") && part.endsWith("`")) {
                return <code key={i}>{part.slice(1, -1)}</code>;
              }
              return <span key={i}>{part}</span>;
            })}
          </p>
        );
      })}
    </div>
  );
}