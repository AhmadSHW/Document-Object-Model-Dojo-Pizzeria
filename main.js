function pizzaOven(crustType, sauceType, cheeses, toppings){
	var pizza = {};
	pizza.crustType = crustType;
	pizza.sauceType = sauceType;
	pizza.cheeses = cheeses;
	pizza.toppings = toppings;
	return pizza;
}
var pizza1 = pizzaOven("deep dish", "traditional", ["mozzarella"], ["pepperoni", "sausage"]);
console.log(pizza1);


var pizza2 = pizzaOven("hand tossed", "marinara", ["mozzarella", "feta"], ["mushrooms", "olives", "onions"]);
console.log(pizza2);


var pizza3 = pizzaOven("thin crust", "bbq", ["cheddar"], ["chicken", "onions"]);
console.log(pizza3);

function pickRandom(arr){
	var randomIndex = Math.floor(Math.random() * arr.length);
	return arr[randomIndex];
}
function randomPizza(){
	var crusts = ["deep dish", "hand tossed", "thin crust"];
	var sauces = ["traditional", "marinara", "bbq"];
	var cheeses = ["mozzarella", "feta", "cheddar"];
	var toppings = ["pepperoni", "sausage", "mushrooms", "olives", "onions", "chicken"];
	return pizzaOven(
		pickRandom(crusts),
		pickRandom(sauces),
		[pickRandom(cheeses)],
		[pickRandom(toppings),pickRandom(toppings)]
	);
}
console.log("Random Pizza selection:", randomPizza());