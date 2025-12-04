const input = document.getElementById("input");
const btnCovert = document.getElementById("convert-btn");
const selectFrom = document.getElementById("from");
const selectTo = document.getElementById("to");
const output = document.getElementById("output");
const message = document.getElementById("message")


function conversor(uniOne, uniTwo, num) {
  let res = 0;
  message.textContent = ""

  if (uniOne === uniTwo) {
    output.value = num;
    return;
  }

  if (uniOne === "m" && uniTwo === "km") {
    res = num / 1000;
    output.value = res;
    message.textContent = `A conversao de ${uniOne} para ${uniTwo} = ${res}`
    return;
  }
  if (uniOne === "m" && uniTwo === "cm") {
    res = num * 100;
    output.value = res;
    message.textContent = `A conversao de ${uniOne} para ${uniTwo} = ${res}`
    return;
  }
  if (
    (uniOne === "m" && uniTwo === "mm") ||
    (uniOne === "km" && uniTwo === "m")
  ) {
    res = num * 1000;
    output.value = res;
    message.textContent = `A conversao de ${uniOne} para ${uniTwo} = ${res}`
    return;
  }
  if (uniOne === "km" && uniTwo === "cm") {
    res = num * 100000;
    output.value = res;
    message.textContent = `A conversao de ${uniOne} para ${uniTwo} = ${res}`
    return;
  }
  if (uniOne === "km" && uniTwo === "mm") {
    res = num * 100000000;
    output.value = res;
    message.textContent = `A conversao de ${uniOne} para ${uniTwo} = ${res}`
    return;
  }
  if (uniOne === "km" && uniTwo === "mm") {
    res = num * 100000000;
    output.value = res;
    message.textContent = `A conversao de ${uniOne} para ${uniTwo} = ${res}`
    return;
  }
  if (uniOne === "cm" && uniTwo === "m") {
    res = num / 100;
    output.value = res;
    message.textContent = `A conversao de ${uniOne} para ${uniTwo} = ${res}`
    return;
  }
  if (uniOne === "cm" && uniTwo === "km") {
    res = num / 100000;
    output.value = res;
    message.textContent = `A conversao de ${uniOne} para ${uniTwo} = ${res}`
    return;
  }
  if (uniOne === "cm" && uniTwo === "mm") {
    res = num * 10;
    output.value = res;
    message.textContent = `A conversao de ${uniOne} para ${uniTwo} = ${res}`
    return;
  }
  if (uniOne === "mm" && uniTwo === "m") {
    res = num / 1000;
    output.value = res;
    message.textContent = `A conversao de ${uniOne} para ${uniTwo} = ${res}`
    return;
  }
  if (uniOne === "mm" && uniTwo === "km") {
    res = num / 1000000;
    output.value = res;
    message.textContent = `A conversao de ${uniOne} para ${uniTwo} = ${res}`
    return;
  }
  if (uniOne === "mm" && uniTwo === "cm") {
    res = num / 10;
    output.value = res;
    message.textContent = `A conversao de ${uniOne} para ${uniTwo} = ${res}`
    return;
  }
}

btnCovert.addEventListener("click", () => {
  const num = Number(input.value);
  conversor(selectFrom.value, selectTo.value, num);
});
