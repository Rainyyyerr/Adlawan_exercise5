// ═══════════════════════════════════════════════════════════════
// HOME SCREEN — Modern, centered, dark orange design
// ═══════════════════════════════════════════════════════════════

import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Fonts, Radii, Shadow, Spacing } from "../constants/theme";
import { useAuth } from "../hooks/useAuth";
import { useTheme } from "../hooks/useTheme";

const { width } = Dimensions.get("window");

export default function HomeScreen() {
  const { user, logout } = useAuth();
  const { colors, toggleTheme, theme } = useTheme();

  const firstName = user?.firstName ?? "";
  const lastName = user?.lastName ?? "";
  const hasName = firstName || lastName;
  const displayName = hasName
    ? `${firstName} ${lastName}`.trim()
    : (user?.email ?? "there");
  const shortName = hasName ? firstName || displayName : "You";
  const initials = hasName
    ? `${firstName[0] ?? ""}${lastName[0] ?? ""}`.toUpperCase()
    : (user?.email?.[0] ?? "?").toUpperCase();

  return (
    <SafeAreaView style={[s.safe, { backgroundColor: colors.bg }]}>
      <ScrollView
        contentContainerStyle={s.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Top bar ─────────────────────────────────────── */}
        <View style={s.topBar}>
          <View style={s.topLeft}>
            {user?.avatar ? (
              <Image source={{ uri: user.avatar }} style={[s.avatar, { borderColor: colors.orange || colors.blue }]} />
            ) : (
              <View style={[s.avatarFallback, { backgroundColor: colors.orangePale || colors.bluePale, borderColor: colors.borderOrange || colors.borderBlue }]}>
                <Text style={[s.avatarInit, { color: colors.orange || colors.blue }]}>{initials}</Text>
              </View>
            )}
            <View>
              <Text style={[s.topLabel, { color: colors.textSecondary }]}>Signed in as</Text>
              <Text style={[s.topEmail, { color: colors.textPrimary }]} numberOfLines={1}>
                {user?.email}
              </Text>
            </View>
          </View>

          <TouchableOpacity
            onPress={logout}
            style={[s.logoutBtn, { backgroundColor: colors.glass, borderColor: colors.border }]}
            activeOpacity={0.7}
          >
            <Ionicons
              name="log-out-outline"
              size={17}
              color={colors.textSecondary}
            />
          </TouchableOpacity>
        </View>

        {/* ── Hero ─────────────────────────────────────────── */}
        <View style={s.hero}>
          {/* Glow orb behind the card */}
          <View style={[s.glowOrb, { backgroundColor: colors.orangeGlow || colors.blueGlow }]} />

          <View style={[s.heroCard, { backgroundColor: colors.glass, borderColor: colors.border }]}>
            <View style={[s.heroAccent, { backgroundColor: colors.orange || colors.blue }]} />
            <Text style={[s.heroLabel, { color: colors.orange || colors.blue }]}>WELCOME ABOARD</Text>
            <Text style={[s.heroName, { color: colors.textPrimary }]}>  
              Hey,{"\n"}
              {shortName}.
            </Text>
            <Text style={[s.heroSub, { color: colors.textSecondary }]}>
              Your account is active and you're all set.
            </Text>
            <View style={[s.verifiedBadge, { backgroundColor: colors.orangePale || colors.bluePale, borderColor: colors.borderOrange || colors.borderBlue }]}>
              <Ionicons
                name="shield-checkmark"
                size={13}
                color={colors.orange || colors.blue}
              />
              <Text style={[s.verifiedText, { color: colors.orange || colors.blue }]}>Account verified</Text>
            </View>
          </View>
        </View>

        {/* ── Theme Toggle ────────────────────────────────────── */}
        <TouchableOpacity
          onPress={toggleTheme}
          style={[s.themeToggle, { backgroundColor: colors.glass, borderColor: colors.border }]}
          activeOpacity={0.7}
        >
          <Ionicons 
            name={theme === "dark" ? "sunny-outline" : "moon-outline"} 
            size={20} 
            color={colors.textSecondary} 
          />
          <Text style={[s.themeText, { color: colors.textSecondary }]}>
            {theme === "dark" ? "Light" : "Dark"} Mode
          </Text>
        </TouchableOpacity>

        {/* ── Stats row ────────────────────────────────────── */}
        <View style={s.statsRow}>
          {[
            { icon: "flash-outline" as const, label: "Sessions", value: "1" },
            { icon: "star-outline" as const, label: "Points", value: "0" },
            { icon: "people-outline" as const, label: "Network", value: "0" },
          ].map((item) => (
            <View key={item.label} style={[s.statCard, { backgroundColor: colors.glass, borderColor: colors.border }]}>
              <View style={[s.statIconWrap, { backgroundColor: colors.orangePale || colors.bluePale, borderColor: colors.borderOrange || colors.borderBlue }]}>
                <Ionicons name={item.icon} size={16} color={colors.orange || colors.blue} />
              </View>
              <Text style={[s.statValue, { color: colors.textPrimary }]}>{item.value}</Text>
              <Text style={[s.statLabel, { color: colors.textSecondary }]}>{item.label}</Text>
            </View>
          ))}
        </View>

        {/* ── Quick actions ─────────────────────────────────── */}
        <Text style={[s.sectionLabel, { color: colors.textSecondary }]}>QUICK ACTIONS</Text>
        <View style={s.actionsGrid}>
          {[
            { icon: "person-outline" as const, label: "Edit Profile" },
            { icon: "settings-outline" as const, label: "Settings" },
            { icon: "notifications-outline" as const, label: "Alerts" },
            { icon: "help-circle-outline" as const, label: "Support" },
          ].map((item) => (
            <TouchableOpacity
              key={item.label}
              style={[s.actionCard, { backgroundColor: colors.glass, borderColor: colors.border }]}
              activeOpacity={0.7}
            >
              <View style={[s.actionIcon, { backgroundColor: colors.orangePale || colors.bluePale, borderColor: colors.borderOrange || colors.borderBlue }]}>
                <Ionicons name={item.icon} size={20} color={colors.orange || colors.blue} />
              </View>
              <Text style={[s.actionLabel, { color: colors.textSecondary }]}>{item.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* ── Dev note ─────────────────────────────────────── */}
        <View style={[s.devNote, { backgroundColor: colors.glass, borderColor: colors.border }]}>
          <Ionicons
            name="code-outline"
            size={13}
            color={colors.textSecondary}
          />
          <Text style={[s.devText, { color: colors.textSecondary }]}>
            Replace fake API in <Text style={[s.devCode, { color: colors.orangeLight || colors.blueLight }]}>hooks/useAuth.tsx</Text>{" "}
            with Supabase, Firebase, or your backend.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// ── Styles ───────────────────────────────────────────────────────
const s = StyleSheet.create({
  safe: { flex: 1 },
  scroll: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.xxl,
  },

  // Top bar
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.xl,
  },
  topLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    flex: 1,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 2,
  },
  avatarFallback: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarInit: {
    fontSize: 15,
    fontWeight: "700",
    fontFamily: Fonts.body,
  },
  topLabel: {
    fontSize: 10,
    fontFamily: Fonts.body,
    letterSpacing: 0.5,
  },
  topEmail: {
    fontSize: 13,
    fontFamily: Fonts.body,
    fontWeight: "600",
    maxWidth: width * 0.5,
  },
  logoutBtn: {
    width: 36,
    height: 36,
    borderRadius: Radii.sm,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  // Hero section
  hero: {
    alignItems: "center",
    marginBottom: Spacing.lg,
  },
  glowOrb: {
    position: "absolute",
    width: 260,
    height: 260,
    borderRadius: 130,
    top: -60,
    alignSelf: "center",
    opacity: 0.35,
  },
  heroCard: {
    width: "100%",
    borderWidth: 1,
    borderRadius: Radii.xl,
    padding: Spacing.xl,
    overflow: "hidden",
    ...Shadow.card,
  },
  heroAccent: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: 3,
    borderTopLeftRadius: Radii.xl,
    borderBottomLeftRadius: Radii.xl,
  },
  heroLabel: {
    fontSize: 10,
    letterSpacing: 2.5,
    fontWeight: "700",
    fontFamily: Fonts.body,
    marginBottom: 8,
  },
  heroName: {
    fontSize: 40,
    fontWeight: "700",
    fontFamily: Fonts.display,
    lineHeight: 46,
    letterSpacing: -1,
    marginBottom: 10,
  },
  heroSub: {
    fontSize: 14,
    fontFamily: Fonts.body,
    lineHeight: 21,
    marginBottom: Spacing.md,
  },
  verifiedBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    alignSelf: "flex-start",
    borderRadius: Radii.full,
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderWidth: 1,
  },
  verifiedText: {
    fontSize: 11,
    fontWeight: "700",
    fontFamily: Fonts.body,
    letterSpacing: 0.4,
  },

  // Theme Toggle
  themeToggle: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    borderWidth: 1,
    borderRadius: Radii.lg,
    padding: Spacing.md,
    marginBottom: Spacing.lg,
  },
  themeText: {
    fontSize: 14,
    fontWeight: "600",
    fontFamily: Fonts.body,
  },

  // Stats
  statsRow: {
    flexDirection: "row",
    gap: Spacing.sm,
    marginBottom: Spacing.xl,
  },
  statCard: {
    flex: 1,
    borderWidth: 1,
    borderRadius: Radii.lg,
    padding: Spacing.md,
    alignItems: "center",
    gap: 5,
    ...Shadow.card,
  },
  statIconWrap: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  statValue: {
    fontSize: 22,
    fontWeight: "700",
    fontFamily: Fonts.display,
  },
  statLabel: {
    fontSize: 10,
    fontFamily: Fonts.body,
    letterSpacing: 0.8,
    textTransform: "uppercase",
  },

  // Quick actions
  sectionLabel: {
    fontSize: 10,
    fontFamily: Fonts.body,
    letterSpacing: 2,
    fontWeight: "700",
    marginBottom: Spacing.md,
  },
  actionsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.sm,
    marginBottom: Spacing.xl,
  },
  actionCard: {
    width: (width - Spacing.lg * 2 - Spacing.sm) / 2,
    borderWidth: 1,
    borderRadius: Radii.lg,
    padding: Spacing.md,
    alignItems: "center",
    gap: 8,
  },
  actionIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  actionLabel: {
    fontSize: 12,
    fontFamily: Fonts.body,
    fontWeight: "600",
  },

  // Dev note
  devNote: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 7,
    borderWidth: 1,
    borderColor: "transparent",
    borderRadius: Radii.md,
    padding: Spacing.md,
  },
  devText: {
    flex: 1,
    fontSize: 12,
    fontFamily: Fonts.body,
    lineHeight: 18,
  },
  devCode: {},
});

