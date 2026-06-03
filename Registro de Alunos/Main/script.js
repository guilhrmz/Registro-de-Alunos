const url = 'http://localhost:3000/alunos';

let todosAlunos = [];

async function getUsers() {
    try {
        const response = await fetch(url);
        const data = await response.json();
        todosAlunos = data;

        renderizarTabela(data);
    } catch (error) {
        console.error('Erro:', error);
    }
}
getUsers();
async function postUser(event) {
    event.preventDefault();

    const name = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const raInput = document.getElementById('ra').value;
    const curso = document.getElementById('curso').value;
    const status = document.getElementById('status').checked ? 1 : 2;

    // O trim() é usado apenas para a validação. Ele NÃO remove os espaços do meio de nomes compostos.
    if (name.trim() === '' || email.trim() === '' || raInput.trim() === '' || curso.trim() === '') {
        alert('Por favor, preencha todos os campos. Espaços vazios não são aceitos.');
        return;
    }

    const ra = Number(raInput);
    if (isNaN(ra)) {
        alert('Por favor, digite um R.A válido (apenas números).');
        return;
    }

    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                name: name,
                ra: ra,
                curso: curso,
                status: status,
                email: email
            })
        });

        if (response.ok) {
            // Limpa o formulário após cadastrar
            document.getElementById('nome').value = '';
            document.getElementById('ra').value = '';
            document.getElementById('curso').value = '';
            document.getElementById('status').checked = true;
            document.getElementById('email').value = '';

            // Atualiza a tabela com o novo usuário
            getUsers();
        } else {
            console.error('Erro ao cadastrar o aluno');
        }
    } catch (error) {
        console.error('Erro:', error);
    }
}
const formCadastro = document.getElementById('form-cadastro');
formCadastro.addEventListener('submit', postUser);

function renderizarTabela(alunos) {
    const tbody = document.getElementById('tabela-alunos');
    if (!tbody) return;

    tbody.innerHTML = '';

    alunos.forEach(aluno => {
        const tr = document.createElement('tr');

        // Renderiza o status formatado minimalista
        const statusBadge = aluno.status === 1
            ? '<span class="badge-status badge-active">Ativo</span>'
            : '<span class="badge-status badge-inactive">Inativo</span>';

        tr.innerHTML = `
            <td>${aluno.name}</td>
            <td>${aluno.ra}</td>
            <td>${aluno.curso}</td>
            <td>${statusBadge}</td>
            <td>
                <button class="btn-edit btn-sm me-1" onclick="editarAluno('${aluno.id}')">Editar</button>
                <button class="btn-delete btn-sm" onclick="deletarAluno('${aluno.id}')">Deletar</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

async function carregarModalEditar() {
    if (document.getElementById('modalEditar')) return;

    try {
        const response = await fetch('edit_modal.html');
        const html = await response.text();
        const div = document.createElement('div');
        div.innerHTML = html;
        document.body.appendChild(div.firstElementChild);

        const formEditar = document.getElementById('form-editar');
        formEditar.addEventListener('submit', salvarEdicao);
    } catch (error) {
        console.error('Erro ao carregar o modal de edição:', error);
    }
}

async function editarAluno(id) {
    await carregarModalEditar();

    const aluno = todosAlunos.find(a => a.id === id);
    if (!aluno) {
        console.error('Aluno não encontrado');
        return;
    }

    document.getElementById('edit-id').value = aluno.id;
    document.getElementById('edit-nome').value = aluno.name;
    document.getElementById('edit-email').value = aluno.email;
    document.getElementById('edit-ra').value = aluno.ra;
    document.getElementById('edit-curso').value = aluno.curso;
    document.getElementById('edit-status').checked = aluno.status === 1;

    const modalEl = document.getElementById('modalEditar');
    const modalInstance = bootstrap.Modal.getOrCreateInstance(modalEl);
    modalInstance.show();
}

async function salvarEdicao(event) {
    event.preventDefault();

    const id = document.getElementById('edit-id').value;
    const name = document.getElementById('edit-nome').value;
    const email = document.getElementById('edit-email').value;
    const raInput = document.getElementById('edit-ra').value;
    const curso = document.getElementById('edit-curso').value;
    const status = document.getElementById('edit-status').checked ? 1 : 2;

    // O trim() é usado apenas para a validação. Ele NÃO remove os espaços do meio de nomes compostos.
    if (name.trim() === '' || email.trim() === '' || raInput.trim() === '' || curso.trim() === '') {
        alert('Por favor, preencha todos os campos. Espaços vazios não são aceitos.');
        return;
    }

    const ra = Number(raInput);
    if (isNaN(ra)) {
        alert('Por favor, digite um R.A válido (apenas números).');
        return;
    }

    try {
        const response = await fetch(url, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                id: id,
                name: name,
                email: email,
                ra: ra,
                curso: curso,
                status: status
            })
        });

        if (response.ok) {
            const modalEl = document.getElementById('modalEditar');
            const modalInstance = bootstrap.Modal.getInstance(modalEl);
            if (modalInstance) {
                modalInstance.hide();
            }
            getUsers();
        } else {
            console.error('Erro ao salvar as edições do aluno');
        }
    } catch (error) {
        console.error('Erro:', error);
    }
}

async function deletarAluno(id) {
    if (!confirm('Deseja realmente excluir este aluno?')) return;

    try {
        const response = await fetch(url, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ id: id })
        });

        if (response.ok) {
            getUsers();
        } else {
            console.error('Erro ao deletar o aluno');
        }
    } catch (error) {
        console.error('Erro:', error);
    }
}


