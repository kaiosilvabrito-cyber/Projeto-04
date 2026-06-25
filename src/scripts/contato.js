const form = document.getElementById("my-form");

async function handleSubmit(event) {
  event.preventDefault();
  const status = document.getElementById("form-status");
  const button = document.getElementById("my-form-button");
  const data = new FormData(event.target);

  // Desabilita o botão e mostra que está enviando
  button.disabled = true;
  button.innerText = "Enviando...";

  fetch(event.target.action, {
    method: form.method,
    body: data,
    headers: {
        'Accept': 'application/json'
    }
  }).then(response => {
    if (response.ok) {
      status.innerHTML = "Obrigado! Sua mensagem foi enviada com sucesso.";
      status.className = "success";
      status.style.display = "block";
      form.reset(); // Limpa o formulário
    } else {
      response.json().then(data => {
        if (Object.hasOwn(data, 'errors')) {
          status.innerHTML = data["errors"].map(error => error["message"]).join(", ");
        } else {
          status.innerHTML = "Ops! Ocorreu um erro ao enviar seu formulário.";
        }
        status.className = "error";
        status.style.display = "block";
      })
    }
  }).catch(error => {
    status.innerHTML = "Ops! Ocorreu um problema técnico ao enviar.";
    status.className = "error";
    status.style.display = "block";
  }).finally(() => {
    // Reabilita o botão
    button.disabled = false;
    button.innerText = "Enviar Mensagem";
  });
}

form.addEventListener("submit", handleSubmit);
