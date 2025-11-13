const buttons = document.querySelectorAll('.button');
const body = document.querySelector('body')

// foreach loop in nodelist
buttons.forEach(function(button){
    console.log(button);
    // creating event listener on button
    button.addEventListener('click', function(e){
        // console.log(e); // logs the type of event
        // console.log(e.target); // tells from from the event is coming from
        if(e.target.id==='grey'){
            body.style.backgroundColor=e.target.id;
        }
        if(e.target.id==='white'){
            body.style.backgroundColor=e.target.id;
        }
        if(e.target.id==='blue'){
            body.style.backgroundColor=e.target.id;
        }
        if(e.target.id==='yellow'){
            body.style.backgroundColor=e.target.id;
        }
    })
})