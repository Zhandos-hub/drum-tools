 window.addEventListener('keydown' ,function(e){
        const audio = document.querySelector(`audio[data-key="${e.keyCode}"]`)
        const key = document.querySelector(`.key[data-key="${e.keyCode}"]`)
        playAudio(audio, key);
        
    })
const keys = document.querySelectorAll('.key');
keys.forEach(key => key.addEventListener('transitionend', removeTransition));

function removeTransition(e){
    if(e.propertyName !== 'scale') return;
    this.classList.remove('pressed');
}   

window.addEventListener('click', function(e){
    const audio = document.querySelector(`audio[data-key="${e.target.dataset.key}"]`)
    const key = document.querySelector(`.key[data-key="${e.target.dataset.key}"]`)
    playAudio(audio, key);
    
})

function playAudio(audio, key){

    if(!audio) return;
    
    audio.currentTime = 0;
    audio.play();
    key.classList.add('pressed');
}

