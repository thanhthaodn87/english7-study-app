// Add verified source material here. Empty arrays are intentional; do not replace with invented questions.
const titles=['Hobbies','Healthy Living','Community Service','Music and Arts','Food and Drink','A Visit to a School','Traffic','Films','Festivals Around the World','Energy Sources','Travelling in the Future','English-speaking Countries'];
export const units=titles.map((title,i)=>({id:i+1,title,semester:i<6?1:2,vocabulary:[],grammar:[],communication:[],pronunciation:[],writing:[],reading:[]}));
export const tests=[1,2,3,4].map(id=>({id,title:`Test Yourself ${id}`,range:id===1?'Units 1–3':id===2?'Units 4–6':id===3?'Units 7–9':'Units 10–12',exercises:[]}));
// MCQ: {id,prompt,options,answerIndex,explanation}; writing: {id,prompt,suggestedAnswer}
// vocab: {id,word,ipa,partOfSpeech,meaning,example,audio}
