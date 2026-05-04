
// Selectiona os elementos do form
const form = document.querySelector('form');
const amount = document.getElementById('amount');
const expense = document.getElementById('expense');
// const date = document.getElementById('date');
const category = document.getElementById('category');
const description = document.getElementById('description');

// Seleciona os elementos da lista.
const expensesList = document.querySelector('ul');
const expensesQuantity = document.querySelector('aside header p span');
const expensesTotal = document.querySelector('aside header h2');

// captura o evento de input do campo amount e remove o que não for número
amount.oninput = () => {
    let value = amount.value.replace(/\D+/g, "");

    // tranformando o valor em centavos
    value = Number(value) / 100;

    amount.value = formatCurrencyBRL(value);
};

function formatCurrencyBRL(value) {
    value = value.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });
    return value;
}

form.onsubmit = (event) => {
    event.preventDefault();

    const newExpense = {
        id: new Date().getTime(),
        expense: expense.value,
        category_id: category.value,
        category_name: category.options[category.selectedIndex].text,
        amount: amount.value,
        created_at: new Date()
    }


    expenseAdd(newExpense);
}

// adiciona um novo item na lista
function expenseAdd(newExpense) {
    try {
        // cria o elemento para adicionar à lista
        const expenseItem = document.createElement('li');
        expenseItem.classList.add('expense');

        const expenseIcon = document.createElement('img');
        expenseIcon.setAttribute("src", `./img/${newExpense.category_id}.svg`);
        expenseIcon.setAttribute("alt", newExpense.category_name);


        const expenseInfo = document.createElement('div');
        expenseInfo.classList.add('expense-info');

        const expenseName = document.createElement('strong');
        expenseName.textContent = newExpense.expense;

        const expenseCategory = document.createElement('span');
        expenseCategory.textContent = newExpense.category_name;

        const expenseAmount = document.createElement('span');
        expenseAmount.classList.add('expense-amount');
        expenseAmount.innerHTML = `<small>R$</small>${newExpense.amount.toUpperCase().replace('R$', '')}`;

        expenseInfo.append(expenseName, expenseCategory);

        const removeIcon = document.createElement('img');
        removeIcon.setAttribute("src", "./img/remove.svg");
        removeIcon.setAttribute("alt", "remover");
        removeIcon.classList.add('remove-icon');

        expenseItem.append(expenseIcon, expenseInfo, expenseAmount, removeIcon);

        expensesList.append(expenseItem);

        formClear();
        updateTotals();
    } catch (error) {
        alert('Ocorreu um erro ao adicionar a despesa');
        console.log(error);
    }
}

// atualiza os totais
function updateTotals() {
    try {
        const items = expensesList.children;

        expensesQuantity.textContent = `${items.length} ${items.length === 1 ? 'despesa' : 'despesas'}`;

        let total = 0;
        for (let item = 0; item < items.length; item++) {
            const itemAmount = items[item].querySelector('.expense-amount');

            let value = itemAmount.textContent.replace(/[^\d,]/g, "").replace(',', '.');

            value = parseFloat(value);

            if (isNaN(value)) {
                return alert('Ocorreu um erro ao calcular o total');
            }

            total += value;
        }


        const symbolBRL = document.createElement('small');
        symbolBRL.textContent = 'R$';

        total = formatCurrencyBRL(total).toUpperCase().replace('R$', '');

        expensesTotal.innerHTML = "";

        expensesTotal.append(symbolBRL, total);

        // Atualiza o valor total na interface
        const totalElement = document.querySelector('aside footer p span');
        if (totalElement) {
            totalElement.textContent = formatCurrencyBRL(total);
        }
    } catch (error) {
        alert('Ocorreu um erro ao atualizar os totais');
        console.log(error);
    }
}

expensesList.addEventListener('click', (event) => {
    if (event.target.classList.contains('remove-icon')) {
        const item = event.target.closest('.expense');
        item.remove();
    }
    updateTotals();
});

function formClear() {
    expense.value = '';
    category.value = '';
    amount.value = '';

    expense.focus();
}