import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
} from "@ionic/react";
import "./Tab2.css";
import MessagesIA from "../components/MessagesIA";
import MessagesIAList from "../components/MessagesIAList";
import { useState } from "react";

const Tab2: React.FC = () => {
  const [isList, setIsList] = useState(true);
  const [id, setId] = useState("0");

  return (
    <IonPage>
      <IonContent fullscreen>
        {isList ? (
          <MessagesIAList setIsList={setIsList} setId={setId} />
        ) : (
          <MessagesIA id={id} setIsList={setIsList} setId={setId} />
        )}
      </IonContent>
    </IonPage>
  );
};

export default Tab2;
