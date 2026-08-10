let btn = document.getElementById('btn')
let p = document.getElementById('p')
let loading = document.getElementById('loading')
let name = document.getElementById('name')

btn.addEventListener('click', () =>{
    loading.style.display = ('block')
    btn.disabled = true;

    fetch(`https://dummyjson.com/quotes/random`)
.then(response =>{
    if (!response.ok) {
        throw new Error('Ошибка сервера')
    }

    return response.json();
})

.then (data =>{
    p.textContent = data.quote;
    name.textContent = `" ` + data.author + ` "`;
    name.style.display = 'block'
})

.catch(error => {
      p.textContent =
        'Не удалось загрузить цитату. Попробуйте позже.';

      name.textContent = '';
    })

.finally (() =>{
    loading.style.display = 'none';
    btn.disabled = false;
})
});

