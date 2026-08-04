let count = 0;

let updateCounter = function(){
    document.getElementById("counter").innerHTML = count;
};

let growCounter = function(){
    count++;
    updateCounter();
};

let resetCounter = function(){
    count = 0;
    updateCounter();
};