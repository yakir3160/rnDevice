
import {View, Text, StyleSheet, Image, Button} from 'react-native';
import LottieView from 'lottie-react-native'

const LottieComponent = () => {
    return(
        <View>
            
            <LottieView
                style={styles.lottie}
                autoPlay
                loop
                source={require('../assets/Animation - 1709708068028.json')}
            />

        </View>
    )
}

const styles = StyleSheet.create({
    lottie: {
        width:300,
        height:400,
      },
})

export default LottieComponent;