class Model {
    constructor() {
        this.items = JSON.parse(localStorage.getItem('shoppingItems')) || [];
        this.filter = 'all';
        this.sortBy = 'default';
        this.listeners = [];
    }

    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }

    addItem(title) {
        const trimmedTitle = title.trim();
        
        if (!trimmedTitle) {
            throw new Error('Название товара не может быть пустым');
        }

        const newItem = {
            id: this.generateId(),
            title: trimmedTitle,
            bought: false
        };

        this.items.push(newItem);
        this.saveToLocalStorage();
        this.notifyListeners();
        return newItem;
    }

    removeItem(id) {
        this.items = this.items.filter(item => item.id !== id);
        this.saveToLocalStorage();
        this.notifyListeners();
    }
    toggleBoughtStatus(id) {
        const item = this.items.find(item => item.id === id);
        if (item) {
            item.bought = !item.bought;
            this.saveToLocalStorage();
            this.notifyListeners();
        }
    }

    setFilter(filter) {
        this.filter = filter;
        this.notifyListeners();
    }

    setSort(sortBy) {
        this.sortBy = sortBy;
        this.notifyListeners();
    }

    getItems() {
        let filteredItems = [...this.items];

        switch (this.filter) {
            case 'bought':
                filteredItems = filteredItems.filter(item => item.bought);
                break;
            case 'not-bought':
                filteredItems = filteredItems.filter(item => !item.bought);
                break;
        }

        switch (this.sortBy) {
            case 'alphabet':
                filteredItems.sort((a, b) => a.title.localeCompare(b.title));
                break;
            case 'status':
                filteredItems.sort((a, b) => {
                    if (a.bought === b.bought) return 0;
                    return a.bought ? 1 : -1;
                });
                break;
        }

        return filteredItems;
    }

    getAllItems() {
        return [...this.items];
    }

    saveToLocalStorage() {
        localStorage.setItem('shoppingItems', JSON.stringify(this.items));
    }

    addListener(listener) {
        this.listeners.push(listener);
    }

    removeListener(listener) {
        this.listeners = this.listeners.filter(l => l !== listener);
    }

    notifyListeners() {
        this.listeners.forEach(listener => listener(this.getItems()));
    }
}

export default Model;