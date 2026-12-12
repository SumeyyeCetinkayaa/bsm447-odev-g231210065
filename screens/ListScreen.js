//uygulamanın ana listeleme ekranı 
import React, { useEffect, useRef, useState } from "react";

import {
  View,
  Text,
  TextInput,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

import CharacterCard from "../components/CharacterCard";
import {
  fetchCharacters,
  buildSearchUrl,
} from "../services/api";

import { COLORS } from "../theme/colors";

export default function ListScreen({ navigation }) {
  const [characters, setCharacters] = useState([]);
  const [search, setSearch] = useState("");
  const [nextPage, setNextPage] = useState(null);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState("");

  const requestId = useRef(0);
  const requestInProgress = useRef(false);

  async function loadCharacters(   //apiden karakterleri çeker ve listeyi günceller
    searchText = "",
    isRefresh = false
  ) {
    const currentRequest = ++requestId.current;

    requestInProgress.current = true;

    setError("");
    setLoadingMore(false);

    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
      setRefreshing(false);
      setCharacters([]);
    }

    setNextPage(null);

    try {
      const url = buildSearchUrl(searchText);
      const data = await fetchCharacters(url);

      if (currentRequest !== requestId.current) {
        return;
      }

      setCharacters(data.results);
      setNextPage(data.info.next);

    } catch (err) {
      if (currentRequest === requestId.current) {
        setError(err.message);
      }
    } finally {
      if (currentRequest === requestId.current) {
        setLoading(false);
        setRefreshing(false);
        requestInProgress.current = false;
      }
    }
  }

  useEffect(() => {//arama metni değiştiğinde karakterleri yükler
    const timer = setTimeout(() => {
      loadCharacters(search);
    }, 500);

    return () => {
      clearTimeout(timer);
      requestId.current++;
      requestInProgress.current = false;
    };
  }, [search]);

  function handleSearch(text) {
    if (text === search) return;

    requestId.current++;
    requestInProgress.current = true;

    setSearch(text);
    setCharacters([]);
    setNextPage(null);
    setError("");
    setLoading(true);
    setRefreshing(false);
    setLoadingMore(false);
  }

  async function loadMore() {
    if (
      !nextPage ||
      loading ||
      refreshing ||
      requestInProgress.current
    ) {
      return;
    }

    const currentRequest = ++requestId.current;

    requestInProgress.current = true;
    setLoadingMore(true);

    try {
      const data = await fetchCharacters(nextPage);

      if (currentRequest !== requestId.current) {
        return;
      }

      setCharacters((previous) => [
        ...previous,
        ...data.results.filter(
          (item) =>
            !previous.some((old) => old.id === item.id)
        ),
      ]);

      setNextPage(data.info.next);
      setError("");

    } catch (err) {
      if (currentRequest === requestId.current) {
        setError(err.message);
      }
    } finally {
      if (currentRequest === requestId.current) {
        setLoadingMore(false);
        requestInProgress.current = false;
      }
    }
  }

  function handleRefresh() {
    if (requestInProgress.current || loading) {
      return;
    }

    loadCharacters(search, true);
  }

  function handleClearSearch() {
    handleSearch("");
  }

  return (
    <SafeAreaView
      style={styles.container}
      edges={["top"]}
    >
      <View style={styles.header}>
        <Text style={styles.subtitle}>
          RICK & MORTY
        </Text>

        <Text style={styles.title}>
          Dead Archive
        </Text>

        <Text style={styles.description}>
          Ölmüş karakterler arşivi
        </Text>
      </View>

      <View style={styles.searchContainer}>
        <Ionicons
          name="search-outline"
          size={22}
          color={COLORS.textSecondary}
        />

        <TextInput
          style={styles.searchInput}
          placeholder="Karakter ara..."
          placeholderTextColor={COLORS.textSecondary}
          value={search}
          onChangeText={handleSearch}
          autoCorrect={false}
          autoCapitalize="none"
          returnKeyType="search"
        />

        {search.length > 0 && (
          <TouchableOpacity
            onPress={handleClearSearch}
            accessibilityLabel="Aramayı temizle"
          >
            <Ionicons
              name="close-circle"
              size={23}
              color={COLORS.textSecondary}
            />
          </TouchableOpacity>
        )}
      </View>

      {error !== "" && (
        <View style={styles.errorContainer}>
          <Ionicons
            name="alert-circle-outline"
            size={26}
            color={COLORS.dead}
          />

          <Text style={styles.errorText}>
            {error}
          </Text>

          <TouchableOpacity
            style={styles.retryButton}
            onPress={() => loadCharacters(search)}
          >
            <Text style={styles.retryText}>
              Tekrar dene
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator
            size="large"
            color={COLORS.primary}
          />

          <Text style={styles.loadingText}>
            {search.trim()
              ? "Karakterler aranıyor..."
              : "Karakterler yükleniyor..."}
          </Text>
        </View>
      ) : (
        <FlatList
          data={characters}
          keyExtractor={(item) =>
            item.id.toString()
          }
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"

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

          refreshing={refreshing}
          onRefresh={handleRefresh}

          onEndReached={loadMore}
          onEndReachedThreshold={0.3}

          contentContainerStyle={[
            styles.listContent,
            characters.length === 0 &&
              styles.emptyListContent,
          ]}

          ListFooterComponent={
            loadingMore ? (
              <View style={styles.footer}>
                <ActivityIndicator
                  size="small"
                  color={COLORS.primary}
                />

                <Text style={styles.loadingText}>
                  Daha fazla karakter yükleniyor...
                </Text>
              </View>
            ) : null
          }

          ListEmptyComponent={
            !error ? (
              <View style={styles.emptyContainer}>
                <View style={styles.emptyIcon}>
                  <Ionicons
                    name="search-outline"
                    size={42}
                    color={COLORS.primary}
                  />
                </View>

                <Text style={styles.emptyTitle}>
                  Sonuç bulunamadı
                </Text>

                <Text style={styles.emptyDescription}>
                  {search.trim()
                    ? `"${search}" aramasına uygun karakter bulunamadı.`
                    : "Gösterilecek karakter bulunamadı."}
                </Text>

                {search.length > 0 && (
                  <TouchableOpacity
                    style={styles.clearButton}
                    onPress={handleClearSearch}
                  >
                    <Text style={styles.clearButtonText}>
                      Aramayı temizle
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
            ) : null
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: 16,
  },

  header: {
    marginBottom: 20,
    marginTop: 8,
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

  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 14,
    marginBottom: 16,
  },

  searchInput: {
    flex: 1,
    color: COLORS.text,
    fontSize: 16,
    paddingVertical: 14,
    marginHorizontal: 10,
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  loadingText: {
    color: COLORS.textSecondary,
    marginTop: 12,
    fontSize: 13,
    textAlign: "center",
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
    paddingBottom: 30,
  },

  emptyIcon: {
    width: 85,
    height: 85,
    borderRadius: 43,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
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
    lineHeight: 22,
    textAlign: "center",
    marginTop: 10,
  },

  clearButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 10,
    paddingHorizontal: 24,
    paddingVertical: 12,
    marginTop: 22,
  },

  clearButtonText: {
    color: COLORS.background,
    fontWeight: "bold",
    fontSize: 14,
  },

  errorContainer: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.dead,
    borderRadius: 12,
    padding: 16,
    marginBottom: 15,
    alignItems: "center",
  },

  errorText: {
    color: COLORS.text,
    textAlign: "center",
    marginVertical: 10,
  },

  retryButton: {
    backgroundColor: COLORS.dead + "20",
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 8,
  },

  retryText: {
    color: COLORS.dead,
    fontWeight: "bold",
  },

  footer: {
    alignItems: "center",
    paddingVertical: 20,
  },
});
