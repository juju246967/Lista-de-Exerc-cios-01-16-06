function min(a, b) {
    if (a < b) {
        return a;
    } else {
        return b;
    }
}

console.log(min(5, 3));

const minArrow = (a, b) => {
    return a < b ? a : b;
};

console.log(minArrow(10, 4));