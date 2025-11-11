document.addEventListener('DOMContentLoaded', function (){
    crearGaleria();
    navegacionFija();
    resaltarEnlace();
    scrollNav();
});

function navegacionFija(){
    const header = document.querySelector('.header');
    const sobreFestival = document.querySelector('.sobre-festival');

    window.addEventListener('scroll', function(){
        if(sobreFestival.getBoundingClientRect().bottom <1){
            header.classList.add('fixed');
        } else{
            header.classList.remove('fixed');
        }
    })
}

function crearGaleria(){
    const galeria = document.querySelector('.galeria-imagenes')

    const cantidadImagenes = 16;

    for(let i = 1; i<=cantidadImagenes; i++){
        const imagen = document.createElement('PICTURE');
        imagen.innerHTML = `
            <source srcset="build/img/gallery/thumb/${i}.avif" type="image/avif">
            <source srcset="build/img/gallery/thumb/${i}.webp" type="image/webp">
            <img loading="lazy" width="200" height="300" src="build/img/gallery/thumb/${i}.jpg" alt="imagen galeria">
        `;

        //Event Hadler 
        imagen.onclick = function(){
            mostrarImagen(i);
            // Se le pone la funcion ya que se le pasa un argumento, caso contrario abajo en cerrarModal
        }

        galeria.appendChild(imagen);
    }
}

function mostrarImagen(i){
    const imagen = document.createElement('PICTURE');
    imagen.innerHTML = `
        <source srcset="build/img/gallery/full/${i}.avif" type="image/avif">
        <source srcset="build/img/gallery/full/${i}.webp" type="image/webp">
        <img loading="lazy" width="200" height="300" src="build/img/gallery/thumb/${i}.jpg" alt="imagen galeria">
    `;
    
    // Generar modal 
    const modal = document.createElement('DIV')
    modal.classList.add('modal');
    modal.onclick = cerrarModal;
    modal.appendChild(imagen);

    // Boton cerrar modal
    const cerrarbtnModal = document.createElement('BUTTON');
    cerrarbtnModal.textContent = 'X';
    cerrarbtnModal.classList.add('btn-cerrar');
    cerrarbtnModal.onclick = cerrarModal;
    modal.appendChild(cerrarbtnModal)

    // Agregar al HTML
    const body = document.querySelector('body');
    body.classList.add('overflow-hidden');
    body.appendChild(modal);   
}

function cerrarModal(){
    const modal = document.querySelector('.modal');
    modal.classList.add('fade-out');
    setTimeout(() => {
        modal?.remove(); 
        const body = document.querySelector('body');
        body.classList.remove('overflow-hidden');
    }, 500);
}

function resaltarEnlace(){
    document.addEventListener('scroll', function(){
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.navegacion-principal a');
        
        let actual = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if(window.scrollY >= (sectionTop-sectionHeight / 3)){
                actual = section.id;
            }
        })
        navLinks.forEach(link => {
            link.classList.remove('active');
            if(link.getAttribute('href') === '#'+ actual){  
                link.classList.add('active');
            }
        })
    })
}

function scrollNav(){
    const navLinks = document.querySelectorAll('.navegacion-principal a')

    navLinks.forEach(link =>{
        link.addEventListener('click', evento =>{
            evento.preventDefault();
            const sectionScroll = evento.target.getAttribute('href')
            const section = document.querySelector(sectionScroll)

            section.scrollIntoView({behavior: 'smooth'})
        })
    })
}