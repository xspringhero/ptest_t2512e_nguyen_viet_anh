document.addEventListener('DOMContentLoaded', function (){
    let searchInput = document.forms['search-form']['keyword'];
    // let searchInput = document.querySelector('input[name=keyword]');
    searchInput.addEventListener('keydown', function (e){
        if(e.key === 'Enter'){
            e.preventDefault();
            // nếu không có giá trị
            alert(searchInput.value);
        }
    })
})