import { IonIcon, IonItem, IonLabel, IonNote } from '@ionic/react';
import { checkmarkCircle, chevronForward, timeOutline } from 'ionicons/icons';
import type { Mission } from '../domain/types';
import { EMOJI_DIFICULTAD, ETIQUETA_DIFICULTAD, xpDeMision } from '../domain/gamification';

interface Props {
  mission: Mission;
  onClick?: () => void;
}

const MissionItem: React.FC<Props> = ({ mission, onClick }) => {
  const hora = mission.completada
    ? `Completada ${mission.horaEjecucion ?? ''}`.trim()
    : mission.horaProgramada;

  return (
    <IonItem
      button={!!onClick}
      detail={false}
      onClick={onClick}
      className={mission.completada ? 'qs-mission-done' : undefined}
    >
      <div slot="start" style={{ fontSize: '1.6rem' }}>
        {mission.emoji}
      </div>
      <IonLabel>
        <h2 className="qs-mission-title">{mission.titulo}</h2>
        <p>
          {EMOJI_DIFICULTAD[mission.dificultad]} {ETIQUETA_DIFICULTAD[mission.dificultad]} ·{' '}
          {mission.duracionMin} min
        </p>
        <IonNote color="medium" style={{ fontSize: '0.8rem' }}>
          <IonIcon icon={mission.completada ? checkmarkCircle : timeOutline} /> {hora}
        </IonNote>
      </IonLabel>
      <span slot="end" className="qs-xp-badge">
        +{xpDeMision(mission)} XP
      </span>
      {onClick && <IonIcon slot="end" icon={chevronForward} color="medium" />}
    </IonItem>
  );
};

export default MissionItem;
