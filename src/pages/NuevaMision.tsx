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
  IonSelect,
  IonSelectOption,
  IonTextarea,
  IonTitle,
  IonToolbar,
  useIonToast,
} from '@ionic/react';
import { useHistory, useParams } from 'react-router-dom';
import type { Dificultad } from '../domain/types';
import { ETIQUETA_DIFICULTAD, todayISO, XP_POR_DIFICULTAD } from '../domain/gamification';
import { useGame } from '../state/GameContext';

const EMOJIS = ['📌', '📘', '💻', '🏃', '🎧', '🗂️', '🧹', '🛒', '🎯', '✍️'];

const NuevaMision: React.FC = () => {
  const history = useHistory();
  const { id } = useParams<{ id?: string }>();
  const { agregarMision, actualizarMision, misionPorId } = useGame();
  const [presentToast] = useIonToast();

  const existente = id ? misionPorId(id) : undefined;
  const edicion = !!existente;

  const [titulo, setTitulo] = useState(existente?.titulo ?? '');
  const [descripcion, setDescripcion] = useState(existente?.descripcion ?? '');
  const [fecha, setFecha] = useState(existente?.fecha ?? todayISO());
  const [duracionMin, setDuracionMin] = useState<number>(existente?.duracionMin ?? 30);
  const [dificultad, setDificultad] = useState<Dificultad>(existente?.dificultad ?? 'media');
  const [horaProgramada, setHoraProgramada] = useState(existente?.horaProgramada ?? '08:00');
  const [emoji, setEmoji] = useState(existente?.emoji ?? '📌');

  const guardar = () => {
    if (!titulo.trim()) {
      void presentToast({ message: 'El título es obligatorio.', duration: 1800, color: 'warning' });
      return;
    }
    const datos = {
      titulo: titulo.trim(),
      descripcion: descripcion.trim(),
      fecha,
      duracionMin: Number(duracionMin) || 0,
      dificultad,
      horaProgramada,
      emoji,
    };
    if (edicion && existente) {
      actualizarMision(existente.id, datos);
      void presentToast({ message: 'Misión actualizada.', duration: 1500, color: 'success' });
    } else {
      agregarMision(datos);
      void presentToast({ message: 'Misión creada.', duration: 1500, color: 'success' });
    }
    history.goBack();
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonButtons slot="start">
            <IonBackButton defaultHref="/tabs/misiones" />
          </IonButtons>
          <IonTitle>{edicion ? 'Editar misión' : 'Nueva misión'}</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        <IonList>
          <IonItem>
            <IonInput
              label="Título"
              labelPlacement="stacked"
              value={titulo}
              onIonInput={(e) => setTitulo(e.detail.value ?? '')}
              placeholder="Ej. Estudiar para el parcial"
            />
          </IonItem>
          <IonItem>
            <IonTextarea
              label="Descripción"
              labelPlacement="stacked"
              value={descripcion}
              onIonInput={(e) => setDescripcion(e.detail.value ?? '')}
              autoGrow
              placeholder="Detalles de la misión"
            />
          </IonItem>
          <IonItem>
            <IonInput
              type="date"
              label="Fecha"
              labelPlacement="stacked"
              value={fecha}
              onIonInput={(e) => setFecha(e.detail.value ?? '')}
            />
          </IonItem>
          <IonItem>
            <IonInput
              type="time"
              label="Hora programada"
              labelPlacement="stacked"
              value={horaProgramada}
              onIonInput={(e) => setHoraProgramada(e.detail.value ?? '')}
            />
          </IonItem>
          <IonItem>
            <IonInput
              type="number"
              label="Duración (min)"
              labelPlacement="stacked"
              value={duracionMin}
              min={5}
              onIonInput={(e) => setDuracionMin(Number(e.detail.value))}
            />
          </IonItem>
          <IonItem>
            <IonSelect
              label="Dificultad"
              labelPlacement="stacked"
              value={dificultad}
              onIonChange={(e) => setDificultad(e.detail.value as Dificultad)}
            >
              {(Object.keys(ETIQUETA_DIFICULTAD) as Dificultad[]).map((d) => (
                <IonSelectOption key={d} value={d}>
                  {ETIQUETA_DIFICULTAD[d]} (+{XP_POR_DIFICULTAD[d]} XP)
                </IonSelectOption>
              ))}
            </IonSelect>
          </IonItem>
          <IonItem>
            <IonSelect
              label="Ícono"
              labelPlacement="stacked"
              value={emoji}
              onIonChange={(e) => setEmoji(e.detail.value as string)}
            >
              {EMOJIS.map((em) => (
                <IonSelectOption key={em} value={em}>
                  {em}
                </IonSelectOption>
              ))}
            </IonSelect>
          </IonItem>
        </IonList>

        <IonItem lines="none">
          <IonLabel>Recompensa</IonLabel>
          <IonNote slot="end">
            <span className="qs-xp-badge">+{XP_POR_DIFICULTAD[dificultad]} XP</span>
          </IonNote>
        </IonItem>

        <div style={{ padding: 12 }}>
          <IonButton expand="block" onClick={guardar}>
            {edicion ? 'Guardar cambios' : 'Crear misión'}
          </IonButton>
          <IonButton expand="block" fill="clear" onClick={() => history.goBack()}>
            Cancelar
          </IonButton>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default NuevaMision;
