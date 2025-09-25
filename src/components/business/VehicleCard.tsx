import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, StyleProp, ViewStyle } from 'react-native';
import { ClientVehicle } from '../../types/models';

interface VehicleCardProps {
  vehicle: ClientVehicle;
  onPress?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  style?: StyleProp<ViewStyle>;
  showActions?: boolean;
  selected?: boolean;
}

export const VehicleCard: React.FC<VehicleCardProps> = ({
  vehicle,
  onPress,
  onEdit,
  onDelete,
  style,
  showActions = false,
  selected = false,
}) => {
  const hasImages = vehicle.images && vehicle.images.length > 0;

  return (
    <TouchableOpacity
      style={[
        styles.container,
        selected && styles.selectedContainer,
        style
      ]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      {hasImages && (
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: vehicle.images![0] }}
            style={styles.image}
            resizeMode="cover"
          />
          {vehicle.images!.length > 1 && (
            <View style={styles.imageCount}>
              <Text style={styles.imageCountText}>+{vehicle.images!.length - 1}</Text>
            </View>
          )}
        </View>
      )}

      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.model} numberOfLines={1}>
            {vehicle.model}
          </Text>
          <Text style={styles.year}>{vehicle.year}</Text>
        </View>

        <View style={styles.details}>
          <View style={styles.colorRow}>
            <View style={[styles.colorDot, { backgroundColor: getColorValue(vehicle.color) }]} />
            <Text style={styles.colorText}>{vehicle.color}</Text>
          </View>
        </View>

        {showActions && (
          <View style={styles.actionButtons}>
            {onEdit && (
              <TouchableOpacity
                style={[styles.actionButton, styles.editButton]}
                onPress={onEdit}
              >
                <Text style={styles.actionButtonText}>Edit</Text>
              </TouchableOpacity>
            )}
            {onDelete && (
              <TouchableOpacity
                style={[styles.actionButton, styles.deleteButton]}
                onPress={onDelete}
              >
                <Text style={[styles.actionButtonText, styles.deleteButtonText]}>Delete</Text>
              </TouchableOpacity>
            )}
          </View>
        )}

        {selected && (
          <View style={styles.selectedIndicator}>
            <Text style={styles.selectedText}>✓ Selected</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};

// Helper function to get color values for common color names
const getColorValue = (colorName: string): string => {
  const colors: { [key: string]: string } = {
    // Common car colors
    black: '#1a1a1a',
    white: '#ffffff',
    silver: '#c0c0c0',
    gray: '#808080',
    grey: '#808080',
    red: '#dc3545',
    blue: '#007bff',
    green: '#28a745',
    yellow: '#ffc107',
    orange: '#fd7e14',
    purple: '#6f42c1',
    brown: '#8b4513',
    gold: '#ffd700',
    burgundy: '#800020',
    navy: '#000080',
    maroon: '#800000',
  };

  return colors[colorName.toLowerCase()] || '#666666';
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    overflow: 'hidden',
  },
  selectedContainer: {
    borderWidth: 2,
    borderColor: '#007AFF',
  },
  imageContainer: {
    height: 120,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imageCount: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  imageCountText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  content: {
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  model: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
    flex: 1,
  },
  year: {
    fontSize: 16,
    fontWeight: '500',
    color: '#666666',
  },
  details: {
    marginBottom: 12,
  },
  colorRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  colorDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  colorText: {
    fontSize: 14,
    color: '#666666',
    fontWeight: '500',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 8,
  },
  actionButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 6,
    flex: 1,
    alignItems: 'center',
  },
  editButton: {
    backgroundColor: '#007AFF',
  },
  deleteButton: {
    backgroundColor: '#F8F9FA',
    borderWidth: 1,
    borderColor: '#DC3545',
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  deleteButtonText: {
    color: '#DC3545',
  },
  selectedIndicator: {
    backgroundColor: '#E7F3FF',
    padding: 8,
    borderRadius: 6,
    alignItems: 'center',
    marginTop: 8,
  },
  selectedText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#007AFF',
  },
});