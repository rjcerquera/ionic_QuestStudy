import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import { useGame } from '../state/GameContext';
import { BADGES } from '../domain/gamification';

const Progreso: React.FC = () => {
  const { stats, badges } = useGame();

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Progreso</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        <div className="qs-hero">
          <h2>Nivel {stats.nivel.nivel}</h2>
          <div className="qs-sub">{stats.xp} XP totales</div>
          <div className="qs-xp-track">
            <div className="qs-xp-fill" style={{ width: `${stats.nivel.progreso * 100}%` }} />
          </div>
          <div className="qs-sub" style={{ marginTop: 4 }}>
            {stats.nivel.xpEnNivel}/100 XP hacia el nivel {stats.nivel.nivel + 1}
          </div>
        </div>

        <div className="qs-stat-row">
          <div className="qs-stat">
            <span className="qs-stat-value">🔥 {stats.racha}</span>
            <span className="qs-stat-label">Racha (días)</span>
          </div>
          <div className="qs-stat">
            <span className="qs-stat-value">✅ {stats.completadas}</span>
            <span className="qs-stat-label">Completadas</span>
          </div>
          <div className="qs-stat">
            <span className="qs-stat-value">📋 {stats.totales}</span>
            <span className="qs-stat-label">Totales</span>
          </div>
        </div>

        <div className="qs-section-title">
          Insignias ({badges.size}/{BADGES.length})
        </div>
        <div className="qs-badges-grid">
          {BADGES.map((b) => {
            const desbloqueada = badges.has(b.id);
            return (
              <div
                key={b.id}
                className={`qs-badge ${desbloqueada ? '' : 'qs-badge-locked'}`}
                title={b.descripcion}
              >
                <div className="qs-badge-emoji">{desbloqueada ? b.emoji : '🔒'}</div>
                <div className="qs-badge-name">{b.nombre}</div>
              </div>
            );
          })}
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Progreso;
