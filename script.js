function compareOb(obj1, obj2) {
    let obj1= { name: "John", age: 30, city: "New York" };
    let obj2= { name: "John", age: 30, city: "New York" };
    let result = obj1.name === obj2.name && obj1.age === obj2.age && obj1.city === obj2.city;
    console.log(result);
}
compareOb(obj1, obj2);