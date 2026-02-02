export const useNumberFormat = (number: number) => {
    return new Intl.NumberFormat('en-GB', {
        style: 'currency',
        currency: 'EUR'
    }).format(number);
};