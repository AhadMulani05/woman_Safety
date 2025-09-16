import React from "react";
import { registerRootComponent } from "expo";
import HomeScreen from "../../src/screens/HomeScreen"; // Correct relative path

export default function App() {
  return <HomeScreen />;
}

registerRootComponent(App);
