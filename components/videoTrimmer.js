import { trimVideo as expoTrimVideo } from 'expo-trim-video';
import * as FileSystem from 'expo-file-system/legacy';

export async function trimVideo(videoUri, start, end) {
  try {
    console.log('=== VIDEO KIRPMA BASLIYOR ===');
    console.log('URI:', videoUri);
    console.log('Start:', start, 'End:', end);
    
    if (!videoUri) {
      throw new Error('Video URI yok!');
    }

    const result = await expoTrimVideo({
      uri: videoUri,
      start: start,
      end: end
    });

    console.log('Kirpma tamamlandi, sonuc:', result);

    const timestamp = Date.now();
    const fileName = `trimmed_${timestamp}.mp4`;
    const newPath = `${FileSystem.documentDirectory}${fileName}`;
    
    console.log('Yeni path:', newPath);
    
    await FileSystem.copyAsync({
      from: result.uri,
      to: newPath
    });

    console.log('VIDEO KAYDEDILDI!');
    console.log('======================');
    return newPath;
    
  } catch (err) {
    console.error('!!! VIDEO KIRPMA HATASI !!!');
    console.error(err);
    throw new Error('Video kirpilamadi: ' + err.message);
  }
}

export function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}
