import React, { useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated, Dimensions, Platform } from 'react-native';
import { ToDo } from '../utils/index';


const { width } = Dimensions.get('window');
const isDesktop = Platform.OS === 'web' && width > 768;

interface ToDoItemProps {
    toDo: ToDo;
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
}



function ToDoItem({ toDo, onToggle, onDelete }: ToDoItemProps) {
    const scaleAnim = useRef(new Animated.Value(0)).current;
    const checkboxAnim = useRef(new Animated.Value(0)).current;
    const slideAnim = useRef(new Animated.Value(300)).current;

    useEffect(() => {
        Animated.parallel([
            Animated.spring(scaleAnim, {
                toValue: 1,
                tension: 50,
                friction: 7,
                useNativeDriver: true,
            }),
            Animated.timing(slideAnim, {
                toValue: 0,
                duration: 500,
                useNativeDriver: true,
            }),
        ]).start();
    }, []);

    useEffect(() => {
        Animated.spring(checkboxAnim, {
            toValue: toDo.completed ? 1 : 0,
            tension: 300,
            friction: 10,
            useNativeDriver: true,
        }).start();
    }, [toDo.completed]);

    const handleToggle = () => {
        Animated.sequence([
            Animated.timing(scaleAnim, {
                toValue: 0.95,
                duration: 100,
                useNativeDriver: true,
            }),
            Animated.timing(scaleAnim, {
                toValue: 1,
                duration: 100,
                useNativeDriver: true,
            }),
        ]).start();
        onToggle(toDo.id);
    };

    const handleDelete = () => {
        Animated.parallel([
            Animated.timing(scaleAnim, {
                toValue: 0,
                duration: 300,
                useNativeDriver: true,
            }),
            Animated.timing(slideAnim, {
                toValue: 300,
                duration: 300,
                useNativeDriver: true,
            }),
        ]).start(() => {
            onDelete(toDo.id);
        });
    };


    return (
        <Animated.View
            style={[
                styles.container,
                isDesktop && styles.desktopContainer,
                {
                    transform: [
                        { scale: scaleAnim },
                        { translateX: slideAnim },
                    ],
                },
            ]}
        >
            <TouchableOpacity
                onPress={handleToggle}
                style={[styles.checkbox, isDesktop && styles.desktopCheckbox]}
            >
                <Animated.View
                    style={[
                        styles.checkboxInner,
                        {
                            transform: [{ scale: checkboxAnim }],
                            backgroundColor: toDo.completed ? '#4CAF50' : 'transparent',
                        },
                    ]}
                >
                    <Text style={[styles.checkboxText, { color: toDo.completed ? '#fff' : '#ccc' }]}>
                        {toDo.completed ? '✓' : '○'}
                    </Text>
                </Animated.View>
            </TouchableOpacity>
            
            <View style={styles.textContainer}>
                <Animated.Text
                    style={[
                        styles.text,
                        isDesktop && styles.desktopText,
                        toDo.completed && styles.completed,
                        {
                            opacity: checkboxAnim.interpolate({
                                inputRange: [0, 1],
                                outputRange: [1, 0.6],
                            }),
                        },
                    ]}
                >
                    {toDo.name}
                </Animated.Text>
                <Text style={[styles.description, isDesktop && styles.desktopDescription]}>
                    {toDo.description}
                </Text>
            </View>
            
            <TouchableOpacity
                onPress={handleDelete}
                style={[styles.deleteButton, isDesktop && styles.desktopDeleteButton]}
            >
                <Text style={styles.deleteText}>🗑️</Text>
            </TouchableOpacity>
        </Animated.View>
    );
}



const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#e0e0e0',
        backgroundColor: '#fff',
    },
    desktopContainer: {
        marginVertical: 4,
        borderRadius: 8,
        borderBottomWidth: 0,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
        marginHorizontal: 8,
    },
    checkbox: {
        marginRight: 16,
        width: 24,
        height: 24,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: '#ddd',
        justifyContent: 'center',
        alignItems: 'center',
    },
    desktopCheckbox: {
        width: 28,
        height: 28,
        borderRadius: 14,
    },
    checkboxInner: {
        width: '100%',
        height: '100%',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    checkboxText: {
        fontSize: 14,
        fontWeight: 'bold',
    },
    textContainer: {
        flex: 1,
    },
    text: {
        fontSize: 16,
        fontWeight: '500',
        color: '#333',
    },
    desktopText: {
        fontSize: 18,
    },
    completed: {
        textDecorationLine: 'line-through',
        color: '#888',
    },
    description: {
        fontSize: 14,
        color: '#666',
        marginTop: 4,
    },
    desktopDescription: {
        fontSize: 15,
    },
    deleteButton: {
        padding: 8,
        borderRadius: 6,
    },
    desktopDeleteButton: {
        padding: 10,
        backgroundColor: '#ffebee',
        borderRadius: 8,
    },
    deleteText: {
        fontSize: 18,
    },
});


export default ToDoItem;