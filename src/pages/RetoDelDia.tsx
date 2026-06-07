import {
  IonBackButton,
  IonButton,
  IonButtons,
  IonCard,
  IonCardContent,
  IonContent,
  IonHeader,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonPage,
  IonText,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import { createOutline, listOutline } from 'ionicons/icons';
import { Redirect, useHistory } from 'react-router-dom';
import { useGame } from '../state/GameContext';

const RetoDelDia: React.FC = () => {
  const history = useHistory();
  const { challenge, retoProgreso, retoCumplido } = useGame();

  if (!challenge || !challenge.activo) return <Redirect to="/reto/configurar" />;

  const porcentaje = Math.min(100, (retoProgreso / challenge.metaMisiones) * 100);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonButtons slot="start">
            <IonBackButton defaultHref="/tabs/inicio" />
          </IonButtons>
          <IonTitle>Reto del día</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        <div className="qs-hero">
          <div style={{ fontSize: '2.5rem' }}>🎯</div>
          <h2>{retoCumplido ? '¡Reto cumplido!' : 'Reto en curso'}</h2>
          <div className="qs-sub">
            {retoProgreso}/{challenge.metaMisiones} misiones completadas hoy
          </div>
          <div className="qs-xp-track">
            <div className="qs-xp-fill" style={{ width: `${porcentaje}%` }} />
          </div>
        </div>

        <IonCard className="qs-challenge-card">
          <IonCardContent>
            <IonList lines="none">
              <IonItem>
                <IonLabel>Meta de misiones</IonLabel>
                <IonText slot="end">{challenge.metaMisiones}</IonText>
              </IonItem>
              <IonItem>
                <IonLabel>Hora límite</IonLabel>
                <IonText slot="end">{challenge.horaLimite}</IonText>
              </IonItem>
              <IonItem>
                <IonLabel>Bonificación</IonLabel>
                <IonText slot="end">
                  <span className="qs-xp-badge">+{challenge.bonusXP} XP</span>
                </IonText>
              </IonItem>
              <IonItem>
                <IonLabel>Estado</IonLabel>
                <IonText slot="end">{retoCumplido ? '✅ Cumplido' : '⏳ En progreso'}</IonText>
              </IonItem>
            </IonList>
          </IonCardContent>
        </IonCard>

        <div style={{ padding: 12 }}>
          <IonButton expand="block" onClick={() => history.push('/tabs/misiones')}>
            <IonIcon slot="start" icon={listOutline} />
            Ver misiones
          </IonButton>
          <IonButton
            expand="block"
            fill="outline"
            onClick={() => history.push('/reto/configurar')}
          >
            <IonIcon slot="start" icon={createOutline} />
            Editar reto
          </IonButton>
          <IonButton expand="block" fill="clear" onClick={() => history.replace('/tabs/inicio')}>
            Cerrar
          </IonButton>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default RetoDelDia;
