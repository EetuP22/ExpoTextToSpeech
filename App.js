import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, TextInput, Button } from 'react-native';
import { useState } from 'react';
import * as Speech from 'expo-speech';
import SegmentedControl from '@react-native-segmented-control/segmented-control';

export default function App() {

  const [ text, setText ] = useState('');
  const [ language, setLanguage ] = useState('en-US');
  const [ selectedIndex, setSelectedIndex ] = useState(0);

  const speak = () => {
    if (text.trim() === '') return;
    Speech.speak(text, { language });
  };

  const handleLanguageChange = (index) => {
    setSelectedIndex(index);
    if (index === 0) setLanguage('en-US');
    else if (index === 1) setLanguage('fi-FI');
    else if (index === 2) setLanguage('sv-SE');
  };




  return (
    <View style={styles.container}>
      <SegmentedControl
        values={['English', 'Finnish', 'Swedish']}
        selectedIndex={selectedIndex}
        onChange={(event) => handleLanguageChange(event.nativeEvent.selectedSegmentIndex)}
        style={styles.segment}
      />

        <TextInput
        style = {styles.input}
        placeholder="Type something to speak"
        onChangeText={setText}
        value={text}
        />
        
        <Button title="SAY IT" onPress={speak} />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  segment: {
    width: 250,
    marginBottom: 20,
  },
  input: {
    borderColor: 'gray',
    borderWidth: 1,
    width: 250,
    width: '80%',
    padding: 10,
    marginBottom: 20,
  }
});
