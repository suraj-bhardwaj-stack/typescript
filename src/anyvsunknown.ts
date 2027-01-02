// any Type
// any type can hold any type of value. it can be a number or string or a boolean or an object.
// there is no type checking for any type.

// let value : any = 10;
// value = "suraj Bhardwaj";
// console.log(value.toUppercase()); // no error at compile time but will throw an error at runtime


// unknown Type
// unknown is similer to any type but it is safer than any type.
// unknown type can be hold any type of value. it can be a number or string or a boolenaor an object.
// but it is safer than any type because it will give an error at compile time if we try to access 
// sany property or method of unknown type without type assertion or type checking.

let value : unknown = 10;
if(typeof value === "number") console.log(value.toFixed()); // error at compile time because value is of unknown type

// Note : Need to check first type to access the value of unknown type. otherwise it will give an error at compile time.s