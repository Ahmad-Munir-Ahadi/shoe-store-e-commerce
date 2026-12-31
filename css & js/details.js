const params = new URLSearchParams(window.location.search);

const id = params.get("id");

fetch(`http://localhost:5000/boots/${id}`)
.then(res => res.json())
.then(data =>{

    // console.log(data);
    
    document.getElementById("name").textContent = data.name;

    document.getElementById("image").src = data.image;

    document.getElementById("price").textContent = "قیمت:" + data.price;

    document.getElementById("desc").textContent = data.desc;
})

const addBtn = document.querySelector('button')

addBtn.addEventListener('click' , () => {
    
    
})