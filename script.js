// conta quantos slides tem
let totSlides = document.querySelectorAll('.slider--item').length;

// guarda qual é o slide atual ( começa no 0 , que é o primeiro)
let currentSlide = 0 ;

// define a largura total da faixa que contém os slides -- cada slide contém 100vh = 300vw 
document.querySelector('.slider--width').style.width = `calc(100vw * ${totSlides})`;

// ajusta a altura da barra de controle para a mesma altura do slider 
// clienteHeigth - mede a altura interna do elemento .slider
document.querySelector('.slider--controls').style.height = 
`${document.querySelector('.slider').clientHeight}px`;

// voltar um slide
function goPrev(){
    // decrementa o índice do slide atual.
    currentSlide--;
    // se passou do começo ficou -1 , volta para o último slide 
    if(currentSlide<0){
        currentSlide = totSlides-1;
    }
    // aplica a margem para mover a faixa
    updateMargin();
}

// avançar um slide 
function goNext(){
    // incrementa o índice do slide atual
    currentSlide++;
    // se passou do último , voltar para o primeiro (0)
    if(currentSlide>(totSlides-1)){
        currentSlide=0;
    }
    // aplica a margem para mover a faixa
    updateMargin();
}

// aplica o deslocamento horizontal da faixa .slider--width
function updateMargin(){
    let newMargin = (currentSlide * document.body.clientWidth);
    document.querySelector('.slider--width').style.marginLeft = `-${newMargin}px`;
}