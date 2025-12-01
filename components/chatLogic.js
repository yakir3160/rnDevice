const chatSteps = {

    start: {
        message: 'Welcome to our support! How can we help you today?',
        options: [
            { text: 'Product Information', nextStep: 'productInformation' },
            { text: 'Finance Issue', nextStep: '' },
            { text: 'Troubleshooting', nextStep: '' },
            { text: 'Contact Us', nextStep: '' }
        ]
    },


    productInformation: {
        message: 'What product information do you need?',
        options: [
            { text: 'Warranty', nextStep: 'warrantyInformation' },
            { text: 'Features', nextStep: '' },
            { text: 'Prices', nextStep: '' },
            { text: 'Back to main menu', nextStep: 'start' }
        ]
    },

    warrantyInformation: {
        message: 'Our products come with a 1 year warranty covering',
        options: [
            { text: 'Back to main menu', nextStep: 'start' }
        ]
    },

}

export default chatSteps;