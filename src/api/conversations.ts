import { ConversationMessage } from "../types/types";

export const updateConversationMessages = async (
  id: string,
  updatedMessages: ConversationMessage[]
) => {
  try {
    await fetch(`http://localhost:3001/conversations/${id}`, {
      method: "PATCH", // PATCH permet de modifier partiellement l'objet
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ messages: updatedMessages }),
    });
  } catch (err) {
    console.error("Erreur lors de la mise à jour du serveur :", err);
  }
};

export const createConversation = async (id: string, title: string) => {
  try {
    await fetch(`http://localhost:3001/conversations`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id,
        title,
        messages: [],
      }),
    });
  } catch (err) {
    console.error("Erreur lors de la création de la conversation :", err);
  }
};
