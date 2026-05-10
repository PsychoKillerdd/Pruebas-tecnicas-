
const str = "Holaa"

const count = {};

for(const char of str) {
    console.log(count[char]);
    count[char] = (count[char] || 0) + 1;
    console.log(count);
}


