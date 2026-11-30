import React, { useState } from 'react';
import './App.css';
import { DEFAULT_INVITATION_DATA } from './config/weddingData';
import AudioPlayer from './components/AudioPlayer';
import WeddingInvitationView from './components/Invitation/WeddingInvitationView';

/**
 * App: Main Entry Point
 * Displays the Interactive Online Wedding Invitation
 * for Xuân Giang & Kiều Chinh (27.12.2026 Tiệc Cưới & 28.12.2026 Lễ Thành Hôn).
 */
function App() {
  const [audioPlaying, setAudioPlaying] = useState(false);

  return (
    <div className="app-invitation-container">
      {/* Interactive Online Wedding Invitation */}
      <WeddingInvitationView
        invitationData={DEFAULT_INVITATION_DATA}
        audioPlaying={audioPlaying}
        onToggleAudio={() => setAudioPlaying((prev) => !prev)}
      />

      {/* Background Wedding Music Player ("Em Đồng Ý (I Do)") */}
      <AudioPlayer
        isPlaying={audioPlaying}
        musicUrl={DEFAULT_INVITATION_DATA.musicUrl}
      />
    </div>
  );
}

export default App;
