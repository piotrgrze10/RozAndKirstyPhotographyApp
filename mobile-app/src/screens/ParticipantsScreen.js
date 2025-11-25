// src/screens/ParticipantsScreen.js

import React, { useEffect, useState, useMemo } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useRoute } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { loadStudents, loadPhotoPrefs } from '../utils/offlineStorage';
import Colors from '../utils/colors';

export default function ParticipantsScreen() {
  const { params } = useRoute();
  const { eventId } = params;

  const [students, setStudents] = useState([]);
  const [prefs, setPrefs]       = useState([]);
  const [loading, setLoading]   = useState(true);

  const [search, setSearch]               = useState('');
  const [photoTypeFilter, setPhotoTypeFilter] = useState('all');
  const [page, setPage]                   = useState(1);
  const limit = 20;

  useEffect(() => {
    (async () => {
      setLoading(true);
      const [stu, pr] = await Promise.all([
        loadStudents(eventId),
        loadPhotoPrefs(eventId),
      ]);
      setStudents(stu);
      setPrefs(pr);
      setLoading(false);
    })();
  }, [eventId]);

  const merged = useMemo(
    () => students.map(s => {
      const pref = prefs.find(p => p.student_id === s.id);
      return {
        ...s,
        preference_type: pref?.preference_type || 'individual',
      };
    }),
    [students, prefs]
  );

  const filtered = useMemo(
    () => merged.filter(item => {
      const matchesName = item.name
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchesType =
        photoTypeFilter === 'all' ||
        item.preference_type === photoTypeFilter;
      return matchesName && matchesType;
    }),
    [merged, search, photoTypeFilter]
  );

  const paged = useMemo(
    () => filtered.slice(0, page * limit),
    [filtered, page]
  );

  const handleEndReached = () => {
    if (filtered.length > paged.length) {
      setPage(prev => prev + 1);
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Search */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color={Colors.textTertiary} style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search students..."
          placeholderTextColor={Colors.textTertiary}
          value={search}
          onChangeText={text => {
            setSearch(text);
            setPage(1);
          }}
        />
        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch('')} style={styles.clearButton}>
            <Ionicons name="close-circle" size={20} color={Colors.textTertiary} />
          </TouchableOpacity>
        )}
      </View>

      {/* Photo Type Filters */}
      <View style={styles.filterSection}>
        <Text style={styles.filterLabel}>Photo Type:</Text>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterChipsContainer}
        >
          {[
            { label: 'All', value: 'all', icon: 'images' },
            { label: 'Individual', value: 'individual', icon: 'person' },
            { label: 'Sibling', value: 'with_sibling', icon: 'people' },
            { label: 'Friend', value: 'with_friend', icon: 'happy' },
            { label: 'Group', value: 'group', icon: 'people-circle' },
          ].map((filter) => {
            const isActive = photoTypeFilter === filter.value;
            const count = filter.value === 'all' 
              ? merged.length 
              : merged.filter(s => s.preference_type === filter.value).length;
            
            return (
              <TouchableOpacity
                key={filter.value}
                style={[
                  styles.filterChip,
                  isActive && styles.filterChipActive,
                ]}
                onPress={() => {
                  setPhotoTypeFilter(filter.value);
                  setPage(1);
                }}
                activeOpacity={0.7}
              >
                <Ionicons 
                  name={filter.icon} 
                  size={16} 
                  color={isActive ? Colors.white : Colors.primary} 
                  style={styles.chipIcon}
                />
                <Text style={[
                  styles.filterChipText,
                  isActive && styles.filterChipTextActive,
                ]}>
                  {filter.label}
                </Text>
                {count > 0 && (
                  <View style={[
                    styles.countBadge,
                    isActive && styles.countBadgeActive,
                  ]}>
                    <Text style={[
                      styles.countText,
                      isActive && styles.countTextActive,
                    ]}>
                      {count}
                    </Text>
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Participants List */}
      <FlatList
        contentContainerStyle={
          paged.length === 0 ? styles.emptyContainer : undefined
        }
        data={paged}
        keyExtractor={item => String(item.id)}
        onEndReached={handleEndReached}
        onEndReachedThreshold={0.5}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardText}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.class}>{`Class: ${item.class_name || "–"}`}</Text>
            </View>
            <View style={styles.typeBadge}>
              <Text style={styles.typeText}>
                {item.preference_type.replace('_', ' ')}
              </Text>
            </View>
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <View style={styles.emptyIconContainer}>
              <Ionicons name="people-outline" size={64} color={Colors.textTertiary} />
            </View>
            <Text style={styles.emptyTitle}>No Participants Found</Text>
            <Text style={styles.emptyMessage}>
              {search || photoTypeFilter !== 'all' 
                ? 'Try adjusting your filters or search term'
                : 'No participants have been synced for this event yet'}
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: 16,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background,
  },

  // Search box
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    borderRadius: 12,
    paddingHorizontal: 16,
    marginBottom: 16,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    color: Colors.textPrimary,
    fontSize: 15,
  },
  clearButton: {
    padding: 4,
    marginLeft: 8,
  },

  // Filter Section
  filterSection: {
    marginBottom: 16,
  },
  filterLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginBottom: 8,
    marginLeft: 4,
  },
  filterChipsContainer: {
    flexDirection: 'row',
    paddingVertical: 4,
    gap: 8,
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderWidth: 1.5,
    borderColor: Colors.primary,
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 14,
    marginRight: 8,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  filterChipActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
    elevation: 2,
    shadowOpacity: 0.15,
  },
  chipIcon: {
    marginRight: 6,
  },
  filterChipText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.primary,
  },
  filterChipTextActive: {
    color: Colors.white,
  },
  countBadge: {
    marginLeft: 6,
    backgroundColor: Colors.primaryMuted,
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
    minWidth: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  countBadgeActive: {
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  countText: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.primary,
  },
  countTextActive: {
    color: Colors.white,
  },

  // Card style
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  cardText: {
    flex: 1,
    paddingRight: 12,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  class: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  typeBadge: {
    backgroundColor: Colors.primaryMuted,
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  typeText: {
    color: Colors.primary,
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'capitalize',
  },

  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: 40,
  },
  emptyIconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: Colors.primaryMuted,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 8,
    textAlign: 'center',
  },
  emptyMessage: {
    fontSize: 15,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
});
