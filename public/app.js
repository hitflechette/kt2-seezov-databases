document.getElementById('btn').onclick = function() {
  fetch('/api')
    .then(response => response.json())
    .then(data => {
      console.log(data.message);
    })
    .catch(error => {
      console.log('Ошибка:', error);
    });
};