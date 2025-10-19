import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { VideoView, useVideoPlayer } from 'expo-video';
import { useState, useEffect } from 'react';
import Slider from '@react-native-community/slider';

export default function VideoCropper({ video, onNext, onBack }) {
  const [videoDuration, setVideoDuration] = useState(0);
  const [startTime, setStartTime] = useState(0);
  const [endTime, setEndTime] = useState(5);
  const [isReady, setIsReady] = useState(false);

  const player = useVideoPlayer(video.uri, player => {
    player.loop = false;
  });

  useEffect(() => {
    console.log('Video player hazırlanıyor...');
    
    const checkVideoReady = () => {
      if (player && player.duration > 0) {
        console.log('Video hazır! Duration:', player.duration);
        setVideoDuration(player.duration);
        setEndTime(Math.min(5, player.duration));
        setIsReady(true);
      } else {
        console.log('Video henüz hazır değil...');
      }
    };

    const timer = setTimeout(checkVideoReady, 1000);
    
    return () => clearTimeout(timer);
  }, [player]);

  const handleStartChange = (value) => {
    console.log('Start değişti:', value);
    setStartTime(value);
    
    if (value + 5 > videoDuration) {
      setEndTime(videoDuration);
    } else {
      setEndTime(value + 5);
    }

    if (player) {
      player.currentTime = value;
    }
  };

  const handleNext = () => {
    console.log('Next basildi');
    
    if (!isReady) {
      Alert.alert('Bekle', 'Video yükleniyor...');
      return;
    }

    if (videoDuration < 5) {
      Alert.alert('Hata', 'Video çok kısa, en az 5 saniye olmalı');
      return;
    }

    console.log('Crop data:', { startTime, endTime, duration: endTime - startTime });

    onNext({
      startTime: startTime,
      endTime: endTime,
      duration: endTime - startTime,
    });
  };

  return (
    <View className="flex-1 p-4">
      <View className="bg-black rounded-lg overflow-hidden mb-4" style={{ height: 300 }}>
        <VideoView
          player={player}
          style={{ width: '100%', height: '100%' }}
          contentFit="contain"
          nativeControls
        />
      </View>

      <View className="bg-gray-50 p-4 rounded-lg mb-4">
        <View className="flex-row justify-between items-center mb-2">
          <Text className="font-bold text-lg">5 Saniyelik Bölüm Seç</Text>
          {!isReady && (
            <Text className="text-sm text-gray-500">Yükleniyor...</Text>
          )}
        </View>
        
        {isReady && (
          <>
            <Text className="text-gray-500 text-sm mb-4">
              Toplam süre: {videoDuration.toFixed(1)} saniye
            </Text>

            <View className="mb-4">
              <Text className="text-gray-600 mb-2">
                Başlangıç: {startTime.toFixed(1)}s
              </Text>
              <Slider
                value={startTime}
                onValueChange={handleStartChange}
                minimumValue={0}
                maximumValue={Math.max(0, videoDuration - 5)}
                step={0.1}
                minimumTrackTintColor="#3B82F6"
                maximumTrackTintColor="#D1D5DB"
                thumbTintColor="#3B82F6"
              />
            </View>

            <View className="flex-row justify-between bg-blue-50 p-3 rounded">
              <Text className="text-gray-700 font-medium">
                {startTime.toFixed(1)}s - {endTime.toFixed(1)}s
              </Text>
              <Text className="text-blue-600 font-bold">
                {(endTime - startTime).toFixed(1)}s
              </Text>
            </View>
          </>
        )}
      </View>

      <View className="flex-row gap-3">
        <TouchableOpacity
          onPress={onBack}
          className="flex-1 bg-gray-200 py-4 rounded-lg"
        >
          <Text className="text-center font-bold text-gray-700">Geri</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          onPress={handleNext}
          className="flex-1 bg-blue-500 py-4 rounded-lg"
          disabled={!isReady}
        >
          <Text className="text-center font-bold text-white">İleri</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
