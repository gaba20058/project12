class View {
    constructor() {
        this.itemInput = document.getElementById('item-input');
        this.addBtn = document.getElementById('add-btn');
        this.itemsList = document.getElementById('items-list');
        this.emptyMessage = document.getElementById('empty-message');
        this.filterButtons = document.querySelectorAll('.filter-btn');
        this.sortSelect = document.getElementById('sort-select');
    }

    createItemElement(item) {
        const li = document.createElement('li');
        li.className = 'item';
        li.dataset.id = item.id;
        
        if (item.bought) {
            li.classList.add('item-bought');
        }

        const checkboxContainer = document.createElement('div');
        checkboxContainer.className = 'checkbox-container';
        
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = item.bought;
        checkbox.className = 'item-checkbox';
        
        checkboxContainer.appendChild(checkbox);

        const title = document.createElement('span');
        title.className = `item-title ${item.bought ? 'bought' : ''}`;
        title.textContent = item.title;

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'btn btn-danger';
        deleteBtn.textContent = '✕';
        deleteBtn.dataset.id = item.id;

        li.appendChild(checkboxContainer);
        li.appendChild(title);
        li.appendChild(deleteBtn);

        return li;
    }

    renderItems(items) {
        while (this.itemsList.firstChild) {
            this.itemsList.removeChild(this.itemsList.firstChild);
        }

        items.forEach(item => {
            const itemElement = this.createItemElement(item);
            this.itemsList.appendChild(itemElement);
        });

        if (items.length === 0) {
            this.emptyMessage.classList.add('show');
            this.itemsList.style.display = 'none';
        } else {
            this.emptyMessage.classList.remove('show');
            this.itemsList.style.display = 'block';
        }
    }

    clearInput() {
        this.itemInput.value = '';
        this.itemInput.focus();
    }

    getInputValue() {
        return this.itemInput.value;
    }

    setActiveFilter(filter) {
        this.filterButtons.forEach(btn => {
            if (btn.dataset.filter === filter) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    }

    getSelectedSort() {
        return this.sortSelect.value;
    }

    bindAddItem(handler) {
        this.addBtn.addEventListener('click', () => {
            const value = this.getInputValue().trim();
            if (value) {
                handler(value);
            }
        });

        this.itemInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const value = this.getInputValue().trim();
                if (value) {
                    handler(value);
                }
            }
        });
    }

    bindDeleteItem(handler) {
        this.itemsList.addEventListener('click', (e) => {
            if (e.target.classList.contains('btn-danger')) {
                const id = e.target.dataset.id;
                handler(id);
            }
        });
    }

    bindToggleBought(handler) {
        this.itemsList.addEventListener('change', (e) => {
            if (e.target.classList.contains('item-checkbox')) {
                const li = e.target.closest('.item');
                const id = li.dataset.id;
                handler(id);
            }
        });
    }

    bindFilterChange(handler) {
        this.filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const filter = btn.dataset.filter;
                handler(filter);
            });
        });
    }

    bindSortChange(handler) {
        this.sortSelect.addEventListener('change', () => {
            const sortBy = this.getSelectedSort();
            handler(sortBy);
        });
    }

    showError(message) {
        this.itemInput.style.borderColor = '#e74c3c';
        this.itemInput.placeholder = message;
        
        setTimeout(() => {
            this.itemInput.style.borderColor = '';
            this.itemInput.placeholder = 'Введите название товара...';
        }, 2000);
    }
}

export default View;