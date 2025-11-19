import { ChatSummary } from "../types/types";

export const createListEntry = async (newEntry: ChatSummary) => {
  try {
    await fetch(`http://localhost:3001/list`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newEntry),
    });
  } catch (err) {
    console.error("Erreur lors de la création de l'entrée de la liste :", err);
  }
};
