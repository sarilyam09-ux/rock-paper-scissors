window.addEventListener(`load`, function () {
  //Чтобы игра работала после того как все ресурсы загрузились на наш сайт
  let countUser = document.querySelector(".count-user"), //для вывода наших рузультатов
    countComp = document.querySelector(".count-comp"), //для вывода результата компьютера
    userField = document.querySelector(".user-field"),
    compField = document.querySelector(".comp-field"),
    sound = document.querySelector(".sound"),
    res = document.querySelector(".result"),
    play = document.querySelector(".play"),
    fields = document.querySelectorAll(".field"), //Массив для всех кнопок
    userStep,
    compStep,
    countU = 0,
    countC = 0,
    blocked = false; //userStep для комбинации пользоваля, compStep для комбинации компьютера, countU это наш счётчик пользователя, countC это счётчик компьютера,

  function choiceUser(e) {
    //функция для выбора комбинации пользователя
    if (blocked) return;
    let target = e.target;
    if (target.classList.contains("field")) userStep = target.dataset.field; //результат пользователя
    fields.forEach((item) => item.classList.remove("active", "error")); //переключение между кнопками
    target.classList.add("active"); //подсветка выбора кнопки
    choiceComp();
  }

  function choiceComp() {
    //функция для выбора комбинации компьютера
    blocked = true; //Для того чтобы пока компьютер делает свой шаг мы не смогли передумать
    let rand = Math.floor(Math.random() * 3); //случайное число
    compField.classList.add("blink"); //анимация
    let compFields = compField.querySelectorAll(".field");

    setTimeout(() => {
      compField.classList.remove("blink");
      compStep = compFields[rand].dataset.field; //результат компьютера
      compFields[rand].classList.add("active"); //подсветка выбора кнопки
      winner();
    }, 3000); //пауза 3 секунды пока делается выбор
  }

  function winner() {
    //функция в которой определяется победитель
    blocked = false;

    let comb = userStep + compStep;

    switch (comb) {
      case "rr":
      case "ss":
      case "pp":
        res.innerText = "Ничья!";
        sound.setAttribute("src", "nechy.mp3"); //добавление звука ничьи
        sound.play();
        break;

      case "rs": //(мы)камень - ножницы(компьютер)
      case "sp": //(мы)ножницы - бумага(компьютер)
      case "pr": 
        res.innerText = "Победили вы!";
        sound.setAttribute("src", "Win.mp3"); //добавление звука выигрыша
        sound.play();
        countU++; //увеличение cчётчика на единицу
        countUser.innerText = countU;
        compField
          .querySelector("[data-field=" + compStep + "]")
          .classList.add("error"); //Получение выбора кнопки компьютера

        break;

      case "sr": 
      case "ps": 
      case "rp": 
        res.innerText = "Победил компьютер!";
        sound.setAttribute("src", "fail.mp3"); 
        sound.play();
        countC++;
        countComp.innerText = countC;
        userField
          .querySelector("[data-field=" + userStep + "]")
          .classList.add("error"); 
    }
  }

  function playGame() {
    countU = countC = 0;
    res.innerText = "Сделайте выбор";
    countUser.innerText = "0"; 
    countComp.innerText = "0"; 
    fields.forEach((item) => item.classList.remove("active", "error")); 
  }

  play.addEventListener("click", playGame);
  userField.addEventListener("click", choiceUser);
});
