export type ChatSummary = {
  id: string;
  title: string;
  timestamp: string;
};

export type ConversationMessage = {
  id: string;
  sender: string;
  text: string;
  timestamp: string;
};

export type ConversationDetail = {
  id: string;
  title: string;
  messages: ConversationMessage[];
};
