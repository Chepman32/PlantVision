import React, { useState } from 'react';
import { View, StyleSheet, Image, Dimensions, Modal, Pressable } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { PanGestureHandler, PinchGestureHandler } from 'react-native-gesture-handler';
import { Text, Button } from '@/ui/components';
import { colors, spacing } from '@/ui/tokens';
import { useImageViewerGestures } from '@/ui/animations/useAdvancedGestures';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const THUMBNAIL_SIZE = (SCREEN_WIDTH - spacing[8] * 2 - spacing[2] * 2) / 3;

interface PhotoGalleryProps {
  photos: string[];
  onAddPhoto?: () => void;
  onDeletePhoto?: (index: number) => void;
}

/**
 * Photo Gallery Component
 * Grid view with full-screen viewer and gesture support
 */
export const PhotoGallery: React.FC<PhotoGalleryProps> = ({
  photos,
  onAddPhoto,
  onDeletePhoto,
}) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [viewerVisible, setViewerVisible] = useState(false);

  const handlePhotoPress = (index: number) => {
    setSelectedIndex(index);
    setViewerVisible(true);
  };

  const handleCloseViewer = () => {
    setViewerVisible(false);
    setTimeout(() => setSelectedIndex(null), 300);
  };

  const handleDelete = () => {
    if (selectedIndex !== null && onDeletePhoto) {
      onDeletePhoto(selectedIndex);
      handleCloseViewer();
    }
  };

  return (
    <View style={styles.container}>
      {/* Thumbnail Grid */}
      <View style={styles.grid}>
        {photos.map((uri, index) => (
          <Pressable
            key={index}
            onPress={() => handlePhotoPress(index)}
            style={styles.thumbnail}
          >
            <Image source={{ uri }} style={styles.thumbnailImage} />
          </Pressable>
        ))}

        {/* Add Photo Button */}
        {onAddPhoto && (
          <Pressable onPress={onAddPhoto} style={styles.addButton}>
            <Text variant="displayMedium">+</Text>
            <Text variant="captionSmall">Add Photo</Text>
          </Pressable>
        )}
      </View>

      {/* Full-Screen Viewer Modal */}
      <Modal
        visible={viewerVisible}
        transparent
        animationType="fade"
        onRequestClose={handleCloseViewer}
      >
        <View style={styles.modalContainer}>
          {selectedIndex !== null && (
            <PhotoViewer
              uri={photos[selectedIndex]}
              onClose={handleCloseViewer}
              onDelete={onDeletePhoto ? handleDelete : undefined}
            />
          )}
        </View>
      </Modal>
    </View>
  );
};

interface PhotoViewerProps {
  uri: string;
  onClose: () => void;
  onDelete?: () => void;
}

const PhotoViewer: React.FC<PhotoViewerProps> = ({ uri, onClose, onDelete }) => {
  const { gesture, translateX, translateY, scale, reset } = useImageViewerGestures();

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { scale: scale.value },
    ],
  }));

  return (
    <View style={styles.viewerContainer}>
      {/* Close Button */}
      <Pressable onPress={onClose} style={styles.closeButton}>
        <Text variant="labelLarge" color={colors.text.primary.dark}>
          ✕
        </Text>
      </Pressable>

      {/* Image with gestures */}
      <PanGestureHandler onGestureEvent={gesture}>
        <PinchGestureHandler onGestureEvent={gesture}>
          <Animated.View style={styles.imageContainer}>
            <Animated.Image
              source={{ uri }}
              style={[styles.fullImage, animatedStyle]}
              resizeMode="contain"
            />
          </Animated.View>
        </PinchGestureHandler>
      </PanGestureHandler>

      {/* Actions */}
      <View style={styles.viewerActions}>
        {onDelete && (
          <Button
            title="Delete"
            onPress={onDelete}
            variant="ghost"
            style={styles.actionButton}
          />
        )}
        <Button
          title="Reset Zoom"
          onPress={reset}
          variant="ghost"
          style={styles.actionButton}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing[2],
  },
  thumbnail: {
    width: THUMBNAIL_SIZE,
    height: THUMBNAIL_SIZE,
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: colors.surface.lightElevated,
  },
  thumbnailImage: {
    width: '100%',
    height: '100%',
  },
  addButton: {
    width: THUMBNAIL_SIZE,
    height: THUMBNAIL_SIZE,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: colors.border.light,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface.lightElevated,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.95)',
  },
  viewerContainer: {
    flex: 1,
  },
  closeButton: {
    position: 'absolute',
    top: 50,
    right: spacing[6],
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.overlay.medium,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  imageContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fullImage: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
  },
  viewerActions: {
    position: 'absolute',
    bottom: 40,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing[4],
  },
  actionButton: {
    minWidth: 120,
  },
});
