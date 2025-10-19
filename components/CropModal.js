import { View, Text, Modal, TouchableOpacity } from 'react-native';
import { useState, useEffect } from 'react';
import VideoSelector from './VideoSelector';
import VideoCropper from './VideoCropper';
import MetadataForm from './MetadataForm';

export default function CropModal({ visible, onClose }) {
  const [step, setStep] = useState(1);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [cropData, setCropData] = useState(null);

  useEffect(() => {
    if (!visible) {
      setTimeout(() => {
        setStep(1);
        setSelectedVideo(null);
        setCropData(null);
      }, 300);
    }
  }, [visible]);

  const handleVideoSelect = (video) => {
    console.log('Video secildi, step 2\'ye geciliyor');
    setSelectedVideo(video);
    setStep(2);
  };

  const handleCropComplete = (data) => {
    console.log('Kirpma tamamlandi:', data);
    setCropData(data);
    setStep(3);
  };

  const handleComplete = () => {
    console.log('Islem tamamlandi, modal kapatiliyor');
    setStep(1);
    setSelectedVideo(null);
    setCropData(null);
    onClose();
  };

  const handleClose = () => {
    console.log('Modal kapatildi');
    setStep(1);
    setSelectedVideo(null);
    setCropData(null);
    onClose();
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={handleClose}
    >
      <View className="flex-1 bg-white">
        <View className="p-4 border-b border-gray-200 flex-row justify-between items-center">
          <Text className="text-xl font-bold">
            Adım {step} / 3
          </Text>
          <TouchableOpacity onPress={handleClose}>
            <Text className="text-blue-500 text-lg">Kapat</Text>
          </TouchableOpacity>
        </View>

        {step === 1 && <VideoSelector onSelect={handleVideoSelect} />}
        
        {step === 2 && (
          <VideoCropper 
            video={selectedVideo} 
            onNext={handleCropComplete}
            onBack={() => {
              console.log('Geri tusuna basildi');
              setStep(1);
            }}
          />
        )}
        
        {step === 3 && (
          <MetadataForm 
            video={selectedVideo}
            cropData={cropData}
            onComplete={handleComplete}
            onBack={() => {
              console.log('Geri tusuna basildi (step 3)');
              setStep(2);
            }}
          />
        )}
      </View>
    </Modal>
  );
}
