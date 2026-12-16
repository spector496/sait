function show(name)
{
    var elem = document.getElementById(name);
    if (elem)
        elem.style.display = "block";
}

function hide(name)
{
    var elem = document.getElementById(name);
    if (elem)
        elem.style.display = "none";
}

function check()
{
    var elem = document.getElementById("answer");

    if (elem.value == "")
        alert("Введите отзыв!");
    else
        alert("Спасибо! Отзыв введён.");
}