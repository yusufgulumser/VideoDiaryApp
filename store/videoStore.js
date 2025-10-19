import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const useVideoStore = create((set, get) => ({
  videos: [],
  
  loadVideos: async () => {
    try {
      const savedVids = await AsyncStorage.getItem('videos');
      if (savedVids) {
        const parsed = JSON.parse(savedVids);
        console.log('videolar yuklendi:', parsed.length);
        set({ videos: parsed });
      } else {
        console.log('hic video yok');
      }
    } catch (err) {
      console.error('VIDEO YUKLEME HATASI:', err);
    }
  },
  
  addVideo: async (videoData) => {
    console.log('yeni video ekleniyor...', videoData);
    
    const newVid = {
      id: Date.now().toString(),
      ...videoData,
      createdAt: new Date().toISOString(),
    };
    
    const allVids = [...get().videos, newVid];
    set({ videos: allVids });
    
    try {
      await AsyncStorage.setItem('videos', JSON.stringify(allVids));
      console.log('video kaydedildi!');
    } catch (e) {
      console.log('kaydetme hatasi:', e);
    }
  },
  
  updateVideo: async (id, updates) => {
    console.log('Video guncelleniyor:', id);
    
    const updated = get().videos.map(vid => 
      vid.id === id ? { ...vid, ...updates } : vid
    );
    
    set({ videos: updated });
    await AsyncStorage.setItem('videos', JSON.stringify(updated));
  },
  
  deleteVideo: async (id) => {
    console.log('Siliniyor:', id);
    const filtered = get().videos.filter(v => v.id !== id);
    set({ videos: filtered });
    await AsyncStorage.setItem('videos', JSON.stringify(filtered));
    console.log('silindi');
  },
}));
