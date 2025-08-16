let member = [
    {name: 'Nguyễn Văn A', age: 20},
    {name: 'Nguyễn Văn B', age: 22},
]
function printTable() {
    const tableBody = document.getElementById('table-body');
    tableBody.innerHTML = ''; 

    for (let i = 0; i < member.length; i++) {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${i + 1}</td>
            <td>${member[i].name}</td>
            <td>${member[i].age}</td>
            <td><button class = "remove_item">X</button></td>
        `;
        tableBody.appendChild(row);
    }

    const removeButtons = document.querySelectorAll('.remove_item');// trả về một NodeList chứa tất cả các nút có class là remove_item
        removeButtons.forEach((button, index) => {
            button.addEventListener('click', () => {
                member.splice(index, 1);
                printTable();
            });
        });
    }

printTable();

const addmamberButton = document.createElement('form');
    addmamberButton.style.marginTop = '20px';
    addmamberButton.innerHTML = `
        <input type="text" id="name" placeholder="Họ và tên">
        <input type="number" id="age" placeholder="Tuổi">
        <button type="submit" id="addmember">Thêm thành viên</button>
    `;
    document.body.appendChild(addmamberButton);

    function addMember(event) {
        event.preventDefault(); // Ngăn chặn hành động mặc định của form
        const nameInput = document.getElementById('name');
        const ageInput = document.getElementById('age');

        const newMember = {
            name: nameInput.value,
            age: parseInt(ageInput.value, 10)
        };
        member.push(newMember);
        nameInput.value = '';
        ageInput.value = '';
        printTable();
    }

    const addmember = document.getElementById('addmember');
    addmember.addEventListener('click', addMember);








