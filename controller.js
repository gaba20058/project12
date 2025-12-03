import Model from './model.js';
import View from './view.js';

class Controller {
    constructor(model, view) {
        this.model = model;
        this.view = view;

        this.init();

        this.model.addListener(this.handleModelChange.bind(this));

        this.setupEventHandlers();
    }

    init() {
        const items = this.model.getItems();
        this.view.renderItems(items);
        this.view.setActiveFilter(this.model.filter);
    }

    setupEventHandlers() {
        this.view.bindAddItem(this.handleAddItem.bind(this));

        this.view.bindDeleteItem(this.handleDeleteItem.bind(this));

        this.view.bindToggleBought(this.handleToggleBought.bind(this));

        this.view.bindFilterChange(this.handleFilterChange.bind(this));

        this.view.bindSortChange(this.handleSortChange.bind(this));
    }

    handleAddItem(title) {
        try {
            this.model.addItem(title);
            this.view.clearInput();
        } catch (error) {
            this.view.showError(error.message);
        }
    }

    handleDeleteItem(id) {
        this.model.removeItem(id);
    }

    handleToggleBought(id) {
        this.model.toggleBoughtStatus(id);
    }

    handleFilterChange(filter) {
        this.model.setFilter(filter);
        this.view.setActiveFilter(filter);
    }

    handleSortChange(sortBy) {
        this.model.setSort(sortBy);
    }

    handleModelChange(items) {
        this.view.renderItems(items);
    }
}
document.addEventListener('DOMContentLoaded', () => {
    const model = new Model();
    const view = new View();
    new Controller(model, view);
});