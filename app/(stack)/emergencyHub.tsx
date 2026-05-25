import { View, Text, Pressable, Linking } from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";

export default function EmergencyHub({ navigation }: any) {
  function callSAMU() {
    Linking.openURL("tel:192");
  }

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#0B0F1A",
        padding: 20,
        justifyContent: "center",
      }}
    >
      <Pressable
        onPress={() => navigation.goBack()}
        style={{
          position: "absolute",
          top: 50,
          left: 20,
          zIndex: 10,
        }}
      >
        <Ionicons name="arrow-back" size={26} color="white" />
      </Pressable>

      <View style={{ height: 70 }} />

      <View style={{ alignItems: "center", marginBottom: 30 }}>
        <View
          style={{
            width: 90,
            height: 90,
            borderRadius: 45,
            backgroundColor: "#FF2D2D",
            justifyContent: "center",
            alignItems: "center",
            marginBottom: 10,
          }}
        >
          <Ionicons name="warning" size={40} color="white" />
        </View>

        <Text style={{ color: "white", fontSize: 22, fontWeight: "800" }}>
          Emergência SAMU 192
        </Text>

        <Text style={{ color: "#8FA3BF", marginTop: 5 }}>
          Como você prefere acionar?
        </Text>
      </View>

      <Pressable
        onPress={callSAMU}
        style={{
          backgroundColor: "#FF2D2D",
          padding: 18,
          borderRadius: 16,
          marginBottom: 15,
        }}
      >
        <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
          <Ionicons name="call" size={28} color="white" />

          <View>
            <Text style={{ color: "white", fontSize: 16, fontWeight: "700" }}>
              Ligar agora - 192
            </Text>
            <Text style={{ color: "#ffe5e5", fontSize: 12 }}>
              Atendimento imediato
            </Text>
          </View>
        </View>
      </Pressable>

      <Pressable
        onPress={() => navigation.navigate("EmergencyRequest")}
        style={{
          backgroundColor: "#121A2A",
          padding: 18,
          borderRadius: 16,
          marginBottom: 15,
        }}
      >
        <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
          <MaterialCommunityIcons
            name="file-document-outline"
            size={28}
            color="#4DA3FF"
          />

          <View>
            <Text style={{ color: "white", fontSize: 16, fontWeight: "700" }}>
              Preencher dados
            </Text>
            <Text style={{ color: "#8FA3BF", fontSize: 12 }}>
              Enviar informações da emergência
            </Text>
          </View>
        </View>
      </Pressable>

      <Pressable
        onPress={() => navigation.navigate("Triage")}
        style={{
          backgroundColor: "#121A2A",
          padding: 18,
          borderRadius: 16,
        }}
      >
        <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
          <Ionicons name="videocam" size={28} color="#A855F7" />

          <View>
            <Text style={{ color: "white", fontSize: 16, fontWeight: "700" }}>
              Triagem com médico
            </Text>
            <Text style={{ color: "#8FA3BF", fontSize: 12 }}>
              Atendimento remoto
            </Text>
          </View>
        </View>
      </Pressable>
    </View>
  );
}
