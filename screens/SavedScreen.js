//kullanıcının kaydettiği karakterleri listeleyen ekran
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";

import CharacterCard from "../components/CharacterCard";
import { useSaved } from "../context/SavedContext";
import { COLORS } from "../theme/colors";

export default function SavedScreen({ navigation }) {
  const { savedCharacters, isReady } = useSaved();

  if (!isReady) {
    return (
      <View style={styles.center}>
        <ActivityIndicator
          size="large"
          color={COLORS.primary}
        />

        <Text style={styles.loadingText}>
          Kayıtlar yükleniyor...
        </Text>
      </View>
    );
  }

  return (
<SafeAreaView style={styles.container} edges={["top"]}>

      <View style={styles.header}>
        <Text style={styles.subtitle}>
          RICK & MORTY
        </Text>

        <Text style={styles.title}>
          Kaydedilenler
        </Text>

        <Text style={styles.description}>
          Kişisel karakter arşivin
        </Text>
      </View>

      <View style={styles.summaryCard}>
        <View style={styles.countContainer}>
          <Text style={styles.count}>
            {savedCharacters.length}
          </Text>
        </View>

        <View style={styles.summaryInfo}>
          <Text style={styles.summaryTitle}>
            Kayıtlı karakter
          </Text>

          <Text style={styles.summaryDescription}>
            Arşivindeki toplam karakter sayısı
          </Text>
        </View>
      </View>

      <FlatList
        data={savedCharacters}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.listContent,
          savedCharacters.length === 0 &&
            styles.emptyListContent,
        ]}
        renderItem={({ item }) => (
          <CharacterCard
            character={item}
            onPress={() =>
              navigation.navigate("Detail", {
                character: item,
              })
            }
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>

            <View style={styles.emptyIcon}>
              <Text style={styles.emptyIconText}>
                ☆
              </Text>
            </View>

            <Text style={styles.emptyTitle}>
              Henüz kayıt yok
            </Text>

            <Text style={styles.emptyDescription}>
              Beğendiğin karakterleri kaydederek
              kendi karakter arşivini oluşturabilirsin.
            </Text>

            <TouchableOpacity
              style={styles.exploreButton}
              activeOpacity={0.8}
              onPress={() => navigation.navigate("List")}
            >
              <Text style={styles.exploreButtonText}>
                Karakterleri keşfet
              </Text>
            </TouchableOpacity>

          </View>
        }
      />

</SafeAreaView>  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: 16,
  },

  header: {
    marginTop: 8,
    marginBottom: 20,
  },

  subtitle: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: "bold",
    letterSpacing: 3,
    marginBottom: 6,
  },

  title: {
    color: COLORS.text,
    fontSize: 30,
    fontWeight: "bold",
  },

  description: {
    color: COLORS.textSecondary,
    fontSize: 14,
    marginTop: 6,
  },

  summaryCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
    marginBottom: 20,
  },

  countContainer: {
    width: 60,
    height: 60,
    borderRadius: 14,
    backgroundColor: COLORS.primary + "15",
    justifyContent: "center",
    alignItems: "center",
  },

  count: {
    color: COLORS.primary,
    fontSize: 26,
    fontWeight: "bold",
  },

  summaryInfo: {
    flex: 1,
    marginLeft: 14,
  },

  summaryTitle: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: "bold",
  },

  summaryDescription: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginTop: 5,
  },

  listContent: {
    paddingBottom: 15,
  },

  emptyListContent: {
    flexGrow: 1,
    justifyContent: "center",
  },

  emptyContainer: {
    alignItems: "center",
    paddingHorizontal: 20,
    paddingBottom: 40,
  },

  emptyIcon: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 22,
  },

  emptyIconText: {
    color: COLORS.primary,
    fontSize: 48,
  },

  emptyTitle: {
    color: COLORS.text,
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
  },

  emptyDescription: {
    color: COLORS.textSecondary,
    fontSize: 14,
    textAlign: "center",
    lineHeight: 22,
    marginTop: 12,
  },

  exploreButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    paddingHorizontal: 24,
    paddingVertical: 14,
    marginTop: 24,
  },

  exploreButtonText: {
    color: COLORS.background,
    fontSize: 14,
    fontWeight: "bold",
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.background,
  },

  loadingText: {
    color: COLORS.textSecondary,
    marginTop: 12,
  },
});
