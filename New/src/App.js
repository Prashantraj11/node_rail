// App.js — Root application layout
// Three-part layout: fixed toolbar → flexible canvas → fixed submit bar

import { PipelineToolbar } from './toolbar';
import { PipelineUI }      from './ui';
import { SubmitButton }    from './submit';

const App = () => (
  <div
    id="app-root"
    style={{
      display:       'flex',
      flexDirection: 'column',
      height:        '100vh',
      width:         '100vw',
      overflow:      'hidden',
    }}
  >
    <PipelineToolbar />
    <PipelineUI />
    <SubmitButton />
  </div>
);

export default App;
