"use strict";
exports.__esModule = true;
exports.Customer = void 0;
console.log("hello world");
console.log("coding gurus " + "time for the fun");
var found = true;
var grade = 88.6;
var firstName = "Anup";
var lastName = "Kumar";
console.log(found);
console.log("The grade is " + grade);
console.log("Hi " + firstName + " " + lastName);
console.log("Hi ".concat(firstName, " ").concat(lastName)); //ters tırnak kullan
for (var i = 0; i < 5; i++) {
    console.log(i);
}
var Sports = ["golf", "masd", "adasd"];
for (var _i = 0, Sports_1 = Sports; _i < Sports_1.length; _i++) { //for each loop
    var a = Sports_1[_i];
    console.log(a);
}
var Customer = /** @class */ (function () {
    function Customer(theFirst, theLast) {
        this.firstName = theFirst;
        this.lastName = theLast;
    }
    Customer.prototype.getFirstName = function () {
        return this.firstName;
    };
    Customer.prototype.getLastName = function () {
        return this.lastName;
    };
    Customer.prototype.setFirstName = function (theName) {
        this.firstName = theName;
    };
    Customer.prototype.setLastName = function (theLast) {
        this.lastName = theLast;
    };
    return Customer;
}());
exports.Customer = Customer;
