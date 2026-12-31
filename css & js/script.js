const buttons = document.querySelectorAll(".details-btn");

buttons.forEach(button =>{
    button.addEventListener('click' , () =>{
        const id = button.dataset.id;

        window.location.href = `details.html?id=${id}`;
        
    })
})