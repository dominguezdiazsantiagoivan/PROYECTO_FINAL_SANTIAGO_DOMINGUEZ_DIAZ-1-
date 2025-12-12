//capturamos los contenedores donde vamos a insertar los productos y comentarios
const productsContainer = document.querySelector('.section-products');
const commentsContainer = document.querySelector('.container-comments');

// llamar a la función para cargar productos y comentarios al cargar la página
fetch('https://dummyjson.com/products')
    .then((Response) => Response.json())
    .then((data) => {
        //tomamos 5 productos con el metodo slice
        const products = data.products.slice(0, 5);
        console.log('productos:', products);
        //renderizamos los productos
        let productsHTML = '';
        for (let index = 0; index < products.length; index++) {
            const product = products[index];
            productsHTML += `
             <article class="product" >
                <h2>${product.title}</h2>
                <img src="${product.thumbnail}" alt="~${product.title}">
                <p>${product.description.slice(0, 50)}</p>
              <h3>$${product.price}</h3>
              <div class="card-footer">  
                <a href="./detalle.html?id=${product.id}" class="info">Más info</a>
                <a href="./carrito.html?id=${product.id}" class="Compra">Comprar</a>
                </div>
                </article>`
        }
        productsContainer.innerHTML = productsHTML;

    

//recuperar desde la api algunos comentarios de ejemplo
let reviews = [];
for (let i = 0; i < products.length; i++) {
const product = products[i];

if (product.reviews) {
    reviews = reviews.concat(product.reviews);
    }
}

//limitar a 4 comentarios

reviews = reviews.slice(0, 4);

//renderizar los comentarios    
let reviewsHTML = '';
for (let i = 0; i < reviews.length; i++) {
    const review = reviews[i];
    console.log('review:', review);
    
    reviewsHTML += `
    <div class="container-comments">
        <div class="section-comments">
        <h4>${review.reviewerName} : ${review.reviewerEmail}</h4>
        <p>Calificación: ${review.rating} / 5</p>
        <p>${review.comment}</p>
        <h5>Fecha: ${new Date(review.date).toLocaleDateString()}</h5>
        </div> 
    </div>
    `
}

commentsContainer.innerHTML = reviewsHTML;
})
.catch((error) => console.log(error));
























// <article class="product">
//     <h2>Agua Oxigenada</h2>
//     <img src="./img/AguaOxigenada.jpg" alt="Agua Oxigenada">
//     <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
//     <h3>$Precio</h3>
//     <a href="./detalle.html" class="info">Más info</a>
//     <a href="./carrito.html" class="Compra">Comprar</a>
// </article>
// <article class="product">
//     <h2>Alcohol Etilico</h2>
//     <img src="./img/AlcoholEtilico.jpg" alt="Alcohol Etilico">
//     <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
//     <h3>$Precio</h3>
//     <a href="./detalle.html" class="info">Más info</a>
//     <a href="./carrito.html" class="Compra">Comprar</a>
// </article>
// <article class="product">
//     <h2>Gasa Esteril</h2>
//     <img src="./img/GasaEsteril.jpg" alt="Gasa Esteril">
//     <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
//     <h3>$Precio</h3>
//     <a href="./detalle.html" class="info">Más info</a>
//     <a href="./carrito.html" class="Compra">Comprar</a>
// </article>
// <article class="product">
//     <h2>Guantes Latex</h2>
//     <img src="./img/GuantesLatex.jpg" alt="Guantes Latex">
//     <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
//     <h3>$Precio</h3>
//     <a href="./detalle.html" class="info">Más info</a>
//     <a href="./carrito.html" class="Compra">Comprar</a>
// </article>
// <article class="product">
//     <h2>Solucion Fisiologica</h2>
//     <img src="./img/SolucionFisiologica.jpg" alt="Solucion Fisiologica">
//     <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
//     <h3>$Precio</h3>
//     <a href="./detalle.html" class="info">Más info</a>
//     <a href="./carrito.html" class="Compra">Comprar</a>
// </article>



// <div class="section-comments">
//     <h4>Usuario 1</h4>
//     <p>lorem ipsum dolor, sint amet consectetur adipisicing elit.</p>
//     <h5>Fecha: 11/12/2025</h5>
// </div>
// <div class="section-comments">
//     <h4>Usuario 2</h4>
//     <p>lorem ipsum dolor, sint amet consectetur adipisicing elit.</p>
//     <h5>Fecha: 06/12/2025</h5>
// </div>
// 