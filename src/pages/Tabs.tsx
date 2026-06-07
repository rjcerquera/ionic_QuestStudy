import { Redirect, Route } from 'react-router-dom';
import {
  IonIcon,
  IonLabel,
  IonRouterOutlet,
  IonTabBar,
  IonTabButton,
  IonTabs,
} from '@ionic/react';
import { calendar, home, list, trophy } from 'ionicons/icons';
import Inicio from './Inicio';
import Mapa from './Mapa';
import Misiones from './Misiones';
import Progreso from './Progreso';

const Tabs: React.FC = () => (
  <IonTabs>
    <IonRouterOutlet>
      <Route exact path="/tabs/inicio" component={Inicio} />
      <Route exact path="/tabs/mapa" component={Mapa} />
      <Route exact path="/tabs/misiones" component={Misiones} />
      <Route exact path="/tabs/progreso" component={Progreso} />
      <Route exact path="/tabs">
        <Redirect to="/tabs/inicio" />
      </Route>
    </IonRouterOutlet>
    <IonTabBar slot="bottom">
      <IonTabButton tab="inicio" href="/tabs/inicio">
        <IonIcon icon={home} />
        <IonLabel>Inicio</IonLabel>
      </IonTabButton>
      <IonTabButton tab="mapa" href="/tabs/mapa">
        <IonIcon icon={calendar} />
        <IonLabel>Mapa</IonLabel>
      </IonTabButton>
      <IonTabButton tab="misiones" href="/tabs/misiones">
        <IonIcon icon={list} />
        <IonLabel>Misiones</IonLabel>
      </IonTabButton>
      <IonTabButton tab="progreso" href="/tabs/progreso">
        <IonIcon icon={trophy} />
        <IonLabel>Progreso</IonLabel>
      </IonTabButton>
    </IonTabBar>
  </IonTabs>
);

export default Tabs;
