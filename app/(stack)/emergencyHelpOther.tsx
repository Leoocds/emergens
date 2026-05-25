import { View, Text, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useEmergencyStore } from "../../components/store/emergencyStore";
import { TextInput } from "react-native-gesture-handler";

const genders = ["Masculino", "Feminino", "Outro"] as const;
const ages = ["Bebê", "Criança", "Adulto", "Idoso"] as const;

export default function EmergencyHelpOther({ navigation }: any) {
  const { emergency, setName, setDescription, setStatus, setGender, setAge } =
    useEmergencyStore();

  const { gender, age } = emergency;

  function submit() {
    setStatus("sending");

    setTimeout(() => {
      setStatus("dispatched");
      navigation.replace("Tracking");
    }, 1500);
  }

  return (
    <View
      style={{ height: 80, flex: 1, backgroundColor: "#0B0F1A", padding: 20 }}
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

      <Text style={{ color: "white", fontSize: 20 }}>
        Tipo: {emergency.type}
      </Text>

      <Text style={{ color: "#8FA3BF", marginTop: 20, marginBottom: 8 }}>
        Nome da pessoa
      </Text>

      <TextInput
        value={emergency.name}
        placeholder="Digite o nome"
        placeholderTextColor="white"
        onChangeText={setName}
        style={{
          backgroundColor: "#121A2A",
          padding: 12,
          borderRadius: 10,
          color: "white",
        }}
      />

      <Text style={{ color: "#8FA3BF", marginTop: 20, marginBottom: 10 }}>
        Gênero
      </Text>

      <View style={{ flexDirection: "row", gap: 10, flexWrap: "wrap" }}>
        {genders.map((item) => (
          <Pressable
            key={item}
            onPress={() => setGender(item)}
            style={{
              paddingVertical: 10,
              paddingHorizontal: 14,
              borderRadius: 20,
              backgroundColor: gender === item ? "#FF2D2D" : "#121A2A",
            }}
          >
            <Text style={{ color: "white" }}>{item}</Text>
          </Pressable>
        ))}
      </View>

      <Text style={{ color: "#8FA3BF", marginTop: 25, marginBottom: 10 }}>
        Faixa etária
      </Text>

      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 10 }}>
        {ages.map((item) => (
          <Pressable
            key={item}
            onPress={() => setAge(item)}
            style={{
              paddingVertical: 10,
              paddingHorizontal: 14,
              borderRadius: 20,
              backgroundColor: age === item ? "#FF2D2D" : "#121A2A",
            }}
          >
            <Text style={{ color: "white" }}>{item}</Text>
          </Pressable>
        ))}
      </View>

      <Text style={{ color: "#8FA3BF", marginTop: 20, marginBottom: 8 }}>
        Acidente
      </Text>

      <TextInput
        value={emergency.description}
        placeholder="Descreva o acidente"
        placeholderTextColor="white"
        onChangeText={setDescription}
        style={{
          backgroundColor: "#121A2A",
          padding: 12,
          borderRadius: 10,
          color: "white",
        }}
      />

      <Pressable
        onPress={submit}
        style={{
          marginTop: 30,
          backgroundColor: "#FF2D2D",
          padding: 14,
          borderRadius: 10,
        }}
      >
        <Text style={{ color: "white", textAlign: "center" }}>
          Enviar emergência
        </Text>
      </Pressable>
    </View>
  );
}
