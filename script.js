const cart = {
    update: function() {
        const selectedItems = document.querySelectorAll('.item.selected');
        
        let count = selectedItems.length;
        let sum = 0;

        selectedItems.forEach(item => {
            sum += Number(item.textContent);
        });

        document.getElementById('count').textContent = count;
        document.getElementById('sum').textContent = sum;
    },

    toggle: function(element) {
        element.classList.toggle('selected');
        this.update();
    }
};

const allItems = document.querySelectorAll('.item');

allItems.forEach(item => {
    item.addEventListener('click', function() {
        cart.toggle(this);
    });
});