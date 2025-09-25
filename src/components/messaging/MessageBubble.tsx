import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Message } from '@/src/types/messaging';

export interface MessageBubbleProps {
  message: Message;
  isCurrentUser: boolean;
  showSenderName?: boolean;
  showTimestamp?: boolean;
  onReply?: (message: Message) => void;
  onEdit?: (message: Message) => void;
  onDelete?: (messageId: string) => void;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({
  message,
  isCurrentUser,
  showSenderName = false,
  showTimestamp = true,
  onReply,
  onEdit,
  onDelete
}) => {
  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const handleLongPress = () => {
    // Show context menu for edit/delete/reply
    // Implementation depends on your UI library
  };

  const renderMessageContent = () => {
    switch (message.messageType) {
      case 'text':
        return (
          <Text style={[
            styles.messageText,
            isCurrentUser ? styles.currentUserText : styles.otherUserText
          ]}>
            {message.content}
          </Text>
        );

      case 'image':
        return (
          <View style={styles.imageContainer}>
            {message.attachments?.map((attachment, index) => (
              <Image
                key={index}
                source={{ uri: attachment.url }}
                style={styles.messageImage}
                resizeMode="cover"
              />
            ))}
            {message.content && (
              <Text style={[
                styles.messageText,
                styles.imageCaption,
                isCurrentUser ? styles.currentUserText : styles.otherUserText
              ]}>
                {message.content}
              </Text>
            )}
          </View>
        );

      case 'file':
        return (
          <TouchableOpacity style={styles.fileContainer}>
            <View style={styles.fileIcon}>
              <Text style={styles.fileIconText}>📎</Text>
            </View>
            <View style={styles.fileInfo}>
              <Text style={[
                styles.fileName,
                isCurrentUser ? styles.currentUserText : styles.otherUserText
              ]}>
                {message.attachments?.[0]?.fileName || 'File'}
              </Text>
              <Text style={[
                styles.fileSize,
                isCurrentUser ? styles.currentUserSecondaryText : styles.otherUserSecondaryText
              ]}>
                {message.attachments?.[0]?.size ? 
                  `${Math.round(message.attachments[0].size / 1024)} KB` : 
                  'Unknown size'
                }
              </Text>
            </View>
          </TouchableOpacity>
        );

      case 'system':
        return (
          <Text style={styles.systemMessageText}>
            {message.content}
          </Text>
        );

      default:
        return (
          <Text style={[
            styles.messageText,
            isCurrentUser ? styles.currentUserText : styles.otherUserText
          ]}>
            {message.content}
          </Text>
        );
    }
  };

  const renderReplyTo = () => {
    if (!message.replyToId || !message.replyToContent) return null;

    return (
      <View style={styles.replyContainer}>
        <View style={styles.replyBar} />
        <View style={styles.replyContent}>
          <Text style={styles.replyAuthor}>
            {message.replyToSenderName || 'Unknown'}
          </Text>
          <Text style={styles.replyText} numberOfLines={2}>
            {message.replyToContent}
          </Text>
        </View>
      </View>
    );
  };

  if (message.messageType === 'system') {
    return (
      <View style={styles.systemMessageContainer}>
        <Text style={styles.systemMessageText}>
          {message.content}
        </Text>
        {showTimestamp && (
          <Text style={styles.systemTimestamp}>
            {formatTime(message.createdAt)}
          </Text>
        )}
      </View>
    );
  }

  return (
    <View style={[
      styles.messageContainer,
      isCurrentUser ? styles.currentUserContainer : styles.otherUserContainer
    ]}>
      {showSenderName && !isCurrentUser && (
        <View style={styles.senderInfo}>
          {message.senderAvatar && (
            <Image source={{ uri: message.senderAvatar }} style={styles.avatar} />
          )}
          <Text style={styles.senderName}>
            {message.senderName || 'Unknown'}
          </Text>
        </View>
      )}
      
      <TouchableOpacity
        style={[
          styles.messageBubble,
          isCurrentUser ? styles.currentUserBubble : styles.otherUserBubble
        ]}
        onLongPress={handleLongPress}
        activeOpacity={0.8}
      >
        {renderReplyTo()}
        {renderMessageContent()}
        
        <View style={styles.messageFooter}>
          {showTimestamp && (
            <Text style={[
              styles.timestamp,
              isCurrentUser ? styles.currentUserSecondaryText : styles.otherUserSecondaryText
            ]}>
              {formatTime(message.createdAt)}
            </Text>
          )}
          
          {message.editedAt && (
            <Text style={[
              styles.editedLabel,
              isCurrentUser ? styles.currentUserSecondaryText : styles.otherUserSecondaryText
            ]}>
              edited
            </Text>
          )}
          
          {isCurrentUser && (
            <View style={styles.messageStatus}>
              <Text style={styles.statusIndicator}>✓</Text>
            </View>
          )}
        </View>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  messageContainer: {
    marginVertical: 2,
    paddingHorizontal: 16,
  },
  currentUserContainer: {
    alignItems: 'flex-end',
  },
  otherUserContainer: {
    alignItems: 'flex-start',
  },
  senderInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  avatar: {
    width: 20,
    height: 20,
    borderRadius: 10,
    marginRight: 6,
  },
  senderName: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
  },
  messageBubble: {
    maxWidth: '80%',
    padding: 12,
    borderRadius: 18,
    position: 'relative',
  },
  currentUserBubble: {
    backgroundColor: '#007AFF',
    borderBottomRightRadius: 6,
  },
  otherUserBubble: {
    backgroundColor: '#F1F1F1',
    borderBottomLeftRadius: 6,
  },
  replyContainer: {
    flexDirection: 'row',
    marginBottom: 8,
    opacity: 0.7,
  },
  replyBar: {
    width: 3,
    backgroundColor: '#FFF',
    marginRight: 8,
    borderRadius: 1.5,
  },
  replyContent: {
    flex: 1,
  },
  replyAuthor: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFF',
    marginBottom: 2,
  },
  replyText: {
    fontSize: 12,
    color: '#FFF',
  },
  messageText: {
    fontSize: 16,
    lineHeight: 20,
  },
  currentUserText: {
    color: '#FFF',
  },
  otherUserText: {
    color: '#000',
  },
  currentUserSecondaryText: {
    color: 'rgba(255, 255, 255, 0.7)',
  },
  otherUserSecondaryText: {
    color: 'rgba(0, 0, 0, 0.5)',
  },
  imageContainer: {
    overflow: 'hidden',
    borderRadius: 12,
  },
  messageImage: {
    width: 200,
    height: 200,
    borderRadius: 12,
  },
  imageCaption: {
    marginTop: 8,
  },
  fileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 8,
  },
  fileIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  fileIconText: {
    fontSize: 18,
  },
  fileInfo: {
    flex: 1,
  },
  fileName: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 2,
  },
  fileSize: {
    fontSize: 12,
  },
  messageFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginTop: 4,
  },
  timestamp: {
    fontSize: 11,
    marginRight: 4,
  },
  editedLabel: {
    fontSize: 10,
    fontStyle: 'italic',
    marginRight: 4,
  },
  messageStatus: {
    marginLeft: 4,
  },
  statusIndicator: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.7)',
  },
  systemMessageContainer: {
    alignItems: 'center',
    marginVertical: 8,
  },
  systemMessageText: {
    fontSize: 12,
    color: '#666',
    fontStyle: 'italic',
    textAlign: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.05)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  systemTimestamp: {
    fontSize: 10,
    color: '#999',
    marginTop: 4,
  },
});