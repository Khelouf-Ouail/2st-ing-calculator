function calculateAverage() {
  
  const vib_td = parseFloat(document.getElementById('vib_td').value) || 0;
  const vib_tp = parseFloat(document.getElementById('vib_tp').value) || 0;
  const vib_exam = parseFloat(document.getElementById('vib_exam').value) || 0;
  
  const math_td = parseFloat(document.getElementById('math_td').value) || 0;
  const math_exam = parseFloat(document.getElementById('math_exam').value) || 0;
  
  const elec_td = parseFloat(document.getElementById('elec_td').value) || 0;
  const elec_exam = parseFloat(document.getElementById('elec_exam').value) || 0;
  const elec_tp = parseFloat(document.getElementById('elec_tp').value) || 0;
  
  const elect_td = parseFloat(document.getElementById('elect_td').value) || 0;
  const elect_exam = parseFloat(document.getElementById('elect_exam').value) || 0;
  const elect_tp = parseFloat(document.getElementById('elect_tp').value) || 0;
  
  const logic_td = parseFloat(document.getElementById('logic_td').value) || 0;
  const logic_exam = parseFloat(document.getElementById('logic_exam').value) || 0;
  const logic_tp = parseFloat(document.getElementById('logic_tp').value) || 0;
  
  const info_exam = parseFloat(document.getElementById('info_exam').value) || 0;
  const info_tp = parseFloat(document.getElementById('info_tp').value) || 0;
  
  const etat_exam = parseFloat(document.getElementById('etat_exam').value) || 0;
  const an = parseFloat(document.getElementById('an').value) || 0;
  
  const vib = (vib_td * 0.5 + vib_tp * 0.5) * 0.4 + vib_exam * 0.6;
  const math = math_td * 0.4 + math_exam * 0.6;
  const elec = elec_td * 0.4 + elec_exam * 0.6;
  const elect = elect_td * 0.4 + elect_exam * 0.6;
  const logic = (logic_td * 0.5 + logic_tp * 0.5) * 0.4 + logic_exam * 0.6;
  const info = info_tp * 0.4 + info_exam * 0.6;
  
  const total =
    vib * 3 +
    math * 3 +
    elec * 2 +
    elect * 2 +
    logic * 3 +
    info * 2 +
    etat_exam +
    an +
    elec_tp +
    elect_tp;
  
  const average = total / 19;
  
  document.getElementById('result').innerText =
    `The Average is: ${average.toFixed(2)} / 20`;
  
  document.getElementById('myDialog').showModal();
}

function closeDialog() {
  document.getElementById('myDialog').close();
}