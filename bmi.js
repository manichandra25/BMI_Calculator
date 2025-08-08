function f()
{
    let h=document.getElementById('h').value;
    let w=document.getElementById('w').value;
    h=h/100;
    let bmi=(w/(h*h)).toFixed(2);
    localStorage.setItem("bmi",bmi);
    document.getElementById('res').innerHTML+=bmi+`<br><button onclick="f1()">Do you want to know more</button>`;
}
function f1(){
    bmi=localStorage.getItem('bmi');
    if(bmi<18.5){
        window.location.href="under.html";
    }else if(18.5<=bmi && bmi<=24.9){
        window.location.href="normal.html";
    }else if(25<=bmi && bmi<=29){
         window.location.href="over.html";
    }else{
         window.location.href="obese.html";
    }
}
