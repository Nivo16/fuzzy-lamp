function validateInput(i) {
    if (typeof i !== 'string' || i.trim() === '' || i.length < 3) {
        console.log("Invalid input: Must be a non-empty string with at least 3 characters.");
        return false;
    }
    return true;
}
console.log(validateInput("Hello"));
console.log(validateInput("Hi"));
console.log(validateInput(123));

function demonstrateErrors(input) {
  try {
    validateInput(input, "string");
    if (input.length < 3) {
      throw new RangeError("Input must be at least 5 characters long");
    }
    console.log("Input is valid:", input);
  } catch (error) {
    if (error instanceof TypeError) {
      console.error("Type Error:", error.message);
    } else if (err instanceof RangeError) {
      console.error("Range Error:", error.message);
    } else {
      console.error("General Error:", error.message);
    }
  } finally {
    console.log("Error checking completed.");
  }
}
const StringHelpers = {
  capitalize(str) {
    validateInput(str, "string");
    return str.charAt(0).toUpperCase() + str.slice(1);
  },
  reverseString(str) {
    validateInput(str, "string");
    return str.split("").reverse().join("");
  },
  truncate(str, length) {
    validateInput(str, "string");
    if (str.length <= length) return str;
    return str.slice(0, length) + "...";
  },
};
const ArrayHelpers = {
  getUnique(arror) {
    validateInput(arror, "object");
    return [...new Set(arror)];
  },
  sumArray(arror) {
    validateInput(arror, "object");
    return arror.reduce((acc, num) => acc + num, 0);
  },
  findMax(arror) {
    validateInput(arror, "object");
    return Math.max(...arror);
  },
};

