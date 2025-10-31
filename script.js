const button_addTask = document.getElementById('add_task')
const li_taskList = document.getElementById('task_list')

const div_textLine = document.getElementById('title_text_line')
const text_box = document.getElementById('text_box')

const modal_task_window = document.getElementById('modal')

const template_task_item = document.getElementById('card_task_item')
// const card_modal_window_task = document.getElementById("cart_modal_window_task")

function detecting_focus(element) {
    element.addEventListener("focus", () => {
        console.log(element + " is focused")
    })

    element.addEventListener('blur', () => {
        console.log(element + " is blured")
    })
}

detecting_focus(div_textLine)
detecting_focus(text_box)

// button_addTask.onclick = function () {
//     const task = document.createElement('div')
//     task.setAttribute("contentEditable", "true")
//     task.textContent = div_textLine.innerText
//     div_textLine.innerText = null
//     console.log(div_textLine.innerText);
//     li_taskList.appendChild(task)
// }

button_addTask.onclick = function () {
    const cart_item = template_task_item.content.cloneNode(true)
    // const cart_modal_item = card_modal_window_task.cloneNode(true)

    const border = cart_item.querySelector("#border_task_item")

    const title = cart_item.querySelector('#title_task_item')
    title.innerText = div_textLine.innerText

    const body_text = cart_item.querySelector('#text_task_item')
    body_text.innerText = text_box.innerText

    li_taskList.appendChild(cart_item)

    // const modal_div = cart_modal_item.querySelector("#modal")
    // console.log(modal_div)

    border.addEventListener('click', () => {
        modal_task_window.style.display = 'block'
        console.log('clicked')
    })

}

function click_on_item_task (item) {
    item.addEventListener('click', () => {
        console.log('clicked')
    })
}