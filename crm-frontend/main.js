console.time('data')//Замер времени генерации приложения

import {getArr, search, post, deleteClient, getClient, patch} from './api.js'
import {svg} from './svg.js'

//генерация html элементов
function createHtmlElement(element, firstClass, secondClass, elementId, elementPlaceholder, text, svgName, elementType, parentClass ) {
  //Пример использования функции createHtmlElement('e', 'firstClass', 'secondClass', 'id', 'placeholder', 'text', 'svg', 'type', 'parentClass');
  let e = document.createElement(element);
  e.classList.add(firstClass);
  if (secondClass != 'secondClass') {
    e.classList.add(secondClass);
  };
  if (elementId != 'id') {
    e.id = elementId
  };
  if (elementPlaceholder != 'placeholder') {
    e.placeholder = elementPlaceholder
  };
  if (svgName != 'svg') {
    e.innerHTML = svg[svgName]
  };
  if (text != 'text') {
    e.textContent = text
  };

  if (elementType != 'type') {
    e.type = elementType
  };
  if (parentClass != 'parentClass') {
    const parent = document.querySelector(parentClass);
    parent.append(e);
  };

  return e
};

//поиск html элементов по id
function getEByID(id) {
  let e = document.getElementById(id);
  return e
};

//создание стрелки для сортировок
function createArrowDownload() {
  const $arrowDownload = document.createElement('img');
  const $span = document.createElement('span');

  $arrowDownload.src = 'img/arrow_downward.svg';
  $arrowDownload.classList.add('arrow_back');

  $span.append($arrowDownload);

  return $span
};

function validationNan() {
  return true;
};

function validation() {
  return true;
};

//запросы на сервер для добавления/изменения клиента
async function serverRequest(e, clientId) {
  const name = getEByID('dialog_name');
  const surname = getEByID('dialog_surname');
  const patronymic = getEByID('dialog_lastName');
  let $div = document.querySelector('.select');
  const contactsArr = [];

  if ($div != false) {
    const $contacts = document.querySelectorAll('.dialog__select');
    $contacts.forEach($contact => {
      let type = $contact.children[0].children[0].value;
      let value = $contact.children[1].value.trim();
      contactsArr.push({ type: type, value: value});
    })
  }
  if (validation() == true && validationNan() == true && validationNan() == true) {
    let clientObj = {
      name: name.value.trim(),
      surname: surname.value.trim(),
      lastName:  patronymic.value.trim(),
      contacts: contactsArr
    }
    if (clientId != undefined) {
      patch(clientObj, clientId);
    } else post(clientObj);
    e.target.reset();
    setTimeout( async () => {
      const arr = await getArr();
      renderArr(arr);
    }, 50);
  };
};

function removeDialog() {
  const e = getEByID('dialog')
  e.remove()
}

// создание основной разметки
function createBasic() {
  document.body.append(createHtmlElement('header', 'header', 'secondClass', 'id', 'placeholder', 'text', 'svg', 'type', 'parentClass'));
  document.body.append(createHtmlElement('main', 'main', 'secondClass', 'id', 'placeholder', 'text', 'svg', 'type', 'parentClass'));

  const $logo = createHtmlElement('img', 'logo', 'secondClass', 'id', 'placeholder', 'text', 'svg', 'type', '.header');
  $logo.src = 'img/logo.svg';
  createHtmlElement('input', 'search', 'secondClass', 'id', 'Введите запрос', 'text', 'svg', 'search', '.header');


  createHtmlElement('div', 'container', 'secondClass', 'id', 'placeholder', 'text', 'svg', 'type', '.main');
  createHtmlElement('h1', 'title', 'secondClass', 'id', 'placeholder', 'Клиенты', 'svg', 'type', '.container');
  createHtmlElement('table', 'table', 'secondClass', 'id', 'placeholder', 'text', 'svg', 'type', '.container');
  createHtmlElement('thead', 'sort', 'secondClass', 'id', 'placeholder', 'text', 'svg', 'type', '.table');
  createHtmlElement('tr', 'sort__row', 'secondClass', 'id', 'placeholder', 'text', 'svg', 'type', '.sort');

  const $id = createHtmlElement('td', 'sort__item', 'sort__id', 'id', 'placeholder', 'ID', 'svg', 'type', '.sort__row');
  $id.append(createArrowDownload());
  const $fullName = createHtmlElement('td', 'sort__item', 'sort__full_name', 'id', 'placeholder', 'Фамилия Имя Отчество', 'svg', 'type', '.sort__row');
  $fullName.append(createArrowDownload());
  const $createdAt = createHtmlElement('td', 'sort__item', 'sort__creation_date', 'id', 'placeholder', 'Дата и время создания', 'svg', 'type', '.sort__row');
  $createdAt.append(createArrowDownload());
  const $updatedAt = createHtmlElement('td', 'sort__item', 'sort__last_modified', 'id', 'placeholder', 'Последние изменения', 'svg', 'type', '.sort__row');
  $updatedAt.append(createArrowDownload());
  createHtmlElement('td', 'sort__item', 'secondClass', 'id', 'placeholder', 'Контакты', 'svg', 'type', '.sort__row');
  createHtmlElement('td', 'sort__item', 'secondClass', 'id', 'placeholder', 'Действия', 'svg', 'type', '.sort__row');

  createHtmlElement('tbody', 'table__body', 'secondClass', 'id', 'placeholder', 'text', 'svg', 'type', '.table');
  createHtmlElement('span', 'sort__ful_name__type', 'secondClass', 'id', 'placeholder', 'А-Я', 'svg', 'type', '.sort__full_name');

  createHtmlElement('div', 'add', 'secondClass', 'id', 'placeholder', 'text', 'svg', 'type', '.container');
  createHtmlElement('button', 'add__btn', 'secondClass', 'id', 'placeholder', 'Добавить клиента', 'svg', 'type', '.add');
  createHtmlElement('span', 'add__btn__img', 'secondClass', 'id', 'placeholder', 'text', 'add', 'type', '.add__btn');
}
createBasic()

// preloader создание и скрытие/появление
function createLoad() {
  const $loadTr = createHtmlElement('tr', 'preloader', 'secondClass', 'pre_tr', 'placeholder', 'text', 'load', 'type', '.table__body');
  const $loadSvg = $loadTr.children[0];
  $loadSvg.classList.add('preloader__svg');
  document.querySelector('.table__body').append($loadTr);
};
createLoad();

function loadToggle() {
  let e = getEByID('pre_tr');
  e.classList.toggle('preloader_show');
};

//создание окна удаления
function  createDelDialog() {
  const $container = document.querySelector('.container');
  $container.append(createHtmlElement('dialog', 'del', 'secondClass', 'id', 'placeholder', 'text', 'svg', 'type', 'parentClass'));
  createHtmlElement('div', 'del__container', 'secondClass', 'id', 'placeholder', 'text', 'svg', 'type', '.del');
  createHtmlElement('div', 'del__top', 'secondClass', 'id', 'placeholder', 'text', 'svg', 'type', '.del__container');
  createHtmlElement('h2', 'del__title', 'secondClass', 'id', 'placeholder', 'Удалить клиента', 'svg', 'type', '.del__top');
  createHtmlElement('div', 'del__close', 'secondClass', 'id', 'placeholder', 'text', 'close', 'type', '.del__top');
  createHtmlElement('div', 'del__descr', 'secondClass', 'id', 'placeholder', 'Вы действительно хотите удалить данного клиента?', 'svg', 'type', '.del__container');
  createHtmlElement('button', 'del__btn', 'secondClass', 'id', 'placeholder', 'Удалить', 'svg', 'type', '.del__container');
  createHtmlElement('button', 'del__cancel', 'secondClass', 'id', 'placeholder', 'Отмена', 'svg', 'type', '.del__container');
};
createDelDialog()


//функционал окна удаления
async function showDelDialog(Id, e) {
  const $delDialog =document.querySelector('.del');
  const $closeBtn =document.querySelector('.del__close');
  const $cancelBtn =document.querySelector('.del__cancel');
  const $delBtn =document.querySelector('.del__btn');

  $delDialog.showModal();
  $delDialog.classList.add('del_show');

  function closeDialog() {
    $delDialog.close();
    $delDialog.classList.remove('del_show');
  }

  $closeBtn.addEventListener('click', () => {
    closeDialog();
  });

  $cancelBtn.addEventListener('click', () => {
    closeDialog();
  });

  $delBtn.addEventListener('click', async ()=> {
    deleteClient(Id);
    closeDialog();
    setTimeout( async () => {
      const arr = await getArr();
      renderArr(arr);
    }, 50);
  });
  if (e != undefined) {
    loadClassToggle(e, 0, 0)
  }
};

// создание и скрытие окна добавления
function createDialogModal() {
  createHtmlElement('dialog', 'dialog', 'secondClass', 'dialog', 'placeholder', 'text', 'svg', 'type', '.container');
  createHtmlElement('form', 'dialog__form', 'secondClass', 'id', 'placeholder', 'text', 'svg', 'type', '.dialog');
  createHtmlElement('div', 'dialog__top', 'secondClass', 'id', 'placeholder', 'text', 'svg', 'type','.dialog__form');
  createHtmlElement('h2', 'dialog__title', 'secondClass', 'dialog_title', 'placeholder', 'text',  'svg', 'type', '.dialog__top');
  createHtmlElement('span', 'dialog__id', 'secondClass', 'dialog_id', 'placeholder', 'text', 'svg', 'type', '.dialog__top');
  createHtmlElement('button', 'dialog__close', 'secondClass', 'dialog_close', 'placeholder', 'text', 'close', 'button', '.dialog__top');
  createHtmlElement('input', 'dialog__input', 'dialog__input__surname', 'dialog_surname', 'Фамилия', 'text', 'svg', 'type', '.dialog__form');
  createHtmlElement('input', 'dialog__input', 'dialog__input__name', 'dialog_name', 'Имя', 'text', 'svg', 'type', '.dialog__form');
  createHtmlElement('input', 'dialog__input', 'dialog__input__lastName', 'dialog_lastName', 'Отчество', 'text', 'svg', 'type', '.dialog__form');
  createHtmlElement('div', 'contacts', 'dialog__contacts', 'dialog_contacts', 'placeholder', 'text', 'svg', 'type', '.dialog__form');
  createHtmlElement('button', 'contacts__btn', 'secondClass', 'contacts_btn', 'placeholder', 'Добавить контакт', 'svg', 'button', '.dialog__contacts');
  const e = createHtmlElement('span', 'contacts__span', 'secondClass', 'id', 'placeholder', 'text', 'plus', 'type', '.contacts__btn');
  e.children[0].classList.add('contacts__svg')
  createHtmlElement('button', 'dialog__save', 'secondClass', 'dialog_save', 'placeholder', 'Сохранить', 'svg', 'type', '.dialog__form');
  createHtmlElement('button', 'dialog__cancel', 'secondClass', 'dialog_cancel', 'placeholder', 'text', 'svg', 'button', '.dialog__form');
}

function checkContactsLength() {
  const $contactsAddBtn = getEByID('contacts_btn');
  let inputArr = document.querySelectorAll('.dialog__select');
  if (inputArr.length < 10) {
    $contactsAddBtn.innerHTML = `Добавить контакт<span class="contacts__span"><svg viewBox="0 0 160 160" height="16" width="16" xmlns="http://www.w3.org/2000/svg" class="contacts__svg">
    <circle r="60" cx="80" cy="80" fill="transparent" stroke="#9873FF" stroke-width="13.5px"></circle>
    <g fill="auto">
      <rect width="13.5" height="66.5" x="73.3" y="46.6" rx="7"></rect>
      <rect width="13.5" height="66.5" x="73.3" y="46.6" rx="7" transform="rotate(90 80 80)"></rect>
    </g>
    </svg></span>`
    return true;
  } else {
    $contactsAddBtn.innerHTML = "Вы не можете добавить больше 10 контактов:(";
    return false
  };
};

function createContactInp($addBtn, contact, filling) {
  const $contactsAddBtn = getEByID('contacts_btn');
  if (checkContactsLength()) {
    $addBtn.classList.add('contacts__btn__padding');
    const $contactsDiv = createHtmlElement('div', 'dialog__select', 'secondClass', 'select', 'placeholder', 'text', 'svg', 'type', '.dialog__contacts');
    const $select = createHtmlElement('div', 'select', 'secondClass', 'id', 'placeholder', 'text', 'svg', 'type', 'parentClass');
    const $selectSvg = createHtmlElement('span', 'select__svg', 'secondClass', 'id', 'placeholder', 'text', 'arrow_back', 'type', 'parentClass');
    $contactsDiv.append($select);
    const $keyBtn = createHtmlElement('button', 'select__btn', 'secondClass', 'id', 'placeholder', 'text', 'svg', 'button', 'parentClass');
    $select.append($keyBtn);
    const $optionContainer = createHtmlElement('div', 'select__items', 'secondClass', 'id', 'placeholder', 'text', 'svg', 'type', 'parentClass');
    $select.append($optionContainer);
    const $contactInput =  createHtmlElement('input', 'select__input', 'secondClass', 'dialog_select_input', 'Введите данные контакта', 'text', 'svg', 'type', 'parentClass');
    $contactsDiv.append($contactInput);
    const $closeContactBtn = createHtmlElement('button', 'select__close', 'secondClass', 'dialog_select_btn', 'placeholder', 'text', 'cancel', 'button', 'parentClass');
    $closeContactBtn.dataset.Tooltip = 'Удалить контакт';
    $contactsDiv.append($closeContactBtn);
    $select.append($selectSvg)

    if (contact == undefined) {
      $contactsAddBtn.removeEventListener('click', () => {createContactInp($contactsAddBtn)});
    }

    function selectSvgRotate(params) {
      $selectSvg.classList.toggle('select__svg__rotate');
    }
    selectSvgRotate()

    let contactType;
    let options = [];

    if (filling == true) {
      $contactInput.value = contact.value;
      contactType = contact.type;
      switch (contactType) {
        case 'email':
          $keyBtn.value = contactType;
          $keyBtn.textContent = "Email";
          break;
        case 'vk':
          $keyBtn.value = contactType;
          $keyBtn.textContent = "Vk";
          break;
        case 'fb':
          $keyBtn.value = contactType;
          $keyBtn.textContent = "Facebook";
          break;
        case "other":
          $keyBtn.value = contactType;
          $keyBtn.textContent = "Другое";
          break;
        case 'phone':
          $keyBtn.value = 'phone';
          $keyBtn.textContent = "Телефон";
          break;
      };
    } else {
      $keyBtn.value = 'phone';
      $keyBtn.textContent = "Телефон";
      contactType = 'phone';
    };

    function delOtherContacts() {
      const $options = document.querySelectorAll('.select__items');
      for (const $option of $options) {
        $option.innerHTML = ""
      };
    };

    function otherClick() {
      document.addEventListener('click', (e) => {
        const check = e.composedPath().includes(document.querySelector(".dialog__contacts"));
        if ( ! check ) {
          delOtherContacts();
          $keyBtn.addEventListener('click', openContactsList);
          selectSvgRotate();
        };
      });
    };

    function changeContact(e) {
      $keyBtn.innerHTML = e.target.textContent;
      $keyBtn.value = e.target.value;
      delOtherContacts();
      contactType = e.target.value;
      $keyBtn.addEventListener('click', openContactsList);
      selectSvgRotate();
    };

    function createOption(value, text, sel) {
      let e = document.createElement('button');
      if (sel == value) {
        e.classList.add('select__item__selected');
        return e;
      } else {
        e.value = value;
        options.push(e);
        e.id = 'contact_option_' + value;
        e.type = 'button';
        e.classList.add('select__item');
        e.textContent = text;
        return e;
      };
    };

    function openContactsList() {
      selectSvgRotate();
      otherClick();
      $optionContainer.append(createOption('phone', "Телефон", contactType));
      $optionContainer.append(createOption('email', "Email", contactType));
      $optionContainer.append(createOption('vk', "Vk", contactType));
      $optionContainer.append(createOption('fb', "Facebook", contactType));
      $optionContainer.append(createOption('other', "Другое", contactType));
      for (const option of options) {
        option.addEventListener('click', (e) => {
          changeContact(e);
        });
      };
      $keyBtn.removeEventListener('click', openContactsList);
    };

    $keyBtn.addEventListener('click', openContactsList);

    $closeContactBtn.addEventListener('click', () => {
      $contactsDiv.remove();
      let e = document.querySelector('.select');
      if (!e) {
        $addBtn.classList.remove('contacts__btn__padding');
      };
      checkContactsLength();
    });
    checkContactsLength();
  }
};

function dialogClassToggle(check, e) {
  if (check == undefined) {
  e.classList.toggle('dialog__top__space');
  };
};

function loadClassToggle(e, check, closeLoad) {
  if (closeLoad != undefined) {
    document.querySelector('.btn_load').remove();
  };
  if (check != undefined) {
    e.children[0].classList.toggle('__display_none');
  };
};

function createBtnLoad(color, $parent, $lastSvg) {
  const $load = createHtmlElement('span', 'btn_load', 'secondClass', 'id', 'placeholder', 'text', 'btn_load', 'type', 'parentClass');
  if ($lastSvg != undefined) {
    $parent.children[0].classList.add('__display_none');
  }
  $parent.prepend($load)

  const $loadSvg = $load.children[0];
  $loadSvg.classList.add('btn_load__svg');
  $loadSvg.classList.add('btn_load__' + color);
}


//заполнение окна измнения/добавления & добавлние кнопкам функицонала
async function dialogClient(clientId, $e) {
  const $dialog = getEByID('dialog');
  const clientObj = await getClient(clientId);
  const $clientId = getEByID('dialog_id');
  const $clientSurname = getEByID('dialog_surname');
  const $clientName = getEByID('dialog_name');
  const $clientPatronymic = getEByID('dialog_lastName');
  const $closeBtn = getEByID('dialog_close');
  const $cancelBtn = getEByID('dialog_cancel');
  const $saveBtn = getEByID('dialog_save');
  const $dialogForm = document.querySelector('.dialog__form');
  const $dialogTitle = getEByID('dialog_title');
  let $dialogTop = document.querySelector('.dialog__top');
  const closeLoad = $e

  dialogClassToggle(clientId, $dialogTop);
  $dialog.showModal();
  $dialog.classList.add('dialog__show');

  if (clientId != undefined) {
    $cancelBtn.textContent = 'Удалить клиента';
    $dialogTitle.textContent = 'Изменить данные';
    $clientId.textContent = 'ID: ' + clientId;
    $clientSurname.value = clientObj.surname;
    $clientName.value = clientObj.name;
    $clientPatronymic.value = clientObj.lastName;
    const contacts = clientObj.contacts;
    const $contactsAddBtn = getEByID('contacts_btn');
    for (const contact of contacts) {
      createContactInp($contactsAddBtn, contact, true);
    };
  } else {
    $dialogTitle.textContent = 'Новый клиент';
    $cancelBtn.textContent = 'Отмена';
  };

  function closeDialog() {
    removeDialog();
    $dialog.close();
    $dialog.classList.remove('dialog__show');
    $clientSurname.value = '';
    $clientName.value = '';
    $clientPatronymic.value = '';
    let $dialogTop = document.querySelector('.dialog__top');
    dialogClassToggle(0, $dialogTop);
    const $contactsArr = document.querySelectorAll('.dialog__select');
    for (const e of $contactsArr) {
      e.remove();
    };
    $closeBtn.removeEventListener('click', closeDialog);
  };

  $closeBtn.addEventListener('click', closeDialog);


//добавление контактов для диалогового окна
  const $contactsAddBtn = getEByID('contacts_btn');
  $contactsAddBtn.addEventListener('click', () => {createContactInp($contactsAddBtn)});

  $cancelBtn.addEventListener('click', (clientId) => {
    if (clientId != undefined) {
      showDelDialog(clientId);
      setTimeout( async () => {
        const arr = await getArr();
        renderArr(arr);
      }, 50);
    };
    closeDialog();
  });

  $dialogForm.addEventListener('submit', (e) => {
    e.preventDefault();
    createBtnLoad('light_purple', $saveBtn);
    serverRequest(e, clientId);
    loadClassToggle(closeLoad, undefined, 'closeLoad');
    $dialog.close();
    $dialog.classList.remove('dialog__show');
    const $contactsArr = document.querySelectorAll('.dialog__select');
    removeDialog();
    for (const e of $contactsArr) {
      e.remove();
    };
  });
  if ($e != undefined) {
    loadClassToggle($e, 0, 0);
  };
};

//создание клиентов
function getClientItem(obj) {
  let createdAt = new Date(obj.createdAt);
  let updatedAt = new Date(obj.updatedAt);

  const $row = document.createElement('tr');
  const $id = document.createElement('td');
  const $fullName = document.createElement('td');
  const $createdAt = document.createElement('td');
  const $createdDate = document.createElement('span');
  const $createdTime = document.createElement('span');
  const $updatedAt = document.createElement('td');
  const $updatedDate = document.createElement('span');
  const $updatedTime = document.createElement('span');
  const $contacts = document.createElement('td');
  const $contactsContainer = document.createElement('div');
  const $operations = document.createElement('td');
  const $editBtn = createHtmlElement('button', 't_edit', 'secondClass', 'table_edit', 'placeholder', 'text', 'svg', 'type', 'parentClass');
  const $delBtn = createHtmlElement('button', 't_del', 'secondClass', 'table_edit', 'placeholder', 'text', 'svg', 'type', 'parentClass');
  const $editTxt = document.createElement('span');
  const $cancelTxt = document.createElement('span');

  $row.classList.add('table__row');
  $id.classList.add('table__id');
  $fullName.classList.add('table__full_name');
  $createdAt.classList.add('table__created_at');
  $createdDate.classList.add('table__created_at__date');
  $createdTime.classList.add('table__created_at__time');
  $updatedAt.classList.add('table__updated_at');
  $updatedDate.classList.add('table__updated_at__date');
  $updatedTime.classList.add('table__updated_at__time');
  $contacts.classList.add('table__contacts');
  $contactsContainer.classList.add('contacts__container');
  $operations.classList.add('table__operations');
  $editTxt.classList.add('t_edit__txt');
  $cancelTxt.classList.add('t_del__txt');

  function month(x) {
    if (x == 11) {
      x = 1;
    } else x++
    return addZero(x);
  };

  function addZero(x) {
    if (x < 10) x = '0' + x;
    return x;
  };

  $id.textContent = obj.id;
  $fullName.textContent = obj.surname + ' ' + obj.name + ' ' + obj.lastName;
  $createdDate.textContent = addZero(createdAt.getDate()) + '.' + month(createdAt.getMonth()) + '.' + createdAt.getFullYear();
  $createdTime.textContent = addZero(createdAt.getHours()) + ':' + addZero(createdAt.getMinutes());
  $updatedDate.textContent =  addZero(updatedAt.getDate()) + '.' + month(updatedAt.getMonth()) + '.' + updatedAt.getFullYear();
  $updatedTime.textContent = addZero(updatedAt.getHours()) + ':' + addZero(updatedAt.getMinutes());
  $editTxt.textContent = 'Изменить';
  const $editImg = createHtmlElement('span', 't_edit__item', 'secondClass', 'id', 'placeholder', 'text', 'edit', 'type', 'parentClass');
  $editImg.children[0].classList.add('t_edit__svg');
  $cancelTxt.textContent = 'Удалить';
  const $cancelImg = createHtmlElement('span', 't_del__item', 'secondClass', 'id', 'placeholder', 'text', 'cancel', 'type', 'parentClass');
  $cancelImg.children[0].classList.add('t_del__svg');

  $row.append($id);
  $row.append($fullName);
  $row.append($createdAt);
  $createdAt.append($createdDate);
  $createdAt.append($createdTime);
  $row.append($updatedAt);
  $updatedAt.append($updatedDate);
  $updatedAt.append($updatedTime);
  $row.append($contacts);
  $contacts.append($contactsContainer);
  $row.append($operations);
  $operations.append($editBtn);
  $operations.append($delBtn);
  $editBtn.append($editImg);
  $editBtn.append($editTxt);
  $delBtn.append($cancelImg);
  $delBtn.append($cancelTxt);


  const $addBtnImg = document.querySelector('.add__btn__img')
  const $addBtnSvg = $addBtnImg.children[0];
  $addBtnSvg.classList.add('add__btn__svg');

  const clientId = obj.id;

  // удаление клиента
  $delBtn.addEventListener('click', async () => {
    createBtnLoad('purple', $delBtn, "$lastSvg");
    showDelDialog(clientId, $delBtn);
  });

  // измененение клиента
  $editBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    createBtnLoad('light_purple', $editBtn, "$lastSvg");
    createDialogModal();
    dialogClient(clientId, $editBtn);
  });

  function createTooltip(type, value) {
    const $contact = document.createElement('span');
    $contact.classList.add('table__contact');
    $contact.innerHTML = svg[type];
    if (type == 'phone' || type == 'other') {
      $contact.dataset.Tooltip = value;
    } else $contact.dataset.Tooltip = type + ':' + ' ' + value;
    $contactsContainer.append($contact);
  }

  function restrictionTooltip() {
    let i = 0;
    for (const e of obj.contacts) {
      if (e.type != undefined) {
        createTooltip(e.type, e.value);
      };
      if (++i === 4) break;
    };
  } restrictionTooltip()

  function showContacts() {
    $contactsContainer.innerHTML = ''
    for (const e of obj.contacts) {
      if (e.type != undefined) {
        createTooltip(e.type, e.value);
      };
    };
  };

  function createContactsBtn(q) {
    const $ellipse = document.createElement('span');
    const $q = document.createElement('span');

    $ellipse.classList.add('ellipse');
    $q.classList.add('ellipse__q');

    $ellipse.innerHTML = svg['ellipse'];
    $q.textContent = '+' + q;

    $contactsContainer.append($ellipse);
    $ellipse.append($q);

    $ellipse.addEventListener('click', () => {
      showContacts();
    });
  };
  if (obj.contacts.length > 4) {
    const q = obj.contacts.length - 4;
    createContactsBtn(q);
  };
  return $row
};

//добавление клиента
document.querySelector('.add__btn').addEventListener('click', () => {
  createDialogModal();
  dialogClient();
});


function getOverAllClass() {
  const $AllTd = document.querySelectorAll('tbody > tr > td');
  for (let e of $AllTd) {
    e.classList.add('table__item');
  };
}

//удаление старой таблицы
function removeTable() {
  const rowArr = document.querySelectorAll('.table__row')
  for (let e of rowArr) {
    e.remove()
  }
};

//рендер
function renderArr(arr) {
  removeTable();
  loadToggle()
  const $tbody = document.querySelector('.table__body');
  for (const clientObj of arr) {
   $tbody.append(getClientItem(clientObj));
  }
  getOverAllClass();
  console.timeEnd('data');//Замер времени генерации приложения
  loadToggle()
}
const clientsArr = await getArr();
renderArr(clientsArr);

//сортировка
const sortId = document.querySelector('.sort__id');
const sortFio = document.querySelector('.sort__full_name');
const sortCreateAt = document.querySelector('.sort__creation_date');
const sortUpdatedAt = document.querySelector('.sort__last_modified');

function arrowTransform(element) {
  let e = element.children[0];
  e.classList.toggle('arrow_transform');
};

function flipArrow(element) {
  let e = element.children[0];
  if (e.classList.contains('arrow_transform')) {
    return true
  } else return false
};

sortId.addEventListener('click', async () => {
  arrowTransform(sortId);
  const clientsArr = await getArr();
  let arrCopy = clientsArr;
  arrCopy = arrCopy.sort(function (a, b) {
    if (flipArrow(sortId)) {
      if (a.id > b.id)  return -1
    } else {
      if (a.id < b.id)  return -1
    };
  });
  renderArr(arrCopy);
})

sortFio.addEventListener('click', async () => {
  arrowTransform(sortFio);
  const clientsArr = await getArr();
  let arrCopy = clientsArr;
  arrCopy = arrCopy.sort(function (a, b) {
    if (flipArrow(sortFio)) {
      if (a.surname > b.surname)  return -1
    } else {
      if (a.surname < b.surname)  return -1
    };
  });
  renderArr(arrCopy);
})

sortCreateAt.addEventListener('click', async () => {
  arrowTransform(sortCreateAt);
  const clientsArr = await getArr()
  let arrCopy = clientsArr
  arrCopy = arrCopy.sort(function (a, b) {
    if (flipArrow(sortCreateAt)) {
      if (new Date(a.createdAt) > new Date(b.createdAt))  return -1
    } else {
      if (new Date(a.createdAt) < new Date(b.createdAt))  return -1
    };
  });
  renderArr(arrCopy);
})

sortUpdatedAt.addEventListener('click', async () => {
  arrowTransform(sortUpdatedAt);
  const clientsArr = await getArr()
  let arrCopy = clientsArr
  arrCopy = arrCopy.sort(function (a, b) {
    if (flipArrow(sortCreateAt)) {
      if (new Date(a.updatedAt) > new Date(b.updatedAt))  return -1
    } else {
      if (new Date(a.updatedAt) < new Date(b.updatedAt))  return -1
    };
  });
  renderArr(arrCopy)
})

// фильтрация
let timer = null;
const $search = document.querySelector('.search');
$search.addEventListener('input', async () => {
  clearTimeout(timer);
  timer = setTimeout( async () => {const arr = await search($search.value.trim());
  renderArr(arr)}, 300);
});
