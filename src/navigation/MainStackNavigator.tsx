import { createStackNavigator } from "@react-navigation/stack";
import Introscreen from "../screens/Introscreen";

const Stack=createStackNavigator();

function MainStackNavigator(){
    return(
        <Stack.Navigator>
            <Stack.Screen name="Home" component={Introscreen} />
        </Stack.Navigator>
    )
}
export default MainStackNavigator;
