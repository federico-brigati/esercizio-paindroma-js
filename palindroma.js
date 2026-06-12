function isPalindroma(str) {
  let pulita = str.replace(/\W/g, "").toLowerCase();
  let rovesciata = pulita.split("").reverse().join("");
  return pulita === rovesciata;
}

console.log(isPalindroma("i topi non avevano nipoti")); // true
console.log(isPalindroma("anna"));                      // true
console.log(isPalindroma("javascript"));                // false
