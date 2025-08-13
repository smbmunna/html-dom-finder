//------------------------------Getter Section--------------------------------------
var form= document.getElementById('myForm').addEventListener('submit', function(e){
	e.preventDefault();
	var targetElement= e.target.inputElement.value;
	//console.log(targetElement);
	//Checks if the input is empty
	if(targetElement==''){
		//alert('Give an Input first!');
		console.log('Give an Input first!');
		return;
	}
	
	//search the Element with Id 	
	var elementValue= findElementValById(targetElement);	
	if(elementValue){
		//If found then show the result
		//alert(elementValue);
		console.log(elementValue);
	}else if(elementValue=='Not Found'){
		//If not found with id then look for class names
		findElementValByClassname(targetElement);
	}
}) 

//Search element with Id
function findElementValById(targetElement){
	var foundElement= document.getElementById(targetElement); 
	// console.log(foundElement.__proto__);
	// console.log(foundElement.value);
	if(!foundElement){
		console.log('No element found with this ID');
		return;
	}
	if(foundElement.type=='select-one' && foundElement.selectedIndex<1){
		console.log('Please select 1 option from the dropdown');
		return; 
	}
	if(!foundElement.value){
		console.log('This element does not contain any value');
	}
	if(foundElement!= null){
		return foundElement.value; 
	}else{
		findElementValByClassname(targetElement); 
	}
}

//Search element with class
function findElementValByClassname(targetElement){
	var elements= document.getElementsByClassName(targetElement);
	if(elements.length>0){
		for(var i=0; i<elements.length; i++){
			if(elements.length >0 && elements[i].id!=null){
				//alert('Id: '+elements[i].id+" Value: "+elements[i].value);
			}else if(elements.length>0 && elements[i].id == null){
				//alert('Name: '+elements[i].name +" Value: "+elements[i].value);
			}	
		}		
	}else{
		//alert('Opps! Couldnt find the element!');
	}
}


//------------------------Setter Section---------------------------------------
