// Dữ liệu mẫu: cần kiểm chứng và bổ sung nguồn thư mục trước khi phát hành chính thức.
const books = [
 {title:"Lược sử nước Việt bằng tranh",author:"Thông tin thư mục cần bổ sung",category:"history",label:"Lịch sử",cover:"LƯỢC SỬ<br>NƯỚC VIỆT",tone:""},
 {title:"Những trang sử hào hùng",author:"Tuyển chọn tư liệu tham khảo",category:"history",label:"Lịch sử",cover:"TRANG SỬ<br>HÀO HÙNG",tone:"gold"},
 {title:"Danh nhân Việt Nam",author:"Thông tin thư mục cần bổ sung",category:"biography",label:"Danh nhân",cover:"DANH NHÂN<br>VIỆT NAM",tone:"green"},
 {title:"Truyện kể về các anh hùng",author:"Tuyển chọn truyện kể",category:"literature",label:"Văn học",cover:"CHUYỆN KỂ<br>ANH HÙNG",tone:""}
];
const heroes = [
 {name:"Hai Bà Trưng",period:"early",era:"Đầu Công nguyên",initial:"二",summary:"Trưng Trắc và Trưng Nhị lãnh đạo cuộc khởi nghĩa chống ách đô hộ Đông Hán, giành quyền tự chủ trong một thời gian.",detail:"Cuộc khởi nghĩa Hai Bà Trưng bùng nổ năm 40. Hai Bà là biểu tượng tiêu biểu của tinh thần yêu nước và ý chí đấu tranh của phụ nữ Việt Nam."},
 {name:"Ngô Quyền",period:"medieval",era:"Thế kỷ X",initial:"吳",summary:"Lãnh đạo chiến thắng Bạch Đằng năm 938, mở ra bước ngoặt quan trọng trong lịch sử độc lập dân tộc.",detail:"Năm 938, Ngô Quyền chỉ huy quân dân đánh bại quân Nam Hán trên sông Bạch Đằng. Năm 939, ông xưng vương và đóng đô ở Cổ Loa."},
 {name:"Trần Hưng Đạo",period:"medieval",era:"Thế kỷ XIII",initial:"陳",summary:"Danh tướng nhà Trần, có vai trò lớn trong các cuộc kháng chiến chống quân Nguyên – Mông.",detail:"Trần Quốc Tuấn, tức Hưng Đạo Đại Vương, là nhà quân sự kiệt xuất thời Trần. Ông gắn với Hịch tướng sĩ và chiến thắng Bạch Đằng năm 1288."},
 {name:"Nguyễn Trãi",period:"medieval",era:"Thế kỷ XV",initial:"阮",summary:"Nhà chính trị, nhà quân sự, nhà văn hóa; tác giả Bình Ngô đại cáo.",detail:"Nguyễn Trãi có đóng góp quan trọng trong khởi nghĩa Lam Sơn. Bình Ngô đại cáo (1428) là áng văn chính luận tiêu biểu, khẳng định nền độc lập Đại Việt."},
 {name:"Quang Trung",period:"medieval",era:"Thế kỷ XVIII",initial:"光",summary:"Hoàng đế, lãnh đạo phong trào Tây Sơn và chiến thắng quân Thanh mùa xuân Kỷ Dậu 1789.",detail:"Quang Trung – Nguyễn Huệ là lãnh tụ phong trào Tây Sơn. Chiến thắng Ngọc Hồi – Đống Đa năm 1789 là dấu mốc nổi bật trong lịch sử chống ngoại xâm."},
 {name:"Võ Thị Sáu",period:"modern",era:"Thế kỷ XX",initial:"武",summary:"Nữ chiến sĩ cách mạng, biểu tượng của lòng dũng cảm và tinh thần kiên trung.",detail:"Võ Thị Sáu tham gia hoạt động cách mạng khi còn trẻ. Câu chuyện về chị thường được nhắc đến như tấm gương về lòng yêu nước và sự kiên cường."},
 {name:"Võ Nguyên Giáp",period:"modern",era:"Thế kỷ XX",initial:"武",summary:"Đại tướng, Tổng Tư lệnh đầu tiên của Quân đội nhân dân Việt Nam.",detail:"Đại tướng Võ Nguyên Giáp có vai trò quan trọng trong lịch sử quân sự Việt Nam hiện đại, đặc biệt gắn với chiến dịch Điện Biên Phủ năm 1954."},
 {name:"Nguyễn Thị Định",period:"modern",era:"Thế kỷ XX",initial:"阮",summary:"Nữ tướng, nhà hoạt động cách mạng, có nhiều đóng góp trong phong trào đấu tranh ở miền Nam.",detail:"Nguyễn Thị Định là nữ tướng đầu tiên của Quân đội nhân dân Việt Nam, gắn với phong trào Đồng Khởi và hoạt động cách mạng ở miền Nam."}
];
const events = [
 ["2879 TCN (theo truyền thuyết)","Thời đại Hùng Vương","Mốc mở đầu thời đại Hùng Vương theo truyền thống lịch sử; cần phân biệt tư liệu truyền thuyết và khảo cổ."],
 ["Năm 40","Khởi nghĩa Hai Bà Trưng","Cuộc khởi nghĩa chống chính quyền đô hộ Đông Hán."],
 ["Năm 938","Chiến thắng Bạch Đằng","Ngô Quyền đánh bại quân Nam Hán, tạo bước ngoặt giành quyền tự chủ."],
 ["Năm 1288","Chiến thắng Bạch Đằng","Quân dân nhà Trần chiến thắng quân Nguyên trong trận Bạch Đằng."],
 ["Năm 1428","Bình Ngô đại cáo","Nguyễn Trãi thừa lệnh Lê Lợi công bố áng văn tuyên cáo thắng lợi."],
 ["Năm 1789","Chiến thắng Ngọc Hồi – Đống Đa","Quang Trung đại phá quân Thanh."]
];
const questions = [
 {q:"Ai lãnh đạo chiến thắng Bạch Đằng năm 938?",a:["Trần Hưng Đạo","Ngô Quyền","Lê Lợi","Quang Trung"],correct:1,why:"Ngô Quyền lãnh đạo chiến thắng Bạch Đằng năm 938."},
 {q:"Tác giả của Bình Ngô đại cáo là ai?",a:["Nguyễn Trãi","Nguyễn Du","Lê Thánh Tông","Chu Văn An"],correct:0,why:"Nguyễn Trãi là tác giả Bình Ngô đại cáo, công bố năm 1428."},
 {q:"Chiến thắng Ngọc Hồi – Đống Đa gắn với vị hoàng đế nào?",a:["Gia Long","Lê Lợi","Quang Trung","Đinh Tiên Hoàng"],correct:2,why:"Chiến thắng mùa xuân năm 1789 gắn với Hoàng đế Quang Trung – Nguyễn Huệ."}
];

const bookGrid=document.getElementById("bookGrid");
function renderBooks(){
 const q=document.getElementById("bookSearch").value.toLocaleLowerCase("vi");
 const cat=document.getElementById("bookCategory").value;
 const data=books.filter(b=>(cat==="all"||b.category===cat)&&(`${b.title} ${b.author} ${b.label}`).toLocaleLowerCase("vi").includes(q));
 bookGrid.innerHTML=data.length?data.map((b,i)=>`<article class="book-card"><div class="book-cover ${b.tone}">${b.cover}</div><div class="book-info"><span class="tag">${b.label}</span><h3>${b.title}</h3><p>${b.author}</p><button class="text-link" data-book="${books.indexOf(b)}">Tìm hiểu thêm →</button></div></article>`).join(""):`<p>Chưa tìm thấy sách phù hợp.</p>`;
}
document.getElementById("bookSearch").addEventListener("input",renderBooks);
document.getElementById("bookCategory").addEventListener("change",renderBooks);
renderBooks();

const heroGrid=document.getElementById("heroGrid");
function renderHeroes(){
 const q=document.getElementById("heroSearch").value.toLocaleLowerCase("vi"),period=document.getElementById("heroPeriod").value;
 const data=heroes.filter(h=>(period==="all"||h.period===period)&&(`${h.name} ${h.era} ${h.summary}`).toLocaleLowerCase("vi").includes(q));
 heroGrid.innerHTML=data.length?data.map((h)=>`<article class="hero-card" tabindex="0" role="button" data-hero="${heroes.indexOf(h)}"><div class="portrait">${h.initial}</div><div class="hero-info"><span class="tag">${h.era}</span><h3>${h.name}</h3><p>${h.summary}</p></div></article>`).join(""):`<p>Chưa tìm thấy nhân vật phù hợp.</p>`;
}
document.getElementById("heroSearch").addEventListener("input",renderHeroes);
document.getElementById("heroPeriod").addEventListener("change",renderHeroes);
renderHeroes();

document.getElementById("timelineList").innerHTML=events.map(e=>`<article class="timeline-item"><div class="timeline-year">${e[0]}</div><div><h3>${e[1]}</h3><p>${e[2]}</p></div></article>`).join("");

const dialog=document.getElementById("detailDialog"),dialogContent=document.getElementById("dialogContent");
function openDetail(html){dialogContent.innerHTML=html;dialog.showModal()}
document.addEventListener("click",e=>{
 const book=e.target.closest("[data-book]"); if(book){const b=books[Number(book.dataset.book)];openDetail(`<span class="eyebrow">GỢI Ý ĐỌC SÁCH</span><h2>${b.title}</h2><p><b>Chủ đề:</b> ${b.label}</p><p>${b.author}. Đây là mục dữ liệu minh họa cho phiên bản thử nghiệm. Nhóm dự án cần bổ sung tên tác giả, nhà xuất bản, năm xuất bản, ISBN (nếu có), tóm tắt và nguồn giới thiệu chính thức.</p>`)}
 const hero=e.target.closest("[data-hero]"); if(hero){const h=heroes[Number(hero.dataset.hero)];openDetail(`<span class="eyebrow">${h.era}</span><h2>${h.name}</h2><p>${h.detail}</p><p><b>Gợi ý học tập:</b> Hãy tìm một cuốn sách hoặc nguồn tư liệu đáng tin cậy để hiểu sâu hơn về nhân vật này.</p>`)}
});
document.getElementById("dialogClose").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});

let questionIndex=0,score=0,answered=false;
const qText=document.getElementById("questionText"),answerList=document.getElementById("answerList"),feedback=document.getElementById("quizFeedback"),next=document.getElementById("nextQuestion");
function showQuestion(){
 answered=false;const q=questions[questionIndex];document.getElementById("quizProgress").textContent=`${String(questionIndex+1).padStart(2,"0")} / ${String(questions.length).padStart(2,"0")}`;
 qText.textContent=q.q;feedback.textContent="";next.disabled=true;next.textContent=questionIndex===questions.length-1?"Xem kết quả":"Câu tiếp theo";
 answerList.innerHTML=q.a.map((a,i)=>`<button class="answer" data-answer="${i}">${String.fromCharCode(65+i)}. ${a}</button>`).join("");
}
answerList.addEventListener("click",e=>{
 const btn=e.target.closest("[data-answer]");if(!btn||answered)return;answered=true;
 const q=questions[questionIndex],choice=Number(btn.dataset.answer);
 [...answerList.children].forEach((el,i)=>{el.disabled=true;if(i===q.correct)el.classList.add("correct");if(i===choice&&choice!==q.correct)el.classList.add("wrong")});
 if(choice===q.correct){score++;feedback.textContent="Chính xác! "+q.why;feedback.style.color="#34764a"}else{feedback.textContent="Chưa chính xác. "+q.why;feedback.style.color="#a13e35"}
 next.disabled=false;
});
next.addEventListener("click",()=>{if(!answered)return;if(questionIndex<questions.length-1){questionIndex++;showQuestion()}else{qText.textContent=`Bạn đạt ${score}/${questions.length} điểm!`;answerList.innerHTML="<p>Cảm ơn bạn đã tham gia thử thách. Hãy tiếp tục khám phá Trang Sử Việt nhé.</p>";feedback.textContent="";next.textContent="Làm lại";next.disabled=false;next.onclick=()=>{questionIndex=0;score=0;next.onclick=null;showQuestion()}}});
showQuestion();

document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("mainNav").classList.toggle("open"));
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("mainNav").classList.remove("open")));
