//1. Поработать с этим API https://api-ninjas.com/api/convertcurrency
//Посмотреть список валют, доступных в бесплатной версии, и на основе этого сделать мини конвертер валют.
//Должна быть возможность выбрать с какой на какую валюту нужно преобразовать и возможность написать сумму.
//Как раз можно посмотреть в описании API, какие параметры обязательные.

const currencyHave = document.querySelector("#currencyHave");
const currencyWant = document.querySelector("#currencyWant");
const amount = document.querySelector("#amount");
const button = document.querySelector("#btn");
const result = document.querySelector("#result");

button.addEventListener("click", function () {
  const have = currencyHave.value;
  const want = currencyWant.value;
  const sum = amount.value;
  const response = fetch(
    `https://api.api-ninjas.com/v1/convertcurrency?have=${have}&want=${want}&amount=${sum}`,
    {
      headers: {
        "X-Api-Key": "XFH3YeKpMuG7NAgOcbptbuHftBNR1tDDQYzIJ7Af",
      },
    }
  );
  response
    .then((res) => {
      return res.json();
    })
    .then((data) => {
      result.innerHTML = `${data.new_amount} ${want}`;
    });
});
