import Link from 'next/link';

// [Request Pickup](/dashboard/request-pickup) becomes a link, but only to pages of this website
const linkPattern = /\[([^\]]+)\]\((\/(?!\/)[^)\s]*)\)/;

function Line({ text }: { text: string }) {
  // The split gives: text, link name, link address, text and so on
  const parts = text.replaceAll('**', '').split(new RegExp(linkPattern, 'g'));

  return parts.map((part, index) => {
    if (index % 3 === 2) return null;
    if (index % 3 === 0) return part;
    return (
      <Link
        key={index}
        href={parts[index + 1]}
        className="rounded-sm font-medium text-primary underline decoration-primary/30 underline-offset-4 outline-none hover:decoration-primary focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        {part}
      </Link>
    );
  });
}

// The assistant writes plain text, where a line can start with "- " or "1. "
export function AnswerText({ text }: { text: string }) {
  const lines = text.split('\n').filter((line) => line.trim());

  return (
    <div className="space-y-2">
      {lines.map((line, index) => {
        const item = line.match(/^\s*([-*•]|\d+\.)\s+(.*)$/);
        if (!item) {
          return (
            <p key={index}>
              <Line text={line} />
            </p>
          );
        }
        const isNumber = /\d/.test(item[1]);
        return (
          <p key={index} className="flex gap-2.5">
            {isNumber ? (
              <span className="min-w-4 shrink-0 font-medium">{item[1]}</span>
            ) : (
              <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
            )}
            <span className="min-w-0">
              <Line text={item[2]} />
            </span>
          </p>
        );
      })}
    </div>
  );
}
