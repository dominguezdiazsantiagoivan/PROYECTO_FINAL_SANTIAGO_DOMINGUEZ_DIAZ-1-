//obtener la querystring

const queryString = location.search;
const stringObj = new URLSearchParams (queryString);
//obtener el id del producto
const id = stringObj.get('id');

//seleccionar los elementos del DOM donde vamos a insertar la info
const title = document.querySelector("#prod-title");
const img = document.querySelector("#prod-img");
const desc= document.querySelector("#prod-description");
const price= document.querySelector('#prod-price');   ;
const buyBtn= document.querySelector('#buy-btn'); ;
const prodSize= document.querySelector('#prod-size');
const prodlongDesc= document.querySelector('#prod-longdesc');
const reviewsBox= document.querySelector('#reviews') ;
//llamar a la API para obtener la info del producto

fetch(`https://dummyjson.com/products/${id}`)
.then((Res) => Res.json())
.then((data) => {
    //mostrar la info del producto
    title.textContent = data.title; //insertar el titulo
    img.src = data.thumbnail; //insertar la imagen
    img.alt = data.title; //insertar el alt de la imagen
    desc.textContent = data.description; //insertar la descripcion corta
    price.textContent = '$' + data.price; //insertar el precio
    buyBtn.href = `./carrito.html?id=${data.id}`; //insertar el link de compra

    //dimensionar el contenedor de reviews segun la cantidad de comentarios
    prodSize.textContent = `${data.dimensions.width} x ${data.dimensions.height} x ${data.dimensions.depth} cm`;
    //descripcion larga
    prodlongDesc.textContent = data.longDescription;

    //comentarios
    let reviewsHTML = '';
    data.reviews.forEach((review) => {
        reviewsHTML += `
        <div class="section-comments">
            <h4>${review.reviewerName} : ${review.reviewerEmail}</h4>
            <p>Calificación: ${review.rating} / 5</p>
            <p>${review.comment}</p>
            <h5>Fecha: ${new Date(review.date).toLocaleDateString()}</h5>
        </div>
        `;
    })
    reviewsBox.innerHTML = reviewsHTML;
})
.catch()

