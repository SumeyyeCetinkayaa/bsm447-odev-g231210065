
import React from "react";
import {
  View,
  Text,
  Image,
  Alert,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

import StatusBadge from "../components/StatusBadge";
import { useSaved } from "../context/SavedContext";
import { COLORS } from "../theme/colors";

export default function DetailScreen({ route }) {
  const { character } = route.params;

  const { toggleSaved, isSaved, isReady } = useSaved();

  const saved = isSaved(character.id);

  function handleSavePress() {
  if (saved) {
    Alert.alert(
      "Kaydı kaldır",
      `${character.name} kaydedilenlerden çıkarılsın mı?`,
      [
        {
          text: "Vazgeç",
          style: "cancel",
        },
        {
          text: "Çıkar",
          style: "destructive",
          onPress: () => toggleSaved(character),
        },
      ]
    );
  } else {
    toggleSaved(character);
  }
}

  const characterInfo = [
    {
      label: "Tür",
      value: character.species,
    },
    {
      label: "Cinsiyet",
      value: character.gender,
    },
    {
      label: "Köken",
      value: character.origin.name,
    },
    {
      label: "Konum",
      value: character.location.name,
    },
    {
      label: "Bölüm sayısı",
      value: character.episode.length,
    },
  ];

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.profile}>

        <View style={styles.imageFrame}>
          <Image
            source={{ uri: character.image }}
            style={styles.image}
          />
        </View>

        <Text style={styles.subtitle}>
          CHARACTER ARCHIVE
        </Text>

        <Text style={styles.name}>
          {character.name}
        </Text>

        <View style={styles.badgeContainer}>
          <StatusBadge status={character.status} />
        </View>

      </View>

      <Text style={styles.sectionTitle}>
        KARAKTER BİLGİLERİ
      </Text>

      <View style={styles.infoContainer}>
        {characterInfo.map((item, index) => (
          <View
            key={item.label}
            style={[
              styles.infoRow,
              index !== characterInfo.length - 1 &&
                styles.infoBorder,
            ]}
          >
            <Text style={styles.infoLabel}>
              {item.label}
            </Text>

            <Text style={styles.infoValue}>
              {item.value}
            </Text>
          </View>
        ))}
      </View>

      <TouchableOpacity
        disabled={!isReady}
        activeOpacity={0.8}
        style={[
          styles.button,
          saved && styles.savedButton,
          !isReady && styles.disabledButton,
        ]}
        onPress={handleSavePress}
      >
        <Text
          style={[
            styles.buttonText,
            saved && styles.savedButtonText,
          ]}
        >
          {saved
            ? "✓ Kaydedilenlerden çıkar"
            : "+ Karakteri Kaydet"}
        </Text>
      </TouchableOpacity>

      <Text style={styles.footer}>
        Veri kaynağı: Rick and Morty API
      </Text>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  container: {
    padding: 20,
    paddingBottom: 35,
    flexGrow: 1,
  },

  profile: {
    alignItems: "center",
    marginTop: 10,
    marginBottom: 30,
  },

  imageFrame: {
    padding: 5,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: COLORS.primary,
    backgroundColor: COLORS.card,
    marginBottom: 22,
  },

  image: {
    width: 210,
    height: 210,
    borderRadius: 17,
  },

  subtitle: {
    color: COLORS.primary,
    fontSize: 11,
    fontWeight: "bold",
    letterSpacing: 3,
    marginBottom: 8,
  },

  name: {
    color: COLORS.text,
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 12,
  },

  badgeContainer: {
    alignItems: "center",
  },

  sectionTitle: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: "bold",
    letterSpacing: 2,
    marginBottom: 12,
  },

  infoContainer: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 16,
  },

  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 16,
  },

  infoBorder: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  infoLabel: {
    flex: 1,
    color: COLORS.textSecondary,
    fontSize: 14,
  },

  infoValue: {
    flex: 1,
    color: COLORS.text,
    fontSize: 15,
    fontWeight: "600",
    textAlign: "right",
    marginLeft: 15,
  },

  button: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    paddingVertical: 17,
    alignItems: "center",
    marginTop: 25,
    borderWidth: 1,
    borderColor: COLORS.primary,
  },

  buttonText: {
    color: COLORS.background,
    fontSize: 16,
    fontWeight: "bold",
  },

  savedButton: {
    backgroundColor: COLORS.card,
    borderColor: COLORS.dead,
  },

  savedButtonText: {
    color: COLORS.dead,
  },

  disabledButton: {
    opacity: 0.5,
  },

  footer: {
    color: COLORS.textSecondary,
    fontSize: 12,
    textAlign: "center",
    marginTop: 24,
  },
});
