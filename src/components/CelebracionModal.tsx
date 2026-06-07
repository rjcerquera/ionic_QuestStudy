import { IonButton, IonContent, IonModal } from '@ionic/react';

interface Props {
  isOpen: boolean;
  xp: number;
  racha: number;
  onClose: () => void;
}

const CelebracionModal: React.FC<Props> = ({ isOpen, xp, racha, onClose }) => (
  <IonModal
    isOpen={isOpen}
    onDidDismiss={onClose}
    initialBreakpoint={0.55}
    breakpoints={[0, 0.55]}
  >
    <IonContent>
      <div className="qs-celebration">
        <div className="qs-celebration-emoji">🎉</div>
        <h2>¡Misión completada!</h2>
        <div className="qs-celebration-xp">+{xp} XP</div>
        <p>
          🔥 Racha de <strong>{racha}</strong> {racha === 1 ? 'día' : 'días'}
        </p>
        <IonButton expand="block" onClick={onClose} style={{ marginTop: 16 }}>
          ¡Seguir!
        </IonButton>
      </div>
    </IonContent>
  </IonModal>
);

export default CelebracionModal;
