//------------------------------Getter Section--------------------------------------
var form= document.getElementById('myForm').addEventListener('submit', function(e){
	e.preventDefault();
	var targetElement= e.target.inputElement.value;
	console.log(targetElement);
	//Checks if the input is empty
	if(targetElement==''){
		console.log('Give an Input first!');
		return;
	}
	
	//search the Element with Id 	
	var elementValue= findElementValById(targetElement);	
	if(elementValue){
		//If found then show the result
		console.log(elementValue);
	}else if(elementValue=='Not Found'){
		//If not found with id then look for class names
		findElementValByClassname(targetElement);
	}
}) 

//Search element with Id
function findElementValById(targetElement){
	var foundElement= document.getElementById(targetElement); 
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
				console.log('Id: '+elements[i].id+" Value: "+elements[i].value);
			}else if(elements.length>0 && elements[i].id == null){
				console.log('Name: '+elements[i].name +" Value: "+elements[i].value);
			}	
		}		
	}else{
		console.log('Opps! Couldnt find the element!');
	}
}


//------------------------Setter Section---------------------------------------
