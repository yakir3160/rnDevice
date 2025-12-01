import react, {useState, useEffect} from "react";
import {View, Text, StyleSheet, Image, Button, Alert} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as Sharing from 'expo-sharing';

const Media = () => {

    const [image, setImage] = useState(null);

    useEffect(() => {
        (async () => {
            const galleryStatus = await ImagePicker.requestMediaLibraryPermissionsAsync();
            if(galleryStatus.status !== 'granted'){
                Alert.alert("Sorry we need your permission to access gallery")
            }
            const cameraStatus = await ImagePicker.requestCameraPermissionsAsync();
            if(cameraStatus.status !== 'granted'){
                Alert.alert("Sorry we need your permission to access camera")
            }
        })();
    },[])

    const pickImageFromCamera = async() => {
        let imageResult = await ImagePicker.launchCameraAsync({
            quality: 1,
            aspect: [4,3],
            allowsEditing: false
        });
        if(!imageResult.canceled){
            setImage(imageResult.assets[0].uri);
        }
    }

    const pickImageFromGallery = async() => {
        let imageResult = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            quality: 1,
            aspect: [4,3],
            allowsEditing: false
        });
        if(!imageResult.canceled){
            setImage(imageResult.assets[0].uri);
        }
    }

    const shareImage = async() => {
        if(image){
            const isSharingAvailable = await Sharing.isAvailableAsync();
            if(isSharingAvailable){
                await Sharing.shareAsync(image)
            }
        } else {
            Alert.alert("Please select some image")
        }
    }

    return(
        <View>
            <Button title="Pick image from camera" onPress={pickImageFromCamera} />
            <Button title="Pick image from gallery" onPress={pickImageFromGallery} />
            {
                image && <Image source={{uri: image}} style={styles.image} />
            }
            <Button title="Share my image" onPress={shareImage} />
        </View>
    )
}

const styles = StyleSheet.create({
    image: {width:300, height:300}
})

export default Media;