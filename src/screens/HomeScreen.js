import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Alert,
  Switch,
  TouchableOpacity,
  Linking,
  ScrollView,
  StatusBar,
  Dimensions
} from "react-native";
import { Ionicons, MaterialIcons, FontAwesome5 } from "@expo/vector-icons";
import SOSButton from "../components/SOSButton";
import * as Location from "expo-location";
import { Accelerometer } from "expo-sensors";
import sendAlert from "../utils/sendAlert";
import MapView, { Marker } from "react-native-maps";

const { width, height } = Dimensions.get('window');

export default function HomeScreen() {
  const [subscription, setSubscription] = useState(null);
  const [location, setLocation] = useState(null);
  const [shareLocation, setShareLocation] = useState(false);
  const [shareConversations, setShareConversations] = useState(false);

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        Alert.alert("Permission Denied", "Allow location for SOS feature.");
      } else {
        let loc = await Location.getCurrentPositionAsync({});
        setLocation(loc.coords);
      }
    })();

    // Shake detection
    Accelerometer.setUpdateInterval(400);
    const sub = Accelerometer.addListener(({ x, y, z }) => {
      const totalForce = Math.sqrt(x * x + y * y + z * z);
      if (totalForce > 2.3) {
        handleSOS();
      }
    });
    setSubscription(sub);

    return () => subscription && subscription.remove();
  }, []);

  const handleSOS = async () => {
    try {
      let loc = await Location.getCurrentPositionAsync({});
      const { latitude, longitude } = loc.coords;
      sendAlert(latitude, longitude);
    } catch (err) {
      Alert.alert("Error", "Could not fetch location.");
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#8C0335" barStyle="light-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity>
          <Ionicons name="menu" size={28} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>SafeHer</Text>
        <TouchableOpacity>
          <Ionicons name="notifications-outline" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Welcome Card */}
        <View style={styles.welcomeCard}>
          <View>
            <Text style={styles.welcomeText}>Hello, Priya!</Text>
            <Text style={styles.subWelcomeText}>Your safety is our priority</Text>
          </View>
          <View style={styles.avatar}>
            <Ionicons name="person" size={24} color="#8C0335" />
          </View>
        </View>

        {/* Map */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Your Current Location</Text>
          <View style={styles.mapContainer}>
            {location && (
              <TouchableOpacity
                style={{ flex: 1 }}
                onPress={() =>
                  Linking.openURL(
                    `https://www.google.com/maps/search/?api=1&query=${location.latitude},${location.longitude}`
                  )
                }
              >
                <MapView
                  style={styles.map}
                  initialRegion={{
                    latitude: location.latitude,
                    longitude: location.longitude,
                    latitudeDelta: 0.01,
                    longitudeDelta: 0.01,
                  }}
                  showsUserLocation={true}
                  showsMyLocationButton={true}
                >
                  <Marker coordinate={location} title="You are here" />
                </MapView>
                <View style={styles.mapOverlay}>
                  <Text style={styles.mapOverlayText}>Tap to open in Maps</Text>
                </View>
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* SOS Button */}
        <View style={styles.sosContainer}>
          <SOSButton onPress={handleSOS} />
          <Text style={styles.sosText}>Press in case of emergency</Text>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActions}>
            <TouchableOpacity style={styles.actionButton}>
              <View style={[styles.actionIcon, { backgroundColor: '#FF9500' }]}>
                <Ionicons name="share-social" size={24} color="#fff" />
              </View>
              <Text style={styles.actionText}>Share</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionButton}>
              <View style={[styles.actionIcon, { backgroundColor: '#34C759' }]}>
                <Ionicons name="call" size={24} color="#fff" />
              </View>
              <Text style={styles.actionText}>Emergency Call</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionButton}>
              <View style={[styles.actionIcon, { backgroundColor: '#5856D6' }]}>
                <FontAwesome5 name="shield-alt" size={20} color="#fff" />
              </View>
              <Text style={styles.actionText}>Police</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionButton}>
              <View style={[styles.actionIcon, { backgroundColor: '#FF3B30' }]}>
                <Ionicons name="call-outline" size={24} color="#fff" />
              </View>
              <Text style={styles.actionText}>Fake Call</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Safety Settings</Text>
          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Ionicons name="location" size={22} color="#8C0335" />
              <View style={styles.settingText}>
                <Text style={styles.settingTitle}>Share Live Location</Text>
                <Text style={styles.settingDescription}>Share your location with trusted contacts</Text>
              </View>
            </View>
            <Switch
              value={shareLocation}
              onValueChange={setShareLocation}
              thumbColor={shareLocation ? "#8C0335" : "#f4f3f4"}
              trackColor={{ false: "#767577", true: "#FFD1DC" }}
            />
          </View>

          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Ionicons name="mic" size={22} color="#8C0335" />
              <View style={styles.settingText}>
                <Text style={styles.settingTitle}>Share Conversations</Text>
                <Text style={styles.settingDescription}>Automatically share audio recordings</Text>
              </View>
            </View>
            <Switch
              value={shareConversations}
              onValueChange={setShareConversations}
              thumbColor={shareConversations ? "#8C0335" : "#f4f3f4"}
              trackColor={{ false: "#767577", true: "#FFD1DC" }}
            />
          </View>
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="home" size={24} color="#8C0335" />
          <Text style={[styles.navText, { color: '#8C0335' }]}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="map" size={24} color="#888" />
          <Text style={styles.navText}>Maps</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="people" size={24} color="#888" />
          <Text style={styles.navText}>Contacts</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="settings" size={24} color="#888" />
          <Text style={styles.navText}>Settings</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "#F8F9FA" 
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    paddingTop: 50,
    backgroundColor: "#8C0335",
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  headerTitle: { 
    fontSize: 22, 
    fontWeight: "bold", 
    color: "#fff" 
  },
  content: {
    flex: 1,
  },
  welcomeCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    margin: 16,
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  welcomeText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  subWelcomeText: {
    fontSize: 14,
    color: '#666',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#FFD1DC',
    justifyContent: 'center',
    alignItems: 'center',
  },
  section: {
    marginHorizontal: 16,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  mapContainer: {
    height: 180,
    borderRadius: 16,
    overflow: "hidden",
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  map: { 
    flex: 1 
  },
  mapOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.6)',
    padding: 8,
    alignItems: 'center',
  },
  mapOverlayText: {
    color: '#fff',
    fontSize: 12,
  },
  sosContainer: {
    alignItems: 'center',
    marginVertical: 20,
  },
  sosText: {
    marginTop: 12,
    fontSize: 14,
    color: '#8C0335',
    fontWeight: '500',
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
  },
  actionButton: {
    width: (width - 48) / 2,
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  actionIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  actionText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  settingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingText: {
    marginLeft: 12,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
    marginBottom: 4,
  },
  settingDescription: {
    fontSize: 12,
    color: '#666',
  },
  bottomNav: {
    flexDirection: "row",
    justifyContent: "space-around",
    padding: 16,
    borderTopWidth: 1,
    borderColor: "#eee",
    backgroundColor: "#fff",
  },
  navItem: {
    alignItems: 'center',
  },
  navText: { 
    fontSize: 12, 
    marginTop: 4,
    color: '#888',
  },
});