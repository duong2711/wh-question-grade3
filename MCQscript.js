// MCQscript.js - Phiên bản Tết (Có xem lại chi tiết bài làm)

// 🚨 CẤU HÌNH FIREBASE (Config chuẩn của bạn) 🚨
const firebaseConfig = {
  apiKey: "AIzaSyA0Zpsobh9D4tciogJgZ_lAmA7-X42Hpsg",
  authDomain: "grade3-u1-to-u4.firebaseapp.com",
  projectId: "grade3-u1-to-u4",
  storageBucket: "grade3-u1-to-u4.firebasestorage.app",
  messagingSenderId: "540984537868",
  appId: "1:540984537868:web:7986cbfa22aeae9da9cf29",
  measurementId: "G-FQYMMG7NYF"
};

if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}
const db = firebase.firestore();

// 🚨 NGÂN HÀNG CÂU HỎI (20 Câu ngẫu nhiên) 🚨
// 🚨 NGÂN HÀNG CÂU HỎI WH-QUESTIONS (LỚP 3 - UNIT 1-4) 🚨
const fullQuizData = [
    // UNIT 1: SELF & FRIENDS
    { id: "wh_1", tag: "Wh-question", q: "______ is your name? - My name is Alfie.", options: {A: "What", B: "Who", C: "How"}, correct: "A", explain: "Hỏi tên dùng 'What'." },
    { id: "wh_2", tag: "Wh-question", q: "______ are you? - I'm fine, thank you.", options: {A: "What", B: "Where", C: "How"}, correct: "C", explain: "Hỏi sức khỏe dùng 'How'." },
    { id: "wh_3", tag: "Wh-question", q: "______ do you spell your name? - L-I-N-D-A.", options: {A: "What", B: "How", C: "Who"}, correct: "B", explain: "Hỏi cách đánh vần dùng 'How'." },
    { id: "wh_4", tag: "Wh-question", q: "______ are you from? - I'm from Vietnam.", options: {A: "Where", B: "What", C: "Who"}, correct: "A", explain: "Hỏi quê quán dùng 'Where'." },
    { id: "wh_5", tag: "Wh-question", q: "______ is he from? - He's from Japan.", options: {A: "Who", B: "Where", C: "How"}, correct: "B", explain: "Hỏi nơi chốn dùng 'Where'." },

    // UNIT 2: FAMILY
    { id: "wh_6", tag: "Wh-question", q: "______ is that man? - He is my father.", options: {A: "What", B: "Where", C: "Who"}, correct: "C", explain: "Hỏi người (nam) dùng 'Who'." },
    { id: "wh_7", tag: "Wh-question", q: "______ is she? - She is my sister.", options: {A: "Who", B: "What", C: "How"}, correct: "A", explain: "Hỏi người (nữ) dùng 'Who'." },
    { id: "wh_8", tag: "Wh-question", q: "______ old are you? - I'm eight years old.", options: {A: "What", B: "How", C: "Where"}, correct: "B", explain: "Hỏi tuổi dùng cấu trúc 'How old'." },
    { id: "wh_9", tag: "Wh-question", q: "______ is his name? - His name is Ben.", options: {A: "What", B: "Who", C: "How"}, correct: "A", explain: "Hỏi tên của anh ấy dùng 'What'." },
    { id: "wh_10", tag: "Wh-question", q: "______ is your mother doing? - She's cooking.", options: {A: "Where", B: "Who", C: "What"}, correct: "C", explain: "Hỏi hành động dùng 'What...doing'." },

    // UNIT 3: SCHOOL & SUBJECTS
    { id: "wh_11", tag: "Wh-question", q: "______ do you have English? - I have it on Mondays.", options: {A: "When", B: "What", C: "Where"}, correct: "A", explain: "Hỏi thời gian dùng 'When'." },
    { id: "wh_12", tag: "Wh-question", q: "______ is your favorite color? - It's red.", options: {A: "Who", B: "What", C: "Where"}, correct: "B", explain: "Hỏi vật/màu sắc ưa thích dùng 'What'." },
    { id: "wh_13", tag: "Wh-question", q: "______ subjects do you like? - I like Math and Art.", options: {A: "How", B: "What", C: "When"}, correct: "B", explain: "Hỏi môn học dùng 'What subjects'." },
    { id: "wh_14", tag: "Wh-question", q: "______ is your classroom? - It's on the second floor.", options: {A: "Where", B: "What", C: "Who"}, correct: "A", explain: "Hỏi địa điểm lớp học dùng 'Where'." },
    { id: "wh_15", tag: "Wh-question", q: "______ do you spell 'Book'? - B-O-O-K.", options: {A: "What", B: "How", C: "Who"}, correct: "B", explain: "Hỏi cách thức dùng 'How'." },

    // UNIT 4: HOME
    { id: "wh_16", tag: "Wh-question", q: "______ is the ball? - It's under the table.", options: {A: "What", B: "Who", C: "Where"}, correct: "C", explain: "Hỏi vị trí vật dụng dùng 'Where'." },
    { id: "wh_17", tag: "Wh-question", q: "______ are you doing? - I'm cleaning my room.", options: {A: "What", B: "Where", C: "When"}, correct: "A", explain: "Hỏi đang làm gì dùng 'What'." },
    { id: "wh_18", tag: "Wh-question", q: "______ is Dad? - He's in the living room.", options: {A: "Who", B: "Where", C: "What"}, correct: "B", explain: "Hỏi vị trí người dùng 'Where'." },
    { id: "wh_19", tag: "Wh-question", q: "______ do you live? - I live in Hanoi.", options: {A: "What", B: "Where", C: "How"}, correct: "B", explain: "Hỏi nơi sinh sống dùng 'Where'." },
    { id: "wh_20", tag: "Wh-question", q: "______ is in the box? - A small cat.", options: {A: "What", B: "Who", C: "Where"}, correct: "A", explain: "Hỏi cái gì bên trong dùng 'What'." }
];

// Hàm lấy ngẫu nhiên câu hỏi
function getRandomSubarray(arr, size) {
    var shuffled = arr.slice(0), i = arr.length, temp, index;
    while (i--) {
        index = Math.floor(Math.random() * i);
        temp = shuffled[i];
        shuffled[i] = shuffled[index];
        shuffled[index] = temp;
    }
    return shuffled.slice(0, size);
}

const selectedQuestions = getRandomSubarray(fullQuizData, 20);

// --- TẠO GIAO DIỆN CÂU HỎI ---
const quizForm = document.getElementById('quizForm');
if (quizForm) {
    selectedQuestions.forEach((item, index) => {
        const qDiv = document.createElement('div');
        qDiv.className = 'question';
        qDiv.id = item.id;

        const pTag = document.createElement('p');
        pTag.innerText = `Câu ${index + 1}: ${item.q}`;
        qDiv.appendChild(pTag);

        for (const [key, val] of Object.entries(item.options)) {
            const optionDiv = document.createElement('div');
            optionDiv.className = 'option';
            const label = document.createElement('label');
            label.dataset.value = key;
            const radio = document.createElement('input');
            radio.type = 'radio';
            radio.name = item.id;
            radio.value = key;
            
            label.appendChild(radio);
            label.appendChild(document.createTextNode(` ${key}. ${val}`));
            optionDiv.appendChild(label);
            qDiv.appendChild(optionDiv);
        }
        quizForm.appendChild(qDiv);
    });
}

// --- XỬ LÝ NHẠC TẾT ---
let isPlaying = false;
const audio = document.getElementById("tetAudio");
const musicBtn = document.querySelector(".music-control");
const musicIcon = document.getElementById("musicIcon");
const musicText = document.getElementById("musicText");

if(audio) audio.volume = 0.5;

function toggleMusic() {
    if (!audio) return;
    if (isPlaying) {
        audio.pause();
        musicIcon.innerText = "🔇";
        musicText.innerText = "Bật Nhạc";
        if(musicBtn) musicBtn.classList.remove("music-playing");
    } else {
        audio.play().then(() => {
            musicIcon.innerText = "💿";
            musicText.innerText = "Đang Phát";
            if(musicBtn) musicBtn.classList.add("music-playing");
        }).catch(error => alert("Lỗi nhạc."));
    }
    isPlaying = !isPlaying;
}

// 🚨 LOGIC MỚI: NỘP BÀI & LƯU CHI TIẾT 🚨
function submitQuiz() {
    let score = 0;
    const total = selectedQuestions.length;
    let wrongTopics = new Set();
    
    // Mảng lưu chi tiết từng câu để lưu vào Firebase
    let detailHistory = [];

    const submitBtn = document.getElementById('submitBtn');
    submitBtn.disabled = true;
    submitBtn.innerText = "Đã Nộp Bài - Chúc Mừng Năm Mới! 🧧";
    submitBtn.style.backgroundColor = "#555";

    selectedQuestions.forEach(item => {
        const selectedOption = document.querySelector(`input[name="${item.id}"]:checked`);
        const qContainer = document.getElementById(item.id);
        
        let userAnswer = selectedOption ? selectedOption.value : "Bỏ trống";
        let isCorrect = userAnswer === item.correct;

        // Lưu thông tin chi tiết
        detailHistory.push({
            question: item.q,
            userAnswer: userAnswer,
            correctAnswer: item.correct,
            explanation: item.explain,
            isCorrect: isCorrect
        });

        if (isCorrect) {
            score++;
            if (selectedOption) selectedOption.parentElement.classList.add('correct-answer');
        } else {
            if (selectedOption) selectedOption.parentElement.classList.add('wrong-answer');
            wrongTopics.add(item.tag);
            
            const correctLabel = qContainer.querySelector(`label[data-value="${item.correct}"]`);
            if (correctLabel) correctLabel.classList.add('correct-answer');
            
            const explainDiv = document.createElement('div');
            explainDiv.style.marginTop = '10px';
            explainDiv.style.color = '#d32f2f';
            explainDiv.style.fontStyle = 'italic';
            explainDiv.innerHTML = `💡 ${item.explain}`;
            qContainer.appendChild(explainDiv);
        }
        
        qContainer.querySelectorAll('input').forEach(r => r.disabled = true);
    });

    // Hiện kết quả
    const resultDiv = document.getElementById('result');
    resultDiv.style.display = 'block';
    let message = score >= total * 0.8 ? "Tuyệt vời! Nhận lì xì thôi! 🧧" : "Cố gắng hơn nhé! 💪";
    let improveHtml = wrongTopics.size > 0 ? `<br><strong>Cần ôn lại:</strong> ${Array.from(wrongTopics).join(", ")}` : "";

    resultDiv.innerHTML = `<h3>Kết quả: ${score}/${total}</h3><p>${message}</p>${improveHtml}`;

    // Lưu vào Firebase kèm chi tiết
    saveToFirebase(score, total, detailHistory);
}

// 🚨 LƯU DATA VÀO FIREBASE (KÈM CHI TIẾT) 🚨
function saveToFirebase(score, total, details) {
    if (typeof db === 'undefined') return;

    let nameInput = document.getElementById("studentName");
    let name = (nameInput && nameInput.value.trim() !== "") ? nameInput.value : "Bạn Giấu Tên";

    db.collection("exam_history").add({
        name: name,
        score: score,
        total: total,
        topic: "Tet_Grade3_Final",
        timestamp: firebase.firestore.FieldValue.serverTimestamp(),
        details: details // Lưu mảng chi tiết bài làm vào đây
    })
    .then(() => {
        console.log("Lưu thành công!");
        loadHistory();
    })
    .catch((error) => console.error("Lỗi lưu:", error));
}

// Biến toàn cục lưu dữ liệu lịch sử để hiển thị popup
let globalHistoryData = [];

// 🚨 TẢI LỊCH SỬ & TẠO NÚT XEM CHI TIẾT 🚨
function loadHistory() {
    const historyList = document.getElementById('history-list');
    historyList.innerHTML = "⏳ Đang tải...";

    if (typeof db === 'undefined') return;

    db.collection("exam_history")
        .limit(50)
        .get()
        .then((querySnapshot) => {
            let exams = [];
            querySnapshot.forEach((doc) => {
                exams.push(doc.data());
            });

            exams = exams.filter(item => item.topic === "Tet_Grade3_Final");
            exams.sort((a, b) => {
                let tA = a.timestamp ? a.timestamp.seconds : 0;
                let tB = b.timestamp ? b.timestamp.seconds : 0;
                return tB - tA;
            });
            exams = exams.slice(0, 10);
            
            // Lưu vào biến toàn cục để dùng cho Popup
            globalHistoryData = exams;

            let html = '<ul style="list-style: none; padding: 0;">';
            if (exams.length === 0) {
                html += '<li style="padding:10px;">Chưa có bài làm nào.</li>';
            } else {
                exams.forEach((data, index) => {
                    let timeString = "---";
                    if (data.timestamp) {
                        const date = data.timestamp.toDate();
                        timeString = `${date.getHours()}:${String(date.getMinutes()).padStart(2,'0')} - ${date.getDate()}/${date.getMonth()+1}`;
                    }
                    
                    const isMax = data.score === data.total;
                    const icon = isMax ? '🏆' : '📝';
                    
                    // Thêm nút "Xem lại"
                    // index chính là vị trí trong mảng globalHistoryData
                    html += `
                    <li style="border-bottom: 1px dashed #ef9a9a; padding: 8px 0; display: flex; justify-content: space-between; align-items: center;">
                        <div>
                            <span>${icon} <strong>${data.name}</strong></span><br>
                            <small style="color:#777;">${timeString}</small>
                        </div>
                        <div style="text-align: right;">
                            <span style="font-weight: bold; font-size: 1.1em; color: ${isMax ? '#d32f2f' : '#333'}">${data.score}/${data.total}</span><br>
                            <button class="btn-view-detail" onclick="viewHistoryDetail(${index})">Xem lại</button>
                        </div>
                    </li>`;
                });
            }
            html += '</ul>';
            historyList.innerHTML = html;
        })
        .catch((error) => {
            console.error("Lỗi:", error);
            historyList.innerHTML = "Lỗi tải dữ liệu.";
        });
}

// 🚨 HÀM HIỆN POPUP CHI TIẾT 🚨
function viewHistoryDetail(index) {
    const data = globalHistoryData[index];
    if (!data || !data.details) {
        alert("Bài làm này chưa lưu chi tiết (Do là dữ liệu cũ). Hãy làm bài mới để xem nhé!");
        return;
    }

    const modal = document.getElementById("historyModal");
    const modalBody = document.getElementById("modalBody");
    
    // Tạo bảng chi tiết
    let html = `
        <p><strong>Người làm:</strong> ${data.name}</p>
        <p><strong>Điểm số:</strong> ${data.score}/${data.total}</p>
        <table class="detail-table">
            <thead>
                <tr>
                    <th>Câu hỏi</th>
                    <th>Bạn chọn</th>
                    <th>Đáp án đúng</th>
                    <th>Sửa</th>
                </tr>
            </thead>
            <tbody>
    `;

    data.details.forEach(item => {
        // Chỉ hiện những câu sai hoặc hiện tất cả (ở đây mình hiện tất cả nhưng tô màu câu sai)
        const rowClass = item.isCorrect ? 'row-correct' : 'row-wrong';
        const icon = item.isCorrect ? '✅' : '❌';
        
        html += `
            <tr class="${rowClass}">
                <td width="40%">${item.question}</td>
                <td>${item.userAnswer} ${icon}</td>
                <td>${item.correctAnswer}</td>
                <td>${item.isCorrect ? '<span style="color:green">Làm tốt lắm!</span>' : '<span style="color:#d32f2f">' + item.explanation + '</span>'}</td>
            </tr>
        `;
    });

    html += `</tbody></table>`;
    modalBody.innerHTML = html;
    modal.style.display = "block";
}

// Đóng modal
function closeModal() {
    document.getElementById("historyModal").style.display = "none";
}

// Đóng khi click ra ngoài
window.onclick = function(event) {
    const modal = document.getElementById("historyModal");
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

// Chạy khởi tạo
loadHistory();