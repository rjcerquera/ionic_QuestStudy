import { useState } from 'react';
import {
  IonBackButton,
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonInput,
  IonItem,
  IonLabel,
  IonList,
  IonNote,
  IonPage,
  IonText,
  IonTitle,
  IonToggle,
  IonToolbar,
} from '@ionic/react';
import { useHistory } from 'react-router-dom';
import { useGame } from '../state/GameContext';
import { todayISO } from '../domain/gamification';

const ConfigurarReto: React.FC = () => {
  const history = useHistory();
  const { challenge, guardarReto, desactivarReto } = useGame();

  const [metaMisiones, setMetaMisiones] = useState<number>(challenge?.metaMisiones ?? 2);
  const [horaLimite, setHoraLimite] = useState(challenge?.horaLimite ?? '21:00');
  const [bonusXP, setBonusXP] = useState<number>(challenge?.bonusXP ?? 50);
  const [activo, setActivo] = useState<boolean>(challenge?.activo ?? true);

  const guardar = () => {
    if (!activo) {
      desactivarReto();
      history.replace('/tabs/inicio');
      return;
    }
    guardarReto({
      activo: true,
      metaMisiones: Math.max(1, Number(metaMisiones) || 1),
      horaLimite,
      bonusXP: Math.max(0, Number(bonusXP) || 0),
      fecha: todayISO(),
    });
    history.replace('/reto');
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonButtons slot="start">
            <IonBackButton defaultHref="/tabs/inicio" />
          </IonButtons>
          <IonTitle>Configurar reto</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        <IonList>
          <IonItem>
            <IonToggle checked={activo} onIonChange={(e) => setActivo(e.detail.checked)}>
              Reto activo
            </IonToggle>
          </IonItem>
          <IonItem>
            <IonInput
              type="number"
              label="Meta de misiones"
              labelPlacement="stacked"
              min={1}
              value={metaMisiones}
              disabled={!activo}
              onIonInput={(e) => setMetaMisiones(Number(e.detail.value))}
            />
          </IonItem>
          <IonItem>
            <IonInput
              type="time"
              label="Hora límite"
              labelPlacement="stacked"
              value={horaLimite}
              disabled={!activo}
              onIonInput={(e) => setHoraLimite(e.detail.value ?? '')}
            />
          </IonItem>
          <IonItem>
            <IonInput
              type="number"
              label="Bonificación XP"
              labelPlacement="stacked"
              min={0}
              value={bonusXP}
              disabled={!activo}
              onIonInput={(e) => setBonusXP(Number(e.detail.value))}
            />
          </IonItem>
        </IonList>

        <IonItem lines="none">
          <IonLabel>Vista previa</IonLabel>
          <IonNote slot="end">
            <IonText>
              {activo
                ? `Completa ${metaMisiones} misiones antes de las ${horaLimite} → +${bonusXP} XP`
                : 'Reto desactivado'}
            </IonText>
          </IonNote>
        </IonItem>

        <div style={{ padding: 12 }}>
          <IonButton expand="block" onClick={guardar}>
            Guardar
          </IonButton>
          <IonButton expand="block" fill="clear" onClick={() => history.goBack()}>
            Cancelar
          </IonButton>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default ConfigurarReto;
