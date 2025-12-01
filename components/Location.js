import react, {useState, useEffect} from "react";
import { StyleSheet, Text, View, Button, ScrollView, Alert, Dimensions } from 'react-native';

import MapView, {Marker} from 'react-native-maps';
import * as Location from 'expo-location';

const LocationComponent = () => {

    const [location, setLocation] = useState(null);

    useEffect(() => {
        (async () => {
            let {status} = await Location.requestForegroundPermissionsAsync();
            if(status !== "granted"){
                Alert.alert("We need you location")
                return;
            }
            let location = await Location.getCurrentPositionAsync({});
            setLocation(location);
        })()
    },[]);

    console.log(location);

    return(
        <View>
            {
                location && (
                    <MapView
                        style={styles.map}
                        initialRegion={{
                            latitude: location.coords.latitude,
                            longitude: location.coords.longitude,
                            latitudeDelta: 0.09,
                            longitudeDelta: 0.09
                        }}
                    >

                        <Marker
                            title="My Location"
                            coordinate={{
                                latitude: location.coords.latitude,
                                longitude: location.coords.longitude
                            }}
                        />

                    </MapView>
                )
            }
        </View>
    )
}

const styles = StyleSheet.create({
    map: {
        width: Dimensions.get('window').width,
        height: Dimensions.get('window').height
},
})

export default LocationComponent;