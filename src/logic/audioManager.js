import Sound from 'react-native-sound';

// Permet aux sons de jouer même si le téléphone est en mode "Silencieux"
Sound.setCategory('Playback');

class AudioManager {
  constructor() {
    this.musicVolume = 0.5; // Volume de base à 50%
    this.sfxVolume = 1.0;   // Bruitages à 100%
    this.bgMusic = null;
    this.btnSound = null;
    this.impactSounds = [];
    this._initialized = false;
    this.bgMusicLoaded = false;
    this.shouldPlayMusic = false;
  }

  /**
   * Initialise tous les sons.
   * À appeler UNE FOIS quand l'app est montée (dans un useEffect).
   * react-native-sound attend un nom de fichier (string), PAS un require().
   * Sur Android : les fichiers doivent être dans android/app/src/main/res/raw/
   */
  init() {
    if (this._initialized) return;
    this._initialized = true;

    // --- Musique de fond (compressée en MP3 pour économiser la mémoire) ---
    this.bgMusic = new Sound('bg_sound.mp3', Sound.MAIN_BUNDLE, (error) => {
      if (error) {
        console.warn('[AudioManager] Erreur chargement musique:', error);
        return;
      }
      this.bgMusicLoaded = true;
      this.bgMusic.setNumberOfLoops(-1); // -1 = Boucle infinie
      if (this.shouldPlayMusic) {
        this.startMusic();
      }
    });

    // --- Son UI (Boutons) ---
    this.btnSound = new Sound('menu_boutton_sound.wav', Sound.MAIN_BUNDLE, (error) => {
      if (error) console.warn('[AudioManager] Erreur chargement bouton:', error);
    });

    // --- Sons des graines (Tableau pour alterner) ---
    const impact1 = new Sound('impact_sound.wav', Sound.MAIN_BUNDLE, (error) => {
      if (error) console.warn('[AudioManager] Erreur chargement impact 1:', error);
    });

    const impact2 = new Sound('other_impact_sound.mp3', Sound.MAIN_BUNDLE, (error) => {
      if (error) console.warn('[AudioManager] Erreur chargement impact 2:', error);
    });

    this.impactSounds = [impact1, impact2];
  }

  // --- CONTRÔLES DU VOLUME ---
  setMusicVolume(volume) {
    this.musicVolume = volume;
    if (this.bgMusic) this.bgMusic.setVolume(volume);
  }

  setSfxVolume(volume) {
    this.sfxVolume = volume;
  }

  // --- LECTURE ---
  startMusic() {
    this.shouldPlayMusic = true;
    if (this.bgMusic && this.bgMusicLoaded) {
      this.bgMusic.setVolume(this.musicVolume);
      this.bgMusic.play((success) => {
        if (!success) console.warn('[AudioManager] Lecture musique échouée');
      });
    }
  }

  stopMusic() {
    this.shouldPlayMusic = false;
    if (this.bgMusic) this.bgMusic.stop();
  }

  playButtonSound() {
    if (this.btnSound) {
      this.btnSound.setVolume(this.sfxVolume);
      // setCurrentTime(0) remet au début, puis play()
      // Plus fiable que stop() → callback qui peut rater au 1er appel
      this.btnSound.setCurrentTime(0);
      this.btnSound.play();
    }
  }

  playGraineSound() {
    const randomIndex = Math.floor(Math.random() * this.impactSounds.length);
    const sound = this.impactSounds[randomIndex];
    if (sound) {
      sound.setVolume(this.sfxVolume);
      sound.setCurrentTime(0);
      sound.play();
    }
  }

  /**
   * Libère TOUTES les ressources audio natives.
   * À appeler quand l'app se démonte (cleanup du useEffect).
   */
  release() {
    if (this.bgMusic) { this.bgMusic.release(); this.bgMusic = null; }
    if (this.btnSound) { this.btnSound.release(); this.btnSound = null; }
    this.impactSounds.forEach(s => { if (s) s.release(); });
    this.impactSounds = [];
    this._initialized = false;
  }
}

// On exporte l'instance unique (mais l'init se fait plus tard via .init())
export const audioManager = new AudioManager();