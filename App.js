import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons, MaterialIcons } from "@expo/vector-icons";

import LoginScreen from './screens/LoginScreen';
import WorkerDashboard from './screens/WorkerDashboard';
import SupervisorDashboard from './screens/SupervisorDashboard';
import InspectionScreen from './screens/InspectionScreen';
import ReportScreen from './screens/ReportScreen';
import SplashScreen from './screens/SplashScreen';
import UserHome from './screens/UserHome';
import AdminHome from './screens/AdminHome';
import SignupScreen from "./screens/SignupScreen";
import ForgotPassword from "./screens/ForgotPassword";
import ItemDetails from "./screens/ItemDetails";
import CategoryItems from "./screens/CategoryItems";
import CategoriesScreen from "./screens/CategoriesScreen";
import AllCategories from "./screens/AllCategories";
import SubcategoriesScreen from "./screens/SubcategoriesScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Splash">
        <Stack.Screen name="Splash" component={SplashScreen} options={{headerShown:false}} />
        <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }}/>
        <Stack.Screen name="Worker" component={WorkerDashboard} options={{ headerShown: false }}/>
        <Stack.Screen name="Supervisor" component={SupervisorDashboard} options={{ headerShown: false }}/>
        <Stack.Screen name="Inspection" component={InspectionScreen} options={{ headerShown: false }}/>
        <Stack.Screen name="Report" component={ReportScreen} options={{ headerShown: false }}/>
        <Stack.Screen name="UserHome" component={UserHome} options={{ headerShown: false }}/>
        <Stack.Screen name="AdminHome" component={AdminHome} options={{ headerShown: false }}/>
        <Stack.Screen name="Signup" component={SignupScreen} options={{ headerShown: false }}/>
        <Stack.Screen name="ForgotPassword" component={ForgotPassword} options={{ headerShown: false }}/>
        <Stack.Screen name="ItemDetails" component={ItemDetails} options={{ headerShown: false }}/>
        <Stack.Screen name="CategoryItems" component={CategoryItems} options={{ headerShown: false }}/>
        <Stack.Screen name="Categories" component={CategoriesScreen} options={{ headerShown: false }}/>
        <Stack.Screen name="AllCategories" component={AllCategories} options={{ headerShown: false }}/>
        <Stack.Screen name="Subcategories" component={SubcategoriesScreen} options={{ headerShown: false }}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}