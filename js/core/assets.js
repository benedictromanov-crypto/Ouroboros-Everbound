window.Assets = {
  images: {},
  loadedCount: 0,
  totalCount: 0,

  loadAll(manifest, onComplete) {
    const entries = Object.entries(manifest);
    this.totalCount = entries.length;
    this.loadedCount = 0;

    if (entries.length === 0) {
      if (onComplete) onComplete();
      return;
    }

    const done = () => {
      this.loadedCount += 1;
      if (this.loadedCount >= this.totalCount && onComplete) {
        onComplete();
      }
    };

    for (const [key, src] of entries) {
      const img = new Image();
      img.onload = () => done();
      img.onerror = () => {
        console.warn(`[Assets] Não foi possível carregar: ${src}`);
        done();
      };
      img.src = src;
      this.images[key] = img;
    }
  },

  get(key) {
    return this.images[key] || null;
  },

  isReady(key) {
    const img = this.images[key];
    return Boolean(img && img.complete && img.naturalWidth > 0);
  }
};
