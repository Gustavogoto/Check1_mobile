import React, { useState } from "react";
import { View, Text, TextInput, Button, FlatList, Image, StyleSheet, Alert, TouchableOpacity } from "react-native";

type User = {
  id: number;
  name: string;
  email: string;
  imageUrl: string;
};

export default function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);

  const handleSave = () => {
    if (!name || !email || !imageUrl) {
      Alert.alert("Erro", "Preencha todos os campos!");
      return;
    }

    if (editingId !== null) {
      // Editando
      setUsers((prev) =>
        prev.map((u) =>
          u.id === editingId ? { ...u, name, email, imageUrl } : u
        )
      );
      setEditingId(null);
    } else {
      // Criando
      const newUser: User = {
        id: Date.now(),
        name,
        email,
        imageUrl,
      };
      setUsers((prev) => [...prev, newUser]);
    }

    setName("");
    setEmail("");
    setImageUrl("");
  };

  const handleEdit = (id: number) => {
    const user = users.find((u) => u.id === id);
    if (!user) return;
    setName(user.name);
    setEmail(user.email);
    setImageUrl(user.imageUrl);
    setEditingId(id);
  };

  const handleDelete = (id: number) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Formulário de Usuários</Text>

      <TextInput
        style={styles.input}
        placeholder="Nome"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="E-mail"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        style={styles.input}
        placeholder="URL da Imagem"
        value={imageUrl}
        onChangeText={setImageUrl}
      />

      <Button title={editingId !== null ? "Salvar Alterações" : "Adicionar"} onPress={handleSave} />

      <FlatList
        data={users}
        keyExtractor={(item) => item.id.toString()}
        style={{ marginTop: 20 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.imageUrl }} style={styles.image} />
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.name}</Text>
              <Text>{item.email}</Text>
            </View>
            <View style={{ flexDirection: "row" }}>
              <TouchableOpacity onPress={() => handleEdit(item.id)} style={styles.btnEdit}>
                <Text style={styles.btnText}>Editar</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => handleDelete(item.id)} style={styles.btnDelete}>
                <Text style={styles.btnText}>Excluir</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f5f5",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#5c5adb",
    backgroundColor: "#fff",
    padding: 10,
    marginBottom: 10,
    borderRadius: 8,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 10,
    marginBottom: 10,
    borderRadius: 8,
    elevation: 2,
  },
  image: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 10,
  },
  name: {
    fontSize: 16,
    fontWeight: "bold",
  },
  btnEdit: {
    backgroundColor: "#4caf50",
    padding: 5,
    borderRadius: 5,
    marginRight: 5,
  },
  btnDelete: {
    backgroundColor: "#f44336",
    padding: 5,
    borderRadius: 5,
  },
  btnText: {
    color: "#fff",
    fontWeight: "bold",
  },
});
