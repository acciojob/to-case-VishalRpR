function toCase(text) {
  // write your code here
	if(text.length===0 || text===null){
		return "-"
	}
	
	let lower=text.toLowerCase().trim();
	let upper=text.toUpperCase().trim();

	return `${lower}-${upper}`
}

// DO not change the code below

const text = prompt("Enter text:");
alert(toCase(text));
