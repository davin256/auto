import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Alert,
  StatusBar,
  ActivityIndicator,
  ScrollView,
  Platform,
  Linking,
  Dimensions,
} from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import { useAuth } from '@/src/hooks/useAuth';
import { ImageUploadService } from '@/src/services/imageUploadService';
import type { ImageAsset } from '@/src/types/images';
import { supabase } from '@/src/services/supabase';
import { useRouter } from 'expo-router';
import { HeaderWithBack } from '@/src/components/navigation/HeaderWithBack';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const colors = {
  primary: '#f5f5f5',
  secondary: '#ffffff',
  gray: '#666666',
  lightGray: '#b0b0b0',
  darkGray: '#333333',
  white: '#ffffff',
  black: '#000000',
  accent: '#007AFF',
  success: '#27AE60',
  warning: '#F39C12',
  danger: '#E74C3C',
};

interface DocumentFile {
  name: string;
  url: string;
  size?: number;
  type?: string;
  uploadedAt?: string;
}

const documentTypes = [
  { key: 'license', name: 'Business License', icon: '📄', required: true },
  { key: 'insurance', name: 'Insurance Certificate', icon: '🛡️', required: true },
  { key: 'certification', name: 'Certifications', icon: '🎓', required: false },
  { key: 'identification', name: 'ID Verification', icon: '🆔', required: true },
  { key: 'other', name: 'Other Documents', icon: '📎', required: false },
];

export default function ProviderDocumentsScreen() {
  const { user } = useAuth();
  const router = useRouter();
  const [files, setFiles] = useState<DocumentFile[]>([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const pathPrefix = user?.id || 'temp';

  const loadFiles = async () => {
    if (!user?.id) return;
    setLoading(true);
    try {
      const { data, error } = await supabase.storage
        .from('documents')
        .list(pathPrefix, { 
          limit: 100,
          sortBy: { column: 'created_at', order: 'desc' }
        });
      
      if (!error && data) {
        const mapped = await Promise.all(
          data.map(async (file) => {
            const { data: publicData } = supabase.storage
              .from('documents')
              .getPublicUrl(`${pathPrefix}/${file.name}`);
            
            return {
              name: file.name,
              url: publicData.publicUrl,
              size: file.metadata?.size || 0,
              type: file.metadata?.mimetype || 'unknown',
              uploadedAt: file.created_at,
            };
          })
        );
        setFiles(mapped);
      }
    } catch (error) {
      console.error('Error loading files:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFiles();
  }, [user?.id]);

  const pickAndUpload = async () => {
    try {
      setUploading(true);
      const result = await DocumentPicker.getDocumentAsync({ 
        type: ['image/*', 'application/pdf'],
        copyToCacheDirectory: true,
      });
      
      if (result.canceled) return;
      
      const asset = result.assets?.[0];
      if (!asset) return;

      // Check file size (max 10MB)
      if (asset.size && asset.size > 10 * 1024 * 1024) {
        Alert.alert('File Too Large', 'Please select a file smaller than 10MB.');
        return;
      }

      const uploader = ImageUploadService.getInstance();
      const uploadResult = await uploader.uploadImage(
        {
          uri: asset.uri,
          fileName: asset.name || 'document',
          fileSize: asset.size,
          type: asset.mimeType || 'application/pdf',
        } as ImageAsset,
        {
          bucket: 'documents',
          path: pathPrefix,
        }
      );

      if (uploadResult.success && uploadResult.data) {
        const newFile: DocumentFile = {
          name: uploadResult.data.fileName,
          url: uploadResult.data.publicUrl,
          size: asset.size,
          type: asset.mimeType || 'application/pdf',
          uploadedAt: new Date().toISOString(),
        };
        
        setFiles(prev => [newFile, ...prev]);
        Alert.alert('✅ Success', 'Document uploaded successfully!');
      } else {
        throw new Error(uploadResult.error?.message || 'Upload failed');
      }
    } catch (error: any) {
      Alert.alert('Upload Error', error.message || 'Failed to upload document');
    } finally {
      setUploading(false);
    }
  };

  const deleteDocument = async (fileName: string) => {
    Alert.alert(
      'Delete Document',
      'Are you sure you want to delete this document? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              const { error } = await supabase.storage
                .from('documents')
                .remove([`${pathPrefix}/${fileName}`]);
              
              if (error) throw error;
              
              setFiles(prev => prev.filter(f => f.name !== fileName));
              Alert.alert('✅ Deleted', 'Document deleted successfully.');
            } catch (error: any) {
              Alert.alert('Error', 'Failed to delete document.');
            }
          },
        },
      ]
    );
  };

  const openDocument = async (url: string) => {
    try {
      const canOpen = await Linking.canOpenURL(url);
      if (canOpen) {
        await Linking.openURL(url);
      } else {
        Alert.alert('Error', 'Cannot open this document');
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to open document');
    }
  };

  const formatFileSize = (bytes?: number): string => {
    if (!bytes) return 'Unknown size';
    const kb = bytes / 1024;
    const mb = kb / 1024;
    
    if (mb >= 1) {
      return `${mb.toFixed(1)} MB`;
    }
    return `${kb.toFixed(0)} KB`;
  };

  const getFileIcon = (type?: string): string => {
    if (!type) return '📄';
    if (type.includes('pdf')) return '📄';
    if (type.includes('image')) return '🖼️';
    if (type.includes('word')) return '📝';
    return '📎';
  };

  const getDocumentCategory = (fileName: string): string => {
    const lower = fileName.toLowerCase();
    if (lower.includes('license')) return 'license';
    if (lower.includes('insurance')) return 'insurance';
    if (lower.includes('cert')) return 'certification';
    if (lower.includes('id') || lower.includes('identification')) return 'identification';
    return 'other';
  };

  const filteredFiles = selectedCategory === 'all' 
    ? files 
    : files.filter(file => getDocumentCategory(file.name) === selectedCategory);

  const renderDocument = ({ item }: { item: DocumentFile }) => (
    <TouchableOpacity 
      style={styles.documentCard}
      onPress={() => openDocument(item.url)}
    >
      <View style={styles.documentHeader}>
        <Text style={styles.documentIcon}>{getFileIcon(item.type)}</Text>
        <View style={styles.documentInfo}>
          <Text style={styles.documentName} numberOfLines={1}>
            {item.name}
          </Text>
          <Text style={styles.documentMeta}>
            {formatFileSize(item.size)} • {item.uploadedAt ? new Date(item.uploadedAt).toLocaleDateString() : 'Unknown date'}
          </Text>
        </View>
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => deleteDocument(item.name)}
        >
          <Text style={styles.deleteIcon}>🗑️</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  const renderRequiredDocuments = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Required Documents</Text>
      <Text style={styles.sectionSubtitle}>
        Upload these documents to verify your business
      </Text>
      
      <View style={styles.requiredGrid}>
        {documentTypes.filter(type => type.required).map((type) => {
          const hasDocument = files.some(file => 
            getDocumentCategory(file.name) === type.key
          );
          
          return (
            <View key={type.key} style={styles.requiredCard}>
              <Text style={styles.requiredIcon}>{type.icon}</Text>
              <Text style={styles.requiredName}>{type.name}</Text>
              <View style={[
                styles.requiredStatus,
                hasDocument ? styles.requiredStatusComplete : styles.requiredStatusPending
              ]}>
                <Text style={[
                  styles.requiredStatusText,
                  hasDocument ? styles.requiredStatusTextComplete : styles.requiredStatusTextPending
                ]}>
                  {hasDocument ? '✅ Uploaded' : '⏳ Pending'}
                </Text>
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <HeaderWithBack 
        title="Business Documents" 
        onBack={() => router.back()}
      />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.subtitle}>
            Manage your business verification documents
          </Text>
        </View>

        {renderRequiredDocuments()}

        {/* Upload Section */}
        <View style={styles.section}>
          <View style={styles.uploadContainer}>
            <TouchableOpacity 
              style={[styles.uploadButton, uploading && styles.uploadButtonDisabled]}
              onPress={pickAndUpload}
              disabled={uploading}
            >
              {uploading ? (
                <>
                  <ActivityIndicator size="small" color={colors.white} />
                  <Text style={styles.uploadButtonText}>Uploading...</Text>
                </>
              ) : (
                <>
                  <Text style={styles.uploadIcon}>📁</Text>
                  <Text style={styles.uploadButtonText}>Upload Document</Text>
                </>
              )}
            </TouchableOpacity>
            <Text style={styles.uploadHint}>
              Supported formats: PDF, JPG, PNG (Max 10MB)
            </Text>
          </View>
        </View>

        {/* Category Filter */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>All Documents ({files.length})</Text>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            style={styles.categoryFilter}
          >
            <TouchableOpacity
              style={[
                styles.categoryButton,
                selectedCategory === 'all' && styles.categoryButtonActive
              ]}
              onPress={() => setSelectedCategory('all')}
            >
              <Text style={[
                styles.categoryButtonText,
                selectedCategory === 'all' && styles.categoryButtonTextActive
              ]}>
                All ({files.length})
              </Text>
            </TouchableOpacity>
            {documentTypes.map((type) => {
              const count = files.filter(file => 
                getDocumentCategory(file.name) === type.key
              ).length;
              
              return (
                <TouchableOpacity
                  key={type.key}
                  style={[
                    styles.categoryButton,
                    selectedCategory === type.key && styles.categoryButtonActive
                  ]}
                  onPress={() => setSelectedCategory(type.key)}
                >
                  <Text style={[
                    styles.categoryButtonText,
                    selectedCategory === type.key && styles.categoryButtonTextActive
                  ]}>
                    {type.icon} {type.name} ({count})
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* Documents List */}
        <View style={styles.section}>
          {loading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color={colors.accent} />
              <Text style={styles.loadingText}>Loading documents...</Text>
            </View>
          ) : (
            <FlatList
              data={filteredFiles}
              keyExtractor={(item) => item.url}
              renderItem={renderDocument}
              scrollEnabled={false}
              ListEmptyComponent={
                <View style={styles.emptyContainer}>
                  <Text style={styles.emptyIcon}>📂</Text>
                  <Text style={styles.emptyTitle}>No documents yet</Text>
                  <Text style={styles.emptySubtitle}>
                    Upload your first document to get started
                  </Text>
                </View>
              }
            />
          )}
        </View>

        <View style={styles.footerSpacing} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    padding: 20,
    backgroundColor: colors.white,
  },
  subtitle: {
    fontSize: 16,
    color: colors.gray,
  },
  section: {
    marginTop: 16,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.darkGray,
    marginBottom: 8,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: colors.gray,
    marginBottom: 16,
  },
  requiredGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  requiredCard: {
    flex: 1,
    minWidth: (SCREEN_WIDTH - 52) / 2,
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  requiredIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  requiredName: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.darkGray,
    textAlign: 'center',
    marginBottom: 8,
  },
  requiredStatus: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  requiredStatusComplete: {
    backgroundColor: '#E8F5E8',
  },
  requiredStatusPending: {
    backgroundColor: '#FFF3E0',
  },
  requiredStatusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  requiredStatusTextComplete: {
    color: colors.success,
  },
  requiredStatusTextPending: {
    color: colors.warning,
  },
  uploadContainer: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  uploadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.accent,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  uploadButtonDisabled: {
    opacity: 0.6,
  },
  uploadIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  uploadButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  uploadHint: {
    fontSize: 12,
    color: colors.gray,
    textAlign: 'center',
  },
  categoryFilter: {
    marginTop: 8,
  },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
    backgroundColor: colors.white,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.lightGray,
  },
  categoryButtonActive: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  categoryButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.gray,
  },
  categoryButtonTextActive: {
    color: colors.white,
  },
  documentCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  documentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  documentIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  documentInfo: {
    flex: 1,
  },
  documentName: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.darkGray,
    marginBottom: 4,
  },
  documentMeta: {
    fontSize: 12,
    color: colors.gray,
  },
  deleteButton: {
    padding: 8,
  },
  deleteIcon: {
    fontSize: 16,
  },
  loadingContainer: {
    alignItems: 'center',
    padding: 40,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: colors.gray,
  },
  emptyContainer: {
    alignItems: 'center',
    padding: 40,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.darkGray,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: colors.gray,
    textAlign: 'center',
  },
  footerSpacing: {
    height: 40,
  },
});
