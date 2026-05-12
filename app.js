let user_id = "";

function averageAge() {
    // let sum = 0;
    // developers.forEach(element => {
    //     sum+= element.age;
    // });
    // const average =  sum / developers.length;
    // console.log(average);
    // const q1_span = document.querySelector('#Q1');
    // q1_span.innerHTML += average;
}
averageAge()
//console.log(developers);

async function renderTable() {

const table_element = document.createElement('table');

const table_target = document.querySelector('#table-target');
table_target.innerHTML = '';
console.log(table_target);
// table -> thead -> tbody -> tr -> N*TD

table_target.appendChild(table_element);

table_element.classList += "table";
const table_head = document.createElement('thead');
table_element.appendChild(table_head);
let render_table_header = true;


const response = await fetch('http://localhost:5002/developer'); //=fetch().then(res=>...)
const json_data = await response.json(); //=.then(res=>{res.json().then(data...)})


for (const developer of json_data) {
    const table_row_element = document.createElement('tr');
    for (const property in developer) {
        if (Object.prototype.hasOwnProperty.call(developer, property)) {
            const property_value = developer[property];
            const table_divider_element = document.createElement('td');
            if(property == 'id') {
                continue;
            }
            //thead
            if(render_table_header) {
                const th_element = document.createElement('th');
                th_element.append(property);
                table_head.appendChild(th_element);
            }

            if(property == "image") {
                const image_element = document.createElement('img');
                image_element.width = 30;
                image_element.height = 30;
                image_element.src = property_value;
                table_divider_element.appendChild(image_element);
            } else if(property == "email") {
                const anchor_element = document.createElement("a");
                anchor_element.href= "mailto:"+ property_value;
                anchor_element.append(property_value);
                table_divider_element.appendChild(anchor_element);
            } else if(property == "salary") {
                const span_element = document.createElement('span');
                span_element.classList+= 'badge';
                const salary_with_currency = property_value + " HUF"
                
                if(property_value < 400000) {
                    span_element.classList += " text-bg-danger"
                } else if(property_value < 700000) {
                    span_element.classList += " text-bg-warning"
                } else {
                    span_element.classList += " text-bg-success"
                }
                span_element.append(salary_with_currency);
                table_divider_element.appendChild(span_element);
            } else {

                table_divider_element.append(property_value);
                // add cell to row
            }
            table_row_element.appendChild(table_divider_element);
            
        }
    }
    // delete button
    const delete_button = document.createElement('button');
    delete_button.classList+= "btn btn-danger";
    delete_button.innerText += "Delete";
    delete_button.addEventListener('click', () => {
        deleteDeveloper(developer.id);
    });
    const table_cell_delete_button = document.createElement('td');
    table_cell_delete_button.appendChild(delete_button);
    table_row_element.appendChild(table_cell_delete_button);

    // edit button
    const edit_button = document.createElement('button');
    edit_button.classList += "btn btn-warning";
    edit_button.innerText += "EDIT";
    edit_button.addEventListener('click', () => {
        fillDeveloper(developer);
    });
     const table_cell_edit_button = document.createElement('td');
    table_cell_edit_button.appendChild(edit_button);
    table_row_element.appendChild(table_cell_edit_button);

    render_table_header = false;
    table_element.appendChild(table_row_element);
}
}

renderTable();

function fillDeveloper(developer) {
    user_id = developer.id;
    
     document.getElementById('name').value = developer.name;
      document.getElementById('email').value = developer.email;
     document.getElementById('job').value = developer.job;
     document.getElementById('age').value = developer.age;
     document.getElementById('salary').value = developer.salary;
     document.getElementById('image').value = developer.image;
    document.getElementById('skills').value = developer.skills;
}

function updateDeveloper() {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const job = document.getElementById('job').value;
    const age = document.getElementById('age').value;
    const salary = document.getElementById('salary').value;
    const image = document.getElementById('image').value;
    const skills = document.getElementById('skills').value;
    const matched_developers = developers.filter((developer)=> developer.id === user_id);
    if(matched_developers.length === 0) {
        alert('no developer found with id:'+ user_id);
    }
   const index =  developers.indexOf(matched_developers[0]);
   developers[index] = {
    name,
    email,
    job,
    age,
    id: user_id,
    salary,
    image,
    skills
   };
   // update view
   renderTable();
}
function clearInputs() {
    const inputs = document.querySelectorAll('input');
    for (const input of inputs) {
        input.value = '';
    }
}

async function createDeveloper() {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const job = document.getElementById('job').value;
    const age = document.getElementById('age').value;
    const salary = document.getElementById('salary').value;
    const image = document.getElementById('image').value;
    const skills = document.getElementById('skills').value;
    // create developer object
    // const new_developer = {
    //     id: "b8878c6c-eda2-35ee-f621-91f9b7af1424c",
    //     name: name,
    //     'email':email,
    //     job,
    //     age,
    //     salary,
    //     image,
    //     skills,
    // };
    // add to array
const new_developer = {
    id: "b8878c6c-eda2-35ee-f621-91f9b7af14421",
    name: name,
    email: email,
    job: job,
    age: age,
    salary: salary,
    image,
    skills:[],
    
};
// console.log(developers.length);
// developers.push(new_developer);
// console.log(developers.length);

await fetch('http://localhost:5002/Developer', {method: "POST", body:JSON.stringify(new_developer),
     headers: {
                'Accept': 'application/json, text/plain',
                'Content-Type': 'application/json;charset=UTF-8'
            },})
    // update view
    renderTable();
}

async function deleteDeveloper(id) {

await fetch(`http://localhost:5002/developer/${id}`, {method: "DELETE"});

// look up developer with ID
// let idx = -1;
// for (let index = 0; index < developers.length; index++) {
//     const element = developers[index];
//     if(element.id === id)
//     {
//         idx = index;
//     }
// }
// // remove from array
// developers.splice(idx, 1);

// update view
renderTable();
}



window.addEventListener('load', ()=> {
//alert('helló')
});