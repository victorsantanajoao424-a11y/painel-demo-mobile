const abertura = document.getElementById('abertura');
const painel = document.getElementById('painel');
const continuar = document.getElementById('continuar');

continuar.addEventListener('click', () => {
  abertura.hidden = true;
  painel.hidden = false;
  painel.focus();
});

painel.hidden = true;
abertura.hidden = false;
