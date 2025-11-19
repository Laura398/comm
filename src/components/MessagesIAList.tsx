import "./MessagesIAList.css";
import {
  IonAvatar,
  IonFab,
  IonFabButton,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
} from "@ionic/react";
import { add } from "ionicons/icons";
import { useState, useEffect } from "react";
import { ChatSummary } from "../types/types";
import { createListEntry } from "../api/list";
import { createConversation } from "../api/conversations";
import { NAMES } from "../constants/names";

const MessagesIAList: React.FC<{
  setIsList: React.Dispatch<React.SetStateAction<boolean>>;
  setId: React.Dispatch<React.SetStateAction<string>>;
}> = ({ setIsList, setId }) => {
  const [list, setList] = useState<Array<ChatSummary>>([]);
  const [listLength, setListLength] = useState(0);

  useEffect(() => {
    const fetchConversations = async () => {
      try {
        const res = await fetch("http://localhost:3001/list");
        if (!res.ok) throw new Error("Failed to fetch list");

        const data = await res.json();
        setList(data);
        setListLength(data.length);
      } catch (err) {
        console.error(err);
      }
    };

    fetchConversations();
  }, []);

  const addConv = async () => {
    const name = NAMES[Math.floor(Math.random() * NAMES.length)];
    const newConv = {
      id: `${listLength + 1}`,
      title: name,
      timestamp: new Date().toISOString(),
    };
    await createListEntry(newConv);
    await createConversation(newConv.id, newConv.title);
    setListLength(listLength + 1);
    setList([...list, newConv]);
    setId(newConv.id);
    setIsList(false);
  };

  return (
    <div className="container">
      {list.length ? (
        <div>
          {list.map((l) => (
            <IonList inset={true} key={l.id}>
              <IonItem
                key={l.id}
                className="conversation-item"
                button
                onClick={() => {
                  setId(l.id);
                  setIsList(false);
                }}
              >
                <IonAvatar slot="start">
                  <div className="avatar-circle">IA</div>
                </IonAvatar>
                <IonLabel>
                  <h2>{l.title}</h2>
                  <p>{new Date(l.timestamp).toLocaleString()}</p>
                </IonLabel>
              </IonItem>
            </IonList>
          ))}
        </div>
      ) : (
        <div className="no-conversations">
          <p>
            Aucune conversation disponible. Cliquez sur le bouton ci-dessous
            pour en créer une nouvelle.
          </p>
        </div>
      )}
      <IonFab vertical="bottom" horizontal="end" slot="fixed">
        <IonFabButton onClick={addConv}>
          <IonIcon icon={add} />
        </IonFabButton>
      </IonFab>
    </div>
  );
};

export default MessagesIAList;
