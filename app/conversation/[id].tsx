import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  StatusBar,
  TouchableOpacity,
  SafeAreaView,
  Alert,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useHeaderHeight } from '@react-navigation/elements';
import { useLocalSearchParams, router, Stack, useFocusEffect } from 'expo-router';
import { MessageBubble } from '@/src/components/messaging/MessageBubble';
import { MessageInput } from '@/src/components/messaging/MessageInput';
import { useConversation } from '@/src/hooks/useMessaging';
import { useAuth } from '@/src/hooks/useAuth';
import { Message } from '@/src/types/messaging';

export default function ConversationScreen() {
  const { id: conversationId } = useLocalSearchParams<{ id: string }>();
  const { user } = useAuth();
  const flatListRef = useRef<FlatList>(null);
  const [replyToMessage, setReplyToMessage] = useState<Message | null>(null);
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const keyboardOffset = headerHeight + (insets?.bottom || 0);

  // Validate conversation ID
  if (!conversationId || Array.isArray(conversationId)) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Invalid conversation ID</Text>
        <TouchableOpacity 
          style={styles.retryButton}
          onPress={() => router.back()}
        >
          <Text style={styles.retryButtonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const {
    conversation,
    messages,
    loading,
    refreshing,
    hasMore,
    error,
    typingUsers,
    sendMessage,
    refreshMessages,
    loadMoreMessages,
    startTyping,
    stopTyping,
    forceMarkAsRead
  } = useConversation({
    conversationId: conversationId as string,
    enableRealtime: true,
    enableTypingIndicators: true,
    autoMarkAsRead: true
  });

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (messages.length > 0 && flatListRef.current) {
      const timer = setTimeout(() => {
        flatListRef.current?.scrollToEnd({ animated: true });
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [messages.length]);

  // Mark conversation as read when screen loses focus (user navigates away)
  useFocusEffect(
    useCallback(() => {
      // Mark as read when screen comes into focus
      forceMarkAsRead();

      return () => {
        // Mark as read when screen loses focus (user navigates away)
        forceMarkAsRead();
      };
    }, [forceMarkAsRead])
  );

  const handleSendMessage = async (content: string, attachments: any[] = []) => {
    try {
      if (typeof sendMessage === 'function') {
        await sendMessage(content, attachments);
        setReplyToMessage(null); // Clear reply after sending
      } else {
        console.error('sendMessage is not a function:', typeof sendMessage);
      }
    } catch (error) {
      console.error('Failed to send message:', error);
      Alert.alert('Error', 'Failed to send message. Please try again.');
    }
  };

  const handleReply = (message: Message) => {
    setReplyToMessage(message);
  };

  const handleCancelReply = () => {
    setReplyToMessage(null);
  };

  const getConversationTitle = () => {
    if (!conversation) return 'Chat';
    
    if (conversation.title) {
      return conversation.title;
    }

    if (conversation.type === 'direct') {
      const otherParticipant = conversation.participants.find(p => p.userId !== user?.id);
      return otherParticipant?.userName || 'Unknown User';
    }

    // Group conversation
    const participantNames = conversation.participants
      .filter(p => p.userId !== user?.id)
      .map(p => p.userName || 'Unknown')
      .slice(0, 2);
    
    if (participantNames.length === 0) return 'You';
    if (participantNames.length === 1) return participantNames[0];
    return `${participantNames[0]}, ${participantNames[1]}${conversation.participants.length > 3 ? '...' : ''}`;
  };

  const renderMessage = ({ item: message }: { item: Message }) => {
    const isCurrentUser = message.senderId === user?.id;
    
    return (
      <MessageBubble
        message={message}
        isCurrentUser={isCurrentUser}
        showSenderName={!isCurrentUser && conversation?.type === 'group'}
        showTimestamp={true}
        onReply={() => handleReply(message)}
      />
    );
  };

  const renderTypingIndicator = () => {
    if (typingUsers.length === 0) return null;

    const typingNames = typingUsers.map(t => t.userName || 'Someone').join(', ');
    const isTypingText = typingUsers.length === 1 
      ? `${typingNames} is typing...`
      : `${typingNames} are typing...`;

    return (
      <View style={styles.typingIndicator}>
        <Text style={styles.typingText}>{isTypingText}</Text>
        <View style={styles.typingDots}>
          <View style={[styles.typingDot, { animationDelay: '0ms' }]} />
          <View style={[styles.typingDot, { animationDelay: '150ms' }]} />
          <View style={[styles.typingDot, { animationDelay: '300ms' }]} />
        </View>
      </View>
    );
  };

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Text style={styles.emptyStateIcon}>💬</Text>
      <Text style={styles.emptyStateText}>
        Start the conversation by sending a message!
      </Text>
    </View>
  );

  const renderHeader = () => (
    <>
      {hasMore && (
        <TouchableOpacity 
          style={styles.loadMoreButton}
          onPress={loadMoreMessages}
          disabled={loading}
        >
          <Text style={styles.loadMoreText}>
            {loading ? 'Loading...' : 'Load older messages'}
          </Text>
        </TouchableOpacity>
      )}
    </>
  );

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Failed to load conversation</Text>
        <TouchableOpacity 
          style={styles.retryButton}
          onPress={refreshMessages}
        >
          <Text style={styles.retryButtonText}>Try Again</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen 
        options={{
          title: getConversationTitle(),
          headerBackTitle: 'Messages'
        }}
      />
      
      <StatusBar barStyle="dark-content" backgroundColor="#FFF" />

      <KeyboardAvoidingView 
        style={styles.keyboardAvoidingView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={keyboardOffset}
      >
        <FlatList
          ref={flatListRef}
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={renderMessage}
          style={styles.messagesList}
          contentContainerStyle={messages.length === 0 ? styles.emptyContainer : undefined}
          ListEmptyComponent={renderEmptyState}
          ListHeaderComponent={renderHeader}
          onRefresh={refreshMessages}
          refreshing={refreshing}
          maintainVisibleContentPosition={{
            minIndexForVisible: 0,
            autoscrollToTopThreshold: 10
          }}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode={Platform.OS === 'ios' ? 'interactive' : 'on-drag'}
          inverted={false}
        />

        {renderTypingIndicator()}

        <MessageInput
          conversationId={conversationId as string}
          onSendMessage={handleSendMessage}
          onStartTyping={startTyping}
          onStopTyping={stopTyping}
          replyToMessage={replyToMessage}
          onCancelReply={handleCancelReply}
          placeholder="Type a message..."
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  messagesList: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    paddingHorizontal: 40,
  },
  emptyStateIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyStateText: {
    fontSize: 16,
    color: '#8E8E93',
    textAlign: 'center',
    lineHeight: 22,
  },
  loadMoreButton: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    marginVertical: 8,
  },
  loadMoreText: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '500',
  },
  typingIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#F8F8F8',
  },
  typingText: {
    fontSize: 12,
    color: '#8E8E93',
    marginRight: 8,
  },
  typingDots: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  typingDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#8E8E93',
    marginHorizontal: 1,
    // Add animation in a real implementation
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  errorText: {
    fontSize: 18,
    color: '#FF3B30',
    textAlign: 'center',
    marginBottom: 20,
  },
  retryButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  retryButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
