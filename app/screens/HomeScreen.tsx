import React, { useState } from 'react';
import { View, StyleSheet, Dimensions, Platform } from 'react-native';
import { Animated } from 'react-native';
import ToDoList from '../components/ToDoList';
import AddToDoForm from '../components/AddToDoForm';
import { ToDo } from '../utils/index';


const { width } = Dimensions.get('window');
const isDesktop = Platform.OS === 'web' && width > 768;



const HomeScreen = () => {
    const [toDos, setToDos] = useState<ToDo[]>([]);
    const fadeAnim = new Animated.Value(0);

    React.useEffect(() => {
        Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 800,
            useNativeDriver: true,
        }).start();
    }, []);

    function addToDo(newToDo: Omit<ToDo, 'id'>) {
        const todoWithId: ToDo = {
            ...newToDo,
            id: Date.now().toString() + Math.random().toString(36).substr(2, 9)
        };
        setToDos([...toDos, todoWithId]);
    };

    function removeToDo(id: string) {
        setToDos(toDos.filter((toDo) => toDo.id !== id));
    };

    function toggleToDo(id: string) {
        setToDos(
            toDos.map((toDo) =>
                toDo.id === id ? { ...toDo, completed: !toDo.completed } : toDo
            )
        );
    };


    return (
        <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
            <View style={[styles.content, isDesktop && styles.desktopContent]}>
                <View style={[styles.formSection, isDesktop && styles.desktopFormSection]}>
                    <AddToDoForm onAddToDo={addToDo} />
                </View>
                <View style={[styles.listSection, isDesktop && styles.desktopListSection]}>
                    <ToDoList
                        toDos={toDos}
                        onDelete={removeToDo}
                        onToggle={toggleToDo}
                    />
                </View>
            </View>
        </Animated.View>
    );
};



const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f9fa',
    },
    content: {
        flex: 1,
        padding: 20,
    },
    desktopContent: {
        maxWidth: 800,
        alignSelf: 'center',
        width: '100%',
        paddingHorizontal: 40,
        paddingTop: 40,
    },
    formSection: {
        marginBottom: 20,
    },
    desktopFormSection: {
        backgroundColor: '#ffffff',
        borderRadius: 12,
        padding: 24,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
        marginBottom: 32,
    },
    listSection: {
        flex: 1,
    },
    desktopListSection: {
        backgroundColor: '#ffffff',
        borderRadius: 12,
        padding: 16,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
    },
});


export default HomeScreen;