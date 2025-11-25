// src/components/FilterBar.js

import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Modal,
  ScrollView,
  TextInput,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import DateTimePicker from "@react-native-community/datetimepicker";
import { format } from "date-fns";
import Colors from "../utils/colors";
import { textStyles } from "../utils/typography";
import { spacing, borderRadius, shadows } from "../utils/spacing";

export default function FilterBar({
  schools,
  onSearchChange,
  onSchoolChange,
  onDateRangeChange,
  onSortToggle,
  onIncludeExpiredToggle,
  onClearFilters,
  includeExpired,
  sortAsc,
}) {
  const [isDatePickerVisible, setIsDatePickerVisible] = useState(false);
  const [isSchoolPickerVisible, setIsSchoolPickerVisible] = useState(false);
  const [selectedStartDate, setSelectedStartDate] = useState(null);
  const [selectedEndDate, setSelectedEndDate] = useState(null);
  const [selectedSchool, setSelectedSchool] = useState(null);
  const [searchText, setSearchText] = useState("");
  const [isSelectingEndDate, setIsSelectingEndDate] = useState(false);

  const slideAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Animate filter bar entrance
    Animated.spring(slideAnim, {
      toValue: 1,
      useNativeDriver: true,
      tension: 100,
      friction: 8,
    }).start();
  }, [slideAnim]);

  const handleSearchChange = (text) => {
    try {
      setSearchText(text);
      onSearchChange(text);
    } catch (error) {
      console.error("FilterBar: Error handling search change", error);
    }
  };

  const handleStartDateConfirm = (date) => {
    try {
      if (!date || !(date instanceof Date) || isNaN(date.getTime())) {
        console.warn("FilterBar: Invalid start date", date);
        return;
      }
      setSelectedStartDate(date);
      onDateRangeChange({ start: date, end: selectedEndDate });
    } catch (error) {
      console.error("FilterBar: Error handling start date confirm", error);
    }
  };

  const handleEndDateConfirm = (date) => {
    try {
      if (!date || !(date instanceof Date) || isNaN(date.getTime())) {
        console.warn("FilterBar: Invalid end date", date);
        return;
      }
      setSelectedEndDate(date);
      onDateRangeChange({ start: selectedStartDate, end: date });
    } catch (error) {
      console.error("FilterBar: Error handling end date confirm", error);
    }
  };

  const handleSchoolSelect = (school) => {
    try {
      // Handle both string and object school formats
      const schoolId =
        school === "All Schools"
          ? null
          : typeof school === "object"
          ? school.id
          : school;
      const schoolName =
        school === "All Schools"
          ? "All Schools"
          : typeof school === "object"
          ? school.name
          : school;

      setSelectedSchool(schoolName);
      setIsSchoolPickerVisible(false);
      onSchoolChange(schoolId);
    } catch (error) {
      console.error("FilterBar: Error handling school select", error);
    }
  };

  const handleClearFilters = () => {
    try {
      // Animate clear button
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 0.9,
          duration: 100,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 100,
          useNativeDriver: true,
        }),
      ]).start();

      setSelectedStartDate(null);
      setSelectedEndDate(null);
      setSelectedSchool(null);
      setSearchText("");
      setIsSelectingEndDate(false);
      onClearFilters();
    } catch (error) {
      console.error("FilterBar: Error clearing filters", error);
    }
  };

  const hasActiveFilters =
    selectedStartDate ||
    selectedEndDate ||
    selectedSchool ||
    searchText.length > 0;

  // Process schools to handle both string and object formats
  const schoolOptions = ["All Schools"];
  if (Array.isArray(schools)) {
    schools.forEach((school) => {
      if (typeof school === "string") {
        schoolOptions.push(school);
      } else if (school && typeof school === "object" && school.name) {
        schoolOptions.push(school);
      }
    });
  }

  return (
    <Animated.View
      style={[
        styles.container,
        {
          transform: [
            {
              translateY: slideAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [-50, 0],
              }),
            },
          ],
        },
      ]}
    >

      {/* Search Input */}
      <View style={styles.searchContainer}>
        <View style={styles.searchInputContainer}>
          <Ionicons name="search" size={20} color={Colors.textSecondary} />
          <TextInput
            style={[styles.searchInput, textStyles.bodyMedium]}
            placeholder="Search events..."
            placeholderTextColor={Colors.textTertiary}
            value={searchText}
            onChangeText={handleSearchChange}
          />
          {searchText.length > 0 && (
            <TouchableOpacity
              onPress={() => {
                try {
                  handleSearchChange("");
                } catch (error) {
                  console.error("FilterBar: Error clearing search", error);
                }
              }}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <Ionicons
                name="close-circle"
                size={20}
                color={Colors.textSecondary}
              />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Filter Options - Pills layout */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filtersContainer}
      >
        {/* All Events Filter */}
        <TouchableOpacity
          style={[
            styles.filterPill,
            !hasActiveFilters && styles.filterPillActive,
          ]}
          onPress={() => {
            try {
              onClearFilters();
            } catch (error) {
              console.error("FilterBar: Error clearing filters", error);
            }
          }}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={
              !hasActiveFilters
                ? Colors.gradientViolet
                : [Colors.white, Colors.background]
            }
            style={styles.filterPillGradient}
          >
            <Ionicons
              name="calendar-outline"
              size={16}
              color={!hasActiveFilters ? Colors.white : Colors.textSecondary}
            />
            <Text
              style={[
                styles.filterPillText,
                !hasActiveFilters && styles.filterPillTextActive,
              ]}
            >
              All Events
            </Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* Smart Date Filter */}
        <TouchableOpacity
          style={[
            styles.filterPill,
            (selectedStartDate || selectedEndDate) && styles.filterPillActive,
          ]}
          onPress={() => {
            try {
              // Smart logic: if no dates selected, start with start date
              // If start date selected but no end date, select end date
              // If both selected, cycle back to start date
              if (!selectedStartDate) {
                setIsSelectingEndDate(false);
                setIsDatePickerVisible(true);
              } else if (!selectedEndDate) {
                setIsSelectingEndDate(true);
                setIsDatePickerVisible(true);
              } else {
                // Both dates selected, cycle back to start date
                setIsSelectingEndDate(false);
                setIsDatePickerVisible(true);
              }
            } catch (error) {
              console.error("FilterBar: Error opening date picker", error);
            }
          }}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={
              (selectedStartDate || selectedEndDate)
                ? Colors.gradientViolet
                : [Colors.white, Colors.background]
            }
            style={styles.filterPillGradient}
          >
            <Ionicons
              name="calendar-outline"
              size={16}
              color={
                (selectedStartDate || selectedEndDate)
                  ? Colors.white
                  : Colors.textSecondary
              }
            />
            <Text
              style={[
                styles.filterPillText,
                (selectedStartDate || selectedEndDate) && styles.filterPillTextActive,
              ]}
            >
              {selectedStartDate && selectedEndDate
                ? `${format(selectedStartDate, "MMM dd")} - ${format(selectedEndDate, "MMM dd")}`
                : selectedStartDate
                ? `From ${format(selectedStartDate, "MMM dd")}`
                : selectedEndDate
                ? `To ${format(selectedEndDate, "MMM dd")}`
                : "Date Range"}
            </Text>
            {(selectedStartDate || selectedEndDate) && (
              <TouchableOpacity
                onPress={(e) => {
                  e.stopPropagation();
                  setSelectedStartDate(null);
                  setSelectedEndDate(null);
                  onDateRangeChange({ start: null, end: null });
                }}
                style={styles.clearPillButton}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              >
                <Ionicons name="close" size={14} color={Colors.white} />
              </TouchableOpacity>
            )}
          </LinearGradient>
        </TouchableOpacity>

        {/* School Filter */}
        <TouchableOpacity
          style={[
            styles.filterPill,
            selectedSchool && styles.filterPillActive,
          ]}
          onPress={() => {
            try {
              setIsSchoolPickerVisible(true);
            } catch (error) {
              console.error("FilterBar: Error opening school picker", error);
            }
          }}
          activeOpacity={0.8}
        >
                <LinearGradient
                  colors={
                    selectedSchool
                      ? Colors.gradientViolet
                      : [Colors.white, Colors.background]
                  }
                  style={styles.filterPillGradient}
                >
            <Ionicons
              name="school-outline"
              size={16}
              color={selectedSchool ? Colors.white : Colors.textSecondary}
            />
            <Text
              style={[
                styles.filterPillText,
                selectedSchool && styles.filterPillTextActive,
              ]}
              numberOfLines={1}
            >
              {selectedSchool || "School"}
            </Text>
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>

      {/* Custom Date Picker Modal */}
      <Modal
        visible={isDatePickerVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setIsDatePickerVisible(false)}
      >
        <View style={styles.dateModalOverlay}>
          <View style={styles.dateModalContent}>
            <LinearGradient
              colors={[Colors.white, Colors.background]}
              style={styles.dateModalCard}
            >
              <View style={styles.dateModalHeader}>
                <Text style={[styles.dateModalTitle, textStyles.h3]}>
                  {isSelectingEndDate ? "Select End Date" : "Select Start Date"}
                </Text>
                <TouchableOpacity
                  style={styles.dateModalCloseButton}
                  onPress={() => setIsDatePickerVisible(false)}
                >
                  <Ionicons name="close" size={24} color={Colors.textSecondary} />
                </TouchableOpacity>
              </View>

              <View style={styles.datePickerContainer}>
                {/* Custom Date Picker with Buttons */}
                <View style={styles.customDatePicker}>
                  <Text style={[styles.dateDisplayText, textStyles.h2]}>
                    {format(isSelectingEndDate ? (selectedEndDate || new Date()) : (selectedStartDate || new Date()), "MMM dd, yyyy")}
                  </Text>
                  
                  <View style={styles.dateButtonsRow}>
                    <TouchableOpacity
                      style={styles.dateButton}
                      onPress={() => {
                        const currentDate = isSelectingEndDate ? (selectedEndDate || new Date()) : (selectedStartDate || new Date());
                        const newDate = new Date(currentDate);
                        newDate.setDate(newDate.getDate() - 1);
                        if (isSelectingEndDate) {
                          setSelectedEndDate(newDate);
                        } else {
                          setSelectedStartDate(newDate);
                        }
                      }}
                    >
                      <Ionicons name="chevron-back" size={20} color={Colors.primary} />
                    </TouchableOpacity>
                    
                    <TouchableOpacity
                      style={styles.dateButton}
                      onPress={() => {
                        const today = new Date();
                        if (isSelectingEndDate) {
                          setSelectedEndDate(today);
                        } else {
                          setSelectedStartDate(today);
                        }
                      }}
                    >
                      <Text style={[styles.todayButtonText, textStyles.buttonSmall]}>Today</Text>
                    </TouchableOpacity>
                    
                    <TouchableOpacity
                      style={styles.dateButton}
                      onPress={() => {
                        const currentDate = isSelectingEndDate ? (selectedEndDate || new Date()) : (selectedStartDate || new Date());
                        const newDate = new Date(currentDate);
                        newDate.setDate(newDate.getDate() + 1);
                        if (isSelectingEndDate) {
                          setSelectedEndDate(newDate);
                        } else {
                          setSelectedStartDate(newDate);
                        }
                      }}
                    >
                      <Ionicons name="chevron-forward" size={20} color={Colors.primary} />
                    </TouchableOpacity>
                  </View>
                  
                  <View style={styles.quickDateButtons}>
                    <TouchableOpacity
                      style={styles.quickDateButton}
                      onPress={() => {
                        const today = new Date();
                        if (isSelectingEndDate) {
                          setSelectedEndDate(today);
                        } else {
                          setSelectedStartDate(today);
                        }
                      }}
                    >
                      <Text style={[styles.quickDateButtonText, textStyles.caption]}>Today</Text>
                    </TouchableOpacity>
                    
                    <TouchableOpacity
                      style={styles.quickDateButton}
                      onPress={() => {
                        const tomorrow = new Date();
                        tomorrow.setDate(tomorrow.getDate() + 1);
                        if (isSelectingEndDate) {
                          setSelectedEndDate(tomorrow);
                        } else {
                          setSelectedStartDate(tomorrow);
                        }
                      }}
                    >
                      <Text style={[styles.quickDateButtonText, textStyles.caption]}>Tomorrow</Text>
                    </TouchableOpacity>
                    
                    <TouchableOpacity
                      style={styles.quickDateButton}
                      onPress={() => {
                        const nextWeek = new Date();
                        nextWeek.setDate(nextWeek.getDate() + 7);
                        if (isSelectingEndDate) {
                          setSelectedEndDate(nextWeek);
                        } else {
                          setSelectedStartDate(nextWeek);
                        }
                      }}
                    >
                      <Text style={[styles.quickDateButtonText, textStyles.caption]}>Next Week</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>

              <View style={styles.dateModalActions}>
                <TouchableOpacity
                  style={styles.dateModalCancelButton}
                  onPress={() => setIsDatePickerVisible(false)}
                >
                  <Text style={[styles.dateModalButtonText, { color: Colors.textSecondary }]}>
                    Cancel
                  </Text>
                </TouchableOpacity>
                
                <TouchableOpacity
                  style={styles.dateModalConfirmButton}
                  onPress={() => {
                    const currentDate = isSelectingEndDate ? (selectedEndDate || new Date()) : (selectedStartDate || new Date());
                    if (isSelectingEndDate) {
                      handleEndDateConfirm(currentDate);
                    } else {
                      handleStartDateConfirm(currentDate);
                    }
                    setIsDatePickerVisible(false);
                  }}
                >
                  <LinearGradient
                    colors={Colors.gradientViolet}
                    style={styles.dateModalConfirmGradient}
                  >
                    <Text style={[styles.dateModalButtonText, { color: Colors.white }]}>
                      Confirm
                    </Text>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            </LinearGradient>
          </View>
        </View>
      </Modal>

      {/* School Picker Modal */}
      <Modal
        visible={isSchoolPickerVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setIsSchoolPickerVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <LinearGradient
              colors={[Colors.white, Colors.background]}
              style={styles.modalCard}
            >
              <View style={styles.modalHeader}>
                <Text
                  style={[
                    styles.modalTitle,
                    textStyles.heading2,
                    styles.fallbackText,
                  ]}
                >
                  Select School
                </Text>
                <TouchableOpacity
                  style={styles.closeButton}
                  onPress={() => {
                    try {
                      setIsSchoolPickerVisible(false);
                    } catch (error) {
                      console.error(
                        "FilterBar: Error closing school picker",
                        error
                      );
                    }
                  }}
                >
                  <Ionicons
                    name="close"
                    size={24}
                    color={Colors.textSecondary}
                  />
                </TouchableOpacity>
              </View>

              <ScrollView style={styles.schoolList}>
                {schoolOptions.map((school, index) => (
                  <TouchableOpacity
                    key={index}
                    style={[
                      styles.schoolOption,
                      selectedSchool ===
                        (typeof school === "object" ? school.name : school) &&
                        styles.schoolOptionSelected,
                    ]}
                    onPress={() => {
                      try {
                        handleSchoolSelect(school);
                      } catch (error) {
                        console.error(
                          "FilterBar: Error selecting school",
                          error
                        );
                      }
                    }}
                    activeOpacity={0.7}
                  >
                    <LinearGradient
                      colors={
                        selectedSchool ===
                        (typeof school === "object" ? school.name : school)
                          ? Colors.gradientAmber
                          : [Colors.white, Colors.background]
                      }
                      style={styles.schoolOptionGradient}
                    >
                      <Ionicons
                        name="school-outline"
                        size={20}
                        color={
                          selectedSchool ===
                          (typeof school === "object" ? school.name : school)
                            ? Colors.white
                            : Colors.textSecondary
                        }
                      />
                      <Text
                        style={[
                          styles.schoolOptionText,
                          textStyles.bodyMedium,
                          styles.fallbackText,
                          selectedSchool ===
                            (typeof school === "object"
                              ? school.name
                              : school) && styles.schoolOptionTextSelected,
                        ]}
                      >
                        {typeof school === "object" ? school.name : school}
                      </Text>
                      {selectedSchool ===
                        (typeof school === "object" ? school.name : school) && (
                        <Ionicons
                          name="checkmark-circle"
                          size={20}
                          color={Colors.white}
                        />
                      )}
                    </LinearGradient>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </LinearGradient>
          </View>
        </View>
      </Modal>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.white,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    ...shadows.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  // Fallback text styling to ensure text is always visible
  fallbackText: {
    fontFamily: undefined, // Let React Native use default font
    fontSize: undefined, // Let typography system handle this
    fontWeight: undefined, // Let typography system handle this
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.md,
  },
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  calendarIconContainer: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.full,
    justifyContent: "center",
    alignItems: "center",
    marginRight: spacing.sm,
    ...shadows.sm,
  },
  titleText: {
    color: Colors.textPrimary,
    fontWeight: "600",
    fontSize: 18,
  },
  searchContainer: {
    marginBottom: spacing.sm,
  },
  searchInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: borderRadius.xl,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    ...shadows.sm,
  },
  searchInput: {
    flex: 1,
    color: Colors.textPrimary,
    paddingVertical: 0,
    paddingHorizontal: spacing.xs,
    fontSize: 16,
    fontWeight: "400",
  },
  filtersContainer: {
    paddingRight: spacing.lg,
    gap: spacing.sm,
  },
  filterPill: {
    borderRadius: borderRadius.full,
    overflow: "hidden",
    ...shadows.sm,
  },
  filterPillActive: {
    ...shadows.md,
  },
  filterChipActive: {
    ...shadows.md,
  },
  filterPillGradient: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    gap: spacing.xs,
    minHeight: 36,
  },
  filterChipGradient: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.sm,
    gap: spacing.xs,
    minHeight: 40,
  },
  filterPillText: {
    color: Colors.textSecondary,
    fontWeight: "500",
    fontSize: 13,
    textAlign: 'center',
  },
  filterPillTextActive: {
    color: Colors.white,
    fontWeight: "600",
  },
  filterChipText: {
    color: Colors.textSecondary,
    fontWeight: "500",
    fontSize: 15,
    flex: 1,
    textAlign: 'center',
  },
  filterChipTextSmall: {
    color: Colors.textSecondary,
    fontWeight: "500",
    fontSize: 11,
    flex: 1,
    textAlign: 'center',
  },
  filterChipTextActive: {
    color: Colors.white,
    fontWeight: "600",
  },
  clearDateButton: {
    marginLeft: spacing.xs,
    padding: 2,
    borderRadius: borderRadius.full,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    flexShrink: 0,
  },
  clearDateButtonSmall: {
    marginLeft: spacing.xs,
    padding: 1,
    borderRadius: borderRadius.full,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    flexShrink: 0,
  },
  clearPillButton: {
    marginLeft: spacing.xs,
    padding: 2,
    borderRadius: borderRadius.full,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    flexShrink: 0,
  },
  // Custom Date Picker Modal Styles
  dateModalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: spacing.lg,
  },
  dateModalContent: {
    width: "100%",
    maxWidth: 400,
  },
  dateModalCard: {
    borderRadius: borderRadius.xl,
    padding: spacing.xl,
    ...shadows.xl,
    borderWidth: 1,
    borderColor: Colors.borderLight,
  },
  dateModalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.lg,
  },
  dateModalTitle: {
    color: Colors.textPrimary,
    fontWeight: "600",
  },
  dateModalCloseButton: {
    padding: spacing.xs,
  },
  datePickerContainer: {
    marginBottom: spacing.xl,
    alignItems: "center",
  },
  customDatePicker: {
    width: "100%",
    alignItems: "center",
  },
  dateDisplayText: {
    color: Colors.textPrimary,
    marginBottom: spacing.lg,
    textAlign: "center",
  },
  dateButtonsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  dateButton: {
    width: 50,
    height: 50,
    borderRadius: borderRadius.full,
    backgroundColor: Colors.primaryMuted,
    justifyContent: "center",
    alignItems: "center",
    ...shadows.sm,
  },
  todayButtonText: {
    color: Colors.primary,
    fontWeight: "600",
  },
  quickDateButtons: {
    flexDirection: "row",
    gap: spacing.sm,
    flexWrap: "wrap",
    justifyContent: "center",
  },
  quickDateButton: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.lg,
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    ...shadows.sm,
  },
  quickDateButtonText: {
    color: Colors.textSecondary,
    fontWeight: "500",
  },
  dateModalActions: {
    flexDirection: "row",
    gap: spacing.md,
    alignItems: "center",
    justifyContent: "space-between",
  },
  dateModalCancelButton: {
    width: "48%",
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: borderRadius.lg,
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 48,
  },
  dateModalConfirmButton: {
    width: "48%",
    borderRadius: borderRadius.lg,
    overflow: "hidden",
    minHeight: 48,
  },
  dateModalConfirmGradient: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 48,
    width: "100%",
    borderRadius: borderRadius.lg,
  },
  dateModalButtonText: {
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
    flexShrink: 0,
    numberOfLines: 1,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: spacing.lg,
  },
  modalContent: {
    width: "100%",
    maxWidth: 400,
    maxHeight: "80%",
  },
  modalCard: {
    borderRadius: borderRadius.xl,
    padding: spacing.xl,
    ...shadows.xl,
    borderWidth: 1,
    borderColor: Colors.borderLight,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.xl,
  },
  modalTitle: {
    color: Colors.textPrimary,
  },
  closeButton: {
    padding: spacing.xs,
  },
  schoolList: {
    maxHeight: 300,
  },
  schoolOption: {
    marginBottom: spacing.sm,
    borderRadius: borderRadius.lg,
    overflow: "hidden",
    ...shadows.sm,
  },
  schoolOptionSelected: {
    ...shadows.md,
  },
  schoolOptionGradient: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    gap: spacing.sm,
  },
  schoolOptionText: {
    color: Colors.textSecondary,
    flex: 1,
    fontWeight: "500",
  },
  schoolOptionTextSelected: {
    color: Colors.white,
    fontWeight: "600",
  },
});

