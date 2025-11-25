// src/components/ScreenHeader.js

import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import Colors from "../utils/colors";
import { spacing, borderRadius, shadows } from "../utils/spacing";
import { textStyles } from "../utils/typography";

export default function ScreenHeader({
  title,
  subtitle,
  showDate = false,
  showRefresh = false,
  onRefresh,
  loading = false,
}) {
  return (
    <LinearGradient
      colors={[Colors.gradientViolet[0], Colors.gradientViolet[1]]}
      style={styles.headerGradient}
    >
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.titleSection}>
            <Text style={[styles.headerTitle, textStyles.h1]}>{title}</Text>
            {subtitle && (
              <Text style={[styles.headerSubtitle, textStyles.bodyMedium]}>
                {subtitle}
              </Text>
            )}
            {showDate && (
              <Text
                style={[
                  styles.headerDate,
                  textStyles.bodyMedium,
                  { fontWeight: "700" },
                ]}
              >
                {new Date().toLocaleDateString("en-GB", {
                  weekday: "short",
                  day: "numeric",
                  month: "short",
                })}
              </Text>
            )}
          </View>
          {showRefresh && (
            <View style={styles.headerActions}>
              <TouchableOpacity
                style={[
                  styles.headerButton,
                  loading && styles.headerButtonDisabled,
                ]}
                onPress={() => {
                  if (!loading && onRefresh) {
                    onRefresh();
                  }
                }}
                activeOpacity={loading ? 1 : 0.7}
                disabled={loading}
              >
                <Ionicons
                  name={loading ? "hourglass-outline" : "refresh"}
                  size={28}
                  color={loading ? Colors.white + "80" : Colors.white}
                />
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  headerGradient: {
    paddingBottom: spacing.sm,
    minHeight: 100,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  headerContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  titleSection: {
    flex: 1,
  },
  headerTitle: {
    color: Colors.white,
    fontWeight: "700",
    marginBottom: spacing.sm,
  },
  headerSubtitle: {
    color: Colors.white,
    opacity: 0.9,
    fontWeight: "500",
    marginBottom: spacing.xs,
  },
  headerDate: {
    color: Colors.white,
    opacity: 0.8,
    fontWeight: "700",
  },
  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
  },
  headerButton: {
    width: 56,
    height: 56,
    borderRadius: borderRadius.full,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    justifyContent: "center",
    alignItems: "center",
    ...shadows.sm,
  },
  headerButtonDisabled: {
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    opacity: 0.6,
  },
});

