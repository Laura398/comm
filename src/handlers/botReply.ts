// import axios from "axios";
import { updateConversationMessages } from "../api/conversations";
import { ConversationMessage } from "../types/types";

export const botReply = async (
  id: string,
  title: string,
  conversation: ConversationMessage[],
  setMessages: React.Dispatch<React.SetStateAction<ConversationMessage[]>>
) => {
  const botPlaceholder: ConversationMessage = {
    id: `${conversation.length + 1}`,
    sender: "bot",
    text: "...",
    timestamp: new Date().toISOString(),
  };

  const convWithPlaceholder = [...conversation, botPlaceholder];
  // Mettre à jour le JSON sur le serveur
  await updateConversationMessages(id, convWithPlaceholder);

  // Mettre à jour localement le state
  setMessages(convWithPlaceholder);

  const convToSend = [
    {
      role: "system",
      content: `Tu t'appelles ${title} et tu es un assistant utile et convivial. Réponds de manière concise et claire. Réponds en français.`,
    },
  ];
  conversation.forEach((msg) => {
    convToSend.push({
      role: msg.sender === "bot" ? "assistant" : msg.sender,
      content: msg.text,
    });
  });

  try {
    const response = await fetch("http://127.0.0.1:1234/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "meta-llama-3-8b-instruct",
        messages: convToSend,
      }),
    });

    const data = await response.json();

    const botMsg = data.choices[0].message.content;
    const botMessage: ConversationMessage = {
      id: `${conversation.length + 1}`,
      sender: "bot",
      text: botMsg,
      timestamp: new Date().toISOString(),
    };

    const updatedMessages = [...conversation, botMessage];
    // Mettre à jour le JSON sur le serveur
    await updateConversationMessages(id, updatedMessages);
    // Mettre à jour localement le state
    setMessages(updatedMessages);
  } catch (error) {
    const botMsg =
      "Désolé, une erreur est survenue lors de la génération de la réponse : " +
      error;
    const botMessage: ConversationMessage = {
      id: `${conversation.length + 1}`,
      sender: "bot",
      text: botMsg,
      timestamp: new Date().toISOString(),
    };

    const updatedMessages = [...conversation, botMessage];
    // Mettre à jour le JSON sur le serveur
    await updateConversationMessages(id, updatedMessages);
    // Mettre à jour localement le state
    setMessages(updatedMessages);
  }
};

//   try {
//     const res = await fetch("http://localhost:3001/chat", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ message: userText }),
//     });
//     const data = await res.json();
//     console.log("*** : ", data);

//     // tools
//     if (
//       data.reply === '{"tool":"doc"}' ||
//       data.reply === "{'tool':'doc'}" ||
//       data.reply === "{'tool':'shipping'}" ||
//       data.reply === '{"tool":"shipping"}'
//     ) {
//       let type = "doc";
//       switch (data.reply) {
//         case "{'tool':'doc'}":
//         case '{"tool":"doc"}':
//           type = "doc";
//           break;
//         case "{'tool':'shipping'}":
//         case '{"tool":"shipping"}':
//           type = "shipping";
//           break;
//         default:
//           type = "doc";
//       }
//       // cache
//       let docName = "shop";
//       if (type === "shipping") docName = docName + "Shipping";
//       if (type === "doc") docName = docName + "Doc";

//       let doc = localStorage.getItem(docName);
//       if (!doc) {
//         const docRes = await fetch(`http://localhost:3001/fetchDoc/${type}`);
//         doc = await docRes.text();
//         localStorage.setItem(docName, doc);
//       }
//       // interrogate again with doc in context
//       const res2 = await fetch("http://localhost:3001/chat", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           message: userText,
//           documentation: doc,
//           sessionId,
//         }),
//       });
//       const data2 = await res2.json();
//       messages.lastChild.remove();
//       addMessage(data2.reply || "Réponse indisponible.", "bot");
//       if (data2.extra) addMessage(data2.extra, "bot");
//     } else {
//       messages.lastChild.remove();
//       addMessage(data.reply || "Réponse indisponible.", "bot");
//       if (data.extra) addMessage(data.extra, "bot");
//     }
//   } catch {
//     messages.lastChild.remove();
//     addMessage("Erreur serveur.", "bot");
//   }
