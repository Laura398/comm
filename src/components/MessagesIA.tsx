import "./MessagesIA.css";
import { ConversationMessage } from "../types/types";
import { IonFab, IonFabButton, IonIcon, IonInput } from "@ionic/react";
import { arrowBack, send } from "ionicons/icons";
import { useEffect, useRef, useState } from "react";
import { updateConversationMessages } from "../api/conversations";
import { botReply } from "../handlers/botReply";

const MessagesIA: React.FC<{
  id: string;
  setIsList: React.Dispatch<React.SetStateAction<boolean>>;
  setId: React.Dispatch<React.SetStateAction<string>>;
}> = ({ id, setIsList, setId }) => {
  const [convTitle, setConvTitle] = useState("");
  const [newMessage, setNewMessage] = useState("");
  const [messages, setMessages] = useState<ConversationMessage[]>([]);

  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const fetchConversation = async () => {
      try {
        const resList = await fetch(`http://localhost:3001/list/${id}`);
        if (!resList.ok) throw new Error("Conversation summary not found");
        const dataList = await resList.json();
        setConvTitle(dataList.title);
      } catch (err) {
        console.error(err);
      }

      try {
        const resConv = await fetch(
          `http://localhost:3001/conversations/${id}`
        );
        if (!resConv.ok) throw new Error("Conversation not found");
        const dataConv = await resConv.json();
        setMessages(dataConv.messages || []);
      } catch (err) {
        console.error(err);
      }
    };

    fetchConversation();
  }, [id]);

  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  const formatMessage = () => ({
    id: `${messages.length + 1}`,
    sender: "user",
    text: newMessage,
    timestamp: new Date().toISOString(),
  });

  const sendMessage = async () => {
    if (!newMessage.trim()) return; // ignore les messages vides

    const newMsg: ConversationMessage | undefined = formatMessage();
    if (!newMsg) return;

    const updatedMessages = [...messages, newMsg];

    // Mettre à jour le JSON sur le serveur
    await updateConversationMessages(id, updatedMessages);

    // Mettre à jour localement le state
    setMessages(updatedMessages);
    setNewMessage("");

    // Appel à l'API pour obtenir la réponse du bot
    await botReply(id, convTitle, updatedMessages, setMessages);
  };

  return (
    <div className="container">
      <div>
        <IonFab
          vertical="top"
          horizontal="start"
          slot="fixed"
          onClick={() => {
            setId("0");
            setIsList(true);
          }}
        >
          <IonFabButton>
            <IonIcon icon={arrowBack} />
          </IonFabButton>
        </IonFab>
        <h2>{convTitle}</h2>
      </div>
      <div className="messages-container" id="messages-container">
        {messages.map((message) => (
          <div
            key={message.id}
            id={message.id}
            className={`message ${message.sender}`}
          >
            {message.text}
          </div>
        ))}

        <div ref={bottomRef} />
      </div>
      <div className="input-container">
        <div className="input-wrapper">
          <input
            className="native-input"
            placeholder="Type your message..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                sendMessage();
              }
            }}
          />

          <button
            className="input-send-button"
            onClick={sendMessage}
            aria-label="Send message"
          >
            <IonIcon icon={send} />
          </button>
        </div>
      </div>
      <div></div>
    </div>
  );
};

export default MessagesIA;
