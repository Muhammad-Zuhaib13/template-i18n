// Stack Overflow :
// Reference https://stackoverflow.com/questions/73132995/how-to-increase-font-size-for-whole-react-js-web-app-from-single-point#:~:text=Search%20jobs-,How%20to%20increase%20font%20size%20for%20whole,Web%20App%20From%20Single%20Point&text=Make%20default%20HTML%20CSS%20font,javascript%20all%20relative%20font%20increases.

const MAX_LIMIT = 3;

let fontSizeProperties = ['--font-size-heading']
let lineHeightProperties = ['--line-height-heading']
const allProperties = [...fontSizeProperties, ...lineHeightProperties];
let inc = 0;
let dec = 3;

export const increaseCSSProperties = () => {
    if (inc < MAX_LIMIT) {
        const root = document.documentElement;
        allProperties.forEach((property) => {
            const currentValue = getComputedStyle(root).getPropertyValue(property).trim();
            const numericValue = parseInt(currentValue, 10);
            root.style.setProperty(property, (numericValue + 1) + 'px');
        });
        inc++;
        dec--;
    } else {
        console.log("Maximum limit reached. No further increments allowed.");
    }
};
export const decreaseCSSProperties = () => {
    if (MAX_LIMIT > dec) {
        const root = document.documentElement;
        allProperties.forEach((property) => {
            const currentValue = getComputedStyle(root).getPropertyValue(property).trim();
            const numericValue = parseInt(currentValue, 10);
            root.style.setProperty(property, (numericValue - 1) + 'px');
        });
        dec++;
        inc--;
    } else {
        console.log("Maximum limit reached. No further decrement allowed.");
    }
};
export const resetCSSProperties = () => {
    const root = document.documentElement;
    allProperties.forEach((property) => {
        root.style.removeProperty(property);
    });
};