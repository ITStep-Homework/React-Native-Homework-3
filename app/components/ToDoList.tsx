import React from 'react';
import { FlatList, Animated, Dimensions, Platform } from 'react-native';
import ToDoItem from './ToDoItem';
import { ToDo } from '../utils/index';


const { width } = Dimensions.get('window');
const isDesktop = Platform.OS === 'web' && width > 768;

interface ToDoListProps {
    toDos: ToDo[];
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
}



function ToDoList({ toDos, onToggle, onDelete }: ToDoListProps) {
    const renderItem = ({ item, index }: { item: ToDo; index: number }) => {
        return (
            <Animated.View
                style={{
                    opacity: 1,
                    transform: [
                        {
                            translateY: new Animated.Value(50 * (index + 1))
                                .interpolate({
                                    inputRange: [0, 50 * (index + 1)],
                                    outputRange: [0, 0],
                                }),
                        },
                    ],
                }}
            >
                <ToDoItem toDo={item} onToggle={onToggle} onDelete={onDelete} />
            </Animated.View>
        );
    };


    return (
        <Animated.FlatList
            data={toDos}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={[
                { paddingBottom: 20 },
                isDesktop && {
                    paddingHorizontal: 0,
                },
            ]}
            style={isDesktop && {
                maxHeight: 600,
            }}
        />
    );
}



export default ToDoList;