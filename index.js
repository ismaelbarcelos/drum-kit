


for(let i=0; i<7;i++){
 document.querySelectorAll(".drum")[i].addEventListener("click", function (){ 

  let botaoinnerhtml = this.innerHTML;

 

 switch (botaoinnerhtml){

  case "w":
    let crash = new Audio('sounds/crash.mp3');
 crash.play();
 
 break;

 case "a":
 let kick = new Audio('sounds/kick-bass.mp3');
 kick.play();
 break;

 case "s":
  let snare = new Audio('sounds/snare.mp3')
snare.play()
break;

case "d":
  let tom1 = new Audio ('sounds/tom-1.mp3')
  tom1.play()
  break;

  case "j":
    let tom2 = new Audio ('sounds/tom-2.mp3')
    tom2.play()
    break;

    case "k":
      let tom3 = new Audio('sounds/tom-3.mp3')
      tom3.play()
      break;

      case "l":
        let tom4 = new Audio ('sounds/tom-4.mp3')
        tom4.play()
        break;

 }

 
 }) }
  

for(let i=0; i<7;i++){
 document.querySelectorAll(".drum")[i].addEventListener("keydown", function (){ 

  let botaoinnerhtml = this.innerHTML;

 

 switch (botaoinnerhtml){

  case "w":
    let crash = new Audio('sounds/crash.mp3');
 crash.play();
 
 break;

 case "a":
 let kick = new Audio('sounds/kick-bass.mp3');
 kick.play();
 break;

 case "s":
  let snare = new Audio('sounds/snare.mp3')
snare.play()
break;

case "d":
  let tom1 = new Audio ('sounds/tom-1.mp3')
  tom1.play()
  break;

  case "j":
    let tom2 = new Audio ('sounds/tom-2.mp3')
    tom2.play()
    break;

    case "k":
      let tom3 = new Audio('sounds/tom-3.mp3')
      tom3.play()
      break;

      case "l":
        let tom4 = new Audio ('sounds/tom-4.mp3')
        tom4.play()
        break;

 }

 
 }) }

/* function crash(){
   let audio = new Audio('sounds/crash.mp3');
 audio.play();
  }

  function kick(){
   let audio = new Audio('sounds/kick-bass.mp3');
 audio.play();
  }

  function snare(){
   let audio = new Audio('sounds/snare.mp3');
 audio.play();
  }
  
  function tom1(){
   let audio = new Audio('sounds/tom-1.mp3');
 audio.play();
  }

  function tom2(){
   let audio = new Audio('sounds/tom-2.mp3');
 audio.play();
  }

  function tom3(){
   let audio = new Audio('sounds/tom-3.mp3');
 audio.play();
  }

  function tom4(){
   let audio = new Audio('sounds/tom-4.mp3');
 audio.play();
  }
*/


  
 