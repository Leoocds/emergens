import { create } from "zustand";

/* ================= TYPES ================= */

type EmergencyStatus =
  | "idle"
  | "created"
  | "sending"
  | "dispatched"
  | "on_the_way"
  | "arrived"
  | "finished";

const genders = ["Masculino", "Feminino", "Outro"] as const;
type Gender = (typeof genders)[number] | null;

const ages = ["Bebê", "Criança", "Adulto", "Idoso"] as const;
type AgeGroup = (typeof ages)[number] | null;

const bloodTypes = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"] as const;
type BloodType = (typeof bloodTypes)[number] | null;

type Weight = number | null;

/* ================= STATE ================= */

type Emergency = {
  type: "self" | "other" | null;

  name: string;
  gender: Gender;
  age: AgeGroup;
  weight: Weight;
  bloodType: BloodType;

  description: string;
  status: EmergencyStatus;
};

/* ================= STORE ================= */

type EmergencyStore = {
  emergency: Emergency;

  setType: (type: "self" | "other") => void;
  setName: (name: string) => void;
  setGender: (gender: Gender) => void;
  setAge: (age: AgeGroup) => void;
  setWeight: (weight: Weight) => void;
  setBloodType: (bloodType: BloodType) => void;
  setDescription: (text: string) => void;
  setStatus: (status: EmergencyStatus) => void;

  reset: () => void;
};

export const useEmergencyStore = create<EmergencyStore>((set) => ({
  emergency: {
    type: null,

    name: "",
    gender: null,
    age: null,
    weight: null,
    bloodType: null,

    description: "",
    status: "idle",
  },

  setType: (type) =>
    set((state) => ({
      emergency: { ...state.emergency, type },
    })),

  setName: (name) =>
    set((state) => ({
      emergency: { ...state.emergency, name },
    })),

  setGender: (gender) =>
    set((state) => ({
      emergency: { ...state.emergency, gender },
    })),

  setAge: (age) =>
    set((state) => ({
      emergency: { ...state.emergency, age },
    })),

  setWeight: (weight) =>
    set((state) => ({
      emergency: { ...state.emergency, weight },
    })),

  setBloodType: (bloodType) =>
    set((state) => ({
      emergency: { ...state.emergency, bloodType },
    })),

  setDescription: (description) =>
    set((state) => ({
      emergency: { ...state.emergency, description },
    })),

  setStatus: (status) =>
    set((state) => ({
      emergency: { ...state.emergency, status },
    })),

  reset: () =>
    set({
      emergency: {
        type: null,

        name: "",
        gender: null,
        age: null,
        weight: null,
        bloodType: null,

        description: "",
        status: "idle",
      },
    }),
}));