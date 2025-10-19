import { View, Text } from 'react-native';
import { VideoView, useVideoPlayer } from 'expo-video';

export default function VideoPlayerComponent({ uri, loop = true, style, showControls = true }) {
  const player = useVideoPlayer(uri, player => {
    player.loop = loop;
    player.muted = false;
  });

  if (!uri) {
    console.log('Video URI yok!');
    return (
      <View style={style} className="bg-gray-900 items-center justify-center">
        <Text className="text-white">Video yok</Text>
      </View>
    );
  }

  return (
    <View style={style}>
      <VideoView
        player={player}
        style={{ width: '100%', height: '100%' }}
        contentFit="contain"
        nativeControls={showControls}
        allowsPictureInPicture
      />
    </View>
  );
}
