
// login code
const loginButton = document.getElementById('loginBtn');
const loginSection = document.getElementById('login-section');
const learnSection = document.getElementById('learnSection');
const navbarSection = document.getElementById('navbarSection');
const logOutBtn = document.getElementById('logout-btn');

if(logOutBtn){
    logOutBtn.addEventListener('click', (e)=>{
        loginSection.classList.remove('hidden');
        learnSection.classList.add('hidden');
        navbarSection.classList.add('hidden');
    })
}

if(loginButton){
    loginButton.addEventListener('click', (e)=>{
        e.preventDefault();
        const userName = document.getElementById('userName').value ;
        const userPass = document.getElementById('userPass').value.trim();

        if(userName && userPass=='123456'){
            loginSection.classList.add('hidden');
            learnSection.classList.remove('hidden');
            navbarSection.classList.remove('hidden');
            // alert('Login successfully');
        }

        else{
            alert('Wrong Credentials, Try again');
        }
    })
}

const loadLevels = () =>{
    const url = 'https://openapi.programming-hero.com/api/levels/all';
    fetch(url)
    .then(res => res.json())
    .then(data => displayLevels(data?.data));
}

const displayLevels = (levels)=>{
    const lessonBtnContainer = document.getElementById('lesson-btn-container');

    for(level of levels){
        const newDiv = document.createElement('div');
        newDiv.innerHTML = `
            <button id="lesson-${level?.level_no}" onclick={loadLessonsById(${level?.level_no})} class="btn btn-md text-[16px] font-bold flex items-center justify-center gap-2 text-[#422AD5] border border-[#422AD5] hover:bg-[#422AD5] hover:text-white">
            <i class="fa-solid fa-book-open"></i>
            Lesson- ${level?.level_no}
            </button>
        `
        lessonBtnContainer.appendChild(newDiv);
    }
}


const loadLessonsById = (id)=>{
    const url = `https://openapi.programming-hero.com/api/level/${id}`;
    fetch(url)
    .then(res => res.json())
    .then(data => {
        removeActiveClass();
        document.getElementById(`lesson-${id}`).classList.add('active');
        displayLessonsById(data?.data)
    })
}

const displayLessonsById = (lessons)=>{
    const lessonContainer = document.getElementById('lesson-container');
    lessonContainer.innerHTML = '';

    if(lessons?.length === 0){
        const newDiv = document.createElement('div');
        newDiv.classList.add('col-span-full','text-center','py-10','flex','flex-col','items-center');
        newDiv.innerHTML = `
        <img class="text-center" src="./assets/alert-error.png" alt="No lesson alert">
        <h3 class="text-sm py-4">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</h3>
        <h1 class="font-medium text-4xl">নেক্সট Lesson এ যান</h1>
        `
        lessonContainer.appendChild(newDiv);
        return;
    }
    for(lesson of lessons){
        const newDiv = document.createElement('div');
        newDiv.innerHTML = `
                <div class="bg-base-100 shadow-sm p-10 rounded-xl">
                    <div class="items-center text-center space-y-3">
                        <h2 class="text-3xl font-bold">${lesson?.word}</h2>
                        <p>Meaning / pronunciation</p>
                        <p class="text-xl">${lesson?.meaning} / ${lesson?.pronunciation}</p>
                        <div class="flex w-full items-center justify-between mt-10">
                        <button onclick={loadWordsDetails(${lesson?.id})} class="btn "><i class="fa-solid fa-circle-info"></i></button>
                        <button onclick={pronounceWord('${lesson?.word}')} class="btn "><i class="fa-solid fa-volume-high"></i></button>
                        </div>
                    </div>
                </div>
        `
        lessonContainer.appendChild(newDiv);
    }

}


const loadWordsDetails = (id) =>{
    const url = `https://openapi.programming-hero.com/api/word/${id}`
    fetch(url)
    .then(res => res.json())
    .then(data => displayWordsDetails(data?.data))
}

const displayWordsDetails = (data)=>{
    document.getElementById('wordDetails').showModal();
    document.getElementById('content-container').innerHTML = `
        <div class="p-3 border border-red-300 rounded-md space-y-3 mb-10">
            <div>
                <h2 class="text-3xl font-bold">${data?.word} (<i class="fa-solid fa-microphone"></i> : ${data?.pronunciation})</h2>

                <h3 class="text-2xl mt-5 mb-2 font-bold">Meaning:</h3>
                <p class="text-xl">${data?.meaning}</p>

                <h3 class="text-2xl mt-5 mb-2 font-bold">Example:</h3>
                <p class="text-xl">${data?.sentence}</p>

                <h3 class="text-2xl mt-5 mb-2 font-bold">সমার্থক শব্দ গুলো
:</h3>
                ${
                    data?.synonyms?.length
                        ? data.synonyms.map(syn=>`<span class="text-xl">${syn}</span>`).join(' | ')
                        :''
                }
            </div>
        </div>
    `
}

const pronounceWord = (word) => {
    const synth = window.speechSynthesis;
    const voices = synth.getVoices();
    console.log(voices);

    const utterance = new SpeechSynthesisUtterance(word);
    utterance.voice = voices.find(v => v.lang === 'en-GB');

    synth.speak(utterance);
};

const removeActiveClass = ()=>{
    const activeElements = document.getElementsByClassName('active');
    for(activeElement of activeElements){
        activeElement.classList.remove('active');
    }
}

const loadAllwords = ()=>{
    fetch('https://openapi.programming-hero.com/api/words/all')
    .then(res => res.json())
    .then(data => displayLessonsById(data?.data))
}

loadAllwords();

loadLevels();