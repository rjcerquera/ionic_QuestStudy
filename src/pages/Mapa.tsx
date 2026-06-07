import { useState } from 'react';
import {
  IonButton,
  IonCardContent,
  IonContent,
  IonHeader,
  IonList,
  IonPage,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import { useHistory } from 'react-router-dom';
import { useGame } from '../state/GameContext';
import { todayISO } from '../domain/gamification';
import { NOMBRES_DIA, semanaActual } from '../domain/seed';
import MissionItem from '../components/MissionItem';

const Mapa: React.FC = () => {
  const history = useHistory();
  const { missions } = useGame();
  const semana = semanaActual();
  const hoy = todayISO();
  const [seleccion, setSeleccion] = useState<string>(
    semana.includes(hoy) ? hoy : semana[0],
  );

  const misionesDia = missions.filter((m) => m.fecha === seleccion);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Mapa semanal</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        <div className="qs-week">
          {semana.map((fecha, i) => {
            const delDia = missions.filter((m) => m.fecha === fecha);
            const completadas = delDia.filter((m) => m.completada).length;
            const cumplido = delDia.length > 0 && completadas === delDia.length;
            const num = Number(fecha.slice(8, 10));
            const clases = [
              'qs-day',
              cumplido ? 'qs-day-done' : '',
              fecha === seleccion ? 'qs-day-selected' : '',
            ]
              .filter(Boolean)
              .join(' ');
            return (
              <div key={fecha} className={clases} onClick={() => setSeleccion(fecha)}>
                <div className="qs-day-name">{NOMBRES_DIA[i]}</div>
                <div className="qs-day-num">{num}</div>
                <div className="qs-day-mark">
                  {cumplido ? '✅' : delDia.length > 0 ? `${completadas}/${delDia.length}` : '·'}
                </div>
              </div>
            );
          })}
        </div>

        <div className="qs-section-title">
          {seleccion === hoy ? 'Misiones de hoy' : `Misiones del ${seleccion}`}
        </div>
        <IonList>
          {misionesDia.length === 0 && (
            <IonCardContent>Sin misiones para este día.</IonCardContent>
          )}
          {misionesDia.map((m) => (
            <MissionItem key={m.id} mission={m} onClick={() => history.push(`/mision/${m.id}`)} />
          ))}
        </IonList>

        <div style={{ padding: 12 }}>
          <IonButton expand="block" fill="outline" onClick={() => history.push('/tabs/misiones')}>
            Ver todas mis misiones
          </IonButton>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Mapa;
