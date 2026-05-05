let count=document.querySelector("#count");
let lapcount=document.querySelector("#lapcount");
let start=document.querySelector(".start");
let stopp=document.querySelector(".stop");
let reset=document.querySelector(".reset");
let stardissable=document.querySelector("#startdis");
let body=document.querySelector("body");
let lapcontainer=document.querySelector(".lapcontainer");
let lap_button=document.querySelector(".lapbutton");
let lapcounthide=document.querySelector(".lapcounthide");
let lapsn=document.querySelector(".lapsn");
let laptimes=document.querySelector(".laptimes");
let overalltime=document.querySelector(".overalltime");
let resume=document.querySelector(".resume");
let stopdissable=document.querySelector("#stopdissable");
let time=0;
let timer=null;
let laptime=0
let laptimer=null;
let x=0
stopdissable.disabled=true
start.addEventListener("click",function start_(){
   stopdissable.disabled=false;
   lap_button.classList.add("lapbuttonview");
   start.classList.add("starthide")
   stardissable.disabled=true;
    timer=setInterval(()=>{
        time+=10;
        display();
   },10)

   laptimer=setInterval(()=>{
        laptime+=10;
        display();
   },10)
})
function display(){
   let minute=Math.floor(time/60000);
   let second=Math.floor((time%60000)/1000);
   let milisecond=Math.floor((time%1000)/10);
   count.textContent=String(minute).padStart(2,"0")+":"+
   String(second).padStart(2,"0")+"."+String(milisecond).padStart(2,"0");

   let lapminute=Math.floor(laptime/60000);
   let lapsecond=Math.floor((laptime%60000)/1000);
   let lapmilisecond=Math.floor((laptime%1000)/10);
   lapcount.textContent=String(lapminute).padStart(2,"0")+":"+
   String(lapsecond).padStart(2,"0")+"."+String(lapmilisecond).padStart(2,"0");
}

stopdissable.addEventListener("click",()=>{
   stardissable.disabled=false;
   clearInterval(timer);
   clearInterval(laptimer);
   resume.classList.add("resumeview");
   stopp.classList.add("stophide");
   reset.classList.add("resetview");
   lap_button.classList.remove("lapbuttonview");

})

reset.addEventListener("click",()=>{
   x=0
   time=0
   count.textContent="00:00.00"
   laptime=0
   lapcount.textContent="00:00.00"
   stopdissable.disabled=true
   lapcontainer.classList.remove('lapcontainerview');
   body.classList.remove("lapbody");
   lapcounthide.classList.remove("lapcountview")
   lap_button.classList.remove("lapbuttonview");
   reset.classList.remove("resetview");
   start.classList.remove("starthide");
   resume.classList.remove("resumeview");
   stopp.classList.remove("stophide");
   lapsn.innerHTML=" ";
   laptimes.innerHTML=" ";
   overalltime.innerHTML=" ";
})
lap_button.addEventListener('click',()=>{
   const lapsn_ = document.createElement('li');
   lapsn_.style.padding="5px";
   lapsn_.textContent=++x
   lapsn.append(lapsn_)
   const laptimes_=document.createElement("li");
   laptimes_.style.padding="5px";
   laptimes_.textContent=lapcount.textContent
   laptimes.append(laptimes_)
   const overalltime_=document.createElement("li");
   overalltime_.style.padding="5px";
   overalltime_.textContent=count.textContent
   overalltime.append(overalltime_)

   lapcontainer.classList.add('lapcontainerview');
   body.classList.add("lapbody");
   lapcounthide.classList.add("lapcountview")
   laptime=0
   lapcount.textContent="00:00.00"
})
resume.addEventListener("click",()=>{
      reset.classList.remove("resetview");
      stopp.classList.remove("stophide");
      resume.classList.remove("resumeview");
      lap_button.classList.add("lapbuttonview");





    timer=setInterval(()=>{
        time+=10;
        display();
   },10)

   laptimer=setInterval(()=>{
        laptime+=10;
        display();
   },10)
})

