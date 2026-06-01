
function calcular(){
 const asignaciones=parseFloat(document.getElementById('asignaciones').value)||0;
 const deducciones=parseFloat(document.getElementById('deducciones').value)||0;
 const anios=parseFloat(document.getElementById('anios').value)||0;

 const neto=asignaciones-deducciones;
 const salarioDiario=asignaciones/15;
 const salarioIntegral=salarioDiario;
 const prestaciones=anios*30*salarioIntegral;

 document.getElementById('resultado').innerHTML=`
 <h3>Resultado</h3>
 <p><b>Neto:</b> ${neto.toFixed(2)}</p>
 <p><b>Salario diario estimado:</b> ${salarioDiario.toFixed(2)}</p>
 <p><b>Prestaciones estimadas:</b> ${prestaciones.toFixed(2)}</p>`;
}
