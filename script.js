// substituir depois o endpoint da API
const API_URL = 'https://crudcrud.com/api/fbbe6b2925334d34a1c4295d47afe5a8/clients';

document.getElementById('clientForm').addEventListener('submit', handleFormSubmit);
document.addEventListener('DOMContentLoaded', fetchClients);

// 1. CADASTRAR CLIENTE (POST)
async function handleFormSubmit(event) {
    event.preventDefault();

    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');

    const clientData = {
        name: nameInput.value,
        email: emailInput.value
    };

    try {
        const response = await fetch (API_URL, {
            method: 'POST',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(clientData)
        });

        if (response.ok) {
            nameInput.value = '';
            emailInput.value = '';
            fetchClients(); // Atualiza a lista de clientes após o cadastro
        } else {
            const errorText = await response.text();
            console.error('Erro ao cadastrar clientes:', response.statusText);
        } 
    } catch (error) {
            console.error ('Erro na requisição:', error);
        }
            
    }

// 2. LISTAR CLIENTES (GET)
async function fetchClients() {
    
    try {
        const response = await fetch (API_URL);
        const clients = await response.json();

        const clientList = document.getElementById('clientList');
        clientList.innerHTML = '';

        clients.forEach(client => {
            // Cria o item da lista (li)
            const li = document.createElement('li');

        // Cria a parte do texto com nome e email
        const infoSpan = document.createElement('span');
        infoSpan.innerHTML = `<strong>${client.name}</strong> - ${client.email}`;

        // Cria o botao de exclusao 
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Excluir';

        //Atribui a função de clique diretamente ao botao 
        deleteBtn.addEventListener('click', () => {
            deleteClient(client._id);
        });

        // Junta tudo dentro do li
        li.appendChild(infoSpan);
        li.appendChild(deleteBtn);
            clientList.appendChild(li);
        });
    } catch (error) {
        console.error('Erro ao buscar clientes:', error);
    }
}

// 3. EXCLUIR CLIENTE (DELETE)
async function deleteClient(id) {
    console.log("Tenttando excluir o ID:", id);
    try {
        const response = await fetch (`${API_URL}/${id}`, {
            method: 'DELETE'
        });
        
        if (response.ok) {
            fetchClients(); // Atualiza a lista de clientes após a exclusão
        }
        
        else {
            console.error('Erro ao excluir cliente:', response.statusText);
        } 

    } catch (error) {
        console.error('Erro na requisição:', error);
    }

    
}