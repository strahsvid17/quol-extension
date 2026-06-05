const btnDoor = document.createElement("button");
const btnHand = document.createElement("button");
const btnCourier = document.createElement("button");

btnDoor.textContent = "У ДВЕРИ";
btnHand.textContent = "В РУКИ";
btnCourier.textContent = "СО СЛОВ КУРЬЕРА";

const areaElem = document.getElementById("id_005_1_5");

btnCourier.onclick = function (e) {
	e.preventDefault();
	areaElem.value = "";
	areaElem.value += "СО СЛОВ КУРЬЕРА";
};

btnDoor.onclick = function (e) {
	e.preventDefault();
	areaElem.value = "";
	areaElem.value += "У ДВЕРИ";
};

btnHand.onclick = function (e) {
	e.preventDefault();
	areaElem.value = "";
	areaElem.value += "В РУКИ";
};

areaElem.insertAdjacentElement("afterend", btnDoor);
areaElem.insertAdjacentElement("afterend", btnCourier);
areaElem.insertAdjacentElement("afterend", btnHand);
