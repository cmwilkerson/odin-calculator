const currentState ={
    displayState:"display",
    operatorState:"none",
    numericValue:0,
    currentValue:'',
    lastOperator:""
} 
const add= function(newValue){
currentState.numericValue=Number(currentState.numericValue+newValue);
return currentState.numericValue;
};
const subtract= function(newValue){
currentState.numericValue=Number(currentState.numericValue-newValue);
return currentState.numericValue;
};
const multiply= function(newValue){
currentState.numericValue=Number(currentState.numericValue*newValue);
return currentState.numericValue;
};
const divide= function(newValue){
currentState.numericValue=Number(currentState.numericValue/newValue);
return currentState.numericValue;
};
const operate= function(newValue){
    console.log (currentState);
    console.log("operate called")
       //If first input
    if(currentState.lastOperator===""){
        console.log(Number(currentState.currentValue));
        currentState.numericValue=Number(currentState.currentValue);
        return;
    }
    if(currentState.lastOperator==='equals')
        currentState.lastOperator=currentState.operatorState;
    // Looks at previous operator to calculate value 
    switch (currentState.lastOperator) {
        case "add":
            add(newValue);
            break;
        case "subtract":
            subtract(newValue);
            break;
        case "multiply":
            console.log(newValue)
            if(newValue==''){
                multiply(1)
            }
            multiply(newValue)
            break;
        case "divide":
            divide(newValue);
            break;
        default:
            break;
    }
    currentState.lastOperator=currentState.operatorState;
    currentState.operatorState="none";
    return;
};
const operatorsbtns=document.querySelectorAll('.operators');
operatorsbtns.forEach(button=>{
    button.addEventListener('click',function(){
        if(currentState.currentValue=='')
            return;
        currentState.operatorState=button.id;       
        operate(Number(currentState.currentValue));
        currentState.displayState="display";
        currentState.currentValue='';
        currentState.lastOperator=button.id;
        displayValues();
         console.log (currentState);
    })
})
const numericsbtns=document.querySelectorAll('.numerics');
numericsbtns.forEach(button=>{
    button.addEventListener('click',function(){
        currentState.displayState="edit";
        currentState.currentValue=currentState.currentValue+button.textContent;
        console.log (currentState);
        displayValues();
       
        
    })
})
const equalbtn=document.querySelector('.equals');
equalbtn.addEventListener('click',function(){
    console.log("Equals");
       operate(Number(currentState.currentValue));
       currentState.lastOperator=equalbtn.id;
       currentState.currentValue='';
       currentState.displayState='display'
       displayValues();
       console.log (currentState);
    })
   const digitCnt=document.getElementById('digitCnt');
    function displayValues(){
        let value = currentState.displayState=='edit'?currentState.currentValue:currentState.numericValue;
        digitCnt.textContent=value;
       
       
    }
    const clearbtn=document.querySelector('.clearBtns');
    clearbtn.addEventListener('click',function(){
        window.location.reload();
    })