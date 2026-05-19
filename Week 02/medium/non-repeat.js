/*
  Write a function `nonrepeat` which takes a string as input and returns the first non-repeating character in the string.

  What is a non-repeating character?
  - A character that appears only once in the entire string.

  Example:
  - Input: "abcab"
  - Output: "c"

  - Input: "aabbcc"
  - Output: null

  - Input: "abcdef"
  - Output: "a"

  - Input: ""
  - Output: null

  Once you've implemented the logic, test your code by running
  - `npm run test-nonrepeat`
*/
function nonrepeat(str) {

    if(str.length === 0){
        return null;
    }

    const freq = {};

    // Count frequency
    for(let i=0;i<str.length;i++){
        const ch = str[i];

        if(freq[ch]){
            freq[ch]++;
        } else {
            freq[ch]=1;
        }
    }

    // Find first non-repeating
    for(let i=0;i<str.length;i++){

        if(freq[str[i]]===1){
            return str[i];
        }
    }

    return null;
}

module.exports = nonrepeat;