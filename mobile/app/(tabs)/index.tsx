/**
 * This file contains the UI for the home tab of the app.
 * which is the starting point of the tabs navigation.
 */

import styles from "@/assets/styles/home.styles";
import { NGROK_URL } from "@/constants/api";
import { useAuthStore } from "@/store/authStore";
import { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  RefreshControl,
} from "react-native";
import { Image } from "expo-image";
import { formatPublishDate } from "@/lib/utils";
import { FOREST_COLORS } from "@/constants/colors";
import { Ionicons } from "@expo/vector-icons";
import Loader from "@/components/Loader";

export const sleep = (ms: number | undefined) =>
  new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Home component renders the home tab.
 */
const Home = () => {
  // using useAuthStore hook to access the authentication state
  const { token } = useAuthStore();
  // using useState hook to manage the state of books, loading, refreshing, page, and hasMore
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  // state to manage refreshing, page number, and hasMore for pagination
  // refreshing is used to indicate if the list is being refreshed
  // page is used to keep track of the current page number for pagination
  // hasMore is used to indicate if there are more items to load
  const [refreshing, setRefreshing] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  /**
   * Method to fetch books from the server using pagination.
   * It fetches books based on the current page number and updates the state.
   * @param {number} pageNum - The current page number to fetch.
   * @param {boolean} refresh - Indicates if the fetch is for refreshing the list.
   */
  const fetchBooks = async (pageNum = 1, refresh = false) => {
    try {
      if (refresh) setRefreshing(true);
      else if (pageNum === 1) setLoading(true);

      const response = await fetch(
        `${NGROK_URL}/books?page=${pageNum}&limit=2`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      const data = await response.json();
      if (!response.ok)
        throw new Error(data.message || "Failed to fetch books");

      // todo fix it later
      // setBooks((prevBooks) => [...prevBooks, ...data.books]);

      const uniqueBooks =
        refresh || pageNum === 1
          ? data.books
          : Array.from(
              new Set([...books, ...data.books].map((book) => book._id))
            ).map((id) =>
              [...books, ...data.books].find((book) => book._id === id)
            );

      setBooks(uniqueBooks);

      setHasMore(pageNum < data.totalPages);
      setPage(pageNum);
    } catch (error) {
      console.log("Error fetching books", error);
    } finally {
      if (refresh) {
        await sleep(800);
        setRefreshing(false);
      } else setLoading(false);
    }
  };

  /**
   * Method to handle loading more books when the user scrolls to the bottom of the list.
   * It checks if there are more books to load and if the list is not already loading
   * or refreshing. If so, it fetches the next page of books.
   */
  const handleLoadMore = async () => {
    console.log("Loading more books...");

    if (hasMore && !loading && !refreshing) {
      await fetchBooks(page + 1);
    }
  };

  /**
   * useEffect hook to fetch books when the component mounts.
   * It also sets up a listener for the focus event to refresh the books when the screen is focused.
   */
  useEffect(() => {
    fetchBooks();
  }, []);

  /**
   * Method to show the ratings UI
   */
  const renderRatingStars = (rating: number) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Ionicons
          key={i}
          name={i <= rating ? "star" : "star-outline"}
          size={16}
          color={i <= rating ? "#f4b400" : FOREST_COLORS.textSecondary}
          style={{ marginRight: 2 }}
        />
      );
    }
    return stars;
  };

  /**
   * Method to render each book item in the FlatList.
   * It displays the book image, title, rating, caption, and the date it was shared.
   */
  const renderItem = ({ item }) => (
    <View style={styles.bookCard}>
      <View style={styles.bookHeader}>
        <View style={styles.userInfo}>
          <Image
            source={{ uri: item.user.profileImage }}
            style={styles.avatar}
          />
          <Text style={styles.username}>{item.user.username}</Text>
        </View>
      </View>

      <View style={styles.bookImageContainer}>
        <Image
          source={item.image}
          style={styles.bookImage}
          contentFit="cover"
        />
      </View>

      <View style={styles.bookDetails}>
        <Text style={styles.bookTitle}>{item.title}</Text>
        <View style={styles.ratingContainer}>
          {renderRatingStars(item.rating)}
        </View>
        <Text style={styles.caption}>{item.caption}</Text>
        <Text style={styles.date}>
          Shared on {formatPublishDate(item.createdAt)}
        </Text>
      </View>
    </View>
  );

  if (loading) return <Loader size={"large"} />;

  return (
    <View style={styles.container}>
      {/* using the Flatlist component to render the list of books 
      
      the data prop is set to the books state to render the list of books

      the renderItem prop is set to the renderItem method to render each book item
      */}
      <FlatList
        data={books}
        renderItem={renderItem}
        keyExtractor={(item) => item._id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        // code below is to add the header section to the FlatList
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.headerTitle}>BookWorm 🐛</Text>
            <Text style={styles.headerSubtitle}>
              Discover great reads from the community👇
            </Text>
          </View>
        }
        // Code below is to add the Footer section to the FlatList
        ListFooterComponent={
          hasMore && books.length > 0 ? (
            <ActivityIndicator
              style={styles.footerLoader}
              size="small"
              color={FOREST_COLORS.primary}
            />
          ) : null
        }
        // Code below is to add the section when the list is empty
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons
              name="book-outline"
              size={60}
              color={FOREST_COLORS.textSecondary}
            />
            <Text style={styles.emptyText}>No recommendations yet</Text>
            <Text style={styles.emptySubtext}>
              Be the first to share a book!
            </Text>
          </View>
        }
        // Code below is to load more books when the user scrolls to the bottom of the list
        // by passing handleLoadMore to onEndReached prop
        onEndReached={handleLoadMore}
        // setting the threshold to 0.1 to trigger the loading more books when the user scrolls to the bottom
        onEndReachedThreshold={0.1}
        // setting the refreshing prop to the refreshing state to indicate if the list is being refreshed
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => fetchBooks(1, true)}
            colors={[FOREST_COLORS.primary]}
            tintColor={FOREST_COLORS.primary}
          />
        }
      />
    </View>
  );
};

export default Home;
