
const list = document.querySelector('#list');
const inputs = document.querySelectorAll('.input');
const add = document.querySelector('#add');

const url = 'https://6b12700c346a7b14ea74ff8d.mockapi.io/products';

// GET - продукттарды алуу
async function getProducts() {
    try {
        const res = await fetch(url);
        const data = await res.json();

        showProducts(data);

    } catch (err) {
        console.log(err);
    }
}

// READ - продукттарды экранга чыгаруу
function showProducts(arr) {
    list.innerHTML = '';

    for (const pr of arr) {
        list.innerHTML += `
            <li>
                <h3>${pr.name}</h3>
                <p>Price: ${pr.price}</p>
                <img src="${pr.avatar}" width="100">

                <button onclick="changeProduct(${pr.id})">
                    Update
                </button>

                <button onclick="delProduct(${pr.id})">
                    Delete
                </button>
            </li>
        `;
    }
}

// POST - продукт кошуу
async function createProduct() {
    try {
        if (inputs.length < 3) {
            console.log('Үч input табылган жок!');
            return;
        }

        const res = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                name: inputs[0].value,
                price: inputs[1].value,
                avatar: inputs[2].value
            })
        });

        const data = await res.json();
        console.log(data);

        inputs.forEach(input => input.value = '');

        getProducts();

    } catch (err) {
        console.log(err);
    }
}

// DELETE - продукт өчүрүү
async function delProduct(id) {
    try {
        await fetch(`${url}/${id}`, {
            method: 'DELETE'
        });

        getProducts();

    } catch (err) {
        console.log(err);
    }
}

// PUT - продукт өзгөртүү
async function changeProduct(id) {
    try {
        const name = prompt('Enter new name');
        if (name === null) return;

        const price = prompt('Enter new price');
        if (price === null) return;

        const avatar = prompt('Enter new avatar URL');
        if (avatar === null) return;

        const res = await fetch(`${url}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                name: name,
                price: price,
                avatar: avatar
            })
        });

        const data = await res.json();
        console.log(data);

        getProducts();

    } catch (err) {
        console.log(err);
    }
}

// ADD BUTTON
add.onclick = () => {
    createProduct();
};

// Баштапкы маалыматтарды алуу
getProducts();
