import { View, Text, Pressable, ScrollView } from "react-native";
import { MaterialCommunityIcons, Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

export default function Home({ navigation }: any) {
  const router = useRouter();

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: "#0B0F1A" }}
      contentContainerStyle={{ padding: 20, paddingTop: 80 }}
    >
      <Pressable
        onPress={() => router.push("/triage")}
        style={{
          marginTop: 50,
          height: 160,
          borderRadius: 100,
          backgroundColor: "#FF2D2D",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Ionicons name="alert-circle-outline" size={40} color="#fff" />
        <Text
          style={{
            color: "white",
            fontSize: 28,
            fontWeight: "900",
            marginTop: 6,
          }}
        >
          SOS
        </Text>
      </Pressable>

      <View style={{ marginTop: 40, gap: 12 }}>
        <Pressable
          onPress={() => router.push("/emergencyHub")}
          style={{
            backgroundColor: "#121A2A",
            padding: 16,
            borderRadius: 14,
            flexDirection: "row",
            alignItems: "center",
            gap: 10,
          }}
        >
          <MaterialCommunityIcons name="ambulance" size={22} color="#FF2D2D" />
          <Text style={{ color: "white" }}>Pedir ajuda para mim</Text>
        </Pressable>

        <Pressable
          onPress={() => router.push("/emergencyHelpOther")}
          style={{
            backgroundColor: "#121A2A",
            padding: 16,
            borderRadius: 14,
            flexDirection: "row",
            alignItems: "center",
            gap: 10,
          }}
        >
          <Ionicons name="people" size={22} color="#0084ff" />
          <Text style={{ color: "white" }}>Pedir ajuda para outra pessoa</Text>
        </Pressable>
      </View>

      <View
        style={{
          marginTop: 30,
          backgroundColor: "#121A2A",
          borderRadius: 24,
          padding: 20,
        }}
      >
        <Text
          style={{
            color: "white",
            fontSize: 18,
            fontWeight: "800",
            marginBottom: 20,
          }}
        >
          Acesso rápido
        </Text>

        <View
          style={{
            flexDirection: "row",
            flexWrap: "wrap",
            justifyContent: "space-between",
            gap: 14,
          }}
        >

          <Pressable
            style={{
              width: "47%",
              backgroundColor: "#0F1725",
              borderRadius: 18,
              padding: 18,
              flexDirection: "row",
              alignItems: "center",
              gap: 12,
            }}
          >
            <Ionicons name="call" size={40} color="#d6d6d6" />

            <View style={{ flex: 1 }}>
              <Text
                style={{
                  color: "white",
                  fontSize: 12,
                  marginTop: 10,
                  fontWeight: "700",
                }}
              >
                Contatos
              </Text>

              <Text
                style={{
                  color: "#8FA3BF",
                  marginTop: 5,
                  fontSize: 10,
                }}
              >
                Emergência rápida
              </Text>
            </View>
          </Pressable>

          <Pressable
            style={{
              width: "47%",
              backgroundColor: "#0F1725",
              borderRadius: 18,
              padding: 18,
              flexDirection: "row",
              alignItems: "center",
              gap: 12,
            }}
          >
            <Ionicons name="time" size={40} color="#d6d6d6" />

            <View style={{ flex: 1 }}>
              <Text
                style={{
                  color: "white",
                  fontSize: 12,
                  marginTop: 10,
                  fontWeight: "700",
                }}
              >
                Histórico
              </Text>

              <Text
                style={{
                  color: "#8FA3BF",
                  marginTop: 5,
                  fontSize: 10,
                }}
              >
                Ocorrências passadas
              </Text>
            </View>
          </Pressable>

          <Pressable
            onPress={() => navigation.navigate("QueueStatus")}
            style={{
              width: "47%",
              backgroundColor: "#0F1725",
              borderRadius: 18,
              padding: 18,
              flexDirection: "row",
              alignItems: "center",
              gap: 12,
            }}
          >
            <MaterialCommunityIcons
              name="clipboard-pulse"
              size={40}
              color="#d6d6d6"
            />

            <View style={{ flex: 1 }}>
              <Text
                style={{
                  color: "white",
                  fontSize: 12,
                  marginTop: 10,
                  fontWeight: "700",
                }}
              >
                Fila
              </Text>

              <Text
                style={{
                  color: "#8FA3BF",
                  marginTop: 5,
                  fontSize: 10,
                }}
              >
                Status do atendimento
              </Text>
            </View>
          </Pressable>

          <Pressable
            onPress={() => router.push("/tracking")}
            style={{
              width: "47%",
              backgroundColor: "#0F1725",
              borderRadius: 18,
              padding: 18,
              flexDirection: "row",
              alignItems: "center",
              gap: 12,
            }}
          >
            <MaterialCommunityIcons
              name="ambulance"
              size={40}
              color="#d6d6d6"
            />

            <View style={{ flex: 1 }}>
              <Text
                style={{
                  color: "white",
                  fontSize: 12,
                  fontWeight: "700",
                }}
              >
                Ambulância
              </Text>

              <Text
                style={{
                  color: "#8FA3BF",
                  marginTop: 4,
                  fontSize: 10,
                }}
              >
                Rastreamento em tempo real
              </Text>
            </View>
          </Pressable>
        </View>
      </View>
    </ScrollView>
  );
}
