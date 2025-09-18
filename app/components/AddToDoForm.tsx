import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet, Animated } from 'react-native';
import { ToDo } from '../utils/index';


interface AddToDoFormProps {
    onAddToDo: (toDo: Omit<ToDo, 'id'>) => void;
}



function AddToDoForm({ onAddToDo }: AddToDoFormProps) {
    const [taskName, setTaskName] = useState('');
    const [taskDescription, setTaskDescription] = useState('');
    const [buttonScale] = useState(new Animated.Value(1));

    function handleSubmit() {
        if (taskName.trim()) {
            Animated.sequence([
                Animated.timing(buttonScale, {
                    toValue: 0.95,
                    duration: 100,
                    useNativeDriver: true,
                }),
                Animated.timing(buttonScale, {
                    toValue: 1,
                    duration: 100,
                    useNativeDriver: true,
                }),
            ]).start();

            onAddToDo({
                name: taskName,
                description: taskDescription,
                completed: false,
            });
            setTaskName('');
            setTaskDescription('');
        }
    };

    
    return (
        <View style={styles.container}>
            <TextInput
                style={styles.input}
                placeholder="Название задачи"
                placeholderTextColor="#999"
                value={taskName}
                onChangeText={setTaskName}
            />
            <TextInput
                style={[styles.input, styles.descriptionInput]}
                placeholder="Описание задачи"
                placeholderTextColor="#999"
                value={taskDescription}
                onChangeText={setTaskDescription}
                multiline
                numberOfLines={3}
            />
            <Animated.View style={{ transform: [{ scale: buttonScale }] }}>
                <TouchableOpacity 
                    style={[
                        styles.addButton,
                        !taskName.trim() && styles.disabledButton
                    ]}
                    onPress={handleSubmit}
                    disabled={!taskName.trim()}
                >
                    <Text style={styles.addButtonText}>Добавить задачу</Text>
                </TouchableOpacity>
            </Animated.View>
        </View>
    );
}



const styles = StyleSheet.create({
    container: {
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#e9ecef',
    },
    input: {
        height: 50,
        borderColor: '#ddd',
        borderWidth: 1,
        borderRadius: 8,
        marginBottom: 12,
        paddingHorizontal: 16,
        backgroundColor: '#fff',
        fontSize: 16,
    },
    descriptionInput: {
        height: 80,
        textAlignVertical: 'top',
        paddingTop: 12,
    },
    addButton: {
        backgroundColor: '#007bff',
        borderRadius: 8,
        paddingVertical: 12,
        alignItems: 'center',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
    },
    disabledButton: {
        backgroundColor: '#ccc',
        elevation: 0,
        shadowOpacity: 0,
    },
    addButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
});


export default AddToDoForm;