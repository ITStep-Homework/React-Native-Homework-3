import AsyncStorage from '@react-native-async-storage/async-storage';
import { ToDo } from './index';


const STORAGE_KEY = '@todo_list';

async function saveToDos(todos: ToDo[]) {
    try {
        const jsonValue = JSON.stringify(todos);
        await AsyncStorage.setItem(STORAGE_KEY, jsonValue);
    } catch (e) {
        console.error('Error saving toDos', e);
    }
};

async function loadToDos(): Promise<ToDo[]> {
    try {
        const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
        return jsonValue != null ? JSON.parse(jsonValue) : [];
    } catch (e) {
        console.error('Error loading toDos', e);
        return [];
    }
}

async function clearToDos() {
    try {
        await AsyncStorage.removeItem(STORAGE_KEY);
    } catch (e) {
        console.error('Error clearing toDos', e);
    }
};


export { saveToDos, loadToDos, clearToDos };