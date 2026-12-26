// =====================================
// كلمة السر
// =====================================

function checkPassword() {

    const password = document.getElementById("password").value;

    if (password === "6667") {

        document.getElementById("loginScreen").classList.add("hidden");

        document.getElementById("introScreen").classList.remove("hidden");

    } else {

        document.getElementById("errorMessage").textContent =
            "الكلمة مش صح، حاولي تاني ❤️";

    }

}


// =====================================
// الرسائل العشرة
// =====================================

const starMessages = [

    // النجمة الأولى
    "و دي نجمة اول مره اتكلمنا فيها احلي و أسعد صدفه في حياتي يوم ما عرفنا بعض",

    // النجمة الثانية
    "و دي نجمة اول شعور حب حسيت بيه من نحيتك كانت كاني عمري ما حبيت في حياتي وانا فعلا عمري ما حبيت حد غيرك يا حياتي",

    // النجمة الثالثة
    "و دي نجمة لما بدأنا نتكلم مع بعض و ناخد علي بعض اكتر صحيح مكانوش كتير بس الثانية معاكي كانت بتخليني اسعد واحد في الدنيا",

    // النجمة الرابعة
    "و دي نجمة احسن خطوة اخدتها اني اعترفلك اني بحبك و دا احسن قرار اخدته في حياتي",

    // النجمة الخامسة
    "و دي بقا نجمة مميزة لأن ساعتها كنا خلاص بقينا مع بعض يوم 27/7 ومن اليوم دا حياتي نورت باحسن و اجمل و احن واحدة في الدنيا نوري أنيست روحي و حبيبة قلبي",

    // النجمة السادسة
    "و دي نجمة بتنور بحبنا اللي بيزيد كل يوم عن التاني و أننا عمرنا ما نتخلي عن بعض",

    // النجمة السابعة
    "و دي نجمة ضحكتك اللي معاها مش انتي بس اللي بتضحكي قلبي كمان بيضحك معاها و مش قادر اوصفلك قد ايه بحبها",

    // النجمة الثامنة
    "ودي نجمة عيونك اللي حلاوة الدنيا فيها فعلا انا لما ببص في عيونك بسرح و بنسي الدنيا فيها",

    // النجمة التاسعة
    "و دي نجمة بتنور بفرحتك و انك تكوني مبسوطه و فعلا بحاول اعمل كل حاجه علشان دايما اشوفك مبسوطه يا حياتي",

    // النجمة العاشرة
    "و دي نجمة بتنور باني بحمد ربنا عليكي كل يوم لانك فعلا نعمة من عند ربنا انا اخدت حلاوة الدنيا كلها فيكي و إن شاء الله نكون مع بعض لآخر العمر"

];


// =====================================
// أماكن النجوم قبل تجميع القلب
// =====================================

const starPositions = [
    { x: 15, y: 20 },
    { x: 45, y: 12 },
    { x: 78, y: 22 },
    { x: 25, y: 48 },
    { x: 65, y: 45 },
    { x: 85, y: 65 },
    { x: 12, y: 78 },
    { x: 43, y: 85 },
    { x: 70, y: 82 },
    { x: 50, y: 55 }
];


let visitedStars = new Set();

let currentStar = null;
let currentIndex = null;

let heartStarted = false;
let starsCreated = false;


// =====================================
// إظهار النجوم
// =====================================

function showStars() {

    document.getElementById("introScreen").classList.add("hidden");

    document.getElementById("skyScreen").classList.remove("hidden");

    if (starsCreated) {
        return;
    }

    starsCreated = true;

    const container = document.getElementById("starsContainer");

    starPositions.forEach((position, index) => {

        const star = document.createElement("div");

        star.className = "star";

        star.style.left = position.x + "%";
        star.style.top = position.y + "%";

        const symbol = document.createElement("span");

        symbol.className = "star-symbol";
        symbol.textContent = "⭐";

        const number = document.createElement("span");

        number.className = "star-number";
        number.textContent = index + 1;

        star.appendChild(symbol);
        star.appendChild(number);

        star.addEventListener("click", function () {

            openMessage(star, index);

        });

        container.appendChild(star);

    });

}


// =====================================
// فتح رسالة النجمة
// =====================================

function openMessage(star, index) {

    if (visitedStars.has(index) || heartStarted) {
        return;
    }

    currentStar = star;
    currentIndex = index;

    document.getElementById("messageContent").textContent =
        starMessages[index];

    document.getElementById("messageOverlay").classList.remove("hidden");

}


// =====================================
// إغلاق الرسالة
// =====================================

function closeMessage() {

    document.getElementById("messageOverlay").classList.add("hidden");

    if (currentStar !== null) {

        visitedStars.add(currentIndex);

        currentStar.classList.add("visited");

        currentStar.style.cursor = "default";

    }

    document.getElementById("counter").textContent =
        visitedStars.size + " / 10";

    currentStar = null;
    currentIndex = null;


    // بعد فتح النجوم العشرة يبدأ تجميع القلب

    if (visitedStars.size === 10 && !heartStarted) {

        heartStarted = true;

        setTimeout(assembleHeart, 700);

    }

}


// =====================================
// تجميع النجوم ورسم القلب
// =====================================

function assembleHeart() {

    const container = document.getElementById("starsContainer");

    const heartPath = document.getElementById("heartPath");

    const stars = [...container.querySelectorAll(".star")];

    const totalLength = heartPath.getTotalLength();


    // تحريك كل نجمة لمكانها على مسار القلب

    stars.forEach((star, index) => {

        const distance = (totalLength * index) / stars.length;

        const point = heartPath.getPointAtLength(distance);

        star.style.animation = "none";

        star.style.left = point.x + "%";
        star.style.top = point.y + "%";

        star.style.cursor = "default";

        star.style.transitionDelay = (index * 0.12) + "s";

    });


    // رسم الخط بعد وصول النجوم

    setTimeout(() => {

        document.getElementById("connectingSvg").classList.add("draw");

    }, 2800);


    // تحويل القلب كله للأحمر

    setTimeout(() => {

        container.classList.add("heart-red");

    }, 5700);


    // الانتقال داخل القلب

    setTimeout(enterHeart, 8500);

}


// =====================================
// الانتقال داخل القلب
// =====================================

function enterHeart() {

    const container = document.getElementById("starsContainer");

    const moon = document.getElementById("fullMoon");

    container.classList.add("zoom-heart");


    // إظهار القمر بعد الانتقال

    setTimeout(() => {

        container.classList.add("hidden");

        moon.classList.remove("hidden");

        setTimeout(() => {

            moon.classList.add("show");

        }, 100);

    }, 1500);


    // إظهار رسالة القمر بعد ظهوره

    setTimeout(() => {

        showFinalMessage();

    }, 3900);

}


// =====================================
// إظهار الرسالة تحت القمر
// =====================================

function showFinalMessage() {

    const finalContent = document.getElementById("finalContent");

    finalContent.classList.remove("hidden");

    // السماح بالتمرير لقراءة الرسالة كاملة

    document.body.style.overflow = "hidden";

    document.getElementById("skyScreen").scrollTo({
        top: document.getElementById("skyScreen").scrollHeight,
        behavior: "smooth"
    });

}


// =====================================
// زر Enter في كلمة السر
// =====================================

document.getElementById("password").addEventListener("keydown", function (event) {

    if (event.key === "Enter") {

        checkPassword();

    }

});