import React, { useEffect } from 'react';
import { View, StyleSheet, StatusBar, Alert } from 'react-native';
import { ConversationList } from '@/src/components/messaging/ConversationList';
import { useMessaging } from '@/src/hooks/useMessaging';
import { useAuth } from '@/src/hooks/useAuth';
import { router, useFocusEffect } from 'expo-router';
import { ConversationWithDetails } from '@/src/types/messaging';
import { useCallback } from 'react';

export default function MessagesScreen() {
  console.log('💬 ConversationScreen: Component mounted');
  
  const { user } = useAuth();
  console.log('💬 ConversationScreen: User:', user ? `${user.id?.substring(0, 8)}...` : 'None');
  
  const {
    conversations,
    loading,
    refreshing,
    hasMore,
    error,
    refreshConversations,
    loadMoreConversations,
    updateUnreadCount
  } = useMessaging({
    enableRealtime: true,
    enableTypingIndicators: true,
    autoMarkAsRead: false // Don't auto-mark as read on conversations list
  });

  console.log('💬 ConversationScreen: Hook state:', {
    conversationsCount: conversations?.length || 0,
    loading,
    error: error ? 'Error present' : 'No error'
  });

  const handleConversationPress = (conversation: ConversationWithDetails) => {
    console.log('Conversation pressed:', { id: conversation.id, conversation });

    if (!conversation.id) {
      Alert.alert('Error', 'Invalid conversation ID');
      return;
    }

    router.push(`/conversation/${conversation.id}`);
  };

  // Refresh conversations when screen comes back into focus
  useFocusEffect(
    useCallback(() => {
      console.log('💬 ConversationScreen: Screen focused, refreshing conversations');
      refreshConversations();
      updateUnreadCount();
    }, [refreshConversations, updateUnreadCount])
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF" />
      
      <ConversationList
        conversations={conversations}
        currentUserId={user?.id || ''}
        onConversationPress={handleConversationPress}
        onRefresh={refreshConversations}
        refreshing={refreshing}
        loading={loading}
        onLoadMore={loadMoreConversations}
        hasMore={hasMore}
        emptyStateTitle="No messages yet"
        emptyStateMessage="Start a conversation by messaging a provider about their services, or wait for clients to contact you."
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },
});