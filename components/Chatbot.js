import react, {useState, useEffect} from "react";
import { StyleSheet, Text, View, Button, ScrollView } from 'react-native';
import chatSteps from "./chatLogic";
import useChatStore from "./useChatStore";

const Chatbot = () => {

    const {messages, pathHistory, addMessage, setPathHistory, popPathHistory} = useChatStore();
    const [currentStep, setCurrentStep] = useState('start');
    const showBackButton = pathHistory.length > 1;

    useEffect(() => {
        addMessage({ sender: 'bot', text: chatSteps[currentStep].message});
    },[currentStep, addMessage]);

    const handleOptionClick = (nextStep) => {
        setPathHistory(nextStep);
        setCurrentStep(nextStep);
    }

    const handleBackClick = () => {
        if(pathHistory.length > 1){
            popPathHistory();
            const previousStep = pathHistory[pathHistory.length -2];
            setCurrentStep(previousStep)
        }
    }

    return(
        <ScrollView>
        <View>
            {
                messages.map((message, index) => (<View key={index}><Text style={styles.bot}>{message.text}</Text></View>))
            }

            {
                chatSteps[currentStep] && chatSteps[currentStep].options.map((option, index) => (
                    <Button onPress={() => {handleOptionClick(option.nextStep)}} key={index} title={option.text} />
                ))
            }

            {
                showBackButton && (<Button title="Back" onPress={handleBackClick} />)
            }
        </View>
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    bot: {fontSize:24, fontWeight:'200'},
})

export default Chatbot;