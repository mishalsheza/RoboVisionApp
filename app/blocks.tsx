import { useState } from 'react';
import { Alert, ScrollView, Text, TouchableOpacity, View } from 'react-native';

type Command = 'FORWARD' | 'LEFT' | 'RIGHT';

const commandMap: Record<Command, string> = {
  FORWARD: 'F',
  LEFT: 'L',
  RIGHT: 'R',
};

export default function Blocks() {
  const [commandQueue, setCommandQueue] = useState<Command[]>([]);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isRunning, setIsRunning] = useState(false);

  const addCommand = (cmd: Command) => {
    if (isRunning) return;
    setCommandQueue(prev => [...prev, cmd]);
  };

  const removeLast = () => {
    if (isRunning) return;
    setCommandQueue(prev => prev.slice(0, -1));
  };

  const delay = (ms: number) =>
    new Promise(resolve => setTimeout(resolve, ms));

  // 🔧 Mock Bluetooth sender (REAL BLE comes next)
  const sendCommand = async (char: string) => {
    console.log('Sending to robot:', char);
  };

  const runSequence = async () => {
    if (commandQueue.length === 0) {
      Alert.alert('No commands', 'Add blocks before running.');
      return;
    }

    setIsRunning(true);

    for (let i = 0; i < commandQueue.length; i++) {
      setActiveIndex(i);

      const cmd = commandQueue[i];
      const char = commandMap[cmd];

      await sendCommand(char);
      await delay(1000);        // movement time
      await sendCommand('S');   // STOP for precision
      await delay(300);
    }

    setActiveIndex(null);
    setIsRunning(false);
    Alert.alert('Mission Complete 🚀');
  };

  return (
    <View style={{ flex: 1 }}>
      {/* Workspace */}
      <ScrollView
        horizontal
        style={{
          height: 140,
          backgroundColor: '#eee',
          borderBottomWidth: 1,
          borderColor: '#ccc',
        }}
        contentContainerStyle={{ alignItems: 'center', paddingHorizontal: 12 }}
      >
        {commandQueue.length === 0 && (
          <Text style={{ color: '#888' }}>
            Tap blocks below to build a sequence
          </Text>
        )}

        {commandQueue.map((cmd, index) => (
          <View
            key={index}
            style={{
              padding: 16,
              margin: 8,
              backgroundColor:
                activeIndex === index ? '#FFD700' : '#fff',
              borderRadius: 8,
              minWidth: 80,
              alignItems: 'center',
            }}
          >
            <Text>{cmd}</Text>
          </View>
        ))}
      </ScrollView>

      {/* Palette */}
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          padding: 16,
          backgroundColor: '#fff',
          borderTopWidth: 1,
          borderColor: '#ccc',
        }}
      >
        <TouchableOpacity onPress={() => addCommand('FORWARD')}>
          <Text style={{ fontSize: 18 }}>⬆ Forward</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => addCommand('LEFT')}>
          <Text style={{ fontSize: 18 }}>⬅ Left</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => addCommand('RIGHT')}>
          <Text style={{ fontSize: 18 }}>➡ Right</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={removeLast}>
          <Text style={{ fontSize: 18, color: 'red' }}>⌫ Delete</Text>
        </TouchableOpacity>
      </View>

      {/* RUN Button */}
      <TouchableOpacity
        onPress={runSequence}
        disabled={isRunning}
        style={{
          backgroundColor: isRunning ? '#aaa' : '#4CAF50',
          padding: 20,
          alignItems: 'center',
        }}
      >
        <Text style={{ color: '#fff', fontSize: 20 }}>
          ▶ RUN
        </Text>
      </TouchableOpacity>
    </View>
  );
}
