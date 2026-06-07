import { useState } from 'react';
import {
  IonContent,
  IonFab,
  IonFabButton,
  IonHeader,
  IonIcon,
  IonItemDivider,
  IonLabel,
  IonList,
  IonPage,
  IonSegment,
  IonSegmentButton,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import { add } from 'ionicons/icons';
import { useHistory } from 'react-router-dom';
import { useGame } from '../state/GameContext';
import MissionItem from '../components/MissionItem';

const Misiones: React.FC = () => {
  const history = useHistory();
  const { missions } = useGame();
  const [filtro, setFiltro] = useState<'activas' | 'completadas'>('activas');

  const activas = missions.filter((m) => !m.completada);
  const completadas = missions.filter((m) => m.completada);
  const lista = filtro === 'activas' ? activas : completadas;

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Mis misiones</IonTitle>
        </IonToolbar>
        <IonToolbar>
          <IonSegment
            value={filtro}
            onIonChange={(e) => setFiltro(e.detail.value as 'activas' | 'completadas')}
          >
            <IonSegmentButton value="activas">
              <IonLabel>Activas ({activas.length})</IonLabel>
            </IonSegmentButton>
            <IonSegmentButton value="completadas">
              <IonLabel>Completadas ({completadas.length})</IonLabel>
            </IonSegmentButton>
          </IonSegment>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        <IonList>
          <IonItemDivider>
            <IonLabel>{filtro === 'activas' ? 'Por completar' : 'Logradas'}</IonLabel>
          </IonItemDivider>
          {lista.length === 0 && (
            <div style={{ padding: 16 }}>
              {filtro === 'activas'
                ? 'No tienes misiones activas. ¡Crea una nueva!'
                : 'Aún no has completado misiones.'}
            </div>
          )}
          {lista.map((m) => (
            <MissionItem key={m.id} mission={m} onClick={() => history.push(`/mision/${m.id}`)} />
          ))}
        </IonList>

        <IonFab slot="fixed" vertical="bottom" horizontal="end">
          <IonFabButton onClick={() => history.push('/mision-nueva')}>
            <IonIcon icon={add} />
          </IonFabButton>
        </IonFab>
      </IonContent>
    </IonPage>
  );
};

export default Misiones;
