export interface ChatSource {
  _id: string;
  title: string;
  content: string;
  type: string;
  tags: string[];
  score?: number;
}

export interface ChatResponseData {
  success: boolean;
  answer: string;
  sources: ChatSource[];
  summary: string[];
}