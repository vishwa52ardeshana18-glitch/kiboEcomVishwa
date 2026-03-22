const testData = [
    {
        id: 'TC_001',
        name: 'E2E Purchase with Desktop Computer',
        searchTerm: 'computer',
        productFilter: 'desktop',
        shippingMethod: 'ground',
        paymentMethod: 'cod',
        billingDetails: {
            firstName: 'John',
            lastName: 'Smith',
            email: 'john.smith@test.com',
            phone: '555-123-4567',
            address: '123 Main Street',
            city: 'New York',
            zipCode: '10001',
            country: 'United States',
            company: 'TechCorp Inc.'
        }
    },
    {
        id: 'TC_002',
        name: 'E2E Purchase with Laptop',
        searchTerm: 'laptop',
        productFilter: 'laptop',
        shippingMethod: 'next day',
        paymentMethod: 'credit card',
        billingDetails: {
            firstName: 'Jane',
            lastName: 'Doe',
            email: 'jane.doe@test.com',
            phone: '555-987-6543',
            address: '456 Oak Avenue',
            city: 'Los Angeles',
            zipCode: '90001',
            country: 'United States',
            company: 'WebSolutions LLC'
        }
    },
    {
        id: 'TC_003',
        name: 'E2E Purchase with Smartphone',
        searchTerm: 'phone',
        productFilter: 'smartphone',
        shippingMethod: 'ground',
        paymentMethod: 'cod',
        billingDetails: {
            firstName: 'Bob',
            lastName: 'Johnson',
            email: 'bob.johnson@test.com',
            phone: '555-456-7890',
            address: '789 Pine Road',
            city: 'Chicago',
            zipCode: '60601',
            country: 'United States',
            company: 'MobileFirst Corp'
        }
    }
];

const productSearchTerms = [
    { term: 'computer', expectedMinResults: 1 },
    { term: 'laptop', expectedMinResults: 1 },
    { term: 'phone', expectedMinResults: 1 },
    { term: 'camera', expectedMinResults: 1 },
    { term: 'headphones', expectedMinResults: 1 }
];

const shippingMethods = [
    { method: 'ground', id: 'shippingoption_0' },
    { method: 'next day air', id: 'shippingoption_1' }
];

const paymentMethods = [
    { method: 'cod', id: 'paymentmethod_0' },
    { method: 'credit card', id: 'paymentmethod_1' }
];

module.exports = {
    testData,
    productSearchTerms,
    shippingMethods,
    paymentMethods
};
