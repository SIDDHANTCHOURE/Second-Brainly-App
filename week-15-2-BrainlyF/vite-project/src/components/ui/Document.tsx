import { FileText } from 'lucide-react';

const Document = () => {
  return (
    <FileText className="size-5" stroke="black" />
    // <FileText className="size-5 [&>path:first-child]:fill-white" stroke="black" />
  );
};

export default Document
