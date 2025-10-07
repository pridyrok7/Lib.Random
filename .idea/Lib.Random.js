const libRandom = {
    interval(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    },

    float(min, max) {
        return Math.random() * (max - min) + min;
    },

    choice(array) {
        const index = Math.floor(Math.random() * array.length);
        return array[index];
    }
};

console.log(libRandom.interval(1,1000));