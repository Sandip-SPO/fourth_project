const questionBank = [
    { question: "Who has the most centuries in international cricket?", options: ["Sachin Tendulkar", "Virat Kohli", "Ricky Ponting", "Jacques Kallis"], answer: "Sachin Tendulkar" },
    { question: "Which country won the first ICC Cricket World Cup?", options: ["Australia", "England", "West Indies", "India"], answer: "West Indies" },
    { question: "Who is known as the 'God of Cricket'?", options: ["Virat Kohli", "Don Bradman", "MS Dhoni", "Sachin Tendulkar"], answer: "Sachin Tendulkar" },
    { question: "What is the highest individual score in ODI cricket?", options: ["264", "200", "237", "275"], answer: "264" },
    { question: "Which bowler has taken the most wickets in Test cricket?", options: ["Muttiah Muralitharan", "Shane Warne", "James Anderson", "Anil Kumble"], answer: "Muttiah Muralitharan" },
    { question: "Which Indian player is known as the 'Hitman'?", options: ["Rohit Sharma", "Virat Kohli", "MS Dhoni", "Shikhar Dhawan"], answer: "Rohit Sharma" },
    { question: "Who won the ICC Cricket World Cup 2011?", options: ["India", "Sri Lanka", "Australia", "England"], answer: "India" },
    { question: "Who holds the record for the fastest century in ODI cricket?", options: ["AB de Villiers", "Chris Gayle", "Shahid Afridi", "Virat Kohli"], answer: "AB de Villiers" },
    { question: "Which country is known as the Proteas in cricket?", options: ["South Africa", "Australia", "England", "New Zealand"], answer: "South Africa" },
    { question: "Who has the most sixes in international cricket?", options: ["Chris Gayle", "MS Dhoni", "Rohit Sharma", "Shahid Afridi"], answer: "Chris Gayle" },
    { question: "Which team has won the most ICC Cricket World Cups?", options: ["Australia", "India", "West Indies", "England"], answer: "Australia" },
    { question: "Who is the youngest player to score a century in international cricket?", options: ["Shahid Afridi", "Virat Kohli", "Sachin Tendulkar", "Rashid Khan"], answer: "Shahid Afridi" },
    { question: "Which cricket stadium is the largest in the world?", options: ["Narendra Modi Stadium", "MCG", "Lord's", "Eden Gardens"], answer: "Narendra Modi Stadium" },
    { question: "Who is the fastest bowler in cricket history?", options: ["Shoaib Akhtar", "Brett Lee", "Shaun Tait", "Mitchell Starc"], answer: "Shoaib Akhtar" },
    { question: "Which player has the highest batting average in Test cricket?", options: ["Don Bradman", "Steve Smith", "Kane Williamson", "Jacques Kallis"], answer: "Don Bradman" },
    { question: "Who is the captain of the Indian cricket team in 2023?", options: ["Rohit Sharma", "Virat Kohli", "KL Rahul", "Hardik Pandya"], answer: "Rohit Sharma" },
    { question: "Which bowler has the best bowling figures in ODI cricket?", options: ["Chaminda Vaas", "Muttiah Muralitharan", "Glenn McGrath", "Anil Kumble"], answer: "Chaminda Vaas" },
    { question: "Which country is known as the Black Caps in cricket?", options: ["New Zealand", "South Africa", "England", "West Indies"], answer: "New Zealand" },
    { question: "Who is the highest run-scorer in T20 internationals?", options: ["Virat Kohli", "Rohit Sharma", "Babar Azam", "Chris Gayle"], answer: "Virat Kohli" },
    { question: "Which cricket ground is known as the 'Home of Cricket'?", options: ["Lord's", "MCG", "Eden Gardens", "The Oval"], answer: "Lord's" }
];




const original_answer={};

function random(){
    const size=5;
    const qset=new Set();
    while(qset.size!=size){
        qset.add(questionBank[Math.floor(Math.random()*20)]);
    }

    return [...qset];

}
const qset=random();
const form=document.querySelector("form");

qset.forEach((obj,index)=>{

const qdiv=document.createElement("div");
qdiv.className="question";
const para=document.createElement("p");
para.textContent=`q${index+1} ${obj['question']}`;
qdiv.appendChild(para);

original_answer[`q${index+1}`]=obj['answer'];

obj['options'].forEach((value)=>{
    const label=document.createElement("label");
    const input=document.createElement("input");
    input.type="radio";
    input.name=`q${index+1}`;
    input.value=value;

    qdiv.appendChild(input);
    qdiv.appendChild(label);
    qdiv.appendChild(document.createTextNode(value));
    qdiv.appendChild(document.createElement("br"));

})
form.appendChild(qdiv);
})

const button=document.createElement("button");
button.textContent="Submit";
form.appendChild(button);

let submitted=false;
function result(){
    const data=new FormData(form);
    let answer=0;
    for(let value of data.entries()){
        if(value[1]==original_answer[value[0]]){
            answer++;
        }
    }
    const element=document.createElement("div");
    element.className="result";
    form.remove();
    element.textContent=`You Scored ${answer} Out Of 5`;
    document.querySelector('h1').innerText='RESULT';
    const result=document.getElementsByClassName("container");
    result[0].append(element);
}

const element=document.createElement("div");
element.setAttribute("id","timer");
document.body.appendChild(element);
let  end_time=20;

form.addEventListener('submit',(event)=>{
    event.preventDefault();
    if(!submitted){
        submitted=true;
        result();
        element.remove();
    }
    
})

function fun(){
    element.textContent=`Time Left ${end_time}`;
    end_time--;
    if(end_time<0 && !submitted){
       clearInterval(timer);
       submitted=true;
       element.remove();
       result();
    }
}
fun();
const timer=setInterval(fun,1000);