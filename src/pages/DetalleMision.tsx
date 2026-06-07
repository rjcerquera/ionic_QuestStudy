import { useState } from 'react';
import {
  IonBackButton,
  IonButton,
  IonButtons,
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
  useIonAlert,
} from '@ionic/react';
import { checkmarkCircle, createOutline, trashOutline } from 'ionicons/icons';
import { Redirect, useHistory, useParams } from 'react-router-dom';
import { useGame } from '../state/GameContext';
import {
  EMOJI_DIFICULTAD,
  ETIQUETA_DIFICULTAD,
  xpDeMision,
} from '../domain/gamification';
import CelebracionModal from '../components/CelebracionModal';

const DetalleMision: React.FC = () => {
  const history = useHistory();
  const { id } = useParams<{ id: string }>();
  const { misionPorId, completarMision, eliminarMision, stats } = useGame();
  const [presentAlert] = useIonAlert();
  const [celebra, setCelebra] = useState(false);
  const [xpGanado, setXpGanado] = useState(0);

  const mision = misionPorId(id);
  if (!mision) return <Redirect to="/tabs/misiones" />;

  const completar = () => {
    const xp = completarMision(mision.id);
    setXpGanado(xp);
    setCelebra(true);
  };

  const confirmarEliminar = () => {
    void presentAlert({
      header: 'Eliminar misión',
      message: '¿Seguro que deseas eliminar esta misión?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Eliminar',
          role: 'destructive',
          handler: () => {
            eliminarMision(mision.id);
            history.goBack();
          },
        },
      ],
    });
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonButtons slot="start">
            <IonBackButton defaultHref="/tabs/misiones" />
          </IonButtons>
          <IonTitle>Detalle de misión</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        <div className="qs-hero">
          <div style={{ fontSize: '2.5rem' }}>{mision.emoji}</div>
          <h2>{mision.titulo}</h2>
          <div className="qs-sub">
            {mision.completada ? '✅ Completada' : '⏳ Pendiente'} ·{' '}
            <span className="qs-xp-badge">+{xpDeMision(mision)} XP</span>
          </div>
        </div>

        <IonList>
          <IonItem>
            <IonLabel>
              <p>Descripción</p>
              <IonText>{mision.descripcion || 'Sin descripción'}</IonText>
            </IonLabel>
          </IonItem>
          <IonItem>
            <IonLabel>Fecha</IonLabel>
            <IonText slot="end">{mision.fecha}</IonText>
          </IonItem>
          <IonItem>
            <IonLabel>Hora programada</IonLabel>
            <IonText slot="end">{mision.horaProgramada}</IonText>
          </IonItem>
          <IonItem>
            <IonLabel>Duración</IonLabel>
            <IonText slot="end">{mision.duracionMin} min</IonText>
          </IonItem>
          <IonItem>
            <IonLabel>Dificultad</IonLabel>
            <IonText slot="end">
              {EMOJI_DIFICULTAD[mision.dificultad]} {ETIQUETA_DIFICULTAD[mision.dificultad]}
            </IonText>
          </IonItem>
          {mision.completada && mision.horaEjecucion && (
            <IonItem>
              <IonLabel>Completada a las</IonLabel>
              <IonText slot="end">{mision.horaEjecucion}</IonText>
            </IonItem>
          )}
        </IonList>

        <div style={{ padding: 12 }}>
          {!mision.completada && (
            <IonButton expand="block" color="success" onClick={completar}>
              <IonIcon slot="start" icon={checkmarkCircle} />
              Completar misión
            </IonButton>
          )}
          {!mision.completada && (
            <IonButton
              expand="block"
              fill="outline"
              onClick={() => history.push(`/mision/${mision.id}/editar`)}
            >
              <IonIcon slot="start" icon={createOutline} />
              Editar
            </IonButton>
          )}
          <IonButton expand="block" color="danger" fill="clear" onClick={confirmarEliminar}>
            <IonIcon slot="start" icon={trashOutline} />
            Eliminar
          </IonButton>
        </div>

        <CelebracionModal
          isOpen={celebra}
          xp={xpGanado}
          racha={stats.racha}
          onClose={() => {
            setCelebra(false);
            history.replace('/tabs/inicio');
          }}
        />
      </IonContent>
    </IonPage>
  );
};

export default DetalleMision;
