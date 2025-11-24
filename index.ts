import { registerRootComponent } from 'expo';

import App from './App';
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { NavigationContainer } from '@react-navigation/native';

registerRootComponent(App);
