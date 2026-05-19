/*
  Write a function `compression` which takes a string as input and returns a compressed version of the string. The compression is done by replacing consecutive repeating characters with the character followed by the count of repetitions. If a character does not repeat, it is not followed by a count.

  Example:
  - Input: "aaabbbbcccvvmm"
  - Output: "a3b4c3v2m2"

  - Input: "abc"
  - Output: "abc"

  - Input: "aabbcc"
  - Output: "a2b2c2"

  - Input: ""
  - Output: ""

  Note:
  - The function should work for any alphanumeric string.

  Once you've implemented the logic, test your code by running
  - `npm run test-compressString`
*/
function compression(str) {
    // Your code here
    let i=0,j=0;
    let len=str.length;
    let ans="";
    while(i<len){
        let count=0;
        let ch=str[i];
        j=i;
        while(j<len && str[j]==ch){
            count++;
            j++;
        }
        if(count>1){
            ans+=ch+count;
        }else{
            ans+=ch;
        }
        i=j;
    }
    return ans;
}

module.exports = compression;