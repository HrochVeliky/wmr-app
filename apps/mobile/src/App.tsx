import { useEffect, useRef } from "react";
import { View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { useFonts } from "expo-font";
// Jednotlivé řezy zvlášť, aby se do appky nebalily všechny varianty písma.
import { Cinzel_600SemiBold } from "@expo-google-fonts/cinzel/600SemiBold";
import { Cinzel_700Bold } from "@expo-google-fonts/cinzel/700Bold";
import { AlegreyaSans_400Regular } from "@expo-google-fonts/alegreya-sans/400Regular";
import { AlegreyaSans_500Medium } from "@expo-google-fonts/alegreya-sans/500Medium";
import { AlegreyaSans_700Bold } from "@expo-google-fonts/alegreya-sans/700Bold";
import { NavProvider, useNav } from "./nav.tsx";
import { SettingsProvider, useSettings } from "./settings.tsx";
import { AppDataProvider, useAppData } from "./state.tsx";
import { AddUnitScreen } from "./screens/AddUnitScreen.tsx";
import { ArmiesScreen } from "./screens/ArmiesScreen.tsx";
import { ArmyScreen } from "./screens/ArmyScreen.tsx";
import { LibraryArmyScreen, LibraryScreen } from "./screens/LibraryScreen.tsx";
import { NewArmyScreen } from "./screens/NewArmyScreen.tsx";
import { SettingsScreen } from "./screens/SettingsScreen.tsx";
import { GameOverviewScreen, GameScreen, GameTableScreen } from "./screens/GameScreen.tsx";

/** Armáda, kterou uživatel právě upravuje (detail nebo přidávání jednotek), jinak null. */
function editedArmy(route: ReturnType<typeof useNav>["route"]): string | null {
  return route.name === "army" || route.name === "addUnit" ? route.id : null;
}

function Router() {
  const { route } = useNav();
  const { flush } = useAppData().sync;
  // Odchod z armády (zpět do seznamu, jiná záložka, jiná armáda): neodeslané změny poslat na
  // Disk hned, bez čekání na 10 s klidu. Přechod detail ↔ přidání jednotky se nepočítá.
  const army = editedArmy(route);
  const prevArmy = useRef(army);
  useEffect(() => {
    if (prevArmy.current !== null && prevArmy.current !== army) flush();
    prevArmy.current = army;
  }, [army, flush]);
  switch (route.name) {
    case "armies":
      return <ArmiesScreen />;
    case "library":
      return <LibraryScreen />;
    case "game":
      return <GameScreen />;
    case "gameOverview":
      return <GameOverviewScreen />;
    case "gameTable":
      return <GameTableScreen id={route.id} />;
    case "settings":
      return <SettingsScreen />;
    case "newArmy":
      return <NewArmyScreen />;
    case "army":
      return <ArmyScreen id={route.id} />;
    case "addUnit":
      return <AddUnitScreen id={route.id} />;
    case "libraryArmy":
      return <LibraryArmyScreen armyId={route.armyId} />;
  }
}

function Root() {
  const { colors } = useSettings();
  // Písma jsou součástí appky (offline); do jejich načtení se ukáže prázdná obrazovka v barvě lišty.
  const [fontsLoaded, fontError] = useFonts({ Cinzel_600SemiBold, Cinzel_700Bold, AlegreyaSans_400Regular, AlegreyaSans_500Medium, AlegreyaSans_700Bold });
  if (!fontsLoaded && !fontError) return <View style={{ flex: 1, backgroundColor: colors.bar }} />;
  return (
    <AppDataProvider>
      <NavProvider>
        <Router />
      </NavProvider>
    </AppDataProvider>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <SettingsProvider>
        <Root />
      </SettingsProvider>
    </SafeAreaProvider>
  );
}
