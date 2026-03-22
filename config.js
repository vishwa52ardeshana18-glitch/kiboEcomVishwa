module.exports = {
    baseURL: 'https://demowebshop.tricentis.com',
    
    credentials: {
        email: 'qa.user123@mailinator.com',
        password: 'Engineer@89876'
    },
    
    testData: {
        searchTerm: 'computer',
        shippingMethod: 'Ground',
        paymentMethod: 'Cash On Delivery (COD)'
    },
    
    billingDetails: {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@test.com',
        phone: '1234567890',
        address: '123 Test Street',
        city: 'New York',
        zipCode: '10001',
        country: 'United States'
    },
    
    timeouts: {
        default: 30000,
        pageLoad: 60000,
        action: 10000
    }
};
