import React, { useState, useRef } from 'react';
import { 
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Platform,
  Keyboard
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as DocumentPicker from 'expo-document-picker';
import { Message } from '@/src/types/messaging';
import { ImageAsset } from '@/src/types/images';

export interface MessageInputProps {
  conversationId: string;
  onSendMessage: (content: string, attachments?: any[]) => Promise<void>;
  onStartTyping?: () => void;
  onStopTyping?: () => void;
  replyToMessage?: Message | null;
  onCancelReply?: () => void;
  placeholder?: string;
  disabled?: boolean;
}

export const MessageInput: React.FC<MessageInputProps> = ({
  conversationId,
  onSendMessage,
  onStartTyping,
  onStopTyping,
  replyToMessage,
  onCancelReply,
  placeholder = 'Type a message...',
  disabled = false
}) => {
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [attachments, setAttachments] = useState<any[]>([]);
  const inputRef = useRef<TextInput>(null);
  const typingTimeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const handleTextChange = (text: string) => {
    setMessage(text);

    // Handle typing indicators
    if (text.length > 0 && !typingTimeoutRef.current) {
      onStartTyping?.();
    }

    // Clear previous timeout
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    // Set new timeout to stop typing
    typingTimeoutRef.current = setTimeout(() => {
      onStopTyping?.();
      typingTimeoutRef.current = undefined;
    }, 1000);
  };

  const handleSend = async () => {
    if ((!message.trim() && attachments.length === 0) || sending) return;

    setSending(true);
    try {
      await onSendMessage(message.trim(), attachments);
      setMessage('');
      setAttachments([]);
      onStopTyping?.();
      // Dismiss keyboard after successful send
      try {
        inputRef.current?.blur();
        Keyboard.dismiss();
      } catch {}
      
      // Clear typing timeout
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
        typingTimeoutRef.current = undefined;
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to send message. Please try again.');
    } finally {
      setSending(false);
    }
  };

  const handleImagePicker = async () => {
    try {
      // Request permission
      const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permissionResult.granted) {
        Alert.alert('Permission Required', 'Please allow access to your photo library to share images.');
        return;
      }

      // Launch image picker
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        quality: 0.8,
        allowsMultipleSelection: false,
      });

      if (!result.canceled && result.assets[0]) {
        const asset = result.assets[0];
        const imageAsset: ImageAsset = {
          uri: asset.uri,
          fileName: asset.fileName || 'image.jpg',
          type: asset.mimeType || 'image/jpeg',
          fileSize: asset.fileSize
        };

        setAttachments(prev => [...prev, {
          type: 'image',
          asset: imageAsset,
          preview: asset.uri
        }]);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to select image. Please try again.');
    }
  };

  const handleFilePicker = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: '*/*',
        copyToCacheDirectory: true,
      });

      if (!result.canceled && result.assets[0]) {
        const asset = result.assets[0];
        setAttachments(prev => [...prev, {
          type: 'file',
          asset: {
            uri: asset.uri,
            fileName: asset.name,
            type: asset.mimeType,
            fileSize: asset.size
          },
          preview: asset.name
        }]);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to select file. Please try again.');
    }
  };

  const removeAttachment = (index: number) => {
    setAttachments(prev => prev.filter((_, i) => i !== index));
  };

  const renderReplyPreview = () => {
    if (!replyToMessage) return null;

    return (
      <View style={styles.replyPreview}>
        <View style={styles.replyBar} />
        <View style={styles.replyContent}>
          <Text style={styles.replyToLabel}>
            Replying to {replyToMessage.senderName || 'Unknown'}
          </Text>
          <Text style={styles.replyToText} numberOfLines={2}>
            {replyToMessage.content}
          </Text>
        </View>
        <TouchableOpacity 
          onPress={onCancelReply}
          style={styles.cancelReplyButton}
        >
          <Text style={styles.cancelReplyText}>×</Text>
        </TouchableOpacity>
      </View>
    );
  };

  const renderAttachmentPreviews = () => {
    if (attachments.length === 0) return null;

    return (
      <View style={styles.attachmentPreviews}>
        {attachments.map((attachment, index) => (
          <View key={index} style={styles.attachmentPreview}>
            {attachment.type === 'image' ? (
              <Image 
                source={{ uri: attachment.preview }} 
                style={styles.imagePreview} 
              />
            ) : (
              <View style={styles.filePreview}>
                <Text style={styles.filePreviewText}>📎</Text>
                <Text style={styles.filePreviewName} numberOfLines={1}>
                  {attachment.preview}
                </Text>
              </View>
            )}
            <TouchableOpacity
              onPress={() => removeAttachment(index)}
              style={styles.removeAttachmentButton}
            >
              <Text style={styles.removeAttachmentText}>×</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {renderReplyPreview()}
      {renderAttachmentPreviews()}
      
      <View style={styles.inputContainer}>
        <TouchableOpacity
          onPress={handleImagePicker}
          style={styles.attachButton}
          disabled={disabled}
        >
          <Text style={styles.attachButtonText}>📷</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handleFilePicker}
          style={styles.attachButton}
          disabled={disabled}
        >
          <Text style={styles.attachButtonText}>📎</Text>
        </TouchableOpacity>

        <TextInput
          ref={inputRef}
          style={styles.textInput}
          value={message}
          onChangeText={handleTextChange}
          placeholder={placeholder}
          placeholderTextColor="#999"
          multiline
          maxLength={1000}
          editable={!disabled}
          returnKeyType="send"
          onSubmitEditing={handleSend}
          blurOnSubmit={false}
        />

        <TouchableOpacity
          onPress={handleSend}
          style={[
            styles.sendButton,
            (message.trim() || attachments.length > 0) && !sending
              ? styles.sendButtonActive
              : styles.sendButtonInactive
          ]}
          disabled={(!message.trim() && attachments.length === 0) || sending || disabled}
        >
          <Text style={[
            styles.sendButtonText,
            (message.trim() || attachments.length > 0) && !sending
              ? styles.sendButtonTextActive
              : styles.sendButtonTextInactive
          ]}>
            {sending ? '⏳' : '➤'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFF',
    borderTopWidth: 1,
    borderTopColor: '#E1E1E1',
  },
  replyPreview: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#F8F8F8',
    borderTopWidth: 1,
    borderTopColor: '#E1E1E1',
  },
  replyBar: {
    width: 3,
    height: 30,
    backgroundColor: '#007AFF',
    marginRight: 12,
    borderRadius: 1.5,
  },
  replyContent: {
    flex: 1,
  },
  replyToLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#007AFF',
    marginBottom: 2,
  },
  replyToText: {
    fontSize: 14,
    color: '#666',
  },
  cancelReplyButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#E1E1E1',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cancelReplyText: {
    fontSize: 16,
    color: '#666',
    fontWeight: 'bold',
  },
  attachmentPreviews: {
    flexDirection: 'row',
    padding: 8,
    backgroundColor: '#F8F8F8',
  },
  attachmentPreview: {
    position: 'relative',
    marginRight: 8,
  },
  imagePreview: {
    width: 60,
    height: 60,
    borderRadius: 8,
  },
  filePreview: {
    width: 60,
    height: 60,
    borderRadius: 8,
    backgroundColor: '#E1E1E1',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 4,
  },
  filePreviewText: {
    fontSize: 20,
    marginBottom: 2,
  },
  filePreviewName: {
    fontSize: 8,
    color: '#666',
    textAlign: 'center',
  },
  removeAttachmentButton: {
    position: 'absolute',
    top: -6,
    right: -6,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#FF3B30',
    justifyContent: 'center',
    alignItems: 'center',
  },
  removeAttachmentText: {
    fontSize: 12,
    color: '#FFF',
    fontWeight: 'bold',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    padding: 12,
    paddingTop: 8,
  },
  attachButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F1F1F1',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  attachButtonText: {
    fontSize: 16,
  },
  textInput: {
    flex: 1,
    minHeight: 36,
    maxHeight: 120,
    borderWidth: 1,
    borderColor: '#E1E1E1',
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 8,
    fontSize: 16,
    textAlignVertical: 'center',
    marginRight: 8,
  },
  sendButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButtonActive: {
    backgroundColor: '#007AFF',
  },
  sendButtonInactive: {
    backgroundColor: '#E1E1E1',
  },
  sendButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  sendButtonTextActive: {
    color: '#FFF',
  },
  sendButtonTextInactive: {
    color: '#999',
  },
});
