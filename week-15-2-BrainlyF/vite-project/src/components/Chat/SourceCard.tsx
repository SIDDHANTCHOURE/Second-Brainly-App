interface ChatSource {
  title: string;
  type: string;
  content: string;
  tags: string[];
  score?: number;
}

interface Props {
  source: ChatSource;
  index: number;
}

export function SourceCard({ source, index }: Props) {
  const isHttpLink = /^https?:\/\/\S+$/i.test(source.content);

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-3 shadow-sm">
      <div className="flex justify-between items-center mb-2">
        <h4 className="font-semibold text-gray-800">
          {index + 1}. {source.title}
        </h4>

        <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded-full">
          {source.type}
        </span>
      </div>

      {isHttpLink ? (
        <a
          href={source.content}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 underline text-xs break-all"
        >
          {source.content}
        </a>
      ) : (
        <p className="text-gray-600 text-xs leading-relaxed">
          {source.content}
        </p>
      )}

      <div className="flex flex-wrap gap-1 mt-3">
        {source.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded"
          >
            {tag}
          </span>
        ))}
      </div>

      {source.score !== undefined && (
        <p className="text-gray-400 text-xs mt-2">
          Relevance: {(source.score * 100).toFixed(1)}%
        </p>
      )}
    </div>
  );
}