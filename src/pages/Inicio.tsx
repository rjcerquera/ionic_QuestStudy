import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCol,
  IonContent,
  IonGrid,
  IonHeader,
  IonIcon,
  IonList,
  IonPage,
  IonRow,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import { add, flame, ribbon, trophy } from 'ionicons/icons';
import { useHistory } from 'react-router-dom';
import { useGame } from '../state/GameContext';
import { todayISO } from '../domain/gamification';
import MissionItem from '../components/MissionItem';

const Inicio: React.FC = () => {
  const history = useHistory();
  const { missions, stats, challenge, retoProgreso, retoCumplido } = useGame();
  const hoy = todayISO();
  const misionesHoy = missions.filter((m) => m.fecha === hoy);
  const completadasHoy = misionesHoy.filter((m) => m.completada).length;
  const retoActivo = challenge?.activo;

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>QuestStudy</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        <div className="qs-hero">
          <h2>¡Hola, aventurero! 👋</h2>
          <div className="qs-sub">
            Nivel {stats.nivel.nivel} · {stats.xp} XP totales
          </div>
          <div className="qs-xp-track">
            <div className="qs-xp-fill" style={{ width: `${stats.nivel.progreso * 100}%` }} />
          </div>
          <div className="qs-sub" style={{ marginTop: 4 }}>
            {stats.nivel.xpEnNivel}/100 XP — faltan {stats.nivel.xpParaSiguiente} para el nivel{' '}
            {stats.nivel.nivel + 1}
          </div>
        </div>

        <div className="qs-stat-row">
          <div className="qs-stat">
            <IonIcon icon={flame} color="danger" />
            <span className="qs-stat-value">{stats.racha}</span>
            <span className="qs-stat-label">Racha (días)</span>
          </div>
          <div className="qs-stat">
            <IonIcon icon={trophy} color="warning" />
            <span className="qs-stat-value">{stats.nivel.nivel}</span>
            <span className="qs-stat-label">Nivel</span>
          </div>
          <div className="qs-stat">
            <IonIcon icon={ribbon} color="success" />
            <span className="qs-stat-value">
              {completadasHoy}/{misionesHoy.length}
            </span>
            <span className="qs-stat-label">Hoy</span>
          </div>
        </div>

        {retoActivo ? (
          <IonCard className="qs-challenge-card" button onClick={() => history.push('/reto')}>
            <IonCardContent>
              <strong>🎯 Reto del día</strong>
              <p style={{ margin: '6px 0' }}>
                Completa {challenge!.metaMisiones} misiones antes de las {challenge!.horaLimite}
              </p>
              <p style={{ margin: 0 }}>
                Progreso: <strong>{retoProgreso}/{challenge!.metaMisiones}</strong> ·{' '}
                {retoCumplido ? '✅ Cumplido' : `Bono +${challenge!.bonusXP} XP`}
              </p>
            </IonCardContent>
          </IonCard>
        ) : (
          <IonCard
            className="qs-challenge-card"
            button
            onClick={() => history.push('/reto/configurar')}
          >
            <IonCardContent style={{ textAlign: 'center' }}>
              <IonIcon icon={add} />
              <strong> Agregar reto del día</strong>
              <p style={{ margin: '6px 0 0' }}>Define una meta y gana XP extra.</p>
            </IonCardContent>
          </IonCard>
        )}

        <div className="qs-section-title">Misiones de hoy</div>
        <IonList>
          {misionesHoy.length === 0 && (
            <IonCardContent>No tienes misiones para hoy. ¡Crea una!</IonCardContent>
          )}
          {misionesHoy.map((m) => (
            <MissionItem key={m.id} mission={m} onClick={() => history.push(`/mision/${m.id}`)} />
          ))}
        </IonList>

        <IonGrid>
          <IonRow>
            <IonCol>
              <IonButton expand="block" onClick={() => history.push('/mision-nueva')}>
                <IonIcon slot="start" icon={add} />
                Nueva misión
              </IonButton>
            </IonCol>
          </IonRow>
        </IonGrid>
      </IonContent>
    </IonPage>
  );
};

export default Inicio;
