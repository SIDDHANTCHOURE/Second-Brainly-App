
import ReactMarkdown from 'react-markdown';
import type { ChatResponseData } from '../Types/chat';
import { SourceCard } from './SourceCard';
import { Summary } from './Summary';

interface Props {
  data: ChatResponseData;
}

export function ChatResponse({ data }: Props) {
  return (
    <div className="space-y-3 w-full min-w-0 max-w-full">

      {/* AI Answer */}
      <div className="bg-white border border-gray-200 rounded-xl p-3 min-w-0 max-w-full">
        <h4 className="font-bold text-red-600 text-xs mb-3">
          AI Answer
        </h4>

        <div className="min-w-0 max-w-full wrap-anywhere text-gray-700 text-sm leading-relaxed space-y-2
          [&_h1]:text-lg [&_h1]:font-bold
          [&_h2]:text-base [&_h2]:font-bold
          [&_h3]:text-sm [&_h3]:font-bold
          [&_p]:mb-2
          [&_ul]:list-disc [&_ul]:pl-5
          [&_ol]:list-decimal [&_ol]:pl-5
          [&_li]:mb-1
          [&_strong]:font-bold
          [&_code]:bg-gray-100 [&_code]:text-red-600
          [&_code]:px-1 [&_code]:rounded
          [&_pre]:bg-gray-900 [&_pre]:text-white
          [&_pre]:p-3 [&_pre]:rounded-lg [&_pre]:overflow-x-auto
          [&_blockquote]:border-l-4 [&_blockquote]:border-red-300
          [&_blockquote]:pl-3 [&_blockquote]:text-gray-500
          [&_table]:w-full [&_table]:text-xs
          [&_th]:bg-gray-100 [&_th]:p-2
          [&_td]:border [&_td]:border-gray-200 [&_td]:p-2
        ">
          <ReactMarkdown
            components={{
              a: ({ href, children }) => (
                <a
                  href={href}
                  className="break-all text-blue-600 underline wrap-anywhere"
                >
                  {children}
                </a>
              )
            }}
          >
            {data.answer}
          </ReactMarkdown>
        </div>
      </div>

      {/* Retrieved Notes */}
      <Summary summary={data.summary} />

      {/* Related Saved Notes */}
      <div className="space-y-2">
        <h4 className="font-bold text-gray-700 text-xs">
          Related Saved Notes ({data.sources.length})
        </h4>

        {data.sources.map((source, index) => (
          <SourceCard
            key={source._id}
            source={source}
            index={index}
          />
        ))}
      </div>

    </div>
  );
}
