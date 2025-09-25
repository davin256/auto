import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  RefreshControl
} from 'react-native';
import { ConversationWithDetails } from '@/src/types/messaging';

export interface ConversationListProps {
  conversations: ConversationWithDetails[];
  currentUserId: string;
  onConversationPress: (conversation: ConversationWithDetails) => void;
  onRefresh?: () => void;
  refreshing?: boolean;
  loading?: boolean;
  onLoadMore?: () => void;
  hasMore?: boolean;
  emptyStateTitle?: string;
  emptyStateMessage?: string;
}

export const ConversationList: React.FC<ConversationListProps> = ({
  conversations,
  currentUserId,
  onConversationPress,
  onRefresh,
  refreshing = false,
  loading = false,
  onLoadMore,
  hasMore = false,
  emptyStateTitle = 'No conversations',
  emptyStateMessage = 'Start a conversation by messaging a provider or client.'
}) => {
  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) {
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } else if (diffDays < 7) {
      return date.toLocaleDateString([], { weekday: 'short' });
    } else {
      return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
    }
  };

  const getConversationTitle = (conversation: ConversationWithDetails) => {
    if (conversation.title) {
      return conversation.title;
    }

    if (conversation.type === 'direct' && conversation.otherParticipant) {
      return conversation.otherParticipant.userName || 'Unknown User';
    }

    // For group conversations without titles
    const participantNames = conversation.participants
      .filter(p => p.userId !== currentUserId)
      .map(p => p.userName || 'Unknown')
      .slice(0, 2);
    
    if (participantNames.length === 0) return 'You';
    if (participantNames.length === 1) return participantNames[0];
    return `${participantNames[0]}, ${participantNames[1]}${conversation.participants.length > 3 ? '...' : ''}`;
  };

  const getConversationAvatar = (conversation: ConversationWithDetails) => {
    if (conversation.avatarUrl) {
      return conversation.avatarUrl;
    }

    if (conversation.type === 'direct' && conversation.otherParticipant?.userAvatar) {
      return conversation.otherParticipant.userAvatar;
    }

    return null;
  };

  const getLastMessagePreview = (conversation: ConversationWithDetails) => {
    if (!conversation.lastMessage) return 'No messages yet';

    const message = conversation.lastMessage;
    const isCurrentUser = message.senderId === currentUserId;
    const prefix = isCurrentUser ? 'You: ' : '';

    switch (message.messageType) {
      case 'text':
        return `${prefix}${message.content}`;
      case 'image':
        return `${prefix}📷 Photo`;
      case 'file':
        return `${prefix}📎 File`;
      case 'audio':
        return `${prefix}🎵 Voice message`;
      case 'video':
        return `${prefix}🎥 Video`;
      case 'location':
        return `${prefix}📍 Location`;
      case 'system':
        return message.content;
      default:
        return `${prefix}Message`;
    }
  };

  const renderConversationItem = ({ item: conversation }: { item: ConversationWithDetails }) => {
    const title = getConversationTitle(conversation);
    const avatar = getConversationAvatar(conversation);
    const lastMessagePreview = getLastMessagePreview(conversation);
    const hasUnread = conversation.unreadCount > 0;

    return (
      <TouchableOpacity
        style={[
          styles.conversationItem,
          hasUnread && styles.conversationItemUnread
        ]}
        onPress={() => onConversationPress(conversation)}
        activeOpacity={0.7}
      >
        <View style={styles.avatarContainer}>
          {avatar ? (
            <Image source={{ uri: avatar }} style={styles.avatar} />
          ) : (
            <View style={[styles.avatar, styles.defaultAvatar]}>
              <Text style={styles.defaultAvatarText}>
                {title.charAt(0).toUpperCase()}
              </Text>
            </View>
          )}
          {hasUnread && (
            <View style={styles.unreadBadge}>
              <Text style={styles.unreadBadgeText}>
                {conversation.unreadCount > 99 ? '99+' : conversation.unreadCount}
              </Text>
            </View>
          )}
        </View>

        <View style={styles.conversationContent}>
          <View style={styles.conversationHeader}>
            <Text
              style={[
                styles.conversationTitle,
                hasUnread && styles.conversationTitleUnread
              ]}
              numberOfLines={1}
            >
              {title}
            </Text>
            <Text style={styles.timestamp}>
              {formatTime(conversation.lastMessageAt)}
            </Text>
          </View>

          <View style={styles.conversationFooter}>
            <Text
              style={[
                styles.lastMessage,
                hasUnread && styles.lastMessageUnread
              ]}
              numberOfLines={2}
            >
              {lastMessagePreview}
            </Text>
            
            {conversation.type === 'group' && (
              <View style={styles.groupIndicator}>
                <Text style={styles.groupIndicatorText}>
                  {conversation.participants.length}
                </Text>
              </View>
            )}
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Text style={styles.emptyStateIcon}>💬</Text>
      <Text style={styles.emptyStateTitle}>{emptyStateTitle}</Text>
      <Text style={styles.emptyStateMessage}>{emptyStateMessage}</Text>
    </View>
  );

  const renderFooter = () => {
    if (!loading || conversations.length === 0) return null;

    return (
      <View style={styles.loadingFooter}>
        <Text style={styles.loadingText}>Loading more...</Text>
      </View>
    );
  };

  return (
    <FlatList
      data={conversations}
      keyExtractor={(item, index) => `${item.id}-${index}`}
      renderItem={renderConversationItem}
      style={styles.container}
      contentContainerStyle={conversations.length === 0 ? styles.emptyContainer : undefined}
      refreshControl={
        onRefresh ? (
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        ) : undefined
      }
      onEndReached={hasMore ? onLoadMore : undefined}
      onEndReachedThreshold={0.1}
      ListEmptyComponent={renderEmptyState}
      ListFooterComponent={renderFooter}
      showsVerticalScrollIndicator={false}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  conversationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E1E1E1',
    backgroundColor: '#FFF',
  },
  conversationItemUnread: {
    backgroundColor: '#F8F9FA',
  },
  avatarContainer: {
    position: 'relative',
    marginRight: 12,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  defaultAvatar: {
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  defaultAvatarText: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: '600',
  },
  unreadBadge: {
    position: 'absolute',
    top: -2,
    right: -2,
    backgroundColor: '#FF3B30',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFF',
  },
  unreadBadgeText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  conversationContent: {
    flex: 1,
    justifyContent: 'center',
  },
  conversationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  conversationTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    flex: 1,
  },
  conversationTitleUnread: {
    fontWeight: '700',
  },
  timestamp: {
    fontSize: 12,
    color: '#8E8E93',
    marginLeft: 8,
  },
  conversationFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  lastMessage: {
    fontSize: 14,
    color: '#8E8E93',
    flex: 1,
  },
  lastMessageUnread: {
    color: '#000',
    fontWeight: '500',
  },
  groupIndicator: {
    backgroundColor: '#E1E1E1',
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginLeft: 8,
  },
  groupIndicatorText: {
    fontSize: 10,
    color: '#666',
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
    paddingHorizontal: 40,
  },
  emptyStateIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyStateTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#000',
    marginBottom: 8,
    textAlign: 'center',
  },
  emptyStateMessage: {
    fontSize: 14,
    color: '#8E8E93',
    textAlign: 'center',
    lineHeight: 20,
  },
  loadingFooter: {
    padding: 16,
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 14,
    color: '#8E8E93',
  },
});