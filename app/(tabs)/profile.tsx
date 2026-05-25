import { View, Text, ScrollView, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function PatientProfile({ navigation }: any) {
  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#0B0F1A" }}>
      <View style={{ padding: 20, paddingTop: 50 }}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
          <Pressable onPress={() => navigation.goBack()}>
            <Ionicons name="chevron-back" size={26} color="white" />
          </Pressable>

          <Text style={{ color: "white", fontSize: 20, fontWeight: "700" }}>
            Perfil Médico
          </Text>
        </View>

        <View
          style={{
            marginTop: 20,
            backgroundColor: "#121A2A",
            padding: 16,
            borderRadius: 16,
          }}
        >
          <Text style={{ color: "white", fontSize: 18, fontWeight: "700" }}>
            Maria Silva
          </Text>

          <Text style={{ color: "#8FA3BF", marginTop: 6 }}>
            CNS: 123 4567 8901 2345
          </Text>

          <Text style={{ color: "#8FA3BF", marginTop: 6 }}>
            72 anos • Feminino
          </Text>

          <Text style={{ color: "#8FA3BF", marginTop: 2 }}>
            Tipo sanguíneo: <Text style={{ color: "#FF2D2D" }}>O+</Text>
          </Text>
        </View>

        <Text style={{ color: "white", marginTop: 20, fontWeight: "700" }}>
          Condições
        </Text>

        <View
          style={{
            marginTop: 10,
            backgroundColor: "#1A1220",
            padding: 14,
            borderRadius: 14,
          }}
        >
          <Text style={{ color: "#FF6B6B", fontWeight: "700" }}>
            Hipertensão
          </Text>
          <Text style={{ color: "#8FA3BF", fontSize: 12 }}>
            Controle contínuo
          </Text>
        </View>

        <View
          style={{
            marginTop: 10,
            backgroundColor: "#1A1A12",
            padding: 14,
            borderRadius: 14,
          }}
        >
          <Text style={{ color: "#FFD166", fontWeight: "700" }}>
            Diabetes Tipo 2
          </Text>
          <Text style={{ color: "#8FA3BF", fontSize: 12 }}>Controlada</Text>
        </View>

        <Text style={{ color: "white", marginTop: 20, fontWeight: "700" }}>
          Medicamentos
        </Text>

        <View
          style={{
            marginTop: 10,
            backgroundColor: "#121A2A",
            padding: 14,
            borderRadius: 14,
          }}
        >
          <Text style={{ color: "white" }}>Losartana</Text>
          <Text style={{ color: "#8FA3BF", fontSize: 12 }}>1x ao dia</Text>
        </View>

        <Text style={{ color: "white", marginTop: 20, fontWeight: "700" }}>Informações Adicionais</Text>
        <View
          style={{
            marginTop: 10,
            backgroundColor: "#121A2A",
            padding: 14,
            borderRadius: 14,
          }}
        ></View>
      </View>
    </ScrollView>
  );
}
