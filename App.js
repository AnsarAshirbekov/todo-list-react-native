import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, TextInput, View, StatusBar as RNStatusBar, FlatList, Button, Alert, Platform, Image, TouchableOpacity } from 'react-native';
import IOSButton from './components/IOSButton';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { useFonts } from 'expo-font';
import { JosefinSans_400Regular } from '@expo-google-fonts/josefin-sans';

import { EvilIcons, Ionicons } from '@expo/vector-icons';

const generateId = () => `${Date.now()}-${Math.floor(Math.random() * 1000)}`;

export default function App() {
  const [inputValue, setInputValue] = useState("")
  const [todos, setTodos] = useState([])

  const handleAddTodo = () => {
    if (!inputValue.trim()) return;
    setTodos(prev => [{
      id: generateId(),
      title: inputValue,
    }, ...prev])
    setInputValue("")
  }

  const handleDeleteTodo = (id) => {
    setTodos(prev => prev.filter(el => el.id !== id));
  }

  const [loaded, error] = useFonts({
    JosefinSans_400Regular
  })

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container} edges={['left', 'right']}>

        <Image source={require("./assets/Bitmap.png")} style={styles.image} resizeMode='cover' />
        {/* <Image source={require("./assets/Combined Shape.png")} style={styles.moonImage} resizeMode='cover'/> */}

        <View style={styles.contentContainer}>


          <View style={styles.header}>

            <Image source={require("./assets/TODO 2.png")} style={styles.littleImage} resizeMethod='cover' />
            <Ionicons name="moon" size={24} color="white" />

          </View>

          <TextInput style={styles.input} value={inputValue} onChangeText={v => {
            setInputValue(v)
          }} placeholder='Create a new todo...' />

          {
            Platform.OS === "ios" ? <IOSButton title="IOS Button Create Todo" onPress={() => {
              handleAddTodo()
            }} /> : <View style={styles.createButton}>
              <Button title='Create Todo' color="#f9c2ff" onPress={() => {
                handleAddTodo()
              }} />
            </View>
          }

          <FlatList
            data={todos}
            renderItem={({ item, index }) => <Item
              id={item.id}
              title={item.title}
              isLast={index === todos.length - 1}
              onDelete={handleDeleteTodo}
            />}
            keyExtractor={item => item.id}
            contentContainerStyle={{ marginTop: 25 }}
          />
        </View>


        <StatusBar style="auto" />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const Item = ({ title, id, isLast, onDelete }) => (
  <View style={[
    styles.item,
    isLast && styles.itemLast,
  ]}>
    <Text style={styles.title}>{title}</Text>
    {/* <MyButton title="x" onPress={() => {onDelete(id)}} /> */}
    <EvilIcons name='close' size={32} onPress={() => onDelete(id)} />
  </View>
);

const MyButton = ({ onPress, title, textColor }) => {
  return (
    <TouchableOpacity onPress={onPress} style={styles.button}>
      <Text style={[styles.buttonText, { color: textColor }]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};


const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: RNStatusBar.currentHeight || 0,
    backgroundColor: '#e0e0e0ff',
  },
  header: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 50
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 40
  },
  input: {
    // marginTop: 40,
    // marginLeft: 24,
    // marginRight: 24,
    height: 48,
    borderRadius: 5,
    paddingHorizontal: 24,
    color: "black",
    backgroundColor: "#fff",
    fontFamily: "JosefinSans_400Regular",
  },
  item: {
    backgroundColor: '#fff',
    padding: 24,
    // marginHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#979797",
    flexDirection: "row",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    borderRadius: 5
  },
  itemLast: {
    borderBottomWidth: 0,
  },
  title: {
    fontSize: 16,
    fontFamily: "JosefinSans_400Regular",
  },
  image: {
    ...StyleSheet.absoluteFillObject,
    width: "100%",
  },
  littleImage: {
    // ...StyleSheet.absoluteFillObject,
    // marginTop: 48,
    // marginLeft: 24
  },
  moonImage: {
    ...StyleSheet.absoluteFillObject,
    marginTop: 48,
    marginLeft: 360
  },
  createButton: {
    marginTop: 20,
    margin: "auto",
    borderRadius: 5,
    width: 300,
    display: "flex",
    alignItems: "center"
  },
  button: {
    backgroundColor: 'white',
    padding: 5,
    borderRadius: 5,
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 20,
  },
});
