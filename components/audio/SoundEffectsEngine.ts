// Sound Effects Helper using Web Audio API / HTML5 Audio
export class SoundEngine {
  private static playSound(soundUrl: string) {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundUrl);
      audio.volume = 0.6; // صوت متوازن وغير مزعج
      audio.play().catch(() => {});
    }
  }

  static playPop() {
    // صوت ناعم عند النقر على الأزرار
    this.playSound('/audio/sfx/pop.mp3');
  }

  static playSuccess() {
    // صوت الاحتفال والنجاح
    this.playSound('/audio/sfx/sparkle_success.mp3');
  }

  static playCheer() {
    // ضحكة وتشجيع Roro و Leo
    this.playSound('/audio/sfx/cheer.mp3');
  }
}
